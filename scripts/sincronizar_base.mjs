/* Sincroniza public/base/ con la información base compartida de planoexactocr.com.

   Qué es public/base/: una copia de respaldo, no una versión aparte. La información base
   (cédula de cantones, catálogo de fuentes y el lector pe-base.js) vive en el repositorio de
   PlanoExactoCR, en data/base/, y la comparten el atlas, este calibrador y escucha. Acá se
   guarda una copia por dos razones: el lector es código y conviene que viaje con la app
   (versionado junto a ella), y los datos sirven de respaldo si el sitio de origen no responde.

   Cuando se agregue o corrija una fuente, se hace allá y se corre esto acá:

     node scripts/sincronizar_base.mjs                 (baja de planoexactocr.com)
     node scripts/sincronizar_base.mjs ../planoexactocr   (copia desde el repo local)

   Si los archivos quedaron distintos, avisa cuáles cambiaron. */

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DESTINO = join(RAIZ, 'public', 'base');
const ARCHIVOS = ['cantones.json', 'fuentes.json', 'pe-base.js', 'mapas.json', 'd-inec-poblacion.json', 'd-inec-social.json', 'd-inec-empleo.json', 'd-arqueologia-mncr.json', 'd-salud-ccss.json', 'd-poblacion-ccss.json', 'd-edad-ccss.json', 'd-acueductos-asadas.json', 'd-concesiones-agua.json', 'd-electricidad.json', 'd-zmt.json', 'd-oij-delitos.json', 'd-patrimonio-bienes.json', 'd-idh-pnud.json', 'd-vitales-inec.json', 'd-censo2011-social.json', 'd-cultivos.json', 'd-valor-suelo.json', 'd-icn.json', 'd-fincas-cenagro.json'];
const ORIGEN_WEB = 'https://planoexactocr.com/data/base';

async function leerDeRepo(repo, archivo) {
  const p = join(resolve(repo), 'data', 'base', archivo);
  if (!existsSync(p)) throw new Error(`no existe ${p}`);
  return readFile(p, 'utf8');
}

async function leerDeWeb(archivo) {
  const r = await fetch(`${ORIGEN_WEB}/${archivo}`, { redirect: 'follow' });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
}

const repo = process.argv[2];
await mkdir(DESTINO, { recursive: true });

let cambios = 0, fallos = 0;
for (const archivo of ARCHIVOS) {
  let nuevo;
  try {
    nuevo = repo ? await leerDeRepo(repo, archivo) : await leerDeWeb(archivo);
  } catch (e) {
    console.error(`  ✗ ${archivo}: ${e.message}`);
    fallos++;
    continue;
  }
  if (archivo.endsWith('.json')) {
    try { JSON.parse(nuevo); } catch { console.error(`  ✗ ${archivo}: no es JSON válido, no se copia`); fallos++; continue; }
  }
  const destino = join(DESTINO, archivo);
  const actual = existsSync(destino) ? await readFile(destino, 'utf8') : null;
  if (actual === nuevo) { console.log(`  = ${archivo} (sin cambios)`); continue; }
  await writeFile(destino, nuevo);
  console.log(`  ↻ ${archivo} actualizado`);
  cambios++;
}

console.log(cambios ? `\n${cambios} archivo(s) actualizado(s): revisá y hacé commit.` : '\nTodo al día.');
if (fallos) { console.error(`${fallos} archivo(s) no se pudieron traer.`); process.exit(1); }
