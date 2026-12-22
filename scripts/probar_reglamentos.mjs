/* Prueba de los borradores de reglamento en un navegador simulado (jsdom).

   Carga el calibrador completo (index.html, que construye window.CAL con el catálogo real de
   perillas y zonas), los textos de los reglamentos y el motor, y luego pide al motor que
   arme cada reglamento para un cantón de prueba. Lo que verifica:

   - que cada {{tabla:CODIGO}} cite una perilla que exista de verdad en el catálogo;
   - que cada {{art:id}} apunte a un artículo que exista en ese mismo reglamento;
   - que no queden tokens {{...}} sin resolver en el texto ya armado;
   - que cada reglamento conecte al menos las perillas que el catálogo le asigna como propias.

   Necesita jsdom:  npm install jsdom
   Correr desde la raíz del repo:  node scripts/probar_reglamentos.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const lee = (f) => fs.readFileSync(path.join(RAIZ, 'public', f), 'utf8');

const fallos = [];
const ok = [];
function afirmar(cond, msg) { (cond ? ok : fallos).push(msg); }

/* ---------- navegador simulado ---------- */
const dom = new JSDOM(lee('index.html'), {
  runScripts: 'dangerously',
  url: 'https://calibrador.planoexactocr.com/',
  pretendToBeVisual: true
});
const win = dom.window;
win.fetch = () => Promise.reject(new Error('sin red en la prueba'));
win.matchMedia = win.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));

afirmar(!!win.CAL, 'index.html construye window.CAL con el catálogo de perillas');
if (!win.CAL) { informar(); process.exit(1); }

const CAL = win.CAL;
win.eval(lee('reglamentos/textos.js'));
const REG = win.REG_BASE;
afirmar(REG && Object.keys(REG).length > 0, 'textos.js registra los borradores en window.REG_BASE');

/* Cantón de prueba: el motor necesita datos y zonas para resolver los tokens. */
CAL.S.datos = Object.assign({}, CAL.S.datos, { canton: 'Cantón de prueba' });

/* El motor expone usedCodes() y build(), que son la fuente de verdad sobre qué perillas
   queda conectando un reglamento (contempla {{ficha}}, {{usos}}, {{zonas}} y {{practicas}},
   no solo las tablas) y sobre cómo queda armado el texto. La prueba usa esas funciones en
   lugar de rehacer el conteo con expresiones regulares. */
win.eval(lee('reglamentos/motor.js'));
const MOTOR = win.REG;
afirmar(!!(MOTOR && MOTOR.build && MOTOR.usedCodes), 'motor.js expone build() y usedCodes()');

const NOMBRES_PERILLA = new Set(CAL.P.map((p) => p.code));

/* Perillas que el catálogo asigna a cada reglamento como su reglamento principal. */
const propias = {};
CAL.P.forEach((p) => {
  const m = String(p.reg || '').match(/^(\d\d)/);
  if (!m) return;
  (propias[m[1]] = propias[m[1]] || []).push(p.code);
});

for (const id of Object.keys(REG).sort()) {
  const r = REG[id];
  const ids = [];
  const textos = [];
  r.caps.forEach((c) => {
    if (c.x) textos.push(c.x);
    (c.arts || []).forEach((a) => { ids.push(a.id); textos.push(a.x || ''); });
  });
  const todo = textos.join('\n');

  const dupes = ids.filter((x, i) => ids.indexOf(x) !== i);
  afirmar(dupes.length === 0, `${id}: no repite ids de artículo (${dupes.join(', ') || 'ninguno'})`);

  const refs = [...todo.matchAll(/\{\{art:([^}|]+)\}\}/g)].map((m) => m[1].trim());
  const rotas = [...new Set(refs)].filter((x) => !ids.includes(x));
  afirmar(rotas.length === 0, `${id}: las ${new Set(refs).size} referencias {{art:}} apuntan a artículos que existen (rotas: ${rotas.join(', ') || 'ninguna'})`);

  /* Un {{...}} escrito dentro de un marcador [[por completar]] nunca se resuelve: el motor
     toma primero el [[ ]] completo y muestra su contenido tal cual, así que el token queda
     visible como texto crudo en pantalla y en el PDF. */
  const anidados = [...todo.matchAll(/\[\[([^\[\]]*)\]\]/g)]
    .flatMap((m) => [...m[1].matchAll(/\{\{([^{}]+)\}\}/g)].map((x) => x[1]));
  afirmar(anidados.length === 0, `${id}: no anida tokens dentro de [[por completar]] (${[...new Set(anidados)].join(', ') || 'ninguno'})`);

  /* usedCodes también registra el argumento de {{z:...}}, que no siempre es una perilla:
     codigo, nombre y estrategia son datos de la zona del artículo. */
  const NO_PERILLA = new Set(['codigo', 'nombre', 'estrategia']);
  const citadas = [...MOTOR.usedCodes(r)].filter((c) => !NO_PERILLA.has(c));
  const inexistentes = citadas.filter((c) => !NOMBRES_PERILLA.has(c));
  afirmar(inexistentes.length === 0, `${id}: las ${citadas.length} perillas que cita existen en el catálogo (inexistentes: ${inexistentes.join(', ') || 'ninguna'})`);

  const mias = propias[id] || [];
  const sinConectar = mias.filter((c) => !citadas.includes(c));
  afirmar(sinConectar.length === 0, `${id}: conecta sus ${mias.length} perillas propias (sin conectar: ${sinConectar.join(', ') || 'ninguna'})`);
}

/* ---------- el motor arma el texto sin dejar tokens sueltos ---------- */
for (const id of Object.keys(REG).sort()) {
  CAL.S.regSel = id;
  let armado = null;
  try {
    armado = MOTOR.build(id);
  } catch (e) {
    afirmar(false, `${id}: el motor arma el reglamento sin reventar (${e.message})`);
    continue;
  }
  afirmar(!!(armado && armado.blocks && armado.blocks.length), `${id}: el motor lo arma y devuelve bloques (${armado && armado.blocks ? armado.blocks.length : 0})`);
  if (!armado) continue;
  const plano = JSON.stringify(armado.blocks);
  const sueltos = [...plano.matchAll(/\{\{([^}]{1,40})\}\}/g)].map((m) => m[1]);
  afirmar(sueltos.length === 0, `${id}: no deja tokens sin resolver (${[...new Set(sueltos)].join(', ') || 'ninguno'})`);
}

/* ---------- informe ---------- */
function informar() {
  ok.forEach((m) => console.log('  ok  ' + m));
  fallos.forEach((m) => console.log('FALLO ' + m));
  console.log(`\n${ok.length} ok, ${fallos.length} fallos`);
}
informar();
process.exit(fallos.length ? 1 : 0);
