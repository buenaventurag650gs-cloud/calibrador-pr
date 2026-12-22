/* Prueba de las conexiones automáticas del Diagnóstico (window.DIAG_EJES en
   diagnostico-datos.js) contra el catálogo real de fuentes (public/base/fuentes.json) y,
   cuando la fuente es de tipo "archivo" (datos ya repartidos por cantón en un d-*.json propio
   de este repo), contra el dato real — usando el MISMO motor que usa la app en el navegador
   (public/base/pe-base.js), no una reimplementación aparte, para que lo que prueba esto sea
   lo que corre allá.

   Por cada fila con "auto: 'fuente|texto'" verifica:
     (a) que la fuente exista en el catálogo;
     (b) si es de tipo "archivo": que PEBase.consultar() de verdad encuentre, para un cantón
         de prueba, una fila de "resumen" cuyo texto contenga el texto buscado — exactamente
         la búsqueda que hace diagnostico.js (autoValor) para decidir si ofrece el botón
         "Lo tenemos en la base nacional".
     (c) si es de tipo "overpass"/"wfs"/"arcgis" (depende de un servicio en vivo): no se
         puede verificar sin red desde este sandbox, así que se reporta aparte como "sin red",
         no como ok ni como fallo, y solo se revisa que la fila del catálogo tenga sentido
         (que exista una entrada de resumen cuyo texto contenga lo buscado, EN LA DEFINICIÓN
         del catálogo — no en datos reales).

   Necesita jsdom:  npm install jsdom
   Correr desde la raíz del repo:  node scripts/probar_diagnostico.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => path.join(RAIZ, 'public', f);
const lee = (f) => fs.readFileSync(pub(f), 'utf8');

const fallos = [];
const ok = [];
const sinRed = [];
function afirmar(cond, msg) { (cond ? ok : fallos).push(msg); }

// ---------- ventana jsdom con pe-base.js cargado y fetch apuntando a los archivos locales ----------
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://calibrador.planoexactocr.com/', runScripts: 'dangerously', pretendToBeVisual: true });
const w = dom.window;
w.fetch = (url) => {
  const m = String(url).match(/\/data\/base\/([a-z0-9_-]+)\.json$/i);
  if (!m) return Promise.reject(new Error('sin red en esta prueba: ' + url));
  const ruta = pub('base/' + m[1] + '.json');
  if (!fs.existsSync(ruta)) return Promise.resolve({ ok: false, status: 404 });
  return Promise.resolve({ ok: true, json: async () => JSON.parse(fs.readFileSync(ruta, 'utf8')) });
};
w.eval(lee('base/pe-base.js'));
w.PEBase.config({ base: '/data/base' });

// ---------- diagnostico-datos.js (solo necesita `window`) ----------
w.eval(lee('diagnostico/diagnostico-datos.js'));
const REQ = w.DIAG_REQ;
afirmar(REQ && typeof REQ === 'object', 'DIAG_REQ carga y es un objeto');

// ---------- catálogo de fuentes, leído aparte para chequear existencia de ids ----------
const FUENTES = JSON.parse(lee('base/fuentes.json')).fuentes;
const porId = new Map(FUENTES.map((f) => [f.id, f]));

// ---------- recolectar todas las filas con auto: '...' ----------
const CANTON_PRUEBA = { cod: '101', nombre: 'San José' }; // San José: casi todas las fuentes tienen dato aquí
const filasAuto = [];
for (const subId of Object.keys(REQ || {})) {
  for (const fila of (REQ[subId] || [])) {
    if (fila.auto) filasAuto.push({ eje: subId, texto: fila.t, auto: fila.auto });
  }
}
afirmar(filasAuto.length > 0, 'se encontraron filas con auto: ... en diagnostico-datos.js (' + filasAuto.length + ')');

// ---------- ninguna fila debe decir a la vez "se consigue sola" (auto) y "nunca se va a poder
// conseguir sola" (propio): es una contradicción en los datos, no algo que la persona deba notar ----------
let propios = 0;
for (const subId of Object.keys(REQ || {})) {
  for (const fila of (REQ[subId] || [])) {
    if (fila.propio) {
      propios++;
      afirmar(!fila.auto, `${subId} "${fila.t}": no tiene a la vez "auto" y "propio" (son contradictorios)`);
    }
  }
}
afirmar(propios > 0, 'se encontraron filas marcadas propio: true (' + propios + ')');

// ---------- "cand" (candidata a una fuente futura) tampoco debe combinarse con "auto" ni con
// "propio": si ya se consigue sola, o si nunca se va a poder conseguir sola, no tiene sentido
// anotar una fuente candidata ----------
let cands = 0;
for (const subId of Object.keys(REQ || {})) {
  for (const fila of (REQ[subId] || [])) {
    if (fila.cand) {
      cands++;
      afirmar(!fila.auto, `${subId} "${fila.t}": no tiene a la vez "auto" y "cand" (son contradictorios)`);
      afirmar(!fila.propio, `${subId} "${fila.t}": no tiene a la vez "propio" y "cand" (son contradictorios)`);
    }
  }
}
afirmar(cands > 0, 'se encontraron filas marcadas cand: "..." (' + cands + ')');

function plano(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

// ---------- id de fuente inexistente en el catálogo ----------
for (const f of filasAuto) {
  const [idFuente] = f.auto.split('|');
  afirmar(porId.has(idFuente), `${f.eje} "${f.texto}": la fuente "${idFuente}" existe en fuentes.json`);
}

// ---------- verificación real para fuentes "archivo" (sin red), y chequeo de catálogo para el resto ----------
// Varios cantones de prueba: no todas las fuentes tienen dato en todos (ZMT solo existe en
// cantones costeros, por ejemplo), así que se prueba con varios y basta con que UNO muestre
// coincidencia para dar la fila por buena — lo que de verdad sería un fallo es que NINGÚN
// cantón de la lista encuentre el texto buscado.
const CANTONES_PRUEBA = [
  { cod: '101', nombre: 'San José' },
  { cod: '601', nombre: 'Puntarenas' },
  { cod: '702', nombre: 'Talamanca' },
  { cod: '601', nombre: 'Puntarenas' }
];
for (const f of filasAuto) {
  const [idFuente, textoBuscado] = f.auto.split('|');
  const fuente = porId.get(idFuente);
  if (!fuente) continue; // ya se reportó arriba
  const busca = plano(textoBuscado || '');
  const esArchivo = fuente.servicio && fuente.servicio.tipo === 'archivo';
  if (esArchivo) {
    let mejor = null, ultimoError = null, probados = [];
    for (const cant of CANTONES_PRUEBA) {
      try {
        const r = await w.PEBase.consultar(idFuente, cant);
        if (!r.ok) { ultimoError = r.error; continue; }
        const resumen = r.resumen || [];
        probados.push(cant.nombre + ':[' + resumen.map((x) => x.t).join(', ') + ']');
        const match = busca ? resumen.find((x) => plano(x.t).indexOf(busca) >= 0) : resumen[0];
        if (match) { mejor = { cant, match }; break; }
      } catch (e) { ultimoError = e.message; }
    }
    if (mejor) {
      afirmar(true, `${f.eje} "${f.texto}": auto "${f.auto}" encuentra un dato real en ${mejor.cant.nombre} — ${mejor.match.t} = ${mejor.match.v}`);
    } else if (ultimoError && !probados.length) {
      afirmar(false, `${f.eje} "${f.texto}": PEBase.consultar("${idFuente}") falló en todos los cantones de prueba: ${ultimoError}`);
    } else {
      afirmar(false, `${f.eje} "${f.texto}": auto "${f.auto}" — SIN COINCIDENCIA en ningún cantón de prueba (${probados.join(' · ')})`);
    }
  } else {
    // Fuente en vivo (overpass/wfs/arcgis): no hay red en este sandbox. Solo se revisa que el
    // catálogo (fuentes.json) declare un resumen cuyo texto contenga lo buscado, para detectar
    // al menos un "auto" que apunta a una etiqueta que ni siquiera está en la definición.
    const resumenDecl = fuente.resumen || [];
    const match = busca ? resumenDecl.find((x) => plano(x.t).indexOf(busca) >= 0) : resumenDecl[0];
    if (match) sinRed.push(`${f.eje} "${f.texto}": auto "${f.auto}" → coincide con "${match.t}" en la definición (${fuente.servicio.tipo}, sin verificar con datos reales)`);
    else afirmar(false, `${f.eje} "${f.texto}": auto "${f.auto}" — NINGUNA fila de resumen declarada en fuentes.json para "${idFuente}" contiene "${textoBuscado}" (resumen declarado: [${resumenDecl.map((x) => x.t).join(', ')}])`);
  }
}

// ---------- reporte ----------
console.log(`\n${ok.length} ok, ${fallos.length} fallos, ${sinRed.length} sin verificar (fuentes en vivo, sin red en este sandbox)\n`);
if (fallos.length) {
  console.log('FALLOS:');
  for (const m of fallos) console.log('  ✗ ' + m);
}
if (process.argv.includes('--detalle')) {
  console.log('\nOK:');
  for (const m of ok) console.log('  ✓ ' + m);
  console.log('\nSIN RED (no verificable en este sandbox):');
  for (const m of sinRed) console.log('  · ' + m);
}
process.exit(fallos.length ? 1 : 0);
