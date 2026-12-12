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
   endpoint /api/escudos que usan los reglamentos) y luego los entregables de ese eje con su
   checklist y notas, más la síntesis al final. No lleva índice ni subportadas por capítulo
   —un eje es un documento corto—, así que el armado es más simple que el de motor.js.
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
  // st() devuelve el sub-estado propio de Diagnóstico (S().diag); la selección de eje
  // (S().dgSel) es aparte, porque es cuál eje se está viendo, no avance ni contenido.
  function st() {
    const s = S();
    if (!s.diag || typeof s.diag !== 'object') s.diag = {};
    if (!s.diag.ck) s.diag.ck = {};
    if (!s.diag.notas) s.diag.notas = {};
    if (!s.diag.sintesis) s.diag.sintesis = {};
    if (!s.diag.dato) s.diag.dato = {};
    if (!s.diag.desarrollo) s.diag.desarrollo = {};
    if (!s.diag.fuentes) s.diag.fuentes = {};
    if (!s.diag.abierto) s.diag.abierto = {};
    delete s.diag.rutasBus;   // quedó de cuando las rutas de bus estaban programadas aparte
    return s.diag;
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
  // Qué está desplegado (un sub-ítem "DAE-001.1" o la sección "DAE-001:dev"). Por defecto todo
  // está plegado: la estructura se ve completa y cada punto se abre cuando hay algo que mostrar.
  function abierto(clave) { return !!st().abierto[clave]; }
  function setAbierto(clave, v) { if (v) st().abierto[clave] = true; else delete st().abierto[clave]; guardar(); }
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
  let catalogoPorEnt = null;   // entregable → todas las fuentes que lo alimentan (se pide una sola vez)
  let catalogoPorItem = null;  // 'DAE-006.2' → fuentes de ese punto; las que citan solo 'DAE-006' quedan en catalogoPorEnt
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
        catalogoPorEnt = {}; catalogoPorItem = {};
        fuentes.forEach((f) => {
          (f.dae || []).forEach((ref) => {
            const ent = ref.split('.')[0];
            if (!catalogoPorEnt[ent]) catalogoPorEnt[ent] = [];
            if (!catalogoPorEnt[ent].some((x) => x.id === f.id)) catalogoPorEnt[ent].push(f);
            if (ref.includes('.')) {
              if (!catalogoPorItem[ref]) catalogoPorItem[ref] = [];
              if (!catalogoPorItem[ref].some((x) => x.id === f.id)) catalogoPorItem[ref].push(f);
            }
          });
        });
      } catch (e) { catalogoPorEnt = {}; catalogoPorItem = {}; }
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
  // Número de un sub-ítem: DAE-001, tercer punto → '001.3'
  function numItem(ent, i) { return ent.id.replace(/^DAE-/, '') + '.' + (i + 1); }
  function fuentesDeItem(ent, i) { return (catalogoPorItem && catalogoPorItem[ent.id + '.' + (i + 1)]) || []; }
  function fuentesSueltas(ent) {
    return fuentesDeEnt(ent.id).filter((f) => !(f.dae || []).some((r) => r.startsWith(ent.id + '.')));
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

  // Bloque de una fuente dentro del entregable (en pantalla y en el PDF).
  function bloqueFuenteHTML(f, forPdf) {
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
        ${agrupadoHTML(cache)}
        ${tablaDatosHTML(cache, true)}
        <p class="hint" style="margin-top:4px">Fuente: ${esc(cache.fuente)} (consulta por cantón, ${esc(fecha)}).</p>
        ${alcance}
      </div>`;
    }
    return `<div class="dg-fte" data-fte="${esc(f.id)}">
      ${cab}
      ${resumenHTML(cache)}
      ${agrupadoHTML(cache)}
      ${tablaDatosHTML(cache, false)}
      <p class="hint dg-fte-fuente">Fuente: ${esc(cache.fuente)}.</p>
      ${alcance}
      <p class="hint">Consultado el ${esc(fecha)}. <button class="btn-link" data-fte-cargar="${esc(f.id)}">Actualizar</button></p>
    </div>`;
  }

  function fuentesHTML(fs, forPdf) {
    return (fs || []).map((f) => bloqueFuenteHTML(f, forPdf)).filter(Boolean).join('');
  }
  // ¿Alguna de estas fuentes ya tiene su tabla armada para el cantón elegido?
  function tablaArmada(fs) {
    const ficha = fichaVigente(); if (!ficha) return false;
    return (fs || []).some((f) => { const c = datosCache(f.id, ficha.cod); return c && c.ok && c.canton === ficha.nombre; });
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
  function guardar() { clearTimeout(saveT); saveT = setTimeout(() => { if (C().save) C().save(); }, 350); }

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
  /* Cada punto del checklist es un sub-ítem numerado (DAE-001 → 001.1, 001.2…) que se despliega:
     plegado se ve solo su número, su título y unas marcas de qué trae; abierto muestra las
     tablas que se arman solas para el cantón (del catálogo compartido), la fuente oficial y el
     dato o enlace que la persona haya pegado. Así la estructura queda siempre completa y la
     información aparece conforme se va montando. */
  function itemHTML(ent, i, item) {
    const on = marcado(ent.id, i);
    const clave = numItem(ent, i);
    const open = abierto(clave);
    const url = item.fuente ? FUENTES_URL[item.fuente] : null;
    const fuenteBtn = url
      ? `<a class="dg-fuente-tag" href="${esc(url)}" target="_blank" rel="noopener" title="Ir al sitio de ${esc(item.fuente)}">
          <i data-lucide="external-link" class="ic"></i>${esc(item.fuente)}</a>`
      : (item.fuente ? `<span class="dg-fuente-tag">${esc(item.fuente)}</span>` : '');
    const fs = fuentesDeItem(ent, i);
    const val = dato(ent.id, i);
    const marcas = [
      tablaArmada(fs) ? `<span class="dg-marca ok" title="Hay datos nacionales armados para este cantón"><i data-lucide="database" class="ic"></i>datos</span>` : '',
      (fs.length && !tablaArmada(fs) && fs.every((f) => f.estado === 'pendiente')) ? `<span class="dg-marca" title="Fuente identificada, todavía sin conectar"><i data-lucide="clock" class="ic"></i>por conectar</span>` : '',
      val ? `<span class="dg-marca" title="Tiene un dato o enlace pegado"><i data-lucide="link-2" class="ic"></i>dato</span>` : ''
    ].join('');
    const cuerpo = `${fuentesHTML(fs, false) || `<p class="hint dg-sub-vacio">Todavía no hay datos nacionales armados para este punto.${item.fuente ? '' : ' Se completa con información propia de la municipalidad.'}</p>`}
      <label class="dg-notas-l">Dato o enlace conseguido para este punto
        <input type="text" class="dg-dato-input" data-ent="${esc(ent.id)}" data-i="${i}"
          placeholder="Pegá aquí el dato, el valor o el enlace que conseguiste…" value="${esc(val)}">
      </label>`;
    return `<li class="dg-sub${open ? ' open' : ''}${on ? ' hecho' : ''}" data-ent="${esc(ent.id)}" data-i="${i}" data-clave="${esc(clave)}">
      <div class="dg-sub-h">
        <input type="checkbox" class="dg-sub-ck" data-ent="${esc(ent.id)}" data-i="${i}"${on ? ' checked' : ''} aria-label="Marcar ${esc(clave)} como conseguido">
        <button type="button" class="dg-sub-t" data-abrir="${esc(clave)}" aria-expanded="${open}">
          <span class="dg-sub-n">${esc(clave)}</span>
          <span class="dg-sub-txt">${esc(item.t)}</span>
          <span class="dg-sub-marcas">${marcas}</span>
          <i data-lucide="chevron-right" class="ic dg-chev"></i>
        </button>
      </div>
      <div class="dg-sub-body"${open ? '' : ' hidden'}>
        ${fuenteBtn ? `<div class="dg-sub-fuente">Fuente oficial: ${fuenteBtn}</div>` : ''}
        ${cuerpo}
      </div>
    </li>`;
  }
  function entregableHTML(eje, ent) {
    const items = ent.ck.map((item, i) => itemHTML(ent, i, item)).join('');
    const ae = avanceEntregable(ent);
    const claveDev = ent.id + ':dev';
    const openDev = abierto(claveDev);
    const sueltas = fuentesHTML(fuentesSueltas(ent), false);
    const tieneDev = !!(desarrollo(ent, 'base') || desarrollo(ent, 'analisis') || nota(ent.id));
    return `<div class="dg-ent" data-ent="${esc(ent.id)}">
      <div class="dg-ent-h"><span class="dg-code">${esc(ent.id)}</span><h3>${esc(ent.t)}</h3>
        <span class="dg-ent-av rgs ${dotClase(ae)}" data-av="${esc(ent.id)}">${ae.hechos}/${ae.total}</span></div>
      <p class="dg-desc">${esc(ent.desc)}</p>
      <p class="dg-fund"><i data-lucide="scale" class="ic"></i>${esc(ent.fundamento)}</p>
      <ul class="dg-subs">${items}</ul>
      ${sueltas}
      <div class="dg-extra${openDev ? ' open' : ''}">
        <button type="button" class="dg-extra-t" data-abrir="${esc(claveDev)}" aria-expanded="${openDev}">
          <i data-lucide="file-text" class="ic"></i><span>Desarrollo técnico y notas de ${esc(ent.id)}</span>
          ${tieneDev ? '<span class="dg-marca"><i data-lucide="pencil" class="ic"></i>con texto</span>' : ''}
          <i data-lucide="chevron-right" class="ic dg-chev"></i>
        </button>
        <div class="dg-extra-b"${openDev ? '' : ' hidden'}>
          <label class="dg-notas-l">Notas y hallazgos de este entregable
            <textarea class="dg-notas" data-ent="${esc(ent.id)}" rows="2"
              placeholder="Lo que ya se sabe o se encontró para este entregable…">${esc(nota(ent.id))}</textarea>
          </label>
          <div class="dg-dev">
            <label class="dg-notas-l">Información base y cartográfica
              <textarea class="dg-dev-f" data-ent="${esc(ent.id)}" data-campo="base" rows="5"
                placeholder="Qué fuentes y capas cartográficas responden a este entregable, por subtema…">${esc(desarrollo(ent, 'base'))}</textarea>
            </label>
            <label class="dg-notas-l">Análisis para el ordenamiento territorial
              <textarea class="dg-dev-f" data-ent="${esc(ent.id)}" data-campo="analisis" rows="5"
                placeholder="Qué implica esta información para la propuesta del plan regulador…">${esc(desarrollo(ent, 'analisis'))}</textarea>
            </label>
          </div>
        </div>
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
          <span class="dg-prog-txt">${a.hechos} de ${a.total} conseguido${a.total === 1 ? '' : 's'} (${pct} %)</span>
          <button type="button" class="btn dg-desplegar" id="dgDesplegar"><i data-lucide="chevrons-up-down" class="ic"></i>Desplegar / plegar todo</button></div>
      </header>
      <div class="rg-body">
        ${eje.entregables.map((ent) => entregableHTML(eje, ent)).join('')}
        ${sintesisHTML(eje)}
      </div>`;
    main.querySelectorAll('input.dg-sub-ck').forEach((cb) => {
      cb.onchange = () => {
        marcar(cb.dataset.ent, +cb.dataset.i, cb.checked);
        cb.closest('.dg-sub').classList.toggle('hecho', cb.checked);
        const ent = eje.entregables.find((x) => x.id === cb.dataset.ent);
        const av = main.querySelector(`[data-av="${cb.dataset.ent}"]`);
        if (ent && av) { const ae = avanceEntregable(ent); av.textContent = `${ae.hechos}/${ae.total}`; av.className = `dg-ent-av rgs ${dotClase(ae)}`; }
        actualizarProgreso(eje);
        renderSide();
      };
    });
    // Desplegar / plegar un sub-ítem o la sección de desarrollo, sin repintar todo el panel.
    main.querySelectorAll('[data-abrir]').forEach((b) => {
      b.onclick = () => {
        const clave = b.dataset.abrir, abrir = b.getAttribute('aria-expanded') !== 'true';
        b.setAttribute('aria-expanded', abrir);
        const caja = b.closest('.dg-sub, .dg-extra');
        caja.classList.toggle('open', abrir);
        const cuerpo = caja.querySelector('.dg-sub-body, .dg-extra-b');
        if (cuerpo) cuerpo.toggleAttribute('hidden', !abrir);
        setAbierto(clave, abrir);
      };
    });
    const btnTodo = main.querySelector('#dgDesplegar');
    if (btnTodo) btnTodo.onclick = () => {
      const hayCerrado = eje.entregables.some((ent) => ent.ck.some((_, i) => !abierto(numItem(ent, i))));
      eje.entregables.forEach((ent) => ent.ck.forEach((_, i) => setAbierto(numItem(ent, i), hayCerrado)));
      render();
    };
    main.querySelectorAll('.dg-dato-input').forEach((inp) => {
      let t = null;
      inp.oninput = () => {
        clearTimeout(t);
        t = setTimeout(() => setDato(inp.dataset.ent, +inp.dataset.i, inp.value), 250);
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
  function entregablePdfHTML(ent) {
    const items = ent.ck.map((item, i) => {
      const val = dato(ent.id, i);
      const detalle = val
        ? `<div class="dg-pdf-dato">${esc(item.fuente ? item.fuente + ': ' : 'Dato: ')}${esc(val)}</div>`
        : '';
      const tablas = fuentesHTML(fuentesDeItem(ent, i), true);
      return `<li class="${marcado(ent.id, i) ? 'si' : 'no'}">
      <i data-lucide="${marcado(ent.id, i) ? 'check' : 'circle-dashed'}" class="ic"></i>
      <span><b class="dg-pdf-num">${esc(numItem(ent, i))}</b> ${esc(item.t)}${detalle}${tablas}</span></li>`;
    }).join('');
    const notaHTML = nota(ent.id) ? `<p class="rg-p dg-pdf-nota">${esc(nota(ent.id)).replace(/\n/g, '<br>')}</p>` : '';
    const rutasHTML = fuentesHTML(fuentesSueltas(ent), true);
    const base = desarrollo(ent, 'base'), analisis = desarrollo(ent, 'analisis');
    const devHTML = (base || analisis) ? `<div class="dg-pdf-dev">
      <div class="rg-cap"><span>Desarrollo técnico</span>${esc(ent.t)}</div>
      ${base ? `<p class="dg-pdf-dev-l">Información base y cartográfica</p><p class="rg-p">${esc(base).replace(/\n/g, '<br>')}</p>` : ''}
      ${analisis ? `<p class="dg-pdf-dev-l">Análisis para el ordenamiento territorial</p><p class="rg-p">${esc(analisis).replace(/\n/g, '<br>')}</p>` : ''}
    </div>` : '';
    return `<div class="dg-pdf-ent">
      <div class="rg-art"><span class="dg-code">${esc(ent.id)}</span>${esc(ent.t)}</div>
      <p class="rg-p">${esc(ent.desc)}</p>
      <p class="dg-pdf-fund">${esc(ent.fundamento)}</p>
      <ul class="dg-pdf-ck">${items}</ul>
      ${notaHTML}
      ${rutasHTML}
      ${devHTML}
    </div>`;
  }
  function sintesisPdfHTML(eje) {
    const filas = SINTESIS_CAMPOS.map((cp) => `<tr><td class="rh">${esc(cp.t)}</td>
      <td style="text-align:left">${esc(sintesis(eje.id, cp.id)).replace(/\n/g, '<br>') || '<span class="rna">Sin completar</span>'}</td></tr>`).join('');
    return `<div class="dg-pdf-sint">
      <div class="rg-cap"><span>Resultados</span>Síntesis del eje</div>
      <div class="rg-tw"><table class="rg-tbl"><tbody>${filas}</tbody></table></div>
    </div>`;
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
  function groupByHeight(children, pageHpxCSS) {
    const pages = [[]]; let pageStart = 0;
    children.forEach((el) => {
      const top = el.offsetTop, bottom = top + el.offsetHeight;
      if (pages[pages.length - 1].length && (bottom - pageStart) > pageHpxCSS) { pages.push([]); pageStart = top; }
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
      const head = `<header class="rg-head"><div class="ey">Diagnóstico Territorial · ${esc(s.datos.canton || '')}</div><h2>${esc(eje.t)}</h2><p class="hint">${esc(eje.resumen)}</p></header>`;
      const body = eje.entregables.map(entregablePdfHTML).join('') + sintesisPdfHTML(eje);
      const host = mkHost();
      host.innerHTML = hyph(head) + hyph(body);
      // Tiene que estar en el documento ANTES de medir: offsetTop/offsetHeight salen todos en
      // 0 en un elemento fuera del árbol de layout, y entonces groupByHeight metería todo el
      // eje en un solo grupo (el recorte genérico de addCanvas lo partiría igual, pero a ciegas,
      // dejando páginas casi en blanco en vez de cortar entre entregables).
      document.body.appendChild(host); renderHosts.push(host);
      if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
      await av.paso('Midiendo dónde cae cada corte de página…', 20, FRASES[2]);
      await new Promise((r) => setTimeout(r, 60));
      const pages = groupByHeight(Array.from(host.children), pageHpxPlan);
      const {jsPDF} = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'letter', orientation: 'portrait' });
      await av.paso('Dibujando la portada…', 25, 'Sellando la portada con el escudo');
      const coverCanvas = await renderPage(coverHost);
      addCanvas(doc, coverCanvas, true);
      for (let gi = 0; gi < pages.length; gi++) {
        if (av.cancelado) { c.toast('Generación cancelada'); return; }
        await av.paso(`Dibujando la página ${doc.getNumberOfPages() + 1}…`, 30 + 60 * (gi / pages.length), FRASES[gi % FRASES.length]);
        const pageHost = mkHost();
        pages[gi].forEach((el) => pageHost.appendChild(el.cloneNode(true)));
        const canvas = await renderPage(pageHost);
        addCanvas(doc, canvas, false);
      }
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
  window.DIAG = { render() { bindOnce(); render(); } };
})();
