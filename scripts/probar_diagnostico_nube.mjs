/* Prueba del namespacing por cantón y la sincronización con el servidor del Diagnóstico
   (public/diagnostico/diagnostico.js), en un navegador simulado (jsdom), igual que
   scripts/probar_etapas.mjs. Simula a la persona marcando casillas de verdad (no mete el
   estado a mano) para que la prueba corra el mismo camino que corre en el navegador real.
   Verifica:
     1. El avance de dos cantones distintos ya NO se mezcla (antes era un solo blob).
     2. Al cambiar a un cantón sin avance local, se trae el de la nube (si lo hay).
     3. Al cambiar a un cantón con avance local propio, NO se pisa con lo de la nube.
     4. Marcar una casilla dispara, con su rebote, un POST a /api/diagnostico con el
        cantón y los datos correctos.

   Necesita jsdom:  npm install jsdom
   Correr desde la raíz del repo:  node scripts/probar_diagnostico_nube.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const lee = (f) => fs.readFileSync(path.join(RAIZ, 'public', f), 'utf8');

const fallos = [];
const ok = [];
function afirmar(cond, msg) { (cond ? ok : fallos).push(msg); if (!cond) console.error('FALLO:', msg); }
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

function montar({ nubeDatos = {} } = {}) {
  const dom = new JSDOM(lee('index.html'), { runScripts: 'outside-only', url: 'https://calibra.planoexactocr.com/' });
  const w = dom.window;
  const pedidos = [];
  w.fetch = async (url, opts) => {
    pedidos.push({ url: String(url), opts });
    if (opts && opts.method === 'POST') return { ok: true, json: async () => ({ ok: true }) };
    const m = String(url).match(/canton=([^&]+)/);
    const c = m ? decodeURIComponent(m[1]) : '';
    if (Object.prototype.hasOwnProperty.call(nubeDatos, c)) return { ok: true, json: async () => ({ ok: true, datos: nubeDatos[c] }) };
    return { ok: true, json: async () => ({ ok: true, datos: null }) };
  };
  w.lucide = { createIcons() {} };
  let guardados = 0;
  w.CAL = { S: { datos: { canton: 'Santa Cruz' } }, save() { guardados++; } };
  w.eval(lee('diagnostico/diagnostico-datos.js'));
  w.eval(lee('diagnostico/diagnostico.js'));
  return { w, pedidos, cuentaGuardados: () => guardados };
}

// Marca la primera casilla visible del entregable dado, como lo haría un clic real.
function marcarPrimeraCasilla(w, entId) {
  const cb = w.document.querySelector(`input.dg-g-ck[data-ent="${entId}"][data-i="0"]`);
  if (!cb) throw new Error(`no se encontró la casilla de ${entId} (¿cambió el eje mostrado?)`);
  cb.checked = true;
  cb.dispatchEvent(new w.Event('change'));
}
function irAlEje(w, ejeId) { w.CAL.S.dgSel = ejeId; w.DIAG.render(); }

// ---------- 1. dos cantones no se mezclan ----------
{
  const { w } = montar();
  w.DIAG.render();                                   // Santa Cruz, eje social por defecto
  marcarPrimeraCasilla(w, 'DAE-001');                 // eje social
  afirmar(w.CAL.S.diagPorCanton['Santa Cruz'].ck['DAE-001'][0] === true, 'marcar una casilla la guarda en el cantón activo');

  w.CAL.S.datos.canton = 'Liberia';
  w.DIAG.render();                                   // cambia a Liberia
  await esperar(10);
  const liberiaVacio = !Object.keys(w.CAL.S.diagPorCanton['Liberia'].ck).length;
  afirmar(liberiaVacio, 'Liberia arranca sin el avance de Santa Cruz (no se mezclan)');

  w.CAL.S.datos.canton = 'Santa Cruz';
  w.DIAG.render();
  afirmar(w.CAL.S.diagPorCanton['Santa Cruz'].ck['DAE-001'][0] === true, 'el avance de Santa Cruz se conserva al volver');
}

// ---------- 2. cantón sin avance local adopta el de la nube ----------
{
  const nube = { Liberia: { ck: { 'DAE-003': { 0: true } }, notas: {}, sintesis: {}, dato: {}, desarrollo: {}, grid: {} } };
  const { w } = montar({ nubeDatos: nube });
  w.CAL.S.datos.canton = 'Liberia';
  w.DIAG.render();
  await esperar(20);
  const d = w.CAL.S.diagPorCanton['Liberia'];
  afirmar(d && d.ck['DAE-003'] && d.ck['DAE-003'][0] === true, 'un cantón sin avance local adopta el avance que ya había en la nube');
}

// ---------- 3. cantón CON avance local no se pisa con la nube ----------
{
  const nube = { Liberia: { ck: { 'DAE-003': { 0: true, 1: true } }, notas: {}, sintesis: {}, dato: {}, desarrollo: {}, grid: {} } };
  const { w } = montar({ nubeDatos: nube });
  w.CAL.S.datos.canton = 'Liberia';
  w.DIAG.render();                                   // eje social por defecto; nada de Liberia local todavía
  irAlEje(w, 'fisico');                               // DAE-003 vive en el eje físico espacial
  marcarPrimeraCasilla(w, 'DAE-003');                 // avance LOCAL propio, antes de que llegue la nube
  await esperar(20);                                  // tiempo de sobra para que, si fuera a pisarlo, lo pisara
  const ck = w.CAL.S.diagPorCanton['Liberia'].ck['DAE-003'];
  afirmar(ck[0] === true && ck[1] !== true, 'un cantón con avance local propio NO se pisa con lo que trae la nube');
}

// ---------- 4. marcar una casilla empuja el cambio al servidor ----------
{
  const { w, pedidos } = montar();
  w.DIAG.render();
  marcarPrimeraCasilla(w, 'DAE-002');
  await esperar(2000);
  const post = pedidos.find((p) => p.opts && p.opts.method === 'POST' && p.url.includes('/api/diagnostico'));
  afirmar(!!post, 'al marcar una casilla, con el tiempo sale un POST a /api/diagnostico');
  if (post) {
    const cuerpo = JSON.parse(post.opts.body);
    afirmar(cuerpo.canton === 'Santa Cruz', 'el POST lleva el cantón activo (Santa Cruz)');
    afirmar(cuerpo.datos.ck['DAE-002'][0] === true, 'el POST lleva el avance recién marcado');
  }
}

console.log(`\n${ok.length} ok, ${fallos.length} fallos.`);
if (fallos.length) process.exit(1);
