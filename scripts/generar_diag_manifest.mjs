// Genera public/diagnostico/diag-manifest.json: cuántos puntos de checklist trae cada
// entregable (DAE) y cada eje del Diagnóstico Territorial. Lo usa el Worker para calcular,
// sin repetir a mano la estructura, qué tan completo está el avance de cada cantón (la
// cuenta de marcados vive en D1; el total de cuántos hay que marcar vive acá).
//
// Correr después de tocar diagnostico-datos.js:  node scripts/generar_diag_manifest.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, "..");

// diagnostico-datos.js es un script de navegador (usa "window"); se le da un "window" de
// mentira para capturar lo que asigna, sin tocar el archivo real.
global.window = globalThis;
await import(join(RAIZ, "public/diagnostico/diagnostico-datos.js"));
const EJES = globalThis.DIAG_EJES || [];

const manifiesto = {
  generado: new Date().toISOString(),
  ejes: EJES.map((e) => {
    const entregables = e.entregables.map((ent) => ({ id: ent.id, t: ent.t, n: (ent.ck || []).length }));
    const total = entregables.reduce((s, x) => s + x.n, 0);
    return { id: e.id, t: e.t, entregables, total };
  }),
};
manifiesto.totalGlobal = manifiesto.ejes.reduce((s, e) => s + e.total, 0);

const destino = join(RAIZ, "public/diagnostico/diag-manifest.json");
writeFileSync(destino, JSON.stringify(manifiesto, null, 2) + "\n");
console.log(`Listo: ${destino}`);
console.log(`${manifiesto.ejes.length} ejes, ${manifiesto.ejes.reduce((s, e) => s + e.entregables.length, 0)} entregables, ${manifiesto.totalGlobal} puntos de checklist en total.`);
