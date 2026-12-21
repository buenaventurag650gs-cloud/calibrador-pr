/* Worker del Calibrador de perillas.

   Sirve el sitio estático (binding ASSETS) y agrega un único endpoint propio:

     GET /api/escudos                 → { n, escudos: { "<cantón>": "<url>" } }
     GET /api/escudos?canton=Liberia  → { canton, url, imagen }

   Para qué: la portada del PDF de los reglamentos lleva el escudo de la municipalidad.
   Los escudos viven en el CDN de munis.cr, que no manda cabeceras CORS y bloquea el
   hotlink, así que el navegador no puede ni mostrarlos ni —menos— meterlos en un canvas
   sin "ensuciarlo" (y un canvas sucio no se puede exportar a PDF). El Worker sí los puede
   pedir: corre en el borde de Cloudflare, sin esas restricciones. Devuelve la imagen ya
   convertida a base64, lista para incrustar en el documento.

   Es una copia del mismo endpoint que tiene el atlas de PlanoExactoCR, a propósito: cada
   aplicación trae el suyo para no depender de los permisos (Cloudflare Access) de la otra.
   La contra es que la base de escudos está duplicada; si se corrige un escudo hay que
   corregirlo en public/escudos.json de acá y en muni/escudos.json del atlas. */

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "content-type",
};

// Lista cerrada: el endpoint solo descarga imágenes de donde viven los escudos.
const HOSTS_ESCUDOS = new Set(["images.squarespace-cdn.com"]);

async function apiEscudos(url, request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "GET") return new Response("Solo GET", { status: 405, headers: CORS });

  const json = (obj, status = 200, maxAge = 86400) =>
    new Response(JSON.stringify(obj), {
      status,
      headers: { ...CORS, "content-type": "application/json", "cache-control": `public, max-age=${maxAge}` },
    });

  const doc = await env.ASSETS.fetch(new Request(new URL("/escudos.json", url.origin)))
    .then((r) => r.json())
    .catch(() => null);
  const escudos = (doc && doc.escudos) || {};

  const canton = url.searchParams.get("canton");
  if (!canton) return json({ n: Object.keys(escudos).length, escudos });

  const directo = escudos[canton];
  if (!directo) return json({ error: `Sin escudo para el cantón "${canton}"` }, 404, 0);

  let host = "";
  try { host = new URL(directo).hostname; } catch { /* queda vacío y se rechaza abajo */ }
  if (!HOSTS_ESCUDOS.has(host)) return json({ canton, url: directo, imagen: null });

  // La imagen se devuelve en base64 para que quien arme el PDF la incruste tal cual.
  let imagen = null;
  try {
    const r = await fetch(directo, { cf: { cacheTtl: 604800, cacheEverything: true } });
    if (r.ok) {
      const bytes = new Uint8Array(await r.arrayBuffer());
      let bin = "";
      // En trozos, porque String.fromCharCode(...bytes) revienta la pila con imágenes grandes.
      for (let i = 0; i < bytes.length; i += 8192) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
      }
      const tipo = r.headers.get("content-type") || "image/png";
      imagen = `data:${tipo};base64,${btoa(bin)}`;
    }
  } catch { /* se devuelve solo la url */ }

  return json({ canton, url: directo, imagen });
}

/* ---------- Información base compartida ----------

   La cédula de cantones y el catálogo de fuentes no viven acá: viven en
   planoexactocr.com/data/base/, que es la base común de la familia de apps (el atlas, este
   calibrador y escucha leen la misma). Este endpoint la reenvía para dos cosas:

     1. No depender de permisos entre subdominios (aunque el otro worker ya los da, así
        este sitio sigue funcionando si eso cambia).
     2. Si el sitio de origen no responde, se sirve la copia local de public/base/, que se
        mantiene al día con scripts/sincronizar_base.mjs. Es una copia de respaldo, no una
        versión aparte: lo que manda es siempre la de planoexactocr.com.

     GET /api/base/cantones  → cédula de los 84 cantones
     GET /api/base/fuentes   → catálogo de fuentes nacionales por cantón */

const BASE_ORIGEN = "https://planoexactocr.com/data/base";
const BASE_ARCHIVOS = new Set(["cantones", "fuentes", "mapas"]);

async function apiBase(url, request, env, nombre) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  // Se acepta con y sin extensión: el lector pide "cantones.json" y el worker guarda "cantones".
  const archivo = String(nombre || "").replace(/\.json$/i, "");
  if (!BASE_ARCHIVOS.has(archivo) && !/^d-[a-z0-9-]+$/.test(archivo)) return new Response("{}", { status: 404, headers: CORS });

  const cabeceras = { ...CORS, "content-type": "application/json", "cache-control": "public, max-age=600" };
  try {
    const r = await fetch(`${BASE_ORIGEN}/${archivo}.json`, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (r.ok) {
      const texto = await r.text();
      JSON.parse(texto); // si lo que llegó no es JSON válido, se cae acá y usamos la copia local
      return new Response(texto, { headers: { ...cabeceras, "x-base-origen": "planoexactocr.com" } });
    }
  } catch { /* abajo se intenta con la copia local */ }

  const local = await env.ASSETS.fetch(new Request(new URL(`/base/${archivo}.json`, url.origin)));
  if (!local.ok) return new Response(JSON.stringify({ error: "No se pudo cargar la información base" }), { status: 502, headers: { ...CORS, "content-type": "application/json" } });
  return new Response(local.body, { headers: { ...cabeceras, "x-base-origen": "copia-local" } });
}

/* ---------- Consultor de fuentes que el navegador no puede pedir ----------

     GET /api/fuente?id=<fuente>&canton=<código DTA>  → { filas: [...] }

   Algunas instituciones no dejan que el navegador les consulte (no mandan cabeceras CORS) y
   otras tardan tanto en filtrar por cantón que la página quedaría colgada. El Worker sí puede:
   corre en el borde, aguanta la espera y la respuesta queda en la caché de Cloudflare, así que
   la siguiente persona que pida ese mismo cantón la recibe de inmediato.

   Solo consulta fuentes que estén en el catálogo, y solo a los dominios que el catálogo
   declara: no es un reenvío abierto a cualquier dirección. */

async function apiFuente(url, request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  const json = (obj, status = 200, maxAge = 86400) =>
    new Response(JSON.stringify(obj), { status, headers: { ...CORS, "content-type": "application/json", "cache-control": `public, max-age=${maxAge}` } });

  const id = url.searchParams.get("id") || "";
  const codCanton = (url.searchParams.get("canton") || "").trim();
  if (!id || !/^\d{3}$/.test(codCanton)) return json({ error: "Faltan el identificador de la fuente o el código del cantón" }, 400, 0);

  const base = await apiBase(url, new Request(url, { method: "GET" }), env, "fuentes").then((r) => r.json()).catch(() => null);
  const fuente = ((base && base.fuentes) || []).find((f) => f.id === id);
  if (!fuente) return json({ error: `Fuente no catalogada: ${id}` }, 404, 0);
  if (fuente.estado === "pendiente") return json({ error: "Fuente declarada pero todavía no verificada" }, 409, 0);

  const cantones = await apiBase(url, new Request(url, { method: "GET" }), env, "cantones").then((r) => r.json()).catch(() => null);
  const ficha = ((cantones && cantones.cantones) || []).find((c) => c.cod === codCanton);
  if (!ficha) return json({ error: `Cantón desconocido: ${codCanton}` }, 404, 0);

  const s = fuente.servicio || {};
  const forma = (s.filtro && s.filtro.forma) || "mayusculas";
  const valor = forma === "cod" ? ficha.cod
    : forma === "clave" ? ficha.clave
      : forma === "nombre" ? ficha.nombre
        : ficha.nombre.toUpperCase();

  // WFS: GeoServer acepta CQL_FILTER (más simple y confiable que armar el <Filter> XML
  // estándar a mano) tanto para texto como para campos numéricos.
  function cql(campos, forma, valor) {
    const lit = forma === "cod" ? String(valor) : `'${String(valor).replace(/'/g, "''")}'`;
    return (campos || []).map((c) => `${c}=${lit}`).join(" OR ") || "INCLUDE";
  }

  if (s.tipo === "arcgis") {
    const lit = forma === "cod" ? valor : `'${String(valor).replace(/'/g, "''")}'`;
    const where = (s.filtro.campos || []).map((c) => `${c}=${lit}`).join(" OR ") || "1=1";
    const campos = (fuente.columnas || []).map((c) => c.k);
    const destino = `${s.url}?where=${encodeURIComponent(where)}&outFields=${encodeURIComponent(campos.join(",") || "*")}&returnGeometry=false&f=json`;
    try {
      const r = await fetch(destino, { cf: { cacheTtl: 86400, cacheEverything: true }, headers: { "user-agent": "CalibradorPR/1.0 (planoexactocr.com)" } });
      if (!r.ok) return json({ error: `El servicio de ${fuente.institucion} respondió ${r.status}` }, 502, 0);
      const j = await r.json();
      if (j.error) return json({ error: j.error.message || `Error del servicio de ${fuente.institucion}` }, 502, 0);
      const filas = (j.features || []).map((x) => x.attributes);
      return json({ id, canton: ficha.nombre, n: filas.length, filas });
    } catch {
      return json({ error: `No se pudo contactar el servicio de ${fuente.institucion}` }, 502, 0);
    }
  }

  if (s.tipo === "wfs") {
    // Algunas fuentes (COSEVI) guardan cada año en una capa WFS separada: s.capas es la
    // lista; s.capa sigue sirviendo para una fuente de una sola capa. Se piden todas en
    // paralelo y se juntan las filas.
    const capas = s.capas || (s.capa ? [s.capa] : []);
    if (!capas.length) return json({ error: "Fuente WFS sin capa declarada" }, 500, 0);
    const filtro = cql(s.filtro.campos, forma, valor);
    try {
      const respuestas = await Promise.all(capas.map((capa) => {
        const destino = `${s.url}?service=WFS&version=2.0.0&request=GetFeature&typeName=${encodeURIComponent(capa)}`
          + `&outputFormat=application/json&srsName=EPSG:4326&CQL_FILTER=${encodeURIComponent(filtro)}`;
        return fetch(destino, { cf: { cacheTtl: 86400, cacheEverything: true }, headers: { "user-agent": "CalibradorPR/1.0 (planoexactocr.com)" } })
          .then((r) => r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)));
      }));
      const filas = [];
      for (const j of respuestas) {
        if (j.error) return json({ error: j.error.message || j.error.exceptionText || `Error del servicio de ${fuente.institucion}` }, 502, 0);
        (j.features || []).forEach((x) => filas.push(x.properties));
      }
      return json({ id, canton: ficha.nombre, n: filas.length, filas });
    } catch (e) {
      return json({ error: `No se pudo contactar el servicio de ${fuente.institucion}: ${e}` }, 502, 0);
    }
  }

  return json({ error: "Tipo de servicio no soportado todavía" }, 501, 0);
}

// ---------- Acceso con cuenta (correo + clave), aprobación manual ----------
import { initDB, usuarioActual, registrar, entrar, borrarSesion } from "./app-acceso.js";
const APP = "calibrador", COOKIE = "calibra_u";

const pagina = (titulo, cuerpo) => `<!doctype html>
<html lang="es" data-app="cielo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo} · CALIBRA</title>
<link rel="icon" type="image/svg+xml" href="https://planoexactocr.com/assets/img/favicon.svg">
<link rel="stylesheet" href="https://planoexactocr.com/assets/familia.css">
<style>
  body{display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px}
  .caja{width:100%;max-width:380px}
  .caja h1{font-size:22px;margin:0 0 4px}
  .caja p.sub{color:var(--muted);margin:0 0 20px;font-size:14px}
  .campo{margin-bottom:14px}
  .campo label{display:block;font-size:13px;font-weight:600;margin-bottom:5px}
  .campo input{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);font-size:15px;background:var(--panel);color:inherit}
  .btn{width:100%;padding:11px;border-radius:10px;border:none;background:var(--accent);color:var(--accent-text);font-weight:700;font-size:15px;cursor:pointer}
  .aviso{background:color-mix(in oklab, var(--accent) 10%, var(--panel));border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:13.5px;margin-bottom:16px}
  .err{background:#fde8e8;color:#8a1f1f;border-radius:10px;padding:10px 12px;font-size:13.5px;margin-bottom:16px}
  .alt{text-align:center;margin-top:16px;font-size:13.5px}
  .alt a{color:var(--accent-text);font-weight:600;text-decoration:none}
  .wm{font-weight:800;font-size:19px;display:block;text-align:center;margin-bottom:22px;color:var(--accent-text);text-decoration:none}
</style>
</head>
<body>
<div class="caja">
  <a class="wm" href="https://planoexactocr.com/">CALIBRA<i>.</i></a>
  ${cuerpo}
</div>
</body>
</html>`;

function paginaEntrar({ error, volver }) {
  const v = volver ? `<input type="hidden" name="volver" value="${volver.replace(/"/g, "&quot;")}">` : "";
  return pagina("Entrar", `
    <h1>Entrar a CALIBRA</h1>
    <p class="sub">Calibrador de planes reguladores territoriales.</p>
    ${error ? `<div class="err">${error}</div>` : ""}
    <form method="POST" action="/api/cuenta/entrar">
      ${v}
      <div class="campo"><label>Correo</label><input type="email" name="correo" required autofocus></div>
      <div class="campo"><label>Contraseña</label><input type="password" name="clave" required></div>
      <button class="btn" type="submit">Entrar</button>
    </form>
    <p class="alt">¿No tenés cuenta? <a href="/registro">Pedí acceso</a></p>
  `);
}
function paginaRegistro({ error, ok }) {
  if (ok) return pagina("Cuenta creada", `
    <h1>Listo</h1>
    <div class="aviso">Tu cuenta quedó registrada. Te avisamos por correo apenas esté activa.</div>
    <p class="alt"><a href="/entrar">Volver a entrar</a></p>
  `);
  return pagina("Pedir acceso", `
    <h1>Pedir acceso a CALIBRA</h1>
    <p class="sub">Tu cuenta queda pendiente hasta que la activemos.</p>
    ${error ? `<div class="err">${error}</div>` : ""}
    <form method="POST" action="/api/cuenta/crear">
      <div class="campo"><label>Nombre</label><input type="text" name="nombre"></div>
      <div class="campo"><label>Correo</label><input type="email" name="correo" required autofocus></div>
      <div class="campo"><label>Contraseña</label><input type="password" name="clave" required minlength="8"></div>
      <button class="btn" type="submit">Pedir acceso</button>
    </form>
    <p class="alt">¿Ya tenés cuenta? <a href="/entrar">Entrar</a></p>
  `);
}
async function leerForm(request) {
  const ct = request.headers.get("content-type") || "";
  if (ct.includes("application/json")) return request.json().catch(() => ({}));
  const fd = await request.formData().catch(() => null);
  if (!fd) return {};
  const o = {}; for (const [k, v] of fd.entries()) o[k] = v; return o;
}
const quiereJSON = (request) => (request.headers.get("accept") || "").includes("application/json");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === "/api/escudos") return apiEscudos(url, request, env);
    if (p.startsWith("/api/base/")) return apiBase(url, request, env, p.slice("/api/base/".length));
    if (p === "/api/fuente") return apiFuente(url, request, env);

    if (!env.DB) return new Response("Falta la base de datos (D1).", { status: 503 });
    await initDB(env, APP);

    if (p === "/entrar") return new Response(paginaEntrar({ volver: url.searchParams.get("volver") }), { headers: { "content-type": "text/html; charset=utf-8" } });
    if (p === "/registro") return new Response(paginaRegistro({}), { headers: { "content-type": "text/html; charset=utf-8" } });
    if (p === "/salir") return new Response(null, { status: 303, headers: { Location: "/entrar", "Set-Cookie": borrarSesion(COOKIE) } });

    if (p === "/api/cuenta/crear" && request.method === "POST") {
      const b = await leerForm(request);
      const r = await registrar(env, APP, b);
      if (quiereJSON(request)) return new Response(JSON.stringify(r), { status: r.error ? 400 : 200, headers: { "content-type": "application/json" } });
      return new Response(paginaRegistro(r.error ? { error: r.error } : { ok: true }), { status: r.error ? 400 : 200, headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (p === "/api/cuenta/entrar" && request.method === "POST") {
      const b = await leerForm(request);
      const r = await entrar(env, APP, COOKIE, b);
      if (quiereJSON(request)) return new Response(JSON.stringify(r), { status: r.error ? 401 : 200, headers: Object.assign({ "content-type": "application/json" }, r.cookie ? { "Set-Cookie": r.cookie } : {}) });
      if (r.error) return new Response(paginaEntrar({ error: r.error, volver: b.volver }), { status: 401, headers: { "content-type": "text/html; charset=utf-8" } });
      const destino = (typeof b.volver === "string" && b.volver.startsWith("/")) ? b.volver : "/";
      return new Response(null, { status: 303, headers: { Location: destino, "Set-Cookie": r.cookie } });
    }

    const us = await usuarioActual(env, APP, COOKIE, request);
    if (!us || !us.activo) {
      return new Response(null, { status: 302, headers: { Location: "/entrar?volver=" + encodeURIComponent(p + url.search) } });
    }
    return env.ASSETS.fetch(request);
  },
};
