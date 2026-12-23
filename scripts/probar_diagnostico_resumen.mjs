/* Prueba de los endpoints nuevos de avance del Diagnóstico (apiDiagnostico/apiDiagnosticoResumen
   en worker.js): guardar el avance de un cantón, leerlo de vuelta, y que el resumen agregado
   cuente bien los puntos marcados contra el total de diag-manifest.json.

   D1 se simula con node:sqlite (misma forma prepare/bind/run/first/all que usa Cloudflare).
   Correr:  node --experimental-sqlite scripts/probar_diagnostico_resumen.mjs
   (si el flag no hace falta en tu versión de Node, igual no estorba) */
import { DatabaseSync } from 'node:sqlite';
import { apiDiagnostico, apiDiagnosticoResumen } from '../worker.js';

const fallos = [];
const ok = [];
function afirmar(cond, msg) { (cond ? ok : fallos).push(msg); if (!cond) console.error('FALLO:', msg); }

// ---------- D1 de mentira ----------
const sqlite = new DatabaseSync(':memory:');
function envConSQLite() {
  return {
    DB: {
      prepare(sql) {
        const sqlite3 = sql.replace(/\bON CONFLICT \(canton\) DO UPDATE SET (.+)$/i, (_, sets) => {
          // node:sqlite soporta "ON CONFLICT DO UPDATE SET" igual que D1/SQLite real.
          return `ON CONFLICT (canton) DO UPDATE SET ${sets}`;
        });
        const stmt = sqlite.prepare(sqlite3);
        return {
          bind: (...args) => ({
            run: async () => stmt.run(...args),
            first: async () => stmt.get(...args) || null,
            all: async () => ({ results: stmt.all(...args) }),
          }),
          run: async () => stmt.run(),
          first: async () => stmt.get() || null,
          all: async () => ({ results: stmt.all() }),
        };
      },
    },
  };
}

// ---------- manifiesto real, servido como si fuera env.ASSETS.fetch ----------
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const RAIZ = dirname(dirname(fileURLToPath(import.meta.url)));
const manifiesto = JSON.parse(readFileSync(join(RAIZ, 'public/diagnostico/diag-manifest.json'), 'utf8'));

function envCompleto() {
  const base = envConSQLite();
  base.ASSETS = { fetch: async () => ({ json: async () => manifiesto }) };
  return base;
}

const url = new URL('https://calibra.planoexactocr.com/api/diagnostico');

// 1) Cantón sin avance guardado todavía → datos: null
{
  const env = envCompleto();
  const u = new URL(url); u.searchParams.set('canton', 'Santa Cruz');
  const r = await apiDiagnostico(u, { method: 'GET' }, env, { correo: 'persona@muni.go.cr' });
  const d = await r.json();
  afirmar(d.ok === true && d.datos === null, 'cantón sin avance devuelve datos: null');
}

// 2) Guardar avance de Santa Cruz: 3 de 6 puntos de DAE-001 marcados, 2 de 5 de DAE-002.
{
  const env = envCompleto();
  const datosSantaCruz = { ck: { 'DAE-001': { 0: true, 1: true, 2: true }, 'DAE-002': { 0: true, 1: true } } };
  const rPost = await apiDiagnostico(url, {
    method: 'POST', json: async () => ({ canton: 'Santa Cruz', datos: datosSantaCruz }),
  }, env, { correo: 'persona@muni.go.cr' });
  afirmar((await rPost.json()).ok === true, 'POST guarda el avance de Santa Cruz');

  const u = new URL(url); u.searchParams.set('canton', 'Santa Cruz');
  const rGet = await apiDiagnostico(u, { method: 'GET' }, env, { correo: 'x' });
  const d = await rGet.json();
  afirmar(d.ok && d.datos && d.datos.ck['DAE-001'][0] === true, 'GET recupera el mismo avance guardado');

  // Reusar el mismo env (misma base) para el resumen de abajo.
  globalThis.__envCompartido = env;
}

// 3) Guardar también un segundo cantón (Liberia), con menos avance, usando EL MISMO env
//    (la misma base en memoria) para que el resumen vea ambos cantones.
{
  const env = globalThis.__envCompartido;
  const datosLiberia = { ck: { 'DAE-003': { 0: true } } };
  await apiDiagnostico(url, { method: 'POST', json: async () => ({ canton: 'Liberia', datos: datosLiberia }) }, env, { correo: 'otra@muni.go.cr' });

  const rResumen = await apiDiagnosticoResumen(new URL('https://calibra.planoexactocr.com/api/diagnostico/resumen'), { method: 'GET' }, env);
  const d = await rResumen.json();
  afirmar(d.ok === true, 'el resumen responde ok');
  afirmar(d.totalGlobal === 54, 'el total global son los 54 puntos del manifiesto (encontrado: ' + d.totalGlobal + ')');
  afirmar(d.cantones.length === 2, 'el resumen trae los 2 cantones guardados (encontrado: ' + d.cantones.length + ')');

  const sc = d.cantones.find((c) => c.canton === 'Santa Cruz');
  afirmar(!!sc, 'Santa Cruz aparece en el resumen');
  afirmar(sc && sc.marcadosTotal === 5, 'Santa Cruz: 5 puntos marcados en total (3+2) — encontrado: ' + (sc && sc.marcadosTotal));
  afirmar(sc && sc.porEje.social.marcados === 5 && sc.porEje.social.total === 11, 'Santa Cruz, eje social: 5 de 11 — encontrado: ' + JSON.stringify(sc && sc.porEje.social));
  afirmar(sc && sc.porEje.fisico.marcados === 0, 'Santa Cruz, eje físico: nada marcado todavía');

  const lib = d.cantones.find((c) => c.canton === 'Liberia');
  afirmar(lib && lib.marcadosTotal === 1, 'Liberia: 1 punto marcado — encontrado: ' + (lib && lib.marcadosTotal));
}

// 4) Falta el cantón en GET/POST → 400, no se cae.
{
  const env = envCompleto();
  const rGet = await apiDiagnostico(new URL(url), { method: 'GET' }, env, { correo: 'x' });
  afirmar(rGet.status === 400, 'GET sin ?canton= responde 400');
  const rPost = await apiDiagnostico(url, { method: 'POST', json: async () => ({ datos: {} }) }, env, { correo: 'x' });
  afirmar(rPost.status === 400, 'POST sin canton responde 400');
}

console.log(`\n${ok.length} ok, ${fallos.length} fallos.`);
if (fallos.length) process.exit(1);
