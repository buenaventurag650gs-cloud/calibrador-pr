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
  'Sala Constitucional': 'https://www.poder-judicial.go.cr'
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
        ck: [
          { t: 'Red vial nacional y cantonal del área (MOPT / municipalidad)', fuente: 'MOPT' },
          { t: 'Rutas y paradas de transporte público', fuente: 'MOPT' },
          { t: 'Terminales de buses y paradas de taxi', fuente: 'MOPT' },
          { t: 'Principales flujos vehiculares y peatonales' }
        ] },
      { id: 'DAE-007', t: 'Informe de Servicios Públicos',
        desc: 'Estado de agua potable, alcantarillado, hidrantes y manejo de residuos: su cobertura, capacidad y las brechas pendientes.',
        fundamento: 'Ley 4240, art. 16 inc. f)',
        ck: [
          { t: 'Cobertura y capacidad del acueducto (AyA o ASADA local)', fuente: 'AyA' },
          { t: 'Cobertura de alcantarillado sanitario y pluvial', fuente: 'AyA' },
          { t: 'Ubicación de hidrantes', fuente: 'AyA' },
          { t: 'Sistema de recolección y gestión de residuos sólidos' },
          { t: 'Cobertura eléctrica (ICE, CNFL o cooperativas)', fuente: 'ICE / CNFL / cooperativa eléctrica' }
        ] },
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
