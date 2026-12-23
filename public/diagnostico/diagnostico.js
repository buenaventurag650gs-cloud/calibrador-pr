/* Diagnóstico Territorial — pestaña nueva del calibrador.

   QUÉ ES

   La etapa 4 del MAPRIOT (ver diagnostico-datos.js para de dónde sale la estructura),
   desagregada en sus cinco ejes y los 12 entregables que pide el INVU, cada uno con un
   checklist de qué información municipal hay que ir consiguiendo. Es un espacio de trabajo,
   no una herramienta de calibración: no toca perillas ni zonas, por eso no lleva la tira de
   zonas del transecto (ver CON_TIRA en index.html).

   QUÉ GUARDA

   El avance (checklist marcado), el dato o enlace conseguido para cada punto del checklist,
   las notas libres por entregable y la síntesis de hallazgos por eje (potencialidades/
   limitantes/necesidades/impactos, Tabla 7 del MAPRIOT) viven en S.diag, dentro del estado
   del calibrador — igual que S.etapas y S.pc, es del plan, no de un escenario en particular.

   VINCULAR A FUENTES

   Cada punto del checklist puede tener, además del texto, un botón "Fuente" que abre en una
   pestaña nueva el sitio oficial de la institución que normalmente tiene ese dato (ver
   DIAG_FUENTES_URL en diagnostico-datos.js) — es un punto de partida para ir a buscarlo, no
   un enlace directo al dato exacto. Y cada punto tiene un campo propio, plegable, para pegar
   el dato o el enlace ya conseguido (un número, un documento, un link interno); ese campo es
   lo que hoy entiende el calibrador por "vincular a bases de datos" para los puntos que solo
   puede llenar el equipo: la persona pega lo que consigue.

   Además de eso, los puntos que SÍ tienen una fuente nacional se arman solos para el cantón
   activo. Eso no está programado entregable por entregable: sale del catálogo compartido de la
   familia de apps (planoexactocr.com/data/base/fuentes.json, que leen también el atlas y
   escucha). El catálogo dice qué fuente alimenta qué punto del DAE, cómo se le pide el cantón
   a cada institución y qué columnas mostrar; acá solo se pinta lo que devuelva. Agregar una
   fuente a un punto es agregar una entrada en ese catálogo, sin tocar este archivo.
   Ver "datos nacionales armados por cantón" más abajo.

   EXPORTACIÓN

   Cada eje se descarga por separado en PDF: portada con el escudo municipal (mismo
   endpoint /api/escudos que usan los reglamentos), índice con la página real de cada
   entregable (mismo truco que motor.js: el cuerpo se dibuja primero, se anota en qué
   página real cayó cada capítulo, y el índice se dibuja al final con esos números y luego
   se trae al frente con doc.movePage), cada DAE numerado como capítulo (I, II, III…) y
   luego los entregables de ese eje con su checklist y notas, más la síntesis al final.
   No lleva subportadas con foto por capítulo —un eje es un documento corto, no hace falta
   ese quiebre visual— así que el armado es más simple que el de motor.js, pero el índice
   usa exactamente el mismo mecanismo de página real.
*/
(function () {
  'use strict';

  const C = () => window.CAL;
  const S = () => C().S;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const EJES = window.DIAG_EJES || [];
  const SINTESIS_CAMPOS = window.DIAG_SINTESIS_CAMPOS || [];
  const FUENTES_URL = window.DIAG_FUENTES_URL || {};
  const EJE_BY = Object.fromEntries(EJES.map((e) => [e.id, e]));

  // ---------- estado ----------
  // st() devuelve el sub-estado propio de Diagnóstico PARA EL CANTÓN ACTIVO. Antes era un
  // solo blob (S().diag) compartido por cualquier cantón, así que cambiar de cantón hacía
  // ver (y pisar) el avance de otro; ahora vive namespaced en S().diagPorCanton[cantón], y
  // además se guarda en el servidor (ver cargarNube/empujarNube más abajo) para que el
  // panel de administración y el resto del equipo lo vean sin depender de este navegador.
  function cantonActual() { return (S().datos && S().datos.canton || '').trim() || 'Cantón sin nombre'; }
  function st() {
    const s = S();
    if (!s.diagPorCanton || typeof s.diagPorCanton !== 'object') s.diagPorCanton = {};
    // Migración de datos viejos: si hay un S().diag suelto de antes de namespacear por
    // cantón, se adopta como el del cantón activo (una sola vez) en vez de perderlo.
    if (s.diag && typeof s.diag === 'object' && !s.diagPorCanton[cantonActual()]) {
      s.diagPorCanton[cantonActual()] = s.diag;
      delete s.diag;
    }
    const c = cantonActual();
    if (!s.diagPorCanton[c] || typeof s.diagPorCanton[c] !== 'object') s.diagPorCanton[c] = {};
    const d = s.diagPorCanton[c];
    if (!d.ck) d.ck = {};
    if (!d.notas) d.notas = {};
    if (!d.sintesis) d.sintesis = {};
    if (!d.dato) d.dato = {};
    if (!d.desarrollo) d.desarrollo = {};
    if (!d.fuentes) d.fuentes = {};
    if (!d.grid) d.grid = {};
    if (!d.mapas) d.mapas = {};
    delete d.rutasBus;   // quedó de cuando las rutas de bus estaban programadas aparte
    return d;
  }
  function vacio(d) {
    return !Object.keys(d.ck).length && !Object.keys(d.notas).length && !Object.keys(d.sintesis).length
      && !Object.keys(d.dato).length && !Object.keys(d.desarrollo).length && !Object.keys(d.grid).length;
  }

  // ---------- nube: guardar y traer el avance por cantón desde el servidor ----------
  // Para que el equipo que trabaja el mismo cantón desde otra computadora vea el mismo
  // avance, y para que el panel de administración de planoexactocr.com pueda leer un
  // resumen real (GET /api/diagnostico/resumen, sin cuenta). Nunca bloquea ni rompe el
  // guardado local si la red falla: es un respaldo adicional, no un reemplazo.
  const yaTraidos = new Set();   // cantones que ya se pidieron al servidor en esta sesión
  function cargarNube() {
    const c = cantonActual();
    if (yaTraidos.has(c)) return;
    yaTraidos.add(c);
    fetch('/api/diagnostico?canton=' + encodeURIComponent(c))
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.ok || !d.datos) return;
        // Solo se adopta el avance de la nube si este navegador todavía no tiene nada
        // propio para ese cantón: así nunca se pisa un avance que la persona ya empezó acá
        // (eso lo resuelve empujarNube: la próxima vez que guarde, sube lo de acá y gana).
        if (vacio(st())) { S().diagPorCanton[c] = d.datos; guardar(); render(); }
      })
      .catch(() => {});
  }
  let subeT = null;
  function empujarNube() {
    clearTimeout(subeT);
    subeT = setTimeout(() => {
      const c = cantonActual(), datos = st();
      fetch('/api/diagnostico', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ canton: c, datos }),
      }).catch(() => {});
    }, 1500);
  }
  function ejeSel() {
    const s = S();
    if (!s.dgSel || !EJE_BY[s.dgSel]) s.dgSel = EJES[0] ? EJES[0].id : null;
    return s.dgSel;
  }
  function marcado(entId, i) { return !!(st().ck[entId] || {})[i]; }
  function marcar(entId, i, v) {
    const d = st();
    if (!d.ck[entId]) d.ck[entId] = {};
    if (v) d.ck[entId][i] = true; else delete d.ck[entId][i];
    guardar();
  }
  /* ── Grid de información requerida ────────────────────────────────────
     Cada sub-tema (001.1, 001.2…) trae la lista de datos concretos que hay que
     conseguir para poder redactarlo. El valor de cada fila se guarda con la
     clave "DAE-001|0|2": entregable, número del sub-tema y número de la fila. */
  function numItem(ent, i) { return ent.id.replace(/^DAE-/, '') + '.' + (i + 1); }
  // Numeración de capítulo para el PDF (uno por DAE del eje): I, II, III… igual que motor.js.
  const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  function numCap(ci) { return ROM[ci + 1] || String(ci + 1); }
  function requisitos(ent, i) { return ((window.DIAG_REQ || {})[ent.id + '.' + (i + 1)]) || []; }
  function claveCelda(entId, i, j) { return entId + '|' + i + '|' + j; }
  function gCelda(entId, i, j) { return st().grid[claveCelda(entId, i, j)] || ''; }
  function setGCelda(entId, i, j, v) {
    const k = claveCelda(entId, i, j);
    if (v) st().grid[k] = v; else delete st().grid[k];
    guardar();
  }
  function llenas(ent, i) {
    const reqs = requisitos(ent, i);
    return reqs.reduce((n, _, j) => n + (gCelda(ent.id, i, j) ? 1 : 0), 0);
  }
  // Normaliza para comparar etiquetas sin tildes ni mayúsculas.
  function plano(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  /* Si el dato ya está en la base nacional, lo ofrecemos para no escribirlo a mano.
     'auto' viene como "id-de-fuente|texto del resumen". */
  function autoValor(spec) {
    if (!spec) return null;
    const ficha = fichaVigente(); if (!ficha) return null;
    const partes = String(spec).split('|');
    const c = datosCache(partes[0], ficha.cod);
    if (!c || !c.ok || c.canton !== ficha.nombre || !c.resumen || !c.resumen.length) return null;
    const busca = plano(partes[1] || '');
    const r = busca ? c.resumen.find((x) => plano(x.t).indexOf(busca) >= 0) : c.resumen[0];
    if (!r) return null;
    return { v: String(r.v), t: r.t };
  }
  function nota(entId) { return st().notas[entId] || ''; }
  function setNota(entId, v) { st().notas[entId] = v; guardar(); }
  // Desarrollo técnico de un entregable (información base y cartográfica + análisis para el
  // ordenamiento territorial): si la persona no ha escrito nada todavía, parte del borrador
  // propio del entregable (ver diagnostico-datos.js) cuando existe uno, para que haya algo
  // que revisar y ajustar en vez de un campo vacío; en cuanto se edita, lo que queda guardado
  // es lo que la persona dejó, no el borrador.
  function desarrollo(ent, campo) {
    const guardado = (st().desarrollo[ent.id] || {})[campo];
    if (guardado != null) return guardado;
    return (ent.borrador && ent.borrador[campo]) || '';
  }
  function setDesarrollo(entId, campo, v) {
    const d = st();
    if (!d.desarrollo[entId]) d.desarrollo[entId] = {};
    d.desarrollo[entId][campo] = v;
    guardar();
  }
  // ---------- datos nacionales armados por cantón ----------
  /* Nada de esto está programado entregable por entregable: el calibrador le pregunta al
     catálogo compartido (planoexactocr.com/data/base/fuentes.json, que leen también el atlas y
     escucha) qué fuentes alimentan este entregable, y las arma para el cantón activo del plan.
     Agregar una fuente nueva a un punto del DAE es agregar una entrada en ese catálogo; acá no
     hay que tocar nada.

     Lo consultado se guarda en S.diag.fuentes[idFuente][códigoCantón] para no repetir la
     consulta, para que el PDF se pueda exportar sin red, y para que quede constando con qué
     fecha se consultó —que es lo que hace defendible el dato en un documento técnico. */
  let catalogoPorEnt = null;
  let catalogoMapas = null;   // mapas del atlas ligados a cada entregable o sub-tema
  let atlasURL = '';   // entregable → fuentes que lo alimentan (se pide una sola vez)
  let fichaCanton = null;      // cédula del cantón activo

  function baseLista() { return !!(window.PEBase); }
  function datosCache(idFuente, cod) { return ((st().fuentes || {})[idFuente] || {})[cod] || null; }
  function setDatosCache(idFuente, cod, entrada) {
    const d = st();
    if (!d.fuentes) d.fuentes = {};
    if (!d.fuentes[idFuente]) d.fuentes[idFuente] = {};
    d.fuentes[idFuente][cod] = entrada;
    guardar();
  }

  // Trae la cédula del cantón activo y el mapa entregable → fuentes. Si la base no está
  // disponible, el Diagnóstico sigue funcionando igual, solo que sin tablas automáticas.
  async function prepararBase() {
    if (!baseLista()) return false;
    const nombre = (S().datos || {}).canton || '';
    if (!catalogoPorEnt) {
      try {
        const fuentes = await window.PEBase.fuentes();
        catalogoPorEnt = {};
        fuentes.forEach((f) => {
          (f.dae || []).forEach((ref) => {
            const ent = ref.split('.')[0];
            if (!catalogoPorEnt[ent]) catalogoPorEnt[ent] = [];
            if (!catalogoPorEnt[ent].some((x) => x.id === f.id)) catalogoPorEnt[ent].push(f);
          });
        });
      } catch (e) { catalogoPorEnt = {}; }
    }
    /* El atlas ya dibuja, por cantón, las láminas que estos informes necesitan (red vial,
       uso del suelo, NBI…). El archivo mapas.json de la base compartida dice cuál ilustra
       cada punto, y acá se guarda para poder ofrecer el enlace ya centrado en el cantón. */
    if (!catalogoMapas) {
      try {
        catalogoMapas = await window.PEBase.mapas();
        atlasURL = await window.PEBase.atlasURL();
      } catch (e) { catalogoMapas = []; }
    }
    if (!nombre) { fichaCanton = null; return true; }
    if (!fichaVigente()) {
      fichaCanton = null;
      try { fichaCanton = await window.PEBase.canton(nombre); } catch (e) { fichaCanton = null; }
    }
    return true;
  }

  // La cédula solo vale si es la del cantón que está elegido AHORA. Si la persona cambió de
  // cantón y la cédula nueva todavía no llegó, se considera "sin cédula" (no se muestra ni se
  // imprime nada) antes que mostrar —o guardar— datos de otro cantón.
  function fichaVigente() {
    const nombre = (S().datos || {}).canton || '';
    if (!fichaCanton || !nombre) return null;
    const k = (x) => (window.PEBase && PEBase.clave) ? PEBase.clave(x) : String(x).trim().toUpperCase();
    return k(fichaCanton.nombre) === k(nombre) ? fichaCanton : null;
  }

  function fuentesDeEnt(entId) { return (catalogoPorEnt && catalogoPorEnt[entId]) || []; }
  // Mapas del atlas de un sub-tema: los suyos y los del entregable completo.
  function mapasDeItem(ent, i) {
    const ref = ent.id + '.' + (i + 1);
    return (catalogoMapas || []).filter((m) => (m.dae || []).some((d) => d === ref || d === ent.id));
  }
  function enlaceAtlas(m) {
    const canton = (S().datos || {}).canton || '';
    return (atlasURL || '') + '?canton=' + encodeURIComponent(canton) + '&mapa=' + encodeURIComponent(m.id);
  }
  /* ── Imagen de un mapa del atlas, para meterla en el PDF ──────────────────────────────
     El atlas ya sabe armar la lámina completa de cualquiera de sus mapas (con escudo, borde
     del cantón, leyenda…) y bajarla como PNG — es lo mismo que usa la persona cuando le da
     "Descargar" ahí. Lo único que se agregó del lado del atlas es un modo silencioso
     (?captura=1) que, en vez de bajar el archivo, se lo manda por postMessage a quien lo
     abrió. Acá se abre ese modo en un iframe invisible, se espera la respuesta y se guarda
     el PNG (base64) en el plan — así el PDF se arma sin red, con la imagen ya lista, igual
     que las tablas de las fuentes. */
  function imgMapaCache(mapaId, cod) { return ((st().mapas[mapaId] || {})[cod]) || null; }
  function setImgMapaCache(mapaId, cod, entrada) {
    const d = st();
    if (!d.mapas[mapaId]) d.mapas[mapaId] = {};
    d.mapas[mapaId][cod] = entrada;
    guardar();
  }
  function imgMapaVigente(m) {
    const ficha = fichaVigente(); if (!ficha) return null;
    const cache = imgMapaCache(m.id, ficha.cod);
    return (cache && cache.canton === ficha.nombre) ? cache : null;
  }
  function capturarMapa(m, boton) {
    const c = C();
    const ficha = fichaVigente();
    if (!ficha) { if (c.toast) c.toast('Elegí un cantón primero'); return; }
    if (!atlasURL) { if (c.toast) c.toast('No se pudo ubicar el atlas'); return; }
    if (boton) boton.disabled = true;
    const sep = atlasURL.indexOf('?') >= 0 ? '&' : '?';
    const src = atlasURL + sep + 'captura=1&canton=' + encodeURIComponent(ficha.nombre) + '&mapa=' + encodeURIComponent(m.id)
      + '&origen=' + encodeURIComponent(location.origin);
    const ifr = document.createElement('iframe');
    ifr.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1400px;height:1000px;border:0';
    ifr.src = src;
    let listo = false, t = null;
    const limpiar = () => { window.removeEventListener('message', onMsg); clearTimeout(t); if (ifr.parentNode) ifr.parentNode.removeChild(ifr); };
    const onMsg = (ev) => {
      const d = ev.data;
      if (!d || d.tipo !== 'pe-mapa-png' || d.mapa !== m.id) return;
      listo = true;
      if (d.ok && d.png) setImgMapaCache(m.id, ficha.cod, { png: d.png, canton: ficha.nombre, ts: Date.now() });
      else if (c.toast) c.toast(`No se pudo traer "${m.nombre}" del atlas${d.error ? ': ' + d.error : ''}`);
      limpiar();
      render();
    };
    window.addEventListener('message', onMsg);
    document.body.appendChild(ifr);
    t = setTimeout(() => {
      if (listo) return;
      if (c.toast) c.toast('El atlas no respondió. ¿Tenés sesión iniciada en atlas.planoexactocr.com?');
      if (boton) boton.disabled = false;
      limpiar();
    }, 25000);
  }
  function mapaImgHTML(m, forPdf) {
    const cache = imgMapaVigente(m);
    if (!cache) return '';
    const pie = `Mapa ${esc(m.numero)} · ${esc(m.nombre)} — generado del atlas de PlanoExactoCR (cantón de ${esc(cache.canton)}).`;
    if (forPdf) return `<div class="dg-pdf-mapaimg"><img src="${cache.png}" alt="${esc(m.nombre)}"><p class="hint">${pie}</p></div>`;
    return `<div class="dg-mapaimg"><img src="${cache.png}" alt="${esc(m.nombre)}"><p class="hint">${pie}</p></div>`;
  }

  async function consultarFuente(f, refrescar) {
    const ficha = fichaVigente();
    if (!ficha) return null;
    const res = await window.PEBase.consultar(f.id, ficha, { refrescar: !!refrescar });
    // Se guarda con la cédula con la que se pidió, no con la que haya en pantalla cuando llegue
    // la respuesta: si en el medio se cambió de cantón, el dato sigue siendo de este.
    setDatosCache(f.id, ficha.cod, res.ok
      ? { ok: true, ts: Date.now(), titulo: res.titulo, columnas: res.columnas, filas: res.filas, resumen: res.resumen, agrupado: res.agrupado, fuente: res.fuente, alcance: res.alcance, canton: ficha.nombre }
      : { ok: false, ts: Date.now(), error: res.error, canton: ficha.nombre });
    return res;
  }

  function celda(col, fila) {
    const v = fila[col.k];
    if (col.dec != null) {
      const n = typeof v === 'number' ? v : parseFloat(v);
      return isFinite(n) ? n.toFixed(col.dec) : '—';
    }
    return v == null || v === '' ? '—' : String(v).trim();
  }

  function tablaDatosHTML(cache, forPdf) {
    const cols = cache.columnas || [];
    if (!cols.length || !(cache.filas || []).length) return '';
    const encabezado = cols.map((c) => `<th${c.der ? ' style="text-align:right"' : ''}>${esc(c.t)}</th>`).join('');
    const cuerpo = cache.filas.map((fila) => '<tr>' + cols.map((c) =>
      `<td${c.der ? ' style="text-align:right"' : ''}>${esc(celda(c, fila))}</td>`).join('') + '</tr>').join('');
    return `<div class="rg-tw"><table class="rg-tbl dg-fte-tbl${forPdf ? ' dg-pdf-tbl' : ''}">
      <thead><tr>${encabezado}</tr></thead><tbody>${cuerpo}</tbody></table></div>`;
  }

  function agrupadoHTML(cache) {
    const g = cache.agrupado;
    if (!g || !(g.filas || []).length) return '';
    const filas = g.filas.map((f) => `<tr><td>${esc(f.k)}</td><td style="text-align:right">${esc(f.n)}</td><td style="text-align:right">${esc(f.suma)}</td></tr>`).join('');
    return `<p class="dg-fte-sub">${esc(g.t || '')}</p>
      <div class="rg-tw"><table class="rg-tbl dg-fte-tbl">
        <thead><tr><th>${esc(g.etiqueta)}</th><th style="text-align:right">Tramos</th><th style="text-align:right">Suma</th></tr></thead>
        <tbody>${filas}</tbody></table></div>`;
  }

  function resumenHTML(cache) {
    if (!(cache.resumen || []).length) return '';
    return `<div class="dg-fte-res">${cache.resumen.map((r) =>
      `<span class="dg-fte-chip"><b>${esc(r.v)}</b> ${esc(r.t)}</span>`).join('')}</div>`;
  }

  /* ── Gráficos de una fuente ───────────────────────────────────────────
     Igual que las tablas y los chips de resumen, un gráfico es declarativo: una fuente trae
     (opcionalmente) "grafico": {tipo, eje_x, eje_y, titulo} en el catálogo compartido
     (fuentes.json), y acá solo se dibuja a partir de cache.filas. No hay nada por entregable:
     agregar un gráfico a un punto es agregar ese campo a su fuente en el catálogo, igual que
     "auto". Se dibuja en SVG simple (rect/text/line, sin filtros ni degradados) para que
     html2canvas lo capture sin sorpresas al exportar el PDF del eje. */
  function parseNumES(v) {
    if (v == null) return NaN;
    if (typeof v === 'number') return v;
    const s = String(v).trim().replace(/[\s ]/g, '').replace(/\./g, '').replace(',', '.').replace('%', '');
    const n = parseFloat(s);
    return isFinite(n) ? n : NaN;
  }
  function graficoBarrasH(filas, spec) {
    // Dos formas de acotar qué filas entran al gráfico: "incluir_etiquetas" (lista blanca —
    // para cuando la fuente mezcla en las mismas filas valores que no se pueden comparar en
    // una sola escala, p. ej. conteos junto con porcentajes) o "excluir_etiqueta" (una fila a
    // sacar, como "Total del cantón" en las tablas por distrito).
    const excl = spec.excluir_etiqueta;
    const incl = spec.incluir_etiquetas;
    const datos = (filas || [])
      .filter((f) => !excl || String(f[spec.eje_x]) !== excl)
      .filter((f) => !incl || incl.indexOf(String(f[spec.eje_x])) >= 0)
      .map((f) => ({ etiqueta: String(f[spec.eje_x] == null ? '' : f[spec.eje_x]), txt: String(f[spec.eje_y] == null ? '' : f[spec.eje_y]), v: parseNumES(f[spec.eje_y]) }))
      .filter((d) => isFinite(d.v));
    if (!datos.length) return '';
    const max = Math.max(...datos.map((d) => d.v), 0.0001);
    const FILA = 20, SUP = 6, INF = 2, ANCHO_ETQ = 110, ANCHO_BAR = 220, DER = 64;
    const anchoTotal = ANCHO_ETQ + ANCHO_BAR + DER;
    const altoTotal = SUP + datos.length * FILA + INF;
    const barras = datos.map((d, i) => {
      const y = SUP + i * FILA;
      const w = Math.max(1.5, (d.v / max) * ANCHO_BAR);
      return `<text x="${ANCHO_ETQ - 5}" y="${y + FILA / 2 + 3.5}" text-anchor="end" font-size="9.5" fill="#334155">${esc(d.etiqueta)}</text>
        <rect x="${ANCHO_ETQ}" y="${y + 2.5}" width="${w.toFixed(1)}" height="${FILA - 7}" rx="1.5" fill="#2563eb"></rect>
        <text x="${(ANCHO_ETQ + w + 5).toFixed(1)}" y="${y + FILA / 2 + 3.5}" font-size="9.5" fill="#1e293b">${esc(d.txt)}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${anchoTotal} ${altoTotal}" width="100%" style="max-width:${anchoTotal}px;display:block" xmlns="http://www.w3.org/2000/svg">${barras}</svg>`;
  }
  function graficoHTML(f, cache) {
    const g = f.grafico;
    if (!g || !cache || !(cache.filas || []).length) return '';
    let svg = '';
    if (g.tipo === 'barras_h') svg = graficoBarrasH(cache.filas, g);
    if (!svg) return '';
    return `<div class="dg-fte-graf">${g.titulo ? `<p class="dg-fte-sub">${esc(g.titulo)}</p>` : ''}${svg}</div>`;
  }

  // Bloque de una fuente dentro del entregable (en pantalla y en el PDF).
  // Fuente de tipo 'enlace': no es una tabla que se consulta y se cachea, es una búsqueda
  // oficial ya armada con el nombre del cantón (SINALEVI, por ejemplo) — la persona la abre
  // y revisa ella misma qué hay, que es justo el objetivo acá: reunir dónde buscar, no
  // fabricar un número. No hace ninguna llamada de red, solo arma el enlace.
  function enlaceFuenteURL(s, nombre) {
    const qs = Object.keys(s.parametros || {}).map((k) => {
      const v = String(s.parametros[k]).replace('{canton}', nombre);
      return encodeURIComponent(k) + '=' + encodeURIComponent(v);
    }).join('&');
    return s.url + (qs ? '?' + qs : '');
  }

  function bloqueFuenteHTML(f, forPdf) {
    const nombre0 = (S().datos || {}).canton || '';
    if (f.servicio && f.servicio.tipo === 'enlace') {
      const cab0 = `<h4><i data-lucide="search" class="ic"></i>${esc(f.titulo)} · ${esc(f.institucion)}</h4>`;
      if (!nombre0) return forPdf ? '' : `<div class="dg-fte">${cab0}<p class="hint">Elegí un cantón en la barra lateral para armar el enlace.</p></div>`;
      const url = enlaceFuenteURL(f.servicio, nombre0);
      if (forPdf) return `<div class="dg-pdf-fte"><p class="dg-pdf-dev-l">${esc(f.titulo)}: ${esc(url)}</p></div>`;
      return `<div class="dg-fte">${cab0}
        <p><a class="btn" href="${esc(url)}" target="_blank" rel="noopener"><i data-lucide="external-link" class="ic"></i>Buscar "${esc(nombre0)}" en ${esc(f.servicio.nombreCorto || f.institucion)}</a></p>
        ${f.alcance ? `<p class="hint dg-fte-alcance"><b>Alcance:</b> ${esc(f.alcance)}</p>` : ''}
      </div>`;
    }

    const ficha = fichaVigente();
    const cod = ficha && ficha.cod;
    const nombre = (S().datos || {}).canton || '';
    const cache = (cod && datosCache(f.id, cod) && datosCache(f.id, cod).canton === ficha.nombre) ? datosCache(f.id, cod) : null;
    const cab = `<h4><i data-lucide="database" class="ic"></i>${esc(f.titulo)} · ${esc(f.institucion)}</h4>`;

    if (!nombre) return forPdf ? '' : `<div class="dg-fte">${cab}<p class="hint">Elegí un cantón en la barra lateral para armar esta tabla.</p></div>`;
    if (f.estado === 'pendiente') return forPdf ? '' : `<div class="dg-fte">${cab}
      <p class="hint">Fuente identificada, pendiente de conectar. ${esc(f.alcance || '')}</p></div>`;
    if (!cache) return forPdf ? '' : `<div class="dg-fte" data-fte="${esc(f.id)}">${cab}
      <p class="hint">Sin consultar todavía para ${esc(nombre)}.${f.estado === 'lento' ? ' Este servicio tarda en responder la primera vez.' : ''}</p>
      <button class="btn" data-fte-cargar="${esc(f.id)}"><i data-lucide="refresh-cw" class="ic"></i>Consultar ${esc(f.institucion)}</button></div>`;
    if (!cache.ok) return forPdf ? '' : `<div class="dg-fte" data-fte="${esc(f.id)}">${cab}
      <p class="hint">No se pudo consultar (${esc(cache.error || 'sin conexión')}). Probá de nuevo, o pegá el dato a mano en el punto del checklist.</p>
      <button class="btn" data-fte-cargar="${esc(f.id)}"><i data-lucide="refresh-cw" class="ic"></i>Reintentar</button></div>`;

    const fecha = new Date(cache.ts).toLocaleDateString('es-CR', { year: 'numeric', month: 'long', day: 'numeric' });
    const alcance = cache.alcance ? `<p class="hint dg-fte-alcance"><b>Alcance:</b> ${esc(cache.alcance)}</p>` : '';
    if (forPdf) {
      return `<div class="dg-pdf-fte">
        <p class="dg-pdf-dev-l">Tabla. ${esc(cache.titulo)} — cantón de ${esc(cache.canton)} (${(cache.filas || []).length} registros)</p>
        ${graficoHTML(f, cache)}
        ${agrupadoHTML(cache)}
        ${tablaDatosHTML(cache, true)}
        <p class="hint" style="margin-top:4px">Fuente: ${esc(cache.fuente)} (consulta por cantón, ${esc(fecha)}).</p>
        ${alcance}
      </div>`;
    }
    return `<div class="dg-fte" data-fte="${esc(f.id)}">
      ${cab}
      ${resumenHTML(cache)}
      ${graficoHTML(f, cache)}
      ${agrupadoHTML(cache)}
      ${tablaDatosHTML(cache, false)}
      <p class="hint dg-fte-fuente">Fuente: ${esc(cache.fuente)}.</p>
      ${alcance}
      <p class="hint">Consultado el ${esc(fecha)}. <button class="btn-link" data-fte-cargar="${esc(f.id)}">Actualizar</button></p>
    </div>`;
  }

  function fuentesHTML(ent, forPdf) {
    const fs = fuentesDeEnt(ent.id);
    if (!fs.length) return '';
    const bloques = fs.map((f) => bloqueFuenteHTML(f, forPdf)).filter(Boolean).join('');
    return bloques;
  }
  // Dato o enlace que la persona ya consiguió para un punto puntual del checklist (no para
  // todo el entregable, como las notas): "2 340 habitantes (Censo 2022)", un link a un PDF
  // interno, etc.
  function dato(entId, i) { return (st().dato[entId] || {})[i] || ''; }
  function setDato(entId, i, v) {
    const d = st();
    if (!d.dato[entId]) d.dato[entId] = {};
    if (v) d.dato[entId][i] = v; else delete d.dato[entId][i];
    guardar();
  }
  function sintesis(ejeId, campo) { return ((st().sintesis[ejeId] || {})[campo]) || ''; }
  function setSintesis(ejeId, campo, v) {
    const d = st(); if (!d.sintesis[ejeId]) d.sintesis[ejeId] = {};
    d.sintesis[ejeId][campo] = v; guardar();
  }
  let saveT = null;
  function guardar() { clearTimeout(saveT); saveT = setTimeout(() => { if (C().save) C().save(); }, 350); empujarNube(); }

  // ---------- avance ----------
  function avanceEje(eje) {
    let total = 0, hechos = 0;
    eje.entregables.forEach((ent) => {
      ent.ck.forEach((_, i) => { total++; if (marcado(ent.id, i)) hechos++; });
    });
    return { total, hechos };
  }
  function dotClase(a) {
    if (!a.total) return 'no';
    if (a.hechos === 0) return 'no';
    if (a.hechos >= a.total) return 'ok';
    return 'ed';
  }
  function avanceEntregable(ent) {
    let total = 0, hechos = 0;
    ent.ck.forEach((_, i) => { total++; if (marcado(ent.id, i)) hechos++; });
    return { total, hechos };
  }

  // ---------- nav lateral ----------
  // Bajo el eje activo se despliega la lista de sus entregables (código: nombre, igual que
  // en su tarjeta dentro del panel principal) para saltar directo a uno sin desplazarse por
  // todo el eje — útil sobre todo en Físico Espacial, que tiene 7 entregables y 30 puntos.
  function renderSide() {
    const side = $('dgSide'); if (!side) return;
    const sel = ejeSel();
    side.innerHTML = EJES.map((e) => {
      const a = avanceEje(e);
      const btn = `<button class="rg-item${e.id === sel ? ' on' : ''}" data-eje="${esc(e.id)}">
        <b><i data-lucide="${esc(e.ic || 'folder')}" class="ic" style="width:15px;height:15px"></i></b>
        <span class="nm"><span>${esc(e.t)}</span>
        <small><span class="rgs ${dotClase(a)}">${a.hechos}/${a.total} conseguido${a.total === 1 ? '' : 's'}</span></small></span>
      </button>`;
      const sub = e.id === sel
        ? `<div class="dg-side-ents">${e.entregables.map((ent) => {
            const ae = avanceEntregable(ent);
            return `<button class="dg-side-ent" data-ir="${esc(ent.id)}" title="${esc(ent.id)}: ${esc(ent.t)}">
              <span class="dg-code">${esc(ent.id)}</span><span>${esc(ent.t)}</span>
              <small class="rgs ${dotClase(ae)}">${ae.hechos}/${ae.total}</small>
            </button>`;
          }).join('')}</div>`
        : '';
      return btn + sub;
    }).join('');
    side.querySelectorAll('[data-eje]').forEach((b) => {
      b.onclick = () => { S().dgSel = b.dataset.eje; guardar(); render(); };
    });
    side.querySelectorAll('[data-ir]').forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        const card = document.querySelector(`.dg-ent[data-ent="${b.dataset.ir}"]`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
  }

  // ---------- panel principal ----------
  // Una fila del grid: el dato que hace falta, la celda donde se pega y la fuente.
  function filaHTML(ent, i, j, r) {
    const val = gCelda(ent.id, i, j);
    const auto = val ? null : autoValor(r.auto);
    const fte = r.fuente || (ent.ck[i] && ent.ck[i].fuente) || '';
    const url = fte ? FUENTES_URL[fte] : null;
    return `<tr class="dg-g-fila${val ? ' lleno' : ''}${r.propio ? ' propio' : ''}" data-ent="${esc(ent.id)}" data-i="${i}" data-j="${j}"
      ${r.propio ? 'title="Trabajo de campo propio del equipo: no hay fuente nacional que lo calcule solo"' : ''}>
      <td class="dg-g-req">${esc(r.t)}</td>
      <td class="dg-g-val">
        <input type="text" class="dg-g-in" data-ent="${esc(ent.id)}" data-i="${i}" data-j="${j}"
          value="${esc(val)}" placeholder="…">
        ${auto ? `<button type="button" class="dg-g-auto" data-ent="${esc(ent.id)}" data-i="${i}" data-j="${j}"
            data-v="${esc(auto.v)}" title="Lo tenemos en la base nacional: ${esc(auto.t)}">
            <i data-lucide="database" class="ic"></i>${esc(auto.v)}</button>` : ''}
      </td>
      <td class="dg-g-fte">${url
        ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(fte)}</a>`
        : esc(fte || '—')}</td>
    </tr>`;
  }
  /* Las láminas del atlas que ilustran el sub-tema, como enlaces que lo abren ya centrado
     en el cantón elegido. Es el mismo dato que alimenta el informe: el mapa 6.21 del atlas,
     por ejemplo, es el que acompaña al DAE-006 de circulación y transporte. */
  function mapasHTML(ent, i) {
    const ms = mapasDeItem(ent, i);
    if (!ms.length) return '';
    const etiquetas = ms.map((m) => {
      const tiene = !!imgMapaVigente(m);
      return `<span class="dg-mapa-wrap">
        <a class="dg-mapa-tag${m.estado === 'parcial' || m.estado === 'pendiente' ? ' media' : ''}"
          href="${esc(enlaceAtlas(m))}" target="_blank" rel="noopener"
          title="${esc(m.descripcion || m.nombre)}${m.estado && m.estado !== 'disponible' ? ' · en el atlas está ' + esc(m.estado) : ''}">
          <b>${esc(m.numero)}</b>${esc(m.nombre)}</a>
        <button type="button" class="dg-mapa-cap" data-mapa-cap="${esc(m.id)}"
          title="${tiene ? 'Volver a traer la imagen de este mapa para el PDF' : 'Traer este mapa del atlas como imagen para el PDF'}">
          <i data-lucide="${tiene ? 'refresh-cw' : 'image-down'}" class="ic"></i>${tiene ? '' : 'Imagen para el PDF'}</button>
      </span>`;
    }).join('');
    const imgs = ms.map((m) => mapaImgHTML(m, false)).join('');
    return `<div class="dg-g-mapas"><span class="dg-g-mapas-t"><i data-lucide="map" class="ic"></i>Mapas del atlas</span>${etiquetas}</div>${imgs}`;
  }

  // El grid de un entregable: una franja por sub-tema numerado y debajo sus filas.
  function gridHTML(ent) {
    const bloques = ent.ck.map((item, i) => {
      const reqs = requisitos(ent, i);
      const on = marcado(ent.id, i);
      const n = llenas(ent, i);
      const cab = `<tr class="dg-g-sub${on ? ' on' : ''}" data-sub="${esc(ent.id)}|${i}">
        <td colspan="3">
          <label class="dg-g-sublbl">
            <input type="checkbox" class="dg-g-ck" data-ent="${esc(ent.id)}" data-i="${i}"${on ? ' checked' : ''}>
            <span class="dg-sub-n">${esc(numItem(ent, i))}</span>
            <span class="dg-sub-txt">${esc(item.t)}</span>
          </label>
          <span class="dg-g-cont${reqs.length && n === reqs.length ? ' full' : ''}">${n}/${reqs.length || '—'}</span>
        ${mapasHTML(ent, i)}
        </td></tr>`;
      const filas = reqs.length
        ? reqs.map((r, j) => filaHTML(ent, i, j, r)).join('')
        : `<tr class="dg-g-fila"><td colspan="3" class="hint">Sin lista de datos definida para este punto.</td></tr>`;
      return cab + filas;
    }).join('');
    return `<table class="dg-grid">
      <thead><tr><th>Información requerida</th><th>Dato o hallazgo</th><th>Fuente</th></tr></thead>
      <tbody>${bloques}</tbody></table>`;
  }
  function entregableHTML(eje, ent) {
    const rutasHTML = fuentesHTML(ent, false);
    return `<div class="dg-ent" data-ent="${esc(ent.id)}">
      <div class="dg-ent-h"><span class="dg-code">${esc(ent.id)}</span><h3>${esc(ent.t)}</h3></div>
      <p class="dg-desc">${esc(ent.desc)}</p>
      <p class="dg-fund"><i data-lucide="scale" class="ic"></i>${esc(ent.fundamento)}</p>
      ${gridHTML(ent)}
      ${rutasHTML}
      <label class="dg-notas-l">Notas y hallazgos de este entregable
        <textarea class="dg-notas" data-ent="${esc(ent.id)}" rows="2"
          placeholder="Lo que ya se sabe o se encontró para este entregable…">${esc(nota(ent.id))}</textarea>
      </label>
      <div class="dg-dev">
        <h4><i data-lucide="file-text" class="ic"></i>Desarrollo técnico</h4>
        <label class="dg-notas-l">Información base y cartográfica
          <textarea class="dg-dev-f" data-ent="${esc(ent.id)}" data-campo="base" rows="5"
            placeholder="Qué fuentes y capas cartográficas responden a este entregable, por subtema…">${esc(desarrollo(ent, 'base'))}</textarea>
        </label>
        <label class="dg-notas-l">Análisis para el ordenamiento territorial
          <textarea class="dg-dev-f" data-ent="${esc(ent.id)}" data-campo="analisis" rows="5"
            placeholder="Qué implica esta información para la propuesta del plan regulador…">${esc(desarrollo(ent, 'analisis'))}</textarea>
        </label>
      </div>
    </div>`;
  }
  function sintesisHTML(eje) {
    const campos = SINTESIS_CAMPOS.map((cp) => `<label class="dg-sint-l">${esc(cp.t)}
      <span class="hint">${esc(cp.hint)}</span>
      <textarea class="dg-sint" data-campo="${esc(cp.id)}" rows="3">${esc(sintesis(eje.id, cp.id))}</textarea>
    </label>`).join('');
    return `<div class="dg-sint-wrap">
      <h3><i data-lucide="list-checks" class="ic"></i>Síntesis del eje</h3>
      <p class="hint">Los hallazgos de este eje, clasificados como los pide el MAPRIOT, para alimentar luego el Análisis Integral del Diagnóstico Territorial.</p>
      <div class="dg-sint-grid">${campos}</div>
    </div>`;
  }
  // Actualiza solo la barra y el texto de avance del encabezado, sin repintar todo el panel
  // (repintar de más perdería el foco si la persona está marcando varias casillas seguidas).
  function actualizarProgreso(eje) {
    const main = $('dgMain'); if (!main) return;
    const a = avanceEje(eje);
    const pct = a.total ? Math.round((a.hechos / a.total) * 100) : 0;
    const bar = main.querySelector('.dg-prog .rg-prog-bar>span');
    const txt = main.querySelector('.dg-prog-txt');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = `${a.hechos} de ${a.total} conseguido${a.total === 1 ? '' : 's'} (${pct} %)`;
  }
  function render() {
    const eje = EJE_BY[ejeSel()] || EJES[0];
    renderSide();
    const main = $('dgMain'); if (!main || !eje) return;
    const a = avanceEje(eje);
    const pct = a.total ? Math.round((a.hechos / a.total) * 100) : 0;
    main.innerHTML = `<header class="rg-head">
        <div class="ey">Diagnóstico Territorial · Etapa 4 del MAPRIOT</div>
        <h2>${esc(eje.t)}</h2>
        <p class="hint">${esc(eje.resumen)}</p>
        <div class="rg-leg"><i>${esc(eje.fundamento)}</i></div>
        <div class="dg-fuentes">${eje.fuentes.map((f) => `<span class="chip">${esc(f)}</span>`).join('')}</div>
        <div class="dg-prog"><div class="rg-prog-bar"><span style="width:${pct}%"></span></div>
          <span class="dg-prog-txt">${a.hechos} de ${a.total} conseguido${a.total === 1 ? '' : 's'} (${pct} %)</span></div>
      </header>
      <div class="rg-body">
        ${eje.entregables.map((ent) => entregableHTML(eje, ent)).join('')}
        ${sintesisHTML(eje)}
      </div>`;
    main.querySelectorAll('input.dg-g-ck').forEach((cb) => {
      cb.onchange = () => {
        marcar(cb.dataset.ent, +cb.dataset.i, cb.checked);
        cb.closest('.dg-g-sub').classList.toggle('on', cb.checked);
        actualizarProgreso(eje);
        renderSide();
      };
    });
    // Cada celda del grid se guarda sola mientras se escribe.
    main.querySelectorAll('.dg-g-in').forEach((inp) => {
      let t = null;
      inp.oninput = () => {
        const fila = inp.closest('.dg-g-fila');
        fila.classList.toggle('lleno', !!inp.value);
        const auto = fila.querySelector('.dg-g-auto');
        if (auto) auto.hidden = !!inp.value;
        clearTimeout(t);
        t = setTimeout(() => {
          setGCelda(inp.dataset.ent, +inp.dataset.i, +inp.dataset.j, inp.value);
          const ent = eje.entregables.find((x) => x.id === inp.dataset.ent);
          const cont = fila.closest('tbody').querySelector(`.dg-g-sub[data-sub="${inp.dataset.ent}|${inp.dataset.i}"] .dg-g-cont`);
          if (ent && cont) {
            const reqs = requisitos(ent, +inp.dataset.i), n = llenas(ent, +inp.dataset.i);
            cont.textContent = `${n}/${reqs.length || '—'}`;
            cont.classList.toggle('full', reqs.length && n === reqs.length);
          }
        }, 250);
      };
    });
    // "Lo tenemos en la base nacional": pasa el valor a la celda de un clic.
    main.querySelectorAll('.dg-g-auto').forEach((b) => {
      b.onclick = () => {
        const inp = b.closest('.dg-g-val').querySelector('.dg-g-in');
        inp.value = b.dataset.v;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      };
    });
    main.querySelectorAll('textarea.dg-notas').forEach((t) => {
      t.oninput = () => setNota(t.dataset.ent, t.value);
    });
    main.querySelectorAll('textarea.dg-dev-f').forEach((t) => {
      t.oninput = () => setDesarrollo(t.dataset.ent, t.dataset.campo, t.value);
    });
    main.querySelectorAll('textarea.dg-sint').forEach((t) => {
      t.oninput = () => setSintesis(eje.id, t.dataset.campo, t.value);
    });
    main.querySelectorAll('[data-fte-cargar]').forEach((b) => {
      b.onclick = async () => {
        const id = b.dataset.fteCargar;
        b.disabled = true;
        b.innerHTML = C().ic('loader-circle') + 'Consultando…';
        if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
        const f = (catalogoPorEnt ? Object.values(catalogoPorEnt).flat() : []).find((x) => x.id === id);
        if (f) await consultarFuente(f, true);
        render();
      };
    });
    main.querySelectorAll('[data-mapa-cap]').forEach((b) => {
      b.onclick = () => {
        const m = (catalogoMapas || []).find((x) => x.id === b.dataset.mapaCap);
        if (m) capturarMapa(m, b);
      };
    });
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();

    /* Las fuentes del eje visible se consultan solas la primera vez, sin que la persona tenga
       que apretar un botón — salvo las marcadas como lentas, que esperan a que las pida, para
       no dejar el panel esperando medio minuto. Si ya hay algo guardado (haya salido bien o
       mal), no se repite: para eso está el botón "Actualizar". */
    const fichaAntes = fichaVigente();
    const eraPrimera = !catalogoPorEnt || !fichaAntes;
    prepararBase().then((listo) => {
      if (!listo) return;
      // La primera vez el catálogo llega después de pintar, así que hay que volver a pintar
      // para que aparezcan los bloques de fuentes de este eje.
      // La primera vez vuelve a pintar y deja que ese segundo pintado dispare las consultas,
      // para no pedir dos veces lo mismo.
      if (eraPrimera) { if (ejeSel() === eje.id) render(); return; }
      const ficha = fichaVigente();
      if (!ficha) return;
      const pendientes = [];
      eje.entregables.forEach((ent) => {
        fuentesDeEnt(ent.id).forEach((f) => {
          if (f.estado === 'pendiente' || f.estado === 'lento') return;
          if (datosCache(f.id, ficha.cod)) return;
          pendientes.push(f);
        });
      });
      if (!pendientes.length) return;
      Promise.all(pendientes.map((f) => consultarFuente(f, false)))
        .then(() => { if (ejeSel() === eje.id) render(); });
    });
  }

  // ---------- PDF ----------
  const ESCUDOS_API = '/api/escudos';
  const ESCUDO_CACHE = {};
  async function fetchEscudo(canton) {
    if (!canton) return null;
    if (canton in ESCUDO_CACHE) return ESCUDO_CACHE[canton];
    let img = null;
    try {
      const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 8000);
      const r = await fetch(ESCUDOS_API + '?canton=' + encodeURIComponent(canton), { signal: ctrl.signal });
      clearTimeout(t);
      if (r.ok) { const j = await r.json(); img = j.imagen || null; }
    } catch (e) { img = null; }
    ESCUDO_CACHE[canton] = img;
    return img;
  }
  function fechaLarga() {
    const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const d = new Date();
    return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
  }
  const PE_LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 322.39 256.00"><g transform="translate(161.195,128.000) scale(2.38589) translate(-0.000,-0.000)"><path d="M0.000,41.913 L55.826,14.000 L43.503,7.839 L35.677,11.752 L40.174,14.000 L0.000,34.087 L-40.174,14.000 L-35.677,11.752 L-43.503,7.839 L-55.826,14.000 Z" fill="#073B32"/><path d="M0.000,27.913 L55.826,0.000 L43.503,-6.161 L35.677,-2.248 L40.174,0.000 L0.000,20.087 L-40.174,0.000 L-35.677,-2.248 L-43.503,-6.161 L-55.826,0.000 Z" fill="#159B75"/><path d="M-55.826,-14.000 L0.000,13.913 L55.826,-14.000 L0.000,-41.913 Z M40.174,-14.000 L0.000,6.087 L-40.174,-14.000 L0.000,-34.087 Z" fill="#073B32"/></g></svg>';
  function buildCoverHTML(s, eje, escudoImg) {
    const canton = s.datos.canton || '', prov = (C().provOf && C().provOf(canton)) || '';
    const escudo = escudoImg
      ? `<div class="rg-cover-escudo"><img src="${escudoImg}" alt=""></div>`
      : `<div class="rg-cover-escudo ph">Escudo</div>`;
    return `<div class="rg-cover">
      <div class="rg-cover-top"></div>
      <div class="rg-cover-body">
        ${escudo}
        <div class="rg-cover-muni">Municipalidad${canton ? ' de ' + esc(canton) : ''}</div>
        <div class="rg-cover-prov">${canton ? `Cantón de ${esc(canton)}${prov ? ', ' + esc(prov) : ''} · Costa Rica` : 'Costa Rica'}</div>
        <div class="rg-cover-div"></div>
        <div class="rg-cover-eyebrow">Diagnóstico Territorial · Etapa 4 del MAPRIOT</div>
        <div class="rg-cover-title"><small>${esc(eje.t)}</small>Diagnóstico Territorial</div>
        <div class="rg-cover-sub">${esc(eje.resumen)}</div>
      </div>
      <div class="rg-cover-foot">
        <div class="rg-cover-date">Documento generado el ${fechaLarga()}</div>
        <div class="rg-cover-brand">${PE_LOGO_SVG}PlanoExactoCR</div>
      </div>
    </div>`;
  }
  function entregablePdfHTML(ent, ci) {
    // En el PDF el grid sale como tabla: cada sub-tema con sus datos y lo que ya se consolidó.
    const items = ent.ck.map((item, i) => {
      const reqs = requisitos(ent, i);
      const legacy = dato(ent.id, i);
      // Los mapas de este sub-tema que ya se trajeron del atlas salen como imagen; los que
      // todavía no, salen como el enlace de siempre (en texto, porque el PDF no tiene enlaces).
      const todosMapas = mapasDeItem(ent, i);
      const conImg = todosMapas.filter((m) => imgMapaVigente(m));
      const sinImg = todosMapas.filter((m) => !conImg.includes(m));
      const cab = `<tr class="dg-pdf-sub"><td colspan="3">
        <b>${esc(numItem(ent, i))}</b> ${esc(item.t)}${marcado(ent.id, i) ? ' ✓' : ''}${legacy ? ` · ${esc(legacy)}` : ''}${
          sinImg.length ? `<span class="dg-pdf-mapas">Mapas del atlas: ${
            sinImg.map((m) => esc(m.numero + ' ' + m.nombre)).join(' · ')}</span>` : ''}</td></tr>`;
      const mapasImgHTML = conImg.map((m) => mapaImgHTML(m, true)).join('');
      const filas = reqs.length
        ? reqs.map((r, j) => {
            const v = gCelda(ent.id, i, j);
            return `<tr><td>${esc(r.t)}</td><td>${v ? esc(v) : '<span class="rna">Por conseguir</span>'}</td>
              <td>${esc(r.fuente || item.fuente || '—')}</td></tr>`;
          }).join('')
        : '';
      return cab + (mapasImgHTML ? `<tr><td colspan="3">${mapasImgHTML}</td></tr>` : '') + filas;
    }).join('');
    const gridPdf = `<div class="rg-tw"><table class="rg-tbl dg-pdf-grid">
      <thead><tr><th>Información requerida</th><th>Dato o hallazgo</th><th>Fuente</th></tr></thead>
      <tbody>${items}</tbody></table></div>`;
    const notaHTML = nota(ent.id) ? `<p class="rg-p dg-pdf-nota">${esc(nota(ent.id)).replace(/\n/g, '<br>')}</p>` : '';
    const rutasHTML = fuentesHTML(ent, true);
    const base = desarrollo(ent, 'base'), analisis = desarrollo(ent, 'analisis');
    const devHTML = (base || analisis) ? `<div class="dg-pdf-dev">
      <div class="rg-cap"><span>Desarrollo técnico</span>${esc(ent.t)}</div>
      ${base ? `<p class="dg-pdf-dev-l">Información base y cartográfica</p><p class="rg-p">${esc(base).replace(/\n/g, '<br>')}</p>` : ''}
      ${analisis ? `<p class="dg-pdf-dev-l">Análisis para el ordenamiento territorial</p><p class="rg-p">${esc(analisis).replace(/\n/g, '<br>')}</p>` : ''}
    </div>` : '';
    return `<div class="dg-pdf-ent" data-ent="${esc(ent.id)}" data-ci="${ci}">
      <div class="dg-pdf-cap">Capítulo ${numCap(ci)}</div>
      <div class="rg-art"><span class="dg-code">${esc(ent.id)}</span>${esc(ent.t)}</div>
      <p class="rg-p">${esc(ent.desc)}</p>
      <p class="dg-pdf-fund">${esc(ent.fundamento)}</p>
      ${gridPdf}
      ${notaHTML}
      ${rutasHTML}
      ${devHTML}
    </div>`;
  }
  function sintesisPdfHTML(eje) {
    const filas = SINTESIS_CAMPOS.map((cp) => `<tr><td class="rh">${esc(cp.t)}</td>
      <td style="text-align:left">${esc(sintesis(eje.id, cp.id)).replace(/\n/g, '<br>') || '<span class="rna">Sin completar</span>'}</td></tr>`).join('');
    return `<div class="dg-pdf-sint" data-sint="1">
      <div class="rg-cap"><span>Resultados</span>Síntesis del eje</div>
      <div class="rg-tw"><table class="rg-tbl"><tbody>${filas}</tbody></table></div>
    </div>`;
  }
  // Índice del eje: un renglón por DAE (capítulo) más la síntesis final. La página de cada
  // uno se completa después, cuando ya se dibujó el cuerpo y se sabe en qué página real cayó
  // —el mismo truco de motor.js (ver buildIndexHTML/downloadPdf ahí)—, nunca una previsión.
  function buildIndexHTML(eje) {
    const filas = eje.entregables.map((ent, ci) =>
      `<div class="rg-idx-row" data-pg="${esc(ent.id)}"><span class="rg-idx-n">${numCap(ci)}</span>` +
      `<span class="rg-idx-t">${esc(ent.id)} · ${esc(ent.t)}</span><span class="rg-idx-pg"></span></div>`
    ).join('');
    const sint = `<div class="rg-idx-row" data-pg="sint"><span class="rg-idx-n">—</span>` +
      `<span class="rg-idx-t">Resultados · Síntesis del eje</span><span class="rg-idx-pg"></span></div>`;
    return `<div class="rg-idx-head"><h2>Índice</h2><p class="hint">Contenido de este eje del diagnóstico.</p></div>${filas}${sint}`;
  }
  let hyphenateEs = null;
  function hyph(html) {
    try {
      if (!hyphenateEs) {
        if (!(window.createHyphenator && window.hyphenationPatternsEs)) return html;
        hyphenateEs = window.createHyphenator(window.hyphenationPatternsEs, { html: true });
      }
      return hyphenateEs(html);
    } catch (e) { return html; }
  }
  // breakBefore(el), si se pasa, fuerza un grupo (página) nuevo justo antes de ese elemento
  // aunque todavía quepa en la página actual —así cada DAE/capítulo arranca su propia página,
  // igual que hace motor.js con sus capítulos—, y de paso deja que cada uno quede en una sola
  // página-grupo para anotarle su número de página real (ver downloadEjePdf).
  function groupByHeight(children, pageHpxCSS, breakBefore) {
    const pages = [[]]; let pageStart = 0;
    children.forEach((el) => {
      const top = el.offsetTop, bottom = top + el.offsetHeight;
      const forzar = breakBefore && breakBefore(el) && pages[pages.length - 1].length;
      if (forzar || (pages[pages.length - 1].length && (bottom - pageStart) > pageHpxCSS)) { pages.push([]); pageStart = top; }
      pages[pages.length - 1].push(el);
    });
    return pages;
  }

  const FRASES = [
    'Repasando el checklist de cada entregable',
    'Acomodando los ejes en orden del MAPRIOT',
    'Midiendo los márgenes a tamaño carta',
    'Cuadrando el texto justificado',
    'Dejando respirar los encabezados'
  ];
  function avisoProgreso(subtitulo) {
    const wrap = document.createElement('div');
    wrap.className = 'modal show rg-prog';
    wrap.innerHTML = `<div class="dlg">
      <header><i data-lucide="file-text" class="ic" style="width:22px;height:22px"></i>
        <div><h2>Armando el documento</h2>
        <div class="rg-prog-sub">${esc(subtitulo)}</div></div></header>
      <div class="bd">
        <div class="rg-prog-bar"><span></span></div>
        <p class="rg-prog-paso" role="status">Alistando…</p>
        <p class="rg-prog-frase"></p>
      </div>
      <footer><span class="rg-prog-pct">0 %</span>
        <button class="btn" data-cancelar>Cancelar</button></footer>
    </div>`;
    document.body.appendChild(wrap);
    let cancelado = false;
    wrap.querySelector('[data-cancelar]').onclick = () => { cancelado = true; wrap.querySelector('.rg-prog-paso').textContent = 'Cancelando…'; };
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
    const bar = wrap.querySelector('.rg-prog-bar>span');
    const paso = wrap.querySelector('.rg-prog-paso');
    const frase = wrap.querySelector('.rg-prog-frase');
    const pct = wrap.querySelector('.rg-prog-pct');
    return {
      get cancelado() { return cancelado; },
      async paso(texto, p, f) {
        paso.textContent = texto;
        if (f != null) { frase.textContent = f; frase.style.animation = 'none'; void frase.offsetWidth; frase.style.animation = ''; }
        const v = Math.max(0, Math.min(100, Math.round(p)));
        bar.style.width = v + '%'; pct.textContent = v + ' %';
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      },
      cerrar() { wrap.remove(); }
    };
  }

  async function downloadEjePdf() {
    const s = S(), c = C();
    const eje = EJE_BY[ejeSel()]; if (!eje) return;
    if (!(window.jspdf && window.jspdf.jsPDF) || !window.html2canvas) { c.toast('No se pudo cargar el generador de PDF'); return; }
    const btn = $('dgPdf'); const prevHTML = btn.innerHTML; btn.disabled = true; btn.innerHTML = c.ic('loader-circle') + 'Generando…';
    const SCALE = 2, CSSW = 740;
    const pageW = 215.9, pageH = 279.4, margin = 12;
    const contentWmm = pageW - margin * 2;
    const pxPerMM = (CSSW * SCALE) / contentWmm;
    const pageHpxCSS = (pageH - margin * 2) * (CSSW / contentWmm);
    const pageHpxPlan = pageHpxCSS - 18; // mismo colchón que usa reglamentos, misma razón
    const root = document.documentElement, prevTheme = root.getAttribute('data-theme');
    root.setAttribute('data-theme', 'light');
    const mkHost = () => {
      const h = document.createElement('div');
      h.className = 'rg-doc rg-pdf-render';
      h.style.cssText = `position:fixed;left:-99999px;top:0;width:${CSSW}px;background:#fff;padding:0;`;
      return h;
    };
    const renderHosts = [];
    const renderPage = async (el) => {
      document.body.appendChild(el); renderHosts.push(el);
      return window.html2canvas(el, { scale: SCALE, backgroundColor: '#ffffff', useCORS: true });
    };
    const addCanvas = (doc, canvas, isFirst) => {
      const pageHpxScaled = Math.round(pageHpxCSS * SCALE);
      let y = 0, first = isFirst;
      do {
        const sliceH = Math.min(pageHpxScaled, canvas.height - y);
        const pc = document.createElement('canvas'); pc.width = canvas.width; pc.height = sliceH;
        pc.getContext('2d').drawImage(canvas, 0, y, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
        const img = pc.toDataURL('image/jpeg', 0.93);
        if (!first) doc.addPage(); first = false;
        doc.addImage(img, 'JPEG', margin, margin, contentWmm, sliceH / pxPerMM);
        y += sliceH;
      } while (y < canvas.height);
    };
    const av = avisoProgreso(`Diagnóstico Territorial · ${eje.t}`);
    try {
      // Antes de armar nada: asegurar que las tablas nacionales sean las del cantón elegido
      // AHORA (y no las de uno consultado antes), consultando las que falten.
      await av.paso('Reuniendo los datos nacionales del cantón…', 4, FRASES[0]);
      if (await prepararBase() && fichaVigente()) {
        const faltan = [];
        eje.entregables.forEach((ent) => fuentesDeEnt(ent.id).forEach((f) => {
          if (f.estado === 'pendiente' || f.estado === 'lento') return; // las lentas solo salen si ya se pidieron
          const ca = datosCache(f.id, fichaVigente().cod);
          if (!ca || ca.canton !== fichaVigente().nombre || !ca.ok) faltan.push(f);
        }));
        await Promise.all(faltan.map((f) => consultarFuente(f, false).catch(() => null)));
      }
      await av.paso('Buscando el escudo de la municipalidad…', 8, FRASES[0]);
      const escudoImg = await fetchEscudo(s.datos.canton);
      const coverHost = mkHost();
      coverHost.style.height = pageHpxCSS + 'px';
      coverHost.innerHTML = hyph(buildCoverHTML(s, eje, escudoImg));
      // El encabezado (cantón + eje) ya no abre el cuerpo: pasa a la página del índice, igual
      // que en motor.js, así el cuerpo empieza limpio con el primer DAE y la página 1 de cada
      // capítulo coincide con el primer grupo que le toca.
      const head = `<header class="rg-head"><div class="ey">Diagnóstico Territorial · ${esc(s.datos.canton || '')}</div><h2>${esc(eje.t)}</h2><p class="hint">${esc(eje.resumen)}</p></header>`;
      const body = eje.entregables.map(entregablePdfHTML).join('') + sintesisPdfHTML(eje);
      const host = mkHost();
      host.innerHTML = hyph(body);
      const idxHost = mkHost();
      idxHost.innerHTML = hyph(head) + buildIndexHTML(eje);
      // Tienen que estar en el documento ANTES de medir: offsetTop/offsetHeight salen todos en
      // 0 en un elemento fuera del árbol de layout, y entonces groupByHeight metería todo el
      // eje en un solo grupo (el recorte genérico de addCanvas lo partiría igual, pero a ciegas,
      // dejando páginas casi en blanco en vez de cortar entre entregables).
      document.body.appendChild(host); renderHosts.push(host);
      document.body.appendChild(idxHost); renderHosts.push(idxHost);
      if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
      await av.paso('Midiendo dónde cae cada corte de página…', 20, FRASES[2]);
      await new Promise((r) => setTimeout(r, 60));
      // Cada DAE (y la síntesis) fuerza su propia página: así el índice puede apuntar a una
      // página real y no a una previsión, y el documento queda más ordenado por capítulos.
      const pages = groupByHeight(Array.from(host.children), pageHpxPlan,
        (el) => el.classList.contains('dg-pdf-ent') || el.classList.contains('dg-pdf-sint'));
      const idxPages = groupByHeight(Array.from(idxHost.children), pageHpxPlan).filter((p) => p.length);
      const IDX = idxPages.length || 1;
      const {jsPDF} = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'letter', orientation: 'portrait' });
      await av.paso('Dibujando la portada…', 15, 'Sellando la portada con el escudo');
      const coverCanvas = await renderPage(coverHost);
      addCanvas(doc, coverCanvas, true);
      // El cuerpo se dibuja primero (el índice va al final y luego se trae al frente) para que
      // cada capítulo quede numerado con la página real que le tocó, no con una prevista —
      // mismo truco que usa motor.js con sus capítulos de reglamento.
      const paginaDe = {};
      for (let gi = 0; gi < pages.length; gi++) {
        if (av.cancelado) { c.toast('Generación cancelada'); return; }
        await av.paso(`Dibujando la página ${doc.getNumberOfPages() + 1}…`, 25 + 55 * (gi / pages.length), FRASES[gi % FRASES.length]);
        const pageHost = mkHost();
        pages[gi].forEach((el) => pageHost.appendChild(el.cloneNode(true)));
        const canvas = await renderPage(pageHost);
        addCanvas(doc, canvas, false);
        const primero = pages[gi][0];
        if (primero && primero.dataset && primero.dataset.ent) paginaDe[primero.dataset.ent] = doc.getNumberOfPages() - (Math.ceil(canvas.height / Math.round(pageHpxCSS * SCALE)) - 1);
        if (primero && primero.dataset && primero.dataset.sint) paginaDe.sint = doc.getNumberOfPages() - (Math.ceil(canvas.height / Math.round(pageHpxCSS * SCALE)) - 1);
      }
      // Ahora sí se conoce la página real de cada DAE: se completa el índice con su número,
      // sumando las páginas que el propio índice va a ocupar por delante.
      idxHost.querySelectorAll('.rg-idx-row[data-pg]').forEach((row) => {
        const n = paginaDe[row.dataset.pg];
        row.querySelector('.rg-idx-pg').textContent = n != null ? 'pág. ' + (n + IDX) : '';
      });
      await av.paso('Dibujando el índice…', 85, 'Numerando los capítulos');
      for (let gi = 0; gi < idxPages.length; gi++) {
        if (av.cancelado) { c.toast('Generación cancelada'); return; }
        const pageHost = mkHost();
        idxPages[gi].forEach((el) => pageHost.appendChild(el.cloneNode(true)));
        const canvas = await renderPage(pageHost);
        addCanvas(doc, canvas, false);
      }
      // El índice quedó al final; se trae al frente, justo después de la portada, moviendo
      // siempre la última página a la posición 2 (jsPDF reubica la página entera).
      for (let k = 0; k < IDX; k++) doc.movePage(doc.getNumberOfPages(), 2);
      doc.setPage(doc.getNumberOfPages());
      await av.paso('Cerrando el documento…', 97, 'Listo para firmar');
      const name = `PR_${(s.datos.canton || 'canton').replace(/[^\wÁÉÍÓÚÑáéíóúñ]+/g, '_')}_-_Diagnostico_${eje.id}.pdf`;
      const paginas = doc.getNumberOfPages();
      doc.save(name);
      await av.paso(`${paginas} páginas listas`, 100, '');
      c.toast(`PDF descargado · ${paginas} páginas`);
    } catch (e) { c.toast('No se pudo generar el PDF'); }
    finally {
      av.cerrar();
      renderHosts.forEach((h) => h.remove());
      if (prevTheme == null) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', prevTheme);
      btn.disabled = false; btn.innerHTML = prevHTML; if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
    }
  }

  // ---------- inicio ----------
  let bound = false;
  function bindOnce() {
    if (bound) return; bound = true;
    $('dgPdf').onclick = downloadEjePdf;
  }
  window.DIAG = { render() { bindOnce(); cargarNube(); render(); } };
})();
