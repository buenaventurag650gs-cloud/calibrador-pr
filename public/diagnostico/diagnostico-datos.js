/* Diagnóstico Territorial — datos base (etapa 4 del MAPRIOT 2025 del INVU).

   De dónde sale esta estructura: de la Tabla 11 "Criterios de Revisión Diagnóstico
   Territorial — Análisis por Ejes" del MAPRIOT (los 12 entregables DAE-001 a DAE-012,
   agrupados en los cinco ejes que define el numeral 2.9.2) y del numeral 2.9.1.2
   "Componentes de Datos Específicos para el Diagnóstico Territorial" (de ahí sale el
   checklist de información que hay que ir consiguiendo). El texto de las descripciones y
   del checklist es propio: resume lo que pide el MAPRIOT, no lo transcribe.

   Lo que guarda esta estructura es fijo (no se calibra ni cambia por cantón); lo que sí
   cambia por plan es el avance (qué se marcó), el dato u enlace conseguido por cada punto
   del checklist, y lo escrito en notas y síntesis, que vive en el estado del calibrador
   (S.diag) — ver diagnostico.js.

   Cada punto del checklist es un objeto { t, fuente? }: "t" es el texto del punto, y
   "fuente" (cuando existe) es el nombre de una institución de la lista "fuentes" de su
   propio eje, para la que sabemos un sitio oficial estable — ver DIAG_FUENTES_URL más abajo.
   Solo se etiqueta cuando hay UNA institución clara con un sitio en el que confiamos; un
   punto que depende de datos propios de la municipalidad o que mezcla varias instituciones
   se deja sin "fuente" (el campo para pegar el dato/enlace conseguido sirve igual).
   Importante: el enlace de "fuente" lleva al sitio general de la institución, no al dato
   exacto — es un punto de partida para ir a buscarlo, no un atajo directo al dato. */

window.DIAG_FUENTES_URL = {
  'INEC': 'https://www.inec.cr',
  'MSP': 'https://www.msp.go.cr',
  'MIDEPLAN': 'https://www.mideplan.go.cr',
  'INDER': 'https://www.inder.go.cr',
  'IFAM': 'https://www.ifam.go.cr',
  'SNIT': 'https://www.snitcr.go.cr',
  'SINAC': 'https://www.sinac.go.cr',
  'MOPT': 'https://www.mopt.go.cr',
  'AyA': 'https://www.aya.go.cr',
  'ICE / CNFL / cooperativa eléctrica': 'https://www.grupoice.com',
  'MEIC': 'https://www.meic.go.cr',
  'Presidencia de la República': 'https://www.presidencia.go.cr',
  'SINALEVI': 'https://www.pgrweb.go.cr/scij/',
  'Sala Constitucional': 'https://www.poder-judicial.go.cr',
  'ARESEP': 'https://www.aresep.go.cr'
};

window.DIAG_EJES = [
  {
    id: 'social', t: 'Eje Social',
    ic: 'users',
    resumen: 'Quiénes viven en el cantón, cómo han cambiado y qué rasgos culturales e históricos distinguen al territorio.',
    fundamento: 'Ley de Planificación Urbana N.°4240, art. 16 inc. b)',
    fuentes: ['INEC', 'MSP', 'MIDEPLAN', 'INDER', 'IFAM', 'PNUD', 'Fuentes propias del Gobierno Local'],
    entregables: [
      { id: 'DAE-001', t: 'Diagnóstico de Población',
        desc: 'Panorama demográfico del área a planificar: cuántos habitantes tiene, cómo se distribuyen por edad, sexo y distrito, y hacia dónde va creciendo.',
        fundamento: 'Ley 4240, art. 16 inc. b)',
        ck: [
          { t: 'Población total y por distrito, último Censo Nacional (INEC)', fuente: 'INEC' },
          { t: 'Proyecciones de población actualizadas (INEC/MIDEPLAN)', fuente: 'INEC' },
          { t: 'Distribución por edad y sexo', fuente: 'INEC' },
          { t: 'Población por zona urbana y rural', fuente: 'INEC' },
          { t: 'Tasa de crecimiento poblacional intercensal', fuente: 'INEC' },
          { t: 'Indicadores de seguridad ciudadana del cantón (MSP)', fuente: 'MSP' }
        ] },
      { id: 'DAE-002', t: 'Análisis Cultural y Social del Territorio',
        desc: 'Rasgos culturales, históricos y sociales de la población, y cómo se distribuyen en el territorio, incluidos los territorios indígenas donde los haya.',
        fundamento: 'Ley 4240, art. 16 inc. b); Ley Orgánica del Ambiente N.°7554, art. 30 inc. a)',
        ck: [
          { t: 'Prácticas culturales y festividades locales dominantes' },
          { t: 'Sitios históricos y de valor patrimonial identificados' },
          { t: 'Actores comunales, económicos e institucionales clave' },
          { t: 'Territorios indígenas dentro del área (si aplica)', fuente: 'INDER' },
          { t: 'Estructura social por barrio o comunidad' }
        ] }
    ]
  },
  {
    id: 'fisico', t: 'Eje Físico Espacial',
    ic: 'map',
    resumen: 'Cómo está ocupado hoy el territorio: usos del suelo, infraestructura, servicios y la forma en que se mueve la gente dentro de él.',
    fundamento: 'Ley 4240, art. 16 incs. b), c), d), e), f) y g); Ley Orgánica del Ambiente N.°7554, art. 29 inc. a)',
    fuentes: ['IGN', 'SNIT', 'AyA', 'ICE / CNFL / cooperativas eléctricas', 'MOPT', 'CNE', 'SINAC', 'Fuentes propias del Gobierno Local'],
    entregables: [
      { id: 'DAE-003', t: 'Informe del Uso Actual del Suelo',
        desc: 'Análisis de cómo está ocupado el territorio hoy: vivienda, comercio, industria, agricultura, áreas protegidas, y los patrones de crecimiento urbano.',
        fundamento: 'Ley 4240, art. 16; Ley 7554, art. 54',
        ck: [
          { t: 'Mapa de uso actual del suelo por categoría (vivienda, comercio, industria, agrícola, etc.)', fuente: 'SNIT' },
          { t: 'Áreas Silvestres Protegidas y otras áreas bajo régimen especial', fuente: 'SINAC' },
          { t: 'Áreas de protección forestal y de riesgo por amenazas naturales' },
          { t: 'Patrones y dirección del crecimiento urbano' },
          { t: 'Valor del suelo por zona (plataforma de valores de Hacienda)' }
        ] },
      { id: 'DAE-004', t: 'Informe de Asentamientos Informales e Irregulares',
        desc: 'Dónde hay asentamientos sin regularizar, cuántas familias involucran y en qué condiciones viven.',
        fundamento: 'Ley 4240, art. 16 inc. g)',
        ck: [
          { t: 'Ubicación y extensión de asentamientos informales o irregulares' },
          { t: 'Cantidad aproximada de familias por asentamiento' },
          { t: 'Acceso a servicios básicos (agua, electricidad, saneamiento)' },
          { t: 'Condición socioeconómica de los hogares' }
        ] },
      { id: 'DAE-005', t: 'Informe de Intervención Potencial por Renovación Urbana',
        desc: 'Espacios con potencial de renovación urbana, sus restricciones legales y la infraestructura de servicios con que ya cuentan.',
        fundamento: 'Ley 4240, art. 16 inc. d)',
        ck: [
          { t: 'Áreas o inmuebles con potencial de renovación urbana' },
          { t: 'Restricciones legales o patrimoniales sobre esas áreas' },
          { t: 'Infraestructura de servicios disponible en el sitio' }
        ] },
      { id: 'DAE-006', t: 'Estudio Básico de Circulación y Transporte',
        desc: 'Cómo se mueve la gente y los vehículos: la red vial nacional y cantonal, el transporte público y los puntos de mayor flujo.',
        fundamento: 'Ley 4240, art. 16 inc. d)',
        // Las fuentes que se arman solas para este entregable (rutas de bus de ARESEP, red
        // vial nacional del MOPT, puentes de LANAMME) ya no se declaran acá: viven en el
        // catálogo compartido data/base/fuentes.json del repositorio de PlanoExactoCR, que
        // dice qué fuente alimenta qué punto del DAE. Así la misma base la pueden usar el
        // atlas y escucha, y agregar una fuente no obliga a tocar el calibrador.
        ck: [
          { t: 'Red vial nacional y cantonal del área (MOPT / municipalidad)', fuente: 'MOPT' },
          { t: 'Rutas y paradas de transporte público', fuente: 'ARESEP' },
          { t: 'Terminales de buses y paradas de taxi' },
          { t: 'Principales flujos vehiculares y peatonales', fuente: 'MOPT' }
        ],
        /* Primer borrador del desarrollo técnico de este entregable (ver "desarrollo" en
           diagnostico.js): se arma con las capas reales que ya tiene catalogadas el atlas
           municipal para el eje "Transporte e infraestructura vial" (muni/capas.json) — red
           vial cantonal (IGN/SNIT) y nacional (MOPT), rutas de autobús y tren (ARESEP),
           estaciones de conteo vehicular TPD (MOPT) y puentes de la Red Vial Nacional
           (LANAMME) — más el inventario de infraestructura (aeródromos y puertos). De todas
           ellas, las de rutas de autobús (ARESEP), red vial nacional (MOPT) y puentes
           (LANAMME) ya se arman solas por cantón desde el catálogo compartido; las demás
           quedan pendientes; este borrador deja dicho qué capa responde a qué punto del
           checklist, para que la persona lo complete y lo ajuste. */
        borrador: {
          base: 'Red vial nacional y cantonal — La cartografía base se apoya en dos capas ya catalogadas en el atlas municipal, ambas recortables al cantón: la Red vial cantonal (IGN, escala 1:5 mil, servida por el SNIT), que incluye vialidad municipal, nacional, autopistas y línea férrea; y la Red vial nacional (MOPT), que aporta la jerarquía oficial de la red clasificada. Juntas permiten separar la vialidad que administra la municipalidad de la que es competencia del MOPT, paso previo para definir derechos de vía y retiros en el reglamento de vialidad.\n\nTransporte público y privado — Las rutas de autobús concesionadas (ARESEP) se consultan en vivo desde este mismo entregable (tabla más abajo: código CTP, operador, distancia y nombre de cada ramal, filtrados al cantón activo); el mismo servicio trae, en capas adicionales, el recorrido del tren, taxi, correo y cabotaje donde apliquen. Para un cantón sin línea férrea ni cabotaje relevante, el insumo principal de este punto son las rutas de autobús.\n\nTerminales y puntos de intercambio — El inventario de infraestructura del atlas ubica aeródromos y puertos como puntos de intercambio. No hay todavía, ni en el atlas ni en una fuente nacional abierta identificada, una capa de paradas o terminales de autobús georreferenciadas; ese dato, de no existir para este cantón, habría que levantarlo en campo o solicitarlo a los operadores de las rutas concesionadas.\n\nPrincipales flujos vehiculares — Las estaciones de conteo vehicular de Tránsito Promedio Diario (TPD) del MOPT, también recortables al cantón, son el insumo que responde directamente a este punto del MAPRIOT: ubican dónde el MOPT mide el flujo y permiten, una vez consultadas, identificar los tramos de mayor circulación dentro del cantón.\n\nInfraestructura complementaria — El inventario de puentes de la Red Vial Nacional (LANAMME) y los puntos de siniestralidad vial 2021-2025 (COSEVI) no son parte literal del listado del MAPRIOT para este entregable, pero sí son un insumo natural para el análisis: los primeros documentan posibles restricciones de carga o altura, y los segundos señalan concentraciones de riesgo que suelen coincidir con conflictos de uso del suelo sobre la vía pública.',
          analisis: 'A partir de esta base cartográfica, el análisis de este entregable debería: clasificar jerárquicamente la red (nacional, cantonal, calles locales) y definir, para cada categoría, derecho de vía y retiro mínimo en el reglamento de vialidad del plan regulador.\n\nCruzar las rutas de transporte público con los usos propuestos, para evitar zonificar residencial de baja densidad sin cobertura de transporte público, y para identificar los corredores donde sí conviene concentrar densidad o usos mixtos.\n\nUbicar los puntos de intercambio (aeródromos, terminales) dentro del análisis de compatibilidad de usos —franjas de aproximación, ruido—, coordinando con la autoridad competente donde corresponda.\n\nUna vez consultadas las estaciones TPD del MOPT, identificar los tramos de mayor flujo vehicular del cantón y contrastarlos con los puntos de conflicto peatonal (cercanías a centros educativos, de salud o comerciales) para proponer intervenciones de movilidad.\n\nSuperponer los puntos de siniestralidad vial del COSEVI sobre la red clasificada, para que el plan regulador priorice las intervenciones de seguridad vial donde el histórico de accidentes ya identifica un problema.\n\nDejar constancia, en el propio reglamento, de qué tramos dependen del MOPT (no modificables directamente por el plan regulador) y cuáles son cantonales, para que la propuesta de vialidad del plan sea jurídicamente consistente con quién tiene la competencia sobre cada vía.'
        } },
      { id: 'DAE-007', t: 'Informe de Servicios Públicos',
        desc: 'Estado de agua potable, alcantarillado, hidrantes y manejo de residuos: su cobertura, capacidad y las brechas pendientes.',
        fundamento: 'Ley 4240, art. 16 inc. f)',
        ck: [
          { t: 'Cobertura y capacidad del acueducto (AyA o ASADA local)', fuente: 'AyA' },
          { t: 'Cobertura de alcantarillado sanitario y pluvial', fuente: 'AyA' },
          { t: 'Ubicación de hidrantes', fuente: 'AyA' },
          { t: 'Sistema de recolección y gestión de residuos sólidos' },
          { t: 'Cobertura eléctrica (ICE, CNFL o cooperativas)', fuente: 'ICE / CNFL / cooperativa eléctrica' }
        ],
        // Las tablas de acueductos comunales (ARESEP), concesiones de agua (MINAE), hidrantes
        // (ARESEP, capa en vivo pero con cobertura parcial) y operadores eléctricos y postes
        // (ARESEP) salen solas del catálogo compartido data/base/fuentes.json, igual que en
        // DAE-006. Alcantarillado y residuos sólidos no tienen todavía una fuente nacional
        // abierta, y el borrador lo dice.
        borrador: {
          base: 'Agua potable — Las tablas de este entregable arman, para el cantón elegido, los acueductos comunales que la ARESEP tenía registrados (ASADAS, CAAR y asociaciones, con su zona, tipo de sistema y abonados) y las concesiones de agua vigentes de la Dirección de Agua del MINAE por tipo de fuente, con el caudal otorgado en litros por segundo. Ninguna de las dos mide por sí sola la cobertura ni la capacidad del servicio, y no incluyen los sistemas operados directamente por el AyA ni por municipalidades: para ese punto del MAPRIOT hay que solicitar al AyA y a cada administrador local la cobertura real, la capacidad disponible y los proyectos de ampliación.\n\nAlcantarillado sanitario y pluvial — No hay todavía una fuente nacional abierta identificada que permita armar este punto por cantón. Habría que pedirlo al AyA (o al operador local del alcantarillado) y a la unidad técnica municipal de gestión vial para el alcantarillado pluvial, indicando qué zonas cuentan con red y cuáles dependen de tanques sépticos.\n\nHidrantes — Las tablas de este entregable arman, para el cantón elegido, la capa nacional de hidrantes de la Comisión de Hidrantes (ARESEP, AyA, ESPH y Bomberos), con su dirección, el acueducto que los abastece y si están operativos. Esta capa tiene cobertura PARCIAL (a diciembre de 2026, 37 de los 84 cantones, sobre todo Valle Central y algunos de Guanacaste): si el cantón elegido da 0 hidrantes, puede ser que la Comisión de Hidrantes todavía no lo haya mapeado, no que no existan; conviene confirmarlo con el AyA o la ASADA local antes de asumir que no hay.\n\nResiduos sólidos — Este punto no tiene fuente nacional armada. El insumo natural es el Plan Municipal de Gestión Integral de Residuos Sólidos de la municipalidad, si lo tiene, junto con la cobertura de recolección, la frecuencia y el sitio de disposición final que informe la unidad municipal responsable.\n\nCobertura eléctrica — Se arma con los límites de los operadores eléctricos que envió cada uno a la ARESEP, cruzados con el cantón (qué operador lo cubre y qué porcentaje de su área), y con el número de postes registrados. Muestra qué empresa presta el servicio y dónde hay tendido, pero no el porcentaje de viviendas conectadas; ese dato lo tiene el operador.',
          analisis: 'A partir de esta base, el análisis de este entregable debería: contrastar las zonas con mayor crecimiento proyectado (Diagnóstico de Población) con la capacidad de los acueductos que las sirven, para no proponer densidad donde la fuente de agua no alcanza.\n\nComparar el caudal concesionado con la demanda esperada según las densidades de la propuesta de zonificación, e identificar las zonas que dependen de un solo acueducto comunal o de una sola fuente.\n\nDelimitar, con el AyA y la municipalidad, las zonas con alcantarillado sanitario y las que seguirán con tanque séptico, y condicionar en el reglamento las densidades y usos permitidos en estas últimas.\n\nVerificar que los hidrantes existan y tengan presión en las zonas de mayor densidad y en los corredores de uso comercial o industrial propuestos.\n\nDejar claro qué operador eléctrico atiende cada zona y si hay áreas pobladas o por poblar sin tendido, para que la propuesta no deje desarrollos fuera del alcance de la red.\n\nRegistrar en el propio informe qué puntos quedaron cubiertos con datos oficiales y cuáles dependen de información que el cantón debe entregar, para que el expediente muestre con qué se sustentó cada conclusión.'
        } },
      { id: 'DAE-008', t: 'Informe de Servicios Comunales',
        desc: 'Parques, áreas verdes, plazas y facilidades comunales —educación, salud, cultura, deporte— disponibles para la comunidad.',
        fundamento: 'Ley 4240, art. 16 inc. e)',
        ck: [
          { t: 'Parques, plazas y áreas verdes existentes' },
          { t: 'Centros de salud (EBAIS, clínicas) y centros educativos' },
          { t: 'Instalaciones deportivas y centros comunales' },
          { t: 'Bibliotecas, museos y centros culturales' },
          { t: 'Mercados públicos y centros de cuido (CEN-CINAI y similares)' }
        ] },
      { id: 'DAE-009', t: 'Informe de Espacios Públicos para Comercio al Aire Libre',
        desc: 'Espacios públicos existentes o con potencial para ferias y ventas temporales, su capacidad y restricciones.',
        fundamento: 'Ley 4240, art. 16 inc. h)',
        ck: [
          { t: 'Espacios públicos usados o aptos para comercio temporal' },
          { t: 'Capacidad aproximada de cada espacio' },
          { t: 'Restricciones legales sobre su uso comercial' },
          { t: 'Infraestructura de servicios disponible (agua, electricidad, sanitarios)' }
        ] }
    ]
  },
  {
    id: 'economico', t: 'Eje Económico',
    ic: 'coins',
    resumen: 'Las actividades que sostienen la economía del cantón, el mercado del suelo y la relación de todo esto con el empleo de su población.',
    fundamento: 'Ley 4240, art. 2 inc. b) y art. 16 inc. c)',
    fuentes: ['SNIT', 'MEIC', 'INEC', 'Fuentes propias del Gobierno Local'],
    entregables: [
      { id: 'DAE-010', t: 'Informe de Diagnóstico Económico',
        desc: 'Actividades económicas principales, sectores productivos, valor y mercado del suelo, y el empleo de la población.',
        fundamento: 'Ley 4240, art. 16 inc. c)',
        ck: [
          { t: 'Principales actividades y sectores productivos del cantón', fuente: 'MEIC' },
          { t: 'Distribución de áreas industriales, comerciales y agropecuarias', fuente: 'SNIT' },
          { t: 'Valor del suelo urbano y rural por zona homogénea' },
          { t: 'Tenencia de la tierra y tendencia del mercado del suelo' },
          { t: 'Población económicamente activa y tasas de empleo (INEC)', fuente: 'INEC' }
        ] }
    ]
  },
  {
    id: 'institucional', t: 'Eje Político Institucional',
    ic: 'landmark',
    resumen: 'Qué entidades de gobierno local, regional y nacional inciden en el territorio, su capacidad de gestión y las políticas públicas vigentes.',
    fundamento: 'Ley 4240, art. 16 inc. a)',
    fuentes: ['MIDEPLAN', 'INDER', 'IFAM', 'Presidencia de la República', 'Fuentes propias del Gobierno Local'],
    entregables: [
      { id: 'DAE-011', t: 'Informe Político Institucional',
        desc: 'Entidades políticas y administrativas con competencia en el territorio, su capacidad de gestión y las políticas públicas que ya lo afectan.',
        fundamento: 'Ley 4240, art. 16 inc. a); Ley 7554, art. 28',
        ck: [
          { t: 'Entidades políticas y administrativas con competencia en el área', fuente: 'IFAM' },
          { t: 'Capacidad institucional para implementar políticas y proyectos', fuente: 'IFAM' },
          { t: 'Políticas públicas vigentes que impactan el territorio', fuente: 'MIDEPLAN' },
          { t: 'Mecanismos de coordinación entre niveles de gobierno', fuente: 'Presidencia de la República' }
        ] }
    ]
  },
  {
    id: 'juridico', t: 'Eje Jurídico',
    ic: 'scale',
    resumen: 'El marco legal vigente que afecta el desarrollo y el uso del suelo del cantón, más allá de lo que ya resuelve el propio plan regulador.',
    fundamento: 'Ley 4240, art. 16 inc. a)',
    fuentes: ['SINALEVI', 'Poder Judicial', 'Procuraduría General de la República', 'Sala Constitucional', 'Fuentes propias del Gobierno Local'],
    entregables: [
      { id: 'DAE-012', t: 'Análisis Legal del Área a Planificar',
        desc: 'Leyes, decretos, reglamentos municipales y jurisprudencia vigentes que afectan directamente el desarrollo y el uso del suelo del territorio.',
        fundamento: 'Ley 4240, art. 16 inc. a)',
        ck: [
          { t: 'Leyes y decretos nacionales aplicables al territorio', fuente: 'SINALEVI' },
          { t: 'Reglamentos municipales vigentes relacionados con el uso del suelo' },
          { t: 'Jurisprudencia relevante (Sala Constitucional, Poder Judicial)', fuente: 'Sala Constitucional' },
          { t: 'Normativa particular del cantón (leyes o decretos específicos del territorio)' }
        ] }
    ]
  }
];

/* Tabla 7 del MAPRIOT: las cuatro categorías en que se sistematizan los hallazgos de cada
   eje, antes de redactar el Análisis Integral del Diagnóstico Territorial. */
window.DIAG_SINTESIS_CAMPOS = [
  { id: 'potencialidades', t: 'Potencialidades', hint: 'Condiciones que impulsan positivamente el desarrollo territorial.' },
  { id: 'limitantes', t: 'Limitantes', hint: 'Condiciones que limitan el desarrollo territorial.' },
  { id: 'necesidades', t: 'Necesidades', hint: 'Requerimientos indispensables para el desarrollo territorial.' },
  { id: 'impactos', t: 'Impactos', hint: 'Consecuencias positivas y negativas del uso y ocupación del territorio.' }
];

/* ───────────────────────────────────────────────────────────────────────────
   GRID DE INFORMACIÓN REQUERIDA POR SUB-TEMA
   La clave es el número del sub-tema: 'DAE-001.1' es el primer punto del
   checklist del DAE-001. Cada fila es un dato concreto que hay que conseguir
   para poder redactar ese sub-tema; el archivo se va populando conforme se
   consolida la información. 'auto' indica de qué fuente nacional sale solo:
   'id-de-fuente|texto que aparece en el resumen de esa fuente'. Una fila sin
   'auto' puede llevar, en su lugar, una de otras dos marcas (nunca las dos):

   - 'propio: true' — nunca va a tener botón automático: por su naturaleza
     (inventario in situ, conteo, entrevista, inspección de estado, gestión o
     análisis propio del equipo ante la municipalidad o el ente prestador) no
     existe —ni va a existir— un registro público que la calcule sola.
   - 'cand: "texto"' — SÍ hay, o podría haber, una fuente pública real
     (institución y de qué registro), pero todavía no está conectada a esta
     herramienta. Es una nota para la próxima sesión de trabajo, no algo que
     la persona que usa el Diagnóstico necesite ver: no cambia nada en pantalla.

   Una fila sin ninguna de las tres marcas simplemente no se ha revisado
   todavía, o es investigación de escritorio cantón por cantón (leyes, votos
   de Sala IV, convenios municipales) que algún día podría conseguirse con una
   fuente de tipo "enlace", como ya pasa con sinalevi-busqueda para el DAE-012.
   También puede ser que el dato ya esté completo en la tabla de una fuente
   conectada a ese entregable, pero como desglose (por distrito, por zona, por
   asentamiento) y no como un solo número: para esas filas no hace falta 'auto'
   ni 'cand', solo consultar esa fuente y leer la tabla.
   Van varias pasadas sobre las filas más claras (90 con propio, 31 con cand,
   de 242 en total); falta terminar de revisar el resto.
   La referencia de contenido es el MAPRIOT y los informes de eje ya entregados.
   ─────────────────────────────────────────────────────────────────────────── */
window.DIAG_REQ = {
  /* ── DAE-001 Diagnóstico de Población ───────────────────────────────── */
  'DAE-001.1': [
    { t: 'Población total del cantón y año del dato', auto: 'inec-poblacion-distrito|habitantes' },
    { t: 'Población por distrito, en personas' },
    { t: 'Peso de cada distrito sobre el total del cantón (%)' },
    { t: 'Distrito cabecera y su peso relativo' },
    { t: 'Distritos creados después del censo, sin dato censal propio' }
  ],
  'DAE-001.2': [
    { t: 'Población proyectada al año horizonte del plan regulador', auto: 'ccss-poblacion-distrito|proyectada a 2040' },
    { t: 'Serie de proyección por distrito (quinquenios)', auto: 'ccss-poblacion-distrito|proyectada a 2050' },
    { t: 'Supuesto de crecimiento con que se hizo la proyección' },
    { t: 'Institución y año de la proyección usada' }
  ],
  'DAE-001.3': [
    { t: 'Población por grupo de edad (tabla)', auto: 'ccss-estructura-edad|menores de 15 años' },
    { t: 'Población por sexo y por distrito', auto: 'inec-poblacion-distrito|mujeres' },
    { t: 'Porcentaje de personas de 65 años y más', auto: 'inec-poblacion-distrito|65' },
    { t: 'Relación de dependencia (menores de 15 y mayores de 64 por cada 100 en edad de trabajar)', auto: 'inec-poblacion-distrito|dependencia' },
    { t: 'Grupo de edad más numeroso y lectura para servicios', auto: 'ccss-estructura-edad|de 15 a 64 años' }
  ],
  'DAE-001.4': [
    { t: 'Población en zona urbana (personas y %)', auto: 'censo2011-social-cantonal|población urbana (censo 2011)' },
    { t: 'Población en zona rural (personas y %)', auto: 'censo2011-social-cantonal|población rural (censo 2011)' },
    { t: 'Distritos con predominio urbano y con predominio rural' },
    { t: 'Implicación para la prestación diferenciada de servicios', propio: true }
  ],
  'DAE-001.5': [
    { t: 'Tasa de crecimiento promedio anual del cantón (período intercensal)', auto: 'ccss-poblacion-distrito|crecimiento' },
    { t: 'Tasa de la provincia y del país, para comparar', cand: 'INEC (mismo indicador a otro nivel geográfico)' },
    { t: 'Nacimientos y defunciones: tasas brutas por cada 1 000 habitantes', auto: 'vitales-inec-cantonal|nacimientos registrados en 2025' },
    { t: 'Saldo migratorio neto del cantón' },
    { t: 'Explicación de la tendencia (fecundidad, envejecimiento, migración)', propio: true }
  ],
  'DAE-001.6': [
    { t: 'Delitos más frecuentes reportados en el cantón', auto: 'oij-delitos-cantonales|registrados en 2025' },
    { t: 'Factores de riesgo social señalados por el MSP' },
    { t: 'Factores de riesgo que dependen del espacio público (alumbrado, espacios perdidos)', propio: true },
    { t: 'Comparación con cantones vecinos o con el promedio nacional', propio: true }
  ],

  /* ── DAE-002 Análisis Cultural y Social ─────────────────────────────── */
  'DAE-002.1': [
    { t: 'Calendario de fiestas patronales, ferias y actividades comunales', propio: true },
    { t: 'Manifestaciones declaradas Patrimonio Cultural Inmaterial presentes en el cantón', cand: 'MCJ — Centro de Patrimonio (registro de declaratorias de Patrimonio Cultural Inmaterial)' },
    { t: 'Saberes tradicionales y oficios ligados a la actividad productiva local', propio: true },
    { t: 'Gastronomía tradicional del cantón', propio: true },
    { t: 'Grupos y personas portadoras de tradición', propio: true }
  ],
  'DAE-002.2': [
    { t: 'Sitios arqueológicos registrados (cantidad y ubicación)', auto: 'mncr-sitios-arqueologicos|sitios' },
    { t: 'Bienes Inmuebles de Interés Cultural declarados (lista y declaratoria)', auto: 'patrimonio-bienes-culturales|declarados' },
    { t: 'Inmuebles de valor histórico sin declaratoria', propio: true },
    { t: 'Estado de conservación de los bienes identificados', propio: true },
    { t: 'Paisajes culturales e infraestructura histórica (ferrocarril, ingenios, trapiches)' }
  ],
  'DAE-002.3': [
    { t: 'Tabla de actores y su rol en el territorio', propio: true },
    { t: 'Instrumentos locales vigentes (política cultural, plan de desarrollo, programa de gobierno)' },
    { t: 'Asociaciones de desarrollo integral activas por comunidad', propio: true },
    { t: 'Organizaciones productivas, cooperativas y empresas de peso en el cantón', propio: true },
    { t: 'Instituciones nacionales con presencia o competencia en el cantón' }
  ],
  'DAE-002.4': [
    { t: 'Territorios indígenas dentro de los límites del cantón (sí o no)', auto: 'ice-territorios-indigenas|Territorios' },
    { t: 'Territorios indígenas colindantes y relación con el cantón' },
    { t: 'Población indígena registrada en el cantón', auto: 'censo2011-social-cantonal|población indígena' },
    { t: 'Medidas de protección aplicables (Ley 6703 y procedimiento del Museo Nacional)' }
  ],
  'DAE-002.5': [
    { t: 'Distritos y principales centros poblados' },
    { t: 'Organizaciones comunales por comunidad (ADI, ASADAS, juntas, comités)', propio: true },
    { t: 'Hogares con al menos una Necesidad Básica Insatisfecha, por distrito (%)', auto: 'inec-social-distrito|una carencia' },
    { t: 'Índice de Desarrollo Humano cantonal y posición en el país', auto: 'idh-pnud-cantonal|indice de desarrollo humano cantonal' },
    { t: 'Escolaridad promedio, alfabetización y asistencia educativa', cand: 'INEC/MEP' },
    { t: 'Viviendas ocupadas, desocupadas y promedio de ocupantes', auto: 'inec-social-distrito|viviendas ocupadas' }
  ],

  /* ── DAE-003 Uso Actual del Suelo ───────────────────────────────────── */
  'DAE-003.1': [
    { t: 'Superficie por categoría de uso (hectáreas y % del cantón)', propio: true },
    { t: 'Capa cartográfica usada, su fuente y su año', propio: true },
    { t: 'Escala de mapeo y unidad mínima cartografiada', propio: true },
    { t: 'Verificación de campo realizada (fecha y cobertura)', propio: true }
  ],
  'DAE-003.2': [
    { t: 'Áreas Silvestres Protegidas en el cantón (nombre, categoría, superficie)', auto: 'sinac-areas-protegidas|tocan el cantón' },
    { t: 'Patrimonio Natural del Estado identificado', auto: 'sinac-patrimonio-natural-estado|Polígonos de Patrimonio Natural' },
    { t: 'Zona Marítimo Terrestre, si el cantón es costero', auto: 'zmt-cantones|Zona restringida' },
    { t: 'Corredores biológicos y otras figuras de manejo', auto: 'sinac-corredores-biologicos|Corredores biológicos que tocan' }
  ],
  'DAE-003.3': [
    { t: 'Áreas de protección de ríos, quebradas y nacientes (Ley Forestal, art. 33)', cand: 'capa de hidrografía del atlas (cálculo GIS de franjas, no una institución externa)' },
    { t: 'Amenazas naturales identificadas por la CNE (inundación, deslizamiento, otras)', propio: true },
    { t: 'Terrenos con pendiente mayor al 30 %', cand: 'modelo de elevación (DEM) del atlas' },
    { t: 'Población y viviendas ubicadas en áreas de amenaza' }
  ],
  'DAE-003.4': [
    { t: 'Superficie urbana por período (dos o más cortes de tiempo)', propio: true },
    { t: 'Dirección predominante del crecimiento', propio: true },
    { t: 'Densidad de vivienda por zona (viviendas por hectárea)' },
    { t: 'Vacíos urbanos y terrenos subutilizados dentro del área consolidada', propio: true }
  ],
  'DAE-003.5': [
    { t: 'Zonas homogéneas de la plataforma de valores (Hacienda, ONT)', auto: 'ont-zonas-homogeneas|Zonas' },
    { t: 'Valor por metro cuadrado en cada zona' },
    { t: 'Año de la plataforma de valores vigente' },
    { t: 'Variación del valor respecto a la plataforma anterior' }
  ],

  /* ── DAE-004 Asentamientos Informales ───────────────────────────────── */
  'DAE-004.1': [
    { t: 'Cantidad de asentamientos informales o irregulares', auto: 'mivah-asentamientos-informales|Asentamientos' },
    { t: 'Ubicación de cada uno (distrito y referencia cartográfica)' },
    { t: 'Área ocupada por asentamiento (hectáreas)', cand: 'ya está sumada en mivah-asentamientos-informales ("Área ocupada por asentamientos informales"), pero en m², no en hectáreas; falta convertir o aceptar la unidad en m²' },
    { t: 'Antigüedad aproximada del asentamiento', propio: true },
    { t: 'Condición de la tenencia del terreno (precario, posesión, propietario)', propio: true }
  ],
  'DAE-004.2': [
    { t: 'Familias por asentamiento', auto: 'mivah-asentamientos-informales|Hogares en asentamientos' },
    { t: 'Personas estimadas por asentamiento', auto: 'mivah-asentamientos-informales|Población' },
    { t: 'Viviendas y condición constructiva predominante', auto: 'mivah-asentamientos-informales|Viviendas' },
    { t: 'Hacinamiento (personas por dormitorio)', propio: true }
  ],
  'DAE-004.3': [
    { t: 'Acceso a agua potable (tipo de conexión y cobertura)', propio: true },
    { t: 'Acceso a electricidad', propio: true },
    { t: 'Solución de saneamiento (alcantarillado, tanque séptico, ninguna)', propio: true },
    { t: 'Servicio de recolección de residuos', propio: true },
    { t: 'Acceso vial y condición de las vías internas', propio: true }
  ],
  'DAE-004.4': [
    { t: 'Ocupación e ingresos predominantes de los hogares', propio: true },
    { t: 'Hogares con Necesidades Básicas Insatisfechas', auto: 'inec-social-distrito|al menos una carencia' },
    { t: 'Programas sociales e instituciones presentes (IMAS, BANHVI, otros)' },
    { t: 'Exposición del asentamiento a amenazas naturales' }
  ],

  /* ── DAE-005 Renovación Urbana ──────────────────────────────────────── */
  'DAE-005.1': [
    { t: 'Lista de áreas o inmuebles con potencial de renovación (ubicación y área)', propio: true },
    { t: 'Condición actual de cada uno (baldío, subutilizado, deteriorado, abandonado)', propio: true },
    { t: 'Propietario: público o privado' },
    { t: 'Uso previo y causa del deterioro o del abandono', propio: true }
  ],
  'DAE-005.2': [
    { t: 'Declaratoria patrimonial sobre el inmueble o el área' },
    { t: 'Afectaciones urbanísticas (retiros, alineamientos, derechos de vía)' },
    { t: 'Limitaciones registrales, litigios o gravámenes conocidos' },
    { t: 'Normativa municipal aplicable al área' }
  ],
  'DAE-005.3': [
    { t: 'Disponibilidad de agua potable y capacidad remanente', propio: true },
    { t: 'Disponibilidad de alcantarillado sanitario', propio: true },
    { t: 'Disponibilidad eléctrica y de alumbrado público', propio: true },
    { t: 'Accesibilidad vial y transporte público cercano', propio: true }
  ],

  /* ── DAE-006 Circulación y Transporte ───────────────────────────────── */
  'DAE-006.1': [
    { t: 'Kilómetros de red vial nacional por ruta', auto: 'mopt-red-vial-nacional|Kilómetros' },
    { t: 'Kilómetros de red vial cantonal y su clasificación', cand: 'se revisó el nodo de MOPT en el SNIT (CONAVI y Secretaría de Planificación Sectorial): solo publican la Red Vial Nacional (ya conectada) y planes de conservación vial, no la clasificación cantonal del Decreto; puede que solo exista como documento por cantón, no como capa geoespacial' },
    { t: 'Estado del pavimento de la red nacional', auto: 'lanamme-puentes-rvn|Puentes' },
    { t: 'Puentes y pasos de agua, con su condición' },
    { t: 'Vías sin pavimentar y comunidades con acceso limitado' },
    { t: 'Puntaje del cantón en el pilar Infraestructura del Índice de Competitividad Nacional', auto: 'icn-competitividad|Infraestructura' }
  ],
  'DAE-006.2': [
    { t: 'Rutas de transporte público que sirven el cantón', auto: 'aresep-rutas-bus|Ramales' },
    { t: 'Empresas operadoras y su concesión', auto: 'aresep-rutas-bus|Operadores' },
    { t: 'Frecuencias y horarios de las rutas principales', cand: 'se revisó el nodo del Consejo de Transporte Público (CTP) en el SNIT: publica el trazado de las rutas y las paradas, pero no frecuencias ni horarios como dato geoespacial' },
    { t: 'Ubicación de las paradas y su condición (caseta, señalización)', propio: true },
    { t: 'Comunidades sin servicio de transporte público' }
  ],
  'DAE-006.3': [
    { t: 'Terminales de buses: ubicación, capacidad y condición', auto: 'osm-facilidades-comunales|Terminales y estaciones' },
    { t: 'Paradas de taxi autorizadas y cantidad de unidades', cand: 'ARESEP (concesiones de taxi)' },
    { t: 'Servicios informales o de plataforma identificados', propio: true },
    { t: 'Estacionamientos públicos y privados en el centro urbano', auto: 'osm-facilidades-comunales|Estacionamientos' }
  ],
  'DAE-006.4': [
    { t: 'Tránsito promedio diario (TPD) en los puntos clave', propio: true },
    { t: 'Horas pico y sentido predominante del flujo', propio: true },
    { t: 'Intersecciones y tramos con conflicto o congestión', propio: true },
    { t: 'Siniestralidad vial registrada (sitios y severidad)', auto: 'cosevi-siniestralidad|Accidentes registrados' },
    { t: 'Aceras, ciclovías y condiciones de movilidad peatonal', propio: true }
  ],

  /* ── DAE-007 Servicios Públicos ─────────────────────────────────────── */
  'DAE-007.1': [
    { t: 'Operadores del acueducto en el cantón (AyA, ASADAS, municipal)', auto: 'aresep-acueductos-comunales|acueductos comunales registrados' },
    { t: 'Abonados y cobertura de la población (%)', auto: 'aresep-acueductos-comunales|abonados reportados' },
    { t: 'Fuentes de agua y caudal concesionado', auto: 'minae-concesiones-agua|l/s otorgados en total' },
    { t: 'Capacidad remanente del sistema y zonas con racionamiento', propio: true },
    { t: 'Calidad del agua suministrada (potable o no potable)', cand: 'AyA (informes de potabilidad / IGAP); el AyA no tiene nodo propio con capas en el SNIT (solo aparece a través de ARESEP, que regula mas no mide potabilidad), habría que ver si el IGAP se publica en otro sitio' }
  ],
  'DAE-007.2': [
    { t: 'Cobertura de alcantarillado sanitario (%)', cand: 'AyA; mismo caso — sin nodo propio en el SNIT' },
    { t: 'Planta de tratamiento: existencia, capacidad y estado', propio: true },
    { t: 'Porcentaje de viviendas con tanque séptico', cand: 'INEC (censo de vivienda)' },
    { t: 'Sistema de drenaje pluvial y puntos de inundación', propio: true }
  ],
  'DAE-007.3': [
    { t: 'Cantidad y ubicación de hidrantes', auto: 'aresep-hidrantes|Hidrantes registrados' },
    { t: 'Cumplimiento de la separación exigida por el Cuerpo de Bomberos', propio: true },
    { t: 'Zonas urbanas sin cobertura de hidrantes' },
    { t: 'Presión disponible en la red para combate de incendios', propio: true }
  ],
  'DAE-007.4': [
    { t: 'Cobertura del servicio de recolección (%) y frecuencia' },
    { t: 'Toneladas recolectadas por mes', propio: true },
    { t: 'Sitio de disposición final y su condición legal', cand: 'Ministerio de Salud (padrón de sitios autorizados)' },
    { t: 'Programa de separación y reciclaje (Ley 8839)', propio: true },
    { t: 'Comunidades sin servicio y prácticas de disposición informal', propio: true }
  ],
  'DAE-007.5': [
    { t: 'Empresa distribuidora y porcentaje del territorio que atiende', auto: 'aresep-electricidad|operador eléctrico principal' },
    { t: 'Cobertura eléctrica de las viviendas (%)', cand: 'ICE/CNFL o INEC (censo de vivienda); el ICE no tiene nodo con capas en el SNIT' },
    { t: 'Alumbrado público: cobertura y estado', propio: true },
    { t: 'Capacidad de la red para nuevos desarrollos', propio: true },
    { t: 'Puntaje del cantón en el pilar Acceso a TIC (redes de datos e internet) del Índice de Competitividad Nacional', auto: 'icn-competitividad|Acceso a TICS' }
  ],

  /* ── DAE-008 Servicios Comunales ────────────────────────────────────── */
  'DAE-008.1': [
    { t: 'Inventario de parques, plazas y áreas verdes (ubicación y área)', auto: 'osm-facilidades-comunales|Parques y áreas verdes' },
    { t: 'Metros cuadrados de área verde por habitante' },
    { t: 'Estado y equipamiento de cada espacio', propio: true },
    { t: 'Accesibilidad universal de los espacios públicos', propio: true },
    { t: 'Comunidades sin espacio público cercano' }
  ],
  'DAE-008.2': [
    { t: 'Sedes de salud de la CCSS en el cantón', auto: 'ccss-sedes-salud|Sedes' },
    { t: 'Hospitales y áreas de salud que atienden el cantón', auto: 'ccss-sedes-salud|Áreas' },
    { t: 'Centros educativos por nivel (preescolar, primaria, secundaria)', auto: 'mep-centros-educativos|Centros educativos' },
    { t: 'Matrícula y capacidad de los centros educativos', propio: true },
    { t: 'Radios de cobertura y comunidades mal servidas' },
    { t: 'Puntaje del cantón en el pilar Salud del Índice de Competitividad Nacional', auto: 'icn-competitividad|Salud' },
    { t: 'Puntaje del cantón en el pilar Habilidades y Competencias (escolaridad y educación técnica) del Índice de Competitividad Nacional', auto: 'icn-competitividad|Habilidades y Competencias' }
  ],
  'DAE-008.3': [
    { t: 'Instalaciones deportivas (canchas, gimnasios, polideportivos)', auto: 'osm-facilidades-comunales|Instalaciones deportivas' },
    { t: 'Salones comunales y su administración', auto: 'osm-facilidades-comunales|Salones comunales' },
    { t: 'Estado de las instalaciones y uso actual', propio: true },
    { t: 'Comité cantonal de deportes y su programación', propio: true }
  ],
  'DAE-008.4': [
    { t: 'Bibliotecas públicas y su ubicación', cand: 'SINABI' },
    { t: 'Museos, casas de la cultura y centros culturales', auto: 'osm-facilidades-comunales|Espacios culturales' },
    { t: 'Programación cultural permanente', propio: true },
    { t: 'Entidad que administra cada espacio', propio: true }
  ],
  'DAE-008.5': [
    { t: 'Mercado municipal: ubicación, puestos y condición', auto: 'osm-facilidades-comunales|Mercados' },
    { t: 'Ferias del agricultor: sitio, días y cantidad de puestos', cand: 'CNP' },
    { t: 'CEN-CINAI y centros de cuido (ubicación y capacidad)', cand: 'CEN-CINAI (padrón público)' },
    { t: 'Demanda no cubierta de servicios de cuido', propio: true }
  ],

  /* ── DAE-009 Espacios para Comercio al Aire Libre ───────────────────── */
  'DAE-009.1': [
    { t: 'Espacios públicos usados hoy para comercio (ubicación y uso)', auto: 'osm-facilidades-comunales|Mercados' },
    { t: 'Espacios aptos no utilizados', propio: true },
    { t: 'Días y frecuencia de la actividad comercial', propio: true },
    { t: 'Cantidad de vendedores que participan', propio: true }
  ],
  'DAE-009.2': [
    { t: 'Área disponible de cada espacio (m²)', propio: true },
    { t: 'Puestos que admite y área por puesto', propio: true },
    { t: 'Aforo estimado de visitantes', propio: true },
    { t: 'Estacionamiento disponible en el entorno', propio: true }
  ],
  'DAE-009.3': [
    { t: 'Reglamento municipal de ventas estacionarias o ambulantes', propio: true },
    { t: 'Patentes y permisos requeridos', propio: true },
    { t: 'Afectaciones sobre el espacio público usado', propio: true },
    { t: 'Conflictos de uso con tránsito, peatones o vecinos', propio: true }
  ],
  'DAE-009.4': [
    { t: 'Disponibilidad de agua potable en el sitio', propio: true },
    { t: 'Disponibilidad de electricidad', propio: true },
    { t: 'Servicios sanitarios accesibles', propio: true },
    { t: 'Manejo de residuos durante la actividad', propio: true }
  ],

  /* ── DAE-010 Diagnóstico Económico ──────────────────────────────────── */
  'DAE-010.1': [
    { t: 'Principales actividades productivas por sector (primario, secundario, terciario)', auto: 'osm-actividades-economicas|identificad' },
    { t: 'Empresas por tamaño (micro, pequeña, mediana, grande)', cand: 'MEIC/PYME (SIEC)' },
    { t: 'Patentes municipales activas por actividad', propio: true },
    { t: 'Actividades emergentes y en declive', propio: true },
    { t: 'Puntaje del cantón en el pilar Dinamismo de Mercados del Índice de Competitividad Nacional', auto: 'icn-competitividad|Dinamismo de Mercados' }
  ],
  'DAE-010.2': [
    { t: 'Superficie destinada a uso industrial, comercial y agropecuario', auto: 'ign-cultivos-superficie|cultivo mapeada' },
    { t: 'Ubicación de las concentraciones de actividad' },
    { t: 'Zonas francas, parques industriales o agroindustrias de peso', cand: 'PROCOMER' },
    { t: 'Relación entre las áreas productivas y las vías principales', propio: true }
  ],
  // ↑ nota: "Ubicación de las concentraciones" no lleva auto porque pide dónde se agrupan,
  // no cuántas hay; la capa de OSM se ve mejor como mapa (el que aporta el atlas) que como
  // número suelto en esta celda. El auto de la primera fila solo cubre la parte agropecuaria
  // (superficie bajo cultivo del IGN); no hay fuente abierta de m² industrial/comercial.
  'DAE-010.3': [
    { t: 'Valor del suelo urbano por zona homogénea (₡/m²)', auto: 'ont-valor-suelo|suelo urbano' },
    { t: 'Valor del suelo rural por zona homogénea (₡/m²)', auto: 'ont-valor-suelo|suelo rural' },
    { t: 'Zonas de mayor y menor valor del cantón', auto: 'ont-valor-suelo|Valor máximo' },
    { t: 'Fuente y año de los valores usados' }
  ],
  'DAE-010.4': [
    { t: 'Cantidad de fincas y tamaño promedio', auto: 'cenagro-fincas|fincas agropecuarias' },
    { t: 'Tenencia de la tierra (propia, arrendada, en posesión)' },
    { t: 'Transacciones y tendencia reciente del mercado' },
    { t: 'Fraccionamiento de fincas y presión de urbanización', propio: true }
  ],
  'DAE-010.5': [
    { t: 'Población económicamente activa del cantón', cand: 'INEC (misma fuente inec-empleo-distrito)' },
    { t: 'Tasa de ocupación y tasa de desempleo', auto: 'inec-empleo-distrito|ocupada' },
    { t: 'Ocupación por rama de actividad', auto: 'inec-empleo-distrito|terciario' },
    { t: 'Empleo formal registrado (patronos y trabajadores asegurados)', cand: 'CCSS (planillas)' },
    { t: 'Población que trabaja fuera del cantón', cand: 'INEC (censo, lugar de trabajo)' }
  ],

  /* ── DAE-011 Político Institucional ─────────────────────────────────── */
  'DAE-011.1': [
    { t: 'Instituciones públicas con competencia en el territorio y qué les corresponde' },
    { t: 'Concejos municipales de distrito, si existen', cand: 'TSE/IFAM; el TSE no tiene nodo con capas propias en el SNIT (la división territorial se publica por el IGN)' },
    { t: 'Federación o liga de municipalidades a la que pertenece el cantón', cand: 'IFAM' },
    { t: 'Traslape de competencias detectado', propio: true }
  ],
  'DAE-011.2': [
    { t: 'Personal técnico municipal por área (planificación, catastro, ingeniería)', propio: true },
    { t: 'Presupuesto municipal e ingresos propios', cand: 'CGR (SIPP)' },
    { t: 'Plataformas y herramientas disponibles (SIG, catastro digital, trámites en línea)', propio: true },
    { t: 'Experiencia previa de la municipalidad en planificación territorial', propio: true },
    { t: 'Puntaje del cantón en el pilar Instituciones (transparencia, presupuesto, trámites digitales) del Índice de Competitividad Nacional', auto: 'icn-competitividad|Instituciones' }
  ],
  'DAE-011.3': [
    { t: 'Plan de desarrollo humano local vigente', propio: true },
    { t: 'Políticas y planes nacionales que afectan el cantón (PNDU, planes regionales)', cand: 'MIDEPLAN; sin nodo con capas en el SNIT, son documentos de planificación, no datos geoespaciales' },
    { t: 'Planes sectoriales con incidencia territorial', cand: 'MIDEPLAN; mismo caso' },
    { t: 'Proyectos de inversión pública previstos en el cantón', cand: 'MIDEPLAN (SNIP/BPIP)' }
  ],
  'DAE-011.4': [
    { t: 'Convenios vigentes con instituciones nacionales o universidades', propio: true },
    { t: 'Comisiones y espacios de coordinación interinstitucional (CCCI y otros)', propio: true },
    { t: 'Relación de trabajo con INVU, SETENA y demás entes revisores', propio: true },
    { t: 'Mecanismos de participación ciudadana establecidos', propio: true }
  ],

  /* ── DAE-012 Análisis Legal ─────────────────────────────────────────── */
  'DAE-012.1': [
    { t: 'Leyes nacionales aplicables al territorio (Planificación Urbana, Forestal, Orgánica del Ambiente, Patrimonio)' },
    { t: 'Decretos y reglamentos nacionales que condicionan el plan' },
    { t: 'Normativa del INVU vigente para planes reguladores' },
    { t: 'Normativa ambiental aplicable al procedimiento (SETENA)' }
  ],
  'DAE-012.2': [
    { t: 'Plan regulador vigente, con su fecha de publicación' },
    { t: 'Reglamentos municipales de construcción y fraccionamiento' },
    { t: 'Reglamento de patentes y otros aplicables al uso del suelo' },
    { t: 'Reglamentos desactualizados o en contradicción con la ley' }
  ],
  'DAE-012.3': [
    { t: 'Votos de la Sala Constitucional aplicables al cantón o a la materia', cand: 'Poder Judicial (Nexus PJ / buscador de jurisprudencia)' },
    { t: 'Resoluciones del Tribunal Contencioso Administrativo relevantes', cand: 'Poder Judicial (Nexus PJ)' },
    { t: 'Criterios de la Procuraduría General de la República aplicables', cand: 'PGR (sistema de consulta de dictámenes)' },
    { t: 'Precedentes sobre conflictos de uso del suelo en el cantón' }
  ],
  'DAE-012.4': [
    { t: 'Leyes o decretos específicos para este territorio' },
    { t: 'Áreas silvestres protegidas que tocan el cantón (parques, refugios, zonas protectoras)', auto: 'sinac-areas-protegidas|tocan el cantón' },
    { t: 'Zona Marítimo Terrestre dentro del cantón (zona pública y restringida)', auto: 'zmt-cantones|pública' },
    { t: 'Declaratorias de patrimonio histórico-arquitectónico', auto: 'patrimonio-bienes-culturales|declarados' },
    { t: 'Limitaciones registrales de alcance cantonal' },
    { t: 'Conflictos de límites cantonales o distritales pendientes' }
  ]
};
