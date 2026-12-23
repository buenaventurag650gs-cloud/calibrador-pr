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

/* ---------- Diagnóstico Territorial: avance guardado por cantón ----------

   Antes esto vivía solo en el navegador de quien lo llenaba (localStorage), sin separar
   siquiera por cantón: si alguien cambiaba de cantón seguía viendo (y pisando) el mismo
   avance. Acá se guarda en D1, una fila por cantón, para que:
     1. El equipo que trabaja el mismo cantón desde otra computadora vea el mismo avance.
     2. El panel de administración de planoexactocr.com pueda leer un resumen real de en
        qué va cada cantón, sin depender de ningún navegador en particular.

     GET  /api/diagnostico?canton=<nombre>  → { ok, datos }      (requiere cuenta)
     POST /api/diagnostico {canton, datos}  → { ok }              (requiere cuenta)
     GET  /api/diagnostico/resumen          → { ok, manifiesto, cantones: [...] }  (público,
                                               lo lee el panel de planoexactocr.com)

   "datos" es el mismo objeto que ya arma el navegador en S.diag (ck, notas, sintesis, dato,
   desarrollo, grid, mapas) — se guarda tal cual, como texto JSON, sin interpretarlo acá.
   El resumen sí lo interpreta: cuenta cuántos puntos de "ck" están en true por cantón y los
   compara contra el total de cada entregable, que vive en diag-manifest.json (generado por
   scripts/generar_diag_manifest.mjs a partir de diagnostico-datos.js, para no mantener la
   cuenta a mano en dos lados). */

async function initDiagDB(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS diagnostico_pr (canton TEXT PRIMARY KEY, datos TEXT NOT NULL, actualizado INTEGER NOT NULL, actualizado_por TEXT)",
  ).run().catch(() => {});
}

async function apiDiagnostico(url, request, env, us) {
  const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });
  await initDiagDB(env);

  if (request.method === "GET") {
    const canton = (url.searchParams.get("canton") || "").trim();
    if (!canton) return json({ error: "Falta el cantón" }, 400);
    const fila = await env.DB.prepare("SELECT datos, actualizado FROM diagnostico_pr WHERE canton = ?").bind(canton).first().catch(() => null);
    if (!fila) return json({ ok: true, datos: null });
    let datos = null;
    try { datos = JSON.parse(fila.datos); } catch { datos = null; }
    return json({ ok: true, datos, actualizado: fila.actualizado });
  }

  if (request.method === "POST") {
    const cuerpo = await request.json().catch(() => null);
    const canton = String((cuerpo && cuerpo.canton) || "").trim();
    if (!canton || !cuerpo || typeof cuerpo.datos !== "object") return json({ error: "Falta el cantón o los datos" }, 400);
    await env.DB.prepare(
      "INSERT INTO diagnostico_pr (canton, datos, actualizado, actualizado_por) VALUES (?, ?, ?, ?) "
      + "ON CONFLICT (canton) DO UPDATE SET datos = excluded.datos, actualizado = excluded.actualizado, actualizado_por = excluded.actualizado_por",
    ).bind(canton, JSON.stringify(cuerpo.datos), Date.now(), (us && us.correo) || null).run();
    return json({ ok: true });
  }

  return json({ error: "Método no permitido" }, 405);
}

async function apiDiagnosticoResumen(url, request, env) {
  const json = (obj, status = 200) =>
    new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", "cache-control": "public, max-age=120" } });
  if (!env.DB) return json({ ok: false, error: "Falta la base de datos (D1)." }, 503);
  await initDiagDB(env);

  const manifiesto = await env.ASSETS.fetch(new Request(new URL("/diagnostico/diag-manifest.json", url.origin)))
    .then((r) => r.json()).catch(() => null);
  if (!manifiesto) return json({ ok: false, error: "No se pudo leer diag-manifest.json" }, 500);
  const totalPorEje = Object.fromEntries(manifiesto.ejes.map((e) => [e.id, e.total]));

  const r = await env.DB.prepare("SELECT canton, datos, actualizado FROM diagnostico_pr ORDER BY actualizado DESC").all().catch(() => null);
  const filas = (r && r.results) || [];

  const cantones = filas.map((f) => {
    let datos = null;
    try { datos = JSON.parse(f.datos); } catch { datos = null; }
    const ck = (datos && datos.ck) || {};
    const porEje = {};
    for (const eje of manifiesto.ejes) {
      let marcados = 0;
      for (const ent of eje.entregables) marcados += Object.values(ck[ent.id] || {}).filter(Boolean).length;
      porEje[eje.id] = { marcados, total: eje.total };
    }
    const marcadosTotal = Object.values(porEje).reduce((s, x) => s + x.marcados, 0);
    return { canton: f.canton, actualizado: f.actualizado, marcadosTotal, porEje };
  });

  return json({ ok: true, totalGlobal: manifiesto.totalGlobal, porEje: manifiesto.ejes.map((e) => ({ id: e.id, t: e.t, total: e.total })), cantones });
}

// ---------- Acceso por correo (sin contraseña), con activación manual ----------
// /api/escudos, /api/base/* y /api/fuente quedan públicos a propósito: son datos abiertos
// que usan otras apps de la familia. Todo lo demás pasa por el candado. La lógica y las
// pantallas viven en ./app-acceso.js — copia del módulo del repo principal, porque este
// es un repositorio aparte; ambos leen la misma base D1 "planoexactocr-usuarios", así que
// el admin de PlanoExactoCR ve y activa estas cuentas desde su panel.
import { initDB, manejarAcceso, exigirCuenta } from "./app-acceso.js";

const CFG = {
  app: "calibrador",
  cookie: "calibra_u",
  marca: "CALIBRA",
  etiqueta: "CALIBRA",
  acento: "musgo",
  icono: "correo-icono-calibra.png",
  sub: "Calibración de planes reguladores por transecto.",
};

// Exportadas solo para scripts/probar_diagnostico_resumen.mjs (prueba estas funciones
// directo, sin pasar por el candado de acceso); el Worker en producción las usa desde
// el fetch() de más abajo.
export { apiDiagnostico, apiDiagnosticoResumen };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;

    // Rutas abiertas: datos nacionales que consumen otras apps, y el resumen del
    // Diagnóstico (lo lee el panel de administración de planoexactocr.com sin cuenta
    // propia del Calibrador, igual que /api/matriz del Atlas).
    if (p === "/api/escudos") return apiEscudos(url, request, env);
    if (p.startsWith("/api/base/")) return apiBase(url, request, env, p.slice("/api/base/".length));
    if (p === "/api/fuente") return apiFuente(url, request, env);
    if (p === "/api/diagnostico/resumen") return apiDiagnosticoResumen(url, request, env);

    if (!env.DB) return new Response("Falta la base de datos (D1).", { status: 503 });
    await initDB(env, CFG.app);

    const resp = await manejarAcceso(request, env, CFG);
    if (resp) return resp;

    const { us, redir } = await exigirCuenta(request, env, CFG);
    if (!us) return redir;

    if (p === "/api/diagnostico") return apiDiagnostico(url, request, env, us);
    return env.ASSETS.fetch(request);
  },
};
