/* Cartas importantes — pestaña nueva del calibrador.

   QUÉ ES

   Una biblioteca de oficios tipo (ver cartas-datos.js para de dónde sale cada uno) para los
   trámites de comunicación que pide el proceso del Plan Regulador: pedir información a otras
   instituciones, presentar al equipo que hace el levantamiento de campo, arrancar la variable
   ambiental con SETENA (y SENARA cuando aplica), convocar la Audiencia Pública y remitir el
   Plan Regulador al INVU. Cada una trae un primer borrador con marcadores [ENTRE CORCHETES]
   para completar — no es un formato legal cerrado, es un punto de partida para ajustar y firmar.

   QUÉ GUARDA

   Lo que la persona edita de cada carta (destinatario, asunto, cuerpo) vive en S.cartas,
   dentro del estado del calibrador — es del plan, no de un escenario en particular, igual que
   S.diag. Mientras no se edite algo, se muestra el borrador propio de cartas-datos.js; en
   cuanto se edita, lo que queda guardado es lo que la persona dejó.

   EXPORTACIÓN

   Cada carta se descarga por separado en PDF, con el mismo membrete (escudo municipal, mismo
   endpoint /api/escudos que usan Reglamentos y Diagnóstico) que usa el resto del calibrador. No
   lleva portada aparte —una carta es un documento corto—, el membrete va directo en la
   primera página. */
(function () {
  'use strict';

  const C = () => window.CAL;
  const S = () => C().S;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const CARTAS = window.CARTAS_DATA || [];
  const BY_ID = Object.fromEntries(CARTAS.map((c) => [c.id, c]));
  const ETAPAS = []; // orden de aparición, agrupando por etapa sin repetir
  CARTAS.forEach((c) => { if (!ETAPAS.includes(c.etapa)) ETAPAS.push(c.etapa); });

  // ---------- estado ----------
  function st() {
    const s = S();
    if (!s.cartas || typeof s.cartas !== 'object') s.cartas = {};
    if (!s.cartas.campos) s.cartas.campos = {};
    return s.cartas;
  }
  function cartaSel() {
    const s = S();
    if (!s.ctSel || !BY_ID[s.ctSel]) s.ctSel = CARTAS[0] ? CARTAS[0].id : null;
    return s.ctSel;
  }
  // Campo de una carta (destinatario/asunto/cuerpo): si la persona no ha editado nada
  // todavía, parte del borrador propio de la carta (cartas-datos.js).
  function campo(carta, nombre) {
    const guardado = (st().campos[carta.id] || {})[nombre];
    return guardado != null ? guardado : (carta[nombre] || '');
  }
  function setCampo(cartaId, nombre, v) {
    const d = st();
    if (!d.campos[cartaId]) d.campos[cartaId] = {};
    d.campos[cartaId][nombre] = v;
    guardar();
  }
  function restablecer(cartaId) {
    const d = st();
    delete d.campos[cartaId];
    guardar();
    render();
  }
  let saveT = null;
  function guardar() { clearTimeout(saveT); saveT = setTimeout(() => { if (C().save) C().save(); }, 350); }

  // ---------- panel lateral ----------
  function renderSide() {
    const side = $('ctSide'); if (!side) return;
    const sel = cartaSel();
    side.innerHTML = ETAPAS.map((etapa) => {
      const items = CARTAS.filter((c) => c.etapa === etapa).map((c) => `
        <button class="rg-item${c.id === sel ? ' on' : ''}" data-ct="${esc(c.id)}">
          <b><i data-lucide="mail" class="ic" style="width:15px;height:15px"></i></b>
          <span class="nm"><span>${esc(c.t)}</span></span>
        </button>`).join('');
      return `<div class="ct-side-grupo"><div class="ct-side-l">${esc(etapa)}</div>${items}</div>`;
    }).join('');
    side.querySelectorAll('[data-ct]').forEach((b) => {
      b.onclick = () => { S().ctSel = b.dataset.ct; guardar(); render(); };
    });
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
  }

  // ---------- panel principal ----------
  function render() {
    renderSide();
    const carta = BY_ID[cartaSel()];
    const main = $('ctMain'); if (!main || !carta) return;
    const editado = !!st().campos[carta.id];
    main.innerHTML = `<header class="rg-head">
        <div class="ey">Cartas importantes · ${esc(carta.etapa)}</div>
        <h2>${esc(carta.t)}</h2>
        <div class="rg-leg"><i>${esc(carta.fundamento)}</i></div>
      </header>
      <div class="rg-body ct-body">
        <label class="dg-notas-l">Destinatario
          <input type="text" class="ct-f" id="ctDestinatario" value="${esc(campo(carta, 'destinatario'))}">
        </label>
        <label class="dg-notas-l">Asunto
          <input type="text" class="ct-f" id="ctAsunto" value="${esc(campo(carta, 'asunto'))}">
        </label>
        <label class="dg-notas-l">Cuerpo de la carta
          <textarea class="ct-f ct-cuerpo" id="ctCuerpo" rows="16">${esc(campo(carta, 'cuerpo'))}</textarea>
        </label>
        <p class="hint">Completá los marcadores [ENTRE CORCHETES] con los datos de tu municipalidad antes de firmar. ${editado ? '<button class="btn-link" id="ctReset">Restablecer al modelo</button>' : ''}</p>
      </div>`;
    $('ctDestinatario').oninput = (e) => setCampo(carta.id, 'destinatario', e.target.value);
    $('ctAsunto').oninput = (e) => setCampo(carta.id, 'asunto', e.target.value);
    $('ctCuerpo').oninput = (e) => setCampo(carta.id, 'cuerpo', e.target.value);
    const resetBtn = $('ctReset'); if (resetBtn) resetBtn.onclick = () => restablecer(carta.id);
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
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
  function buildCartaHTML(s, carta, escudoImg) {
    const canton = s.datos.canton || '', prov = (C().provOf && C().provOf(canton)) || '';
    const escudo = escudoImg ? `<img src="${escudoImg}" alt="">` : '';
    const cuerpoHTML = esc(campo(carta, 'cuerpo')).split(/\n{2,}/).map((p) => `<p class="rg-p">${p.replace(/\n/g, '<br>')}</p>`).join('');
    return `<div class="ct-pdf-doc">
      <div class="ct-pdf-membrete">
        <div class="ct-pdf-escudo">${escudo}</div>
        <div class="ct-pdf-muni">
          <b>Municipalidad${canton ? ' de ' + esc(canton) : ''}</b>
          <span>${canton ? `Cantón de ${esc(canton)}${prov ? ', ' + esc(prov) : ''} · Costa Rica` : 'Costa Rica'}</span>
        </div>
      </div>
      <p class="ct-pdf-fecha">${esc(canton || '[Lugar]')}, ${fechaLarga()}</p>
      <p class="ct-pdf-dest"><b>${esc(campo(carta, 'destinatario'))}</b></p>
      <p class="ct-pdf-asunto"><b>Asunto:</b> ${esc(campo(carta, 'asunto'))}</p>
      <p class="rg-p">Estimados(as) señores(as):</p>
      ${cuerpoHTML}
      <p class="rg-p" style="margin-top:28px">Atentamente,</p>
      <div class="ct-pdf-firma">
        <div class="ct-pdf-firma-linea"></div>
        <span>Alcaldía Municipal / Órgano Local de Planificación Territorial</span>
        <span>Municipalidad${canton ? ' de ' + esc(canton) : ''}</span>
      </div>
    </div>`;
  }
  const FRASES = [
    'Acomodando el membrete',
    'Dejando sitio para la firma',
    'Revisando los marcadores pendientes',
    'Cuadrando el texto justificado'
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
  async function downloadCartaPdf() {
    const s = S(), c = C();
    const carta = BY_ID[cartaSel()]; if (!carta) return;
    if (!(window.jspdf && window.jspdf.jsPDF) || !window.html2canvas) { c.toast('No se pudo cargar el generador de PDF'); return; }
    const btn = $('ctPdf'); const prevHTML = btn.innerHTML; btn.disabled = true; btn.innerHTML = c.ic('loader-circle') + 'Generando…';
    const SCALE = 2, CSSW = 740;
    const pageW = 215.9, pageH = 279.4, margin = 14;
    const contentWmm = pageW - margin * 2;
    const pxPerMM = (CSSW * SCALE) / contentWmm;
    const pageHpxCSS = (pageH - margin * 2) * (CSSW / contentWmm);
    const root = document.documentElement, prevTheme = root.getAttribute('data-theme');
    root.setAttribute('data-theme', 'light');
    const host = document.createElement('div');
    host.className = 'rg-doc rg-pdf-render ct-pdf-render';
    host.style.cssText = `position:fixed;left:-99999px;top:0;width:${CSSW}px;background:#fff;padding:0;`;
    const av = avisoProgreso(carta.t);
    try {
      await av.paso('Buscando el escudo de la municipalidad…', 15, FRASES[0]);
      const escudoImg = await fetchEscudo(s.datos.canton);
      host.innerHTML = buildCartaHTML(s, carta, escudoImg);
      document.body.appendChild(host);
      if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
      await av.paso('Dibujando el documento…', 45, FRASES[1]);
      await new Promise((r) => setTimeout(r, 60));
      const canvas = await window.html2canvas(host, { scale: SCALE, backgroundColor: '#ffffff', useCORS: true });
      await av.paso('Armando el PDF…', 80, FRASES[2]);
      const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'letter', orientation: 'portrait' });
      const pageHpxScaled = Math.round(pageHpxCSS * SCALE);
      let y = 0, first = true;
      do {
        const sliceH = Math.min(pageHpxScaled, canvas.height - y);
        const pc = document.createElement('canvas'); pc.width = canvas.width; pc.height = sliceH;
        pc.getContext('2d').drawImage(canvas, 0, y, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
        const img = pc.toDataURL('image/jpeg', 0.93);
        if (!first) doc.addPage(); first = false;
        doc.addImage(img, 'JPEG', margin, margin, contentWmm, sliceH / pxPerMM);
        y += sliceH;
      } while (y < canvas.height);
      await av.paso('Cerrando el documento…', 97, 'Listo para firmar');
      const nombreArchivo = `PR_${(s.datos.canton || 'canton').replace(/[^\wÁÉÍÓÚÑáéíóúñ]+/g, '_')}_-_Carta_${carta.id}.pdf`;
      doc.save(nombreArchivo);
      await av.paso(`${doc.getNumberOfPages()} página${doc.getNumberOfPages() === 1 ? '' : 's'} lista${doc.getNumberOfPages() === 1 ? '' : 's'}`, 100, '');
      c.toast('PDF descargado');
    } catch (e) { c.toast('No se pudo generar el PDF'); }
    finally {
      av.cerrar();
      host.remove();
      if (prevTheme == null) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', prevTheme);
      btn.disabled = false; btn.innerHTML = prevHTML; if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
    }
  }

  // ---------- inicio ----------
  let bound = false;
  function bindOnce() {
    if (bound) return; bound = true;
    $('ctPdf').onclick = downloadCartaPdf;
  }
  window.CARTAS = { render() { bindOnce(); render(); } };
})();
