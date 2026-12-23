# Calibrador de perillas · Plan regulador

Sitio estático (una sola página) para calibrar las perillas de un plan regulador por zona del transecto.
Casi todo corre en el navegador y los escenarios de calibración se guardan en el navegador de cada persona.
La única excepción es el avance del Diagnóstico Territorial (qué se marcó del checklist, los
datos conseguidos): ese sí se guarda en el servidor, por cantón, para que el equipo lo vea
desde cualquier computadora y el panel de administración de planoexactocr.com pueda leer un
resumen real — ver "Diagnóstico: avance guardado por cantón" más abajo.

## Contenido

- `public/index.html` — la herramienta.
- `public/etapas/etapas.js` — el proceso del plan regulador. Sirve tres secciones con el mismo código: **Etapas del PR** (todo), **Insumos** (etapas 1 a 5) y **Trámite** (8 a 10).
- `public/etapas/etapas.css` — estilos de esas secciones.
- `public/participacion/participacion.js` — **Participación ciudadana**: los momentos de participación por etapa, la audiencia pública y la matriz de respuestas.
- `public/participacion/participacion.css` — estilos de esa sección.
- `scripts/probar_etapas.mjs` — pruebas de la pestaña de etapas en un navegador simulado (necesita `npm install jsdom`).
- `scripts/probar_reglamentos.mjs` — pruebas de los diez borradores: que cada perilla citada exista, que las referencias `{{art:}}` apunten a un artículo real, que cada reglamento conecte las perillas que el catálogo le asigna y que el motor no deje tokens sin resolver.
- `scripts/probar_diagnostico.mjs` — pruebas de las conexiones automáticas del Diagnóstico (`auto: 'fuente|texto'` en `diagnostico-datos.js`): corre el mismo motor que usa la app (`PEBase.consultar`) contra los datos reales de archivo (`d-*.json`) para varios cantones de prueba (San José, Puntarenas, Talamanca), y confirma que cada fila realmente encuentra su dato. Las fuentes que dependen de un servicio en vivo (OSM/Overpass, WFS, ArcGIS) no se pueden probar sin red desde este sandbox; se listan aparte como "sin verificar", no como fallo. También revisa que ninguna fila use a la vez `auto` y `propio` (ver abajo).
- `scripts/probar_diagnostico_nube.mjs` — pruebas, en un navegador simulado, de que el avance del Diagnóstico ya no se mezcla entre cantones y de que se sincroniza con el servidor (sin pisar un avance local con uno más viejo de la nube).
- `scripts/probar_diagnostico_resumen.mjs` — pruebas de los endpoints `/api/diagnostico` y `/api/diagnostico/resumen` del Worker (D1 simulado con `node:sqlite`).
- `scripts/generar_diag_manifest.mjs` — regenera `public/diagnostico/diag-manifest.json` (cuántos puntos de checklist trae cada entregable/eje) a partir de `diagnostico-datos.js`. Correr después de tocar ese archivo; si no, el resumen del panel de administración calcula mal los porcentajes.

### `propio: true` en el Diagnóstico

Una fila del checklist de `diagnostico-datos.js` sin `auto` puede llevar, en su lugar, una de otras dos marcas (nunca las dos):

- `propio: true` — nunca va a tener botón automático: por su naturaleza (inventario in situ, conteo, entrevista, inspección de estado, gestión o análisis propio del equipo ante la municipalidad o el ente prestador) no existe un registro público que la calcule sola. En la grilla del Diagnóstico se pinta la fila entera en un tono gris.
- `cand: "texto"` — sí hay, o podría haber, una fuente pública real (se anota la institución y el registro), pero todavía no está conectada. Es una nota para una próxima sesión de trabajo; no cambia nada en pantalla.

Al momento de escribir esto: 68 filas con `auto` (se consiguen solas), 90 con `propio`, 31 con `cand`, de 242 en total. Las que quedan sin ninguna marca son, en su mayoría, investigación de escritorio cantón por cantón (leyes, votos de Sala IV, convenios municipales) que algún día podría conseguirse con una fuente de tipo "enlace", como ya pasa con `sinalevi-busqueda` en el DAE-012; o el dato ya está completo en la tabla de una fuente conectada, solo que como desglose (por distrito, por zona, por asentamiento) y no como un número único — para esas no hace falta ninguna marca, solo consultar esa fuente y leer la tabla; o simplemente no se han revisado todavía.

De las filas con `cand` revisadas hasta ahora, seis ya se conectaron de verdad al mirar los datos reales detrás: "Hogares con Necesidades Básicas Insatisfechas" (DAE-004.4) y "Familias por asentamiento" (DAE-004.2) reutilizan datos que ya traían fuentes conectadas (`inec-social-distrito`, y la columna `num_hogares` del MIVAH, declarada pero no sumada); "Estacionamientos públicos y privados" (DAE-006.3) suma una nueva categoría de OpenStreetMap (`amenity=parking`) al mismo patrón que ya usan parques y terminales; "Patrimonio Natural del Estado" y "Corredores biológicos" (DAE-003.2) son dos fuentes de SINAC completamente nuevas (`sinac-patrimonio-natural-estado`, `sinac-corredores-biologicos`), encontradas navegando el geoportal del SNIT — mismo servidor que ya usa la fuente de Áreas Silvestres Protegidas, pero sin verificar los nombres de sus campos, así que por ahora solo cuentan cuántos polígonos tocan el cantón, sin tabla de detalle. Otras dos resultaron ser candidatas falsas al revisar la fuente real: `cenagro-fincas` no trae tenencia de la tierra (su propio `alcance` ya lo decía) y el padrón del MEP no trae matrícula ni capacidad (eso se pide directo a la Dirección Regional), así que esa segunda pasó a `propio: true`. Y tres más resultaron ya resueltas sin necesitar conexión nueva, porque el desglose completo ya está en la tabla de la fuente conectada (población por distrito, asentamientos por ubicación, valores de suelo por zona).
- `public/reglamentos/textos.js` — **texto base de los reglamentos** (aquí se cargan los borradores).
- `public/reglamentos/motor.js` — conecta el texto con las perillas, el editor y la descarga en Word.
- `public/reglamentos/reglamentos.css` — estilos de la sección Reglamentos.
- `public/vendor/` — librerías incluidas (íconos Lucide, jsPDF, jsPDF-AutoTable, lz-string). No depende de CDN externos.
- `public/fonts/` — tipografía Public Sans incluida.
- `public/escudos.json` — escudos municipales de los 82 cantones (cantón → URL en el CDN de munis.cr). Lo usa la portada del PDF.
- `public/_headers` — cabeceras de seguridad y caché.
- `worker.js` — script del Worker: sirve el sitio y agrega los endpoints `/api/escudos`, `/api/base/*`, `/api/fuente` y los del Diagnóstico (ver abajo).
- `wrangler.jsonc` — configuración para Cloudflare Workers (static assets + el script de arriba).

## Diagnóstico: avance guardado por cantón

El checklist del Diagnóstico Territorial (qué información ya se consiguió, el dato o enlace
pegado, las notas y la síntesis por eje) se guarda en D1, una fila por cantón, en la tabla
`diagnostico_pr`:

- `GET  /api/diagnostico?canton=<nombre>` — trae el avance guardado de ese cantón (requiere cuenta).
- `POST /api/diagnostico` con `{canton, datos}` — lo guarda (requiere cuenta).
- `GET  /api/diagnostico/resumen` — **pública, sin cuenta**: para cada cantón con avance, cuántos puntos del checklist están marcados por eje y en total, comparado contra `diag-manifest.json`. La lee el panel de administración de planoexactocr.com (pestaña "Diagnóstico PR"), igual que lee `/api/matriz` del Atlas para la Matriz PR.

En el navegador (`public/diagnostico/diagnostico.js`), el avance vive namespaced por cantón
(`S.diagPorCanton[cantón]`, antes era un solo `S.diag` que se mezclaba entre cantones) y se
sincroniza solo: al abrir la pestaña de un cantón sin avance local, se trae el de la nube; al
marcar o escribir algo, con un rebote de 1.5s se empuja al servidor. Si el navegador ya tenía
avance propio para ese cantón, nunca se pisa con lo que traiga la nube — la próxima vez que
se guarde algo, lo de este navegador gana.

## Publicar en Cloudflare

### Opción A · GitHub + Cloudflare (recomendada, como PlanoExactoCR)
1. En GitHub, crea un repositorio vacío llamado `calibrador-pr`.
2. Sube esta carpeta al repositorio (Claude puede hacerlo si el repositorio existe).
3. En Cloudflare: **Workers & Pages → Create → Import a repository** → elige `calibrador-pr`.
   Deja el comando de despliegue por defecto (`npx wrangler deploy`).
4. Cada cambio que se suba al repositorio se publica solo.

### Opción B · Arrastrar y soltar, sin código
1. En Cloudflare: **Workers & Pages → Create → Pages → Upload assets**.
2. Nombre del proyecto: `calibrador-pr`.
3. Arrastra la carpeta `public` y pulsa **Deploy**.
4. Queda en `https://calibrador-pr.pages.dev`. Para actualizar, sube de nuevo la carpeta como nueva versión.

### Opción C · Línea de comandos
```
npx wrangler login
npx wrangler deploy
```

## Compartir

- **La herramienta:** comparte la URL del sitio.
- **Un escenario calibrado:** botón **Compartir enlace** en el encabezado. El enlace lleva el escenario completo (valores, zonas agregadas, tabla de usos y prácticas); quien lo abre lo ve cargado como un escenario nuevo, sin perder los suyos.
- **El documento:** botón **Booklet PDF**.

## Restringir el acceso (opcional)

Para que solo el equipo o la municipalidad la vean: Cloudflare **Zero Trust → Access → Applications → Add an application → Self-hosted**, con el dominio del sitio y una política por correo (por ejemplo, `@ecoplancr.com`). Es gratis hasta 50 usuarios.

## Dominio propio (opcional)

En el proyecto de Cloudflare: **Settings → Domains & Routes → Add custom domain**.

El dominio de esta herramienta es `calibra.planoexactocr.com` (antes `calibrador.planoexactocr.com`). El cambio de nombre se hace ahí mismo, en el panel de Cloudflare — no en este repositorio, porque el dominio no queda declarado en `wrangler.jsonc` ni en ningún otro archivo del sitio.

## Cómo está organizada

La barra de arriba sigue el proceso de elaboración de un plan regulador, no una lista de herramientas. Son seis secciones:

| Sección | Qué trae | Etapas del proceso |
| --- | --- | --- |
| **Etapas del PR** | El proceso completo con su avance, los procesos transversales, el marco normativo y los puntos a verificar antes de firmar unos TdR. | 1 a 10 |
| **Insumos** | Lo que tiene que estar listo antes de calibrar: preparación, mapa base, evaluación ambiental, diagnóstico y pronóstico. Casi todo lo resuelve el atlas o el equipo; acá se lleva el avance. | 1 a 5 |
| **Propuesta** | Las herramientas de calibración, en una segunda fila: Perillas, Calibrar, Prácticas incentivables, Ficha del transecto, Gráficos y Reglamentos. | 6 |
| **Participación** | Los momentos de participación etapa por etapa, la audiencia pública del art. 17 y la matriz de respuestas a las observaciones. | transversal + 7 |
| **Trámite** | Revisión del INVU, adopción por el Concejo con publicación en La Gaceta, y seguimiento. | 8 a 10 |
| **Glosario** | Glosario general del proceso: términos de las etapas, el trámite y la participación, más los conceptos y fórmulas del sistema de perillas. | — |

Dos detalles de implementación que conviene saber:

- **Insumos y Trámite no son módulos aparte.** Son la misma estructura de `etapas.js` con otro recorte de etapas (ver `VISTAS` en ese archivo). Así, una corrección en la norma llega a las tres secciones a la vez.
- **El avance es del plan, no del escenario.** El avance de las etapas (`S.etapas`) y el de participación (`S.pc`) quedan fuera del escenario a propósito: un mismo plan puede tener varios escenarios calibrados, y cambiar de escenario no debe mover la lista de pendientes ni las observaciones recibidas.

### Participación ciudadana

La estructura compartida la declara como proceso transversal: «talleres por etapa; el MAPRIOT 2025 la trata como proceso continuo, no solo como la audiencia final». Por eso la sección tiene las dos cosas:

- **Momentos de participación por etapa.** Ocho momentos, de mapear actores en la preparación a rendir cuentas en el seguimiento, cada uno con qué busca y qué deja por escrito. Ojo: esto es **guía de trabajo, no norma**. El MAPRIOT fija el principio de participación continua pero no una lista cerrada de talleres; cada cantón arma los suyos. Está dicho así en pantalla para que nadie lo cite como obligación legal.
- **Audiencia Pública (art. 17 Ley 4240).** Es la etapa 7 y se lee de la estructura compartida, así que si cambia la norma cambia sola.
- **Matriz de respuestas.** Tabla editable con cada observación recibida, la respuesta de la Municipalidad y si se acogió, se acogió en parte o no. Se copia con un botón para pegarla en el expediente que va al INVU.

## Etapas del Plan Regulador

Desde cada mapa del índice maestro, el botón **abrir atlas** lleva a
`atlas.planoexactocr.com/?canton=…&mapa=…`: el atlas elige ese cantón y abre ese mapa. Si el
mapa todavía no se puede dibujar, el atlas abre su estructura cartográfica en esa fila, que
es donde dice qué insumo le falta.

Dos cosas de la numeración que parecen errores y no lo son:

- La etapa 3 numera sus pasos **A1 a A9**, no E3.1 en adelante. Así los numera el desglose,
  porque son la ruta procedimental del EsIVA ante SETENA, no productos del plan.
- Un **hito de pago puede cubrir varios entregables**: el P5 cubre el 5 y el 6, el P6 el 7 y
  el 8, y el P7 el 9, el 10 y el 11. Cada entregable dice con cuáles comparte el suyo.


El recorrido completo, de la preparación preliminar a la publicación en La Gaceta: las 9 etapas
del MAPRIOT 2025 más el seguimiento, con sus productos, sus 15 entregables formales (que sirven
de hitos de pago) y el índice maestro de mapas.

**La estructura no está escrita en este repositorio.** Se lee de
`https://planoexactocr.com/data/estructura_pr.json`, el mismo archivo que lee
atlas.planoexactocr.com. La razón: si cada herramienta guardara su propia lista de etapas y su
propia numeración de mapas, se desincronizarían, y el expediente que llega al INVU no cuadraría
consigo mismo. Un solo archivo, dos lectores. Se genera con
`scripts/construir_estructura_pr.py` del repositorio `planoexactocr`, a partir del desglose de
entregables (Ley 4240, MAPRIOT 2025 del INVU y DE 44710-MINAE).

Cada producto y cada mapa declara **quién lo resuelve**:

- `acá` — lo hace el calibrador (zonificación, escenarios, demanda de suelo, capacidad de carga, reglamentos).
- `atlas` — la lámina la arma el atlas (mapa base y los cuatro componentes del IFA).
- `equipo consultor` — a mano: campo, laboratorio, trámite.

La etapa 3 (variable ambiental) además trae la **Matriz C** de compatibilidad zona × clase IFA y
la **Matriz D** de condicionante → norma → reglamento, que son las Fases II y III del EsIVA y le
tocan a esta herramienta.

El avance marcado se guarda en el navegador y es **del plan, no de un escenario**: cambiar de
escenario calibrado no mueve la lista de pendientes.

## Reglamentos (dentro de Propuesta)

Cada reglamento del plan (00 Generalidades a 09 Audiencia Pública) tiene un borrador cuyo texto está **conectado a las perillas**: al calibrar, los artículos y tablas se actualizan solos.

- **Ver resultado:** el texto final con los valores. Los valores en dorado fueron calibrados (distintos al de partida), en rojo están las perillas sin definir y en amarillo el texto por completar.
- **Editar texto:** se puede cambiar la redacción, agregar o mover artículos y capítulos e insertar valores del calibrador. Los cambios se guardan en el navegador y viajan con el escenario.
- **Descargar Word:** genera un .docx tamaño carta con tablas.
- **Descargar PDF:** genera un PDF tamaño carta a partir de la misma vista de «Ver resultado» (usa `vendor/html2canvas` + `vendor/jspdf`, paginado por artículo/tabla para no cortarlos a la mitad). Lleva portada propia (ver abajo) y el PDF siempre sale en tema claro, sin importar el tema de la pantalla desde la que se genera. Mientras se arma muestra un aviso con el paso real (qué página va), una barra de avance y un botón para cancelar: un reglamento largo toma su rato y un botón girando no dice si algo está pasando o si se colgó. El número de páginas que anuncia al empezar es una estimación —un bloque más alto que la página se reparte en varias—, así que al final informa el número de verdad.

### Portada del PDF

La primera página siempre es una portada: nombre de la municipalidad, escudo del cantón, título del reglamento y crédito de PlanoExactoCR.

- **Escudo municipal:** se pide al endpoint propio `/api/escudos?canton=<cantón>` (ver `worker.js`), que lo devuelve en base64. Hace falta el rodeo porque el CDN de munis.cr, donde viven los escudos, no manda cabeceras CORS y bloquea el hotlink: el navegador no puede meterlo en un canvas sin "ensuciarlo", y un canvas sucio no se puede exportar a PDF. El Worker sí lo puede pedir, porque corre en el borde de Cloudflare. Si el cantón no está en la base o el endpoint no responde en 8s, la portada sigue sin escudo (círculo con la palabra "Escudo").
- **Logo de PlanoExactoCR:** el isotipo va incrustado como SVG directo en `motor.js` (constante `PE_LOGO_SVG`), sin depender de red.
- **Por qué una copia propia y no la del atlas:** el atlas de PlanoExactoCR tiene este mismo endpoint, pero está detrás de Cloudflare Access con su propia política. Una petición desde otro dominio no lleva la cookie de sesión de ese dominio, así que Access la intercepta y devuelve la pantalla de login en vez del escudo. Con el endpoint en el propio Worker la petición es del mismo origen y viaja con la sesión de Access que el usuario ya tiene abierta. La contra es que la base está duplicada: si se corrige un escudo hay que corregirlo en `public/escudos.json` de acá **y** en `muni/escudos.json` del atlas.

El texto de los borradores es propio: lo redactó el equipo y acá se conecta a las perillas. El campo `fuente` de cada reglamento no es una atribución: se usa solo cuando hay una advertencia que dar sobre el contenido, y queda vacío cuando no hace falta.

Estado de los borradores: **los diez están redactados** y entre todos conectan las 83 perillas del catálogo.

- 00 Generalidades: fundamento jurídico, jerarquía de fuentes, vigencia, trámites, situaciones existentes, incentivos, comisión territorial, seguimiento, sanciones y terminología.
- 01 Zonificación y Forma Urbana.
- 02 Fraccionamiento y Urbanizaciones.
- 03 Mapa Oficial. Las tablas de inventario (bienes públicos, vialidad, zonas de interés municipal) son propias de cada cantón y quedan como `[[ ]]` para incorporarlas como anexo.
- 04 Renovación Urbana e Instrumentos de Gestión del Suelo. El listado de proyectos (RUA/RUV/RUU) es propio de cada cantón y queda como `[[ ]]`.
- 05 Construcciones, a partir del Reglamento de Construcciones del INVU.
- 06 Vialidad y Movilidad. El más extenso: cruza la clase de vía (mínimos de calzada y acera) con la zona del transecto (derecho de vía total y franja verde); el derecho de vía exigible es el mayor de los dos.
- 07 Espacio Público y Paisaje. Dotación por habitante, infraestructura verde, uso y conservación, arbolado, paisaje y patrimonio.
- 08 Publicidad Exterior. Condiciones por tipología de rótulo y vallas graduadas según la velocidad de la vía.
- 09 Audiencia Pública. Distingue la audiencia del artículo 17 (del plan) de la consulta de un proyecto cuya zona la exige.

### El glosario es la fuente única de las definiciones

El capítulo de terminología del reglamento 00 **no está escrito en `textos.js`**: se arma con el token `{{glosario:categorías|Título}}` a partir de `GLOS`, el glosario de la herramienta (`index.html`), que el calibrador expone en `window.CAL.GLOS`. Así una definición se corrige en un solo lugar y llega a la pantalla y al articulado a la vez; antes el riesgo era que el glosario dijera una cosa y el reglamento otra.

El glosario tiene 207 términos en once categorías. La categoría **Términos normativos** (88) es la que tiene efecto legal: es el vocabulario jurídico que usa el articulado (lote, acera, antejardín, visado, uso no conforme…), redactado como definición y no como explicación didáctica. Las categorías que describen la herramienta misma —*Alertas de coherencia* y *Resultados y fórmulas*— quedan fuera de los reglamentos por no tener efecto normativo; la lista de las que sí entran está en `GLOS_NORM`, al inicio de `motor.js`.

Al agregar una categoría nueva al glosario hay que darle su ícono en `GCAT_IC`, o la sección se pinta sin él.

Nota de estilo: desde noviembre 2026 la pestaña de Reglamentos tiene un diseño más moderno (tarjetas, barra lateral con insignias, tablas con cebra, reglas de color en encabezados). El host que arma `downloadPdf()` (clase `.rg-pdf-render` en `reglamentos.css`) fija su propia paleta clara —no hereda el tema oscuro de la pantalla— y reemplaza cada `color-mix()` por su color plano equivalente, porque `html2canvas` 1.4.1 no soporta ni el tema oscuro vía variables heredadas ni esa función CSS; sin esto el texto salía gris claro y las cajas oscuras eran ilegibles sobre el fondo blanco del PDF cuando se generaba desde una pantalla en modo oscuro.

Formato del texto en `textos.js`: ver el comentario al inicio de `motor.js`.
