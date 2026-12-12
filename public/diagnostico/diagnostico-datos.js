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
        // Las tablas de acueductos comunales (ARESEP), concesiones de agua (MINAE) y operadores
        // eléctricos y postes (ARESEP) salen solas del catálogo compartido data/base/fuentes.json,
        // igual que en DAE-006. Hidrantes está declarada pero pendiente; alcantarillado y residuos
        // sólidos no tienen todavía una fuente nacional abierta, y el borrador lo dice.
        borrador: {
          base: 'Agua potable — Las tablas de este entregable arman, para el cantón elegido, los acueductos comunales que la ARESEP tenía registrados (ASADAS, CAAR y asociaciones, con su zona, tipo de sistema y abonados) y las concesiones de agua vigentes de la Dirección de Agua del MINAE por tipo de fuente, con el caudal otorgado en litros por segundo. Ninguna de las dos mide por sí sola la cobertura ni la capacidad del servicio, y no incluyen los sistemas operados directamente por el AyA ni por municipalidades: para ese punto del MAPRIOT hay que solicitar al AyA y a cada administrador local la cobertura real, la capacidad disponible y los proyectos de ampliación.\n\nAlcantarillado sanitario y pluvial — No hay todavía una fuente nacional abierta identificada que permita armar este punto por cantón. Habría que pedirlo al AyA (o al operador local del alcantarillado) y a la unidad técnica municipal de gestión vial para el alcantarillado pluvial, indicando qué zonas cuentan con red y cuáles dependen de tanques sépticos.\n\nHidrantes — El atlas tiene identificada una capa de hidrantes, pero su servicio aún no se ha verificado, por lo que la ubicación de hidrantes se solicita por ahora al AyA o a la ASADA que atienda cada zona.\n\nResiduos sólidos — Este punto no tiene fuente nacional armada. El insumo natural es el Plan Municipal de Gestión Integral de Residuos Sólidos de la municipalidad, si lo tiene, junto con la cobertura de recolección, la frecuencia y el sitio de disposición final que informe la unidad municipal responsable.\n\nCobertura eléctrica — Se arma con los límites de los operadores eléctricos que envió cada uno a la ARESEP, cruzados con el cantón (qué operador lo cubre y qué porcentaje de su área), y con el número de postes registrados. Muestra qué empresa presta el servicio y dónde hay tendido, pero no el porcentaje de viviendas conectadas; ese dato lo tiene el operador.',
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
