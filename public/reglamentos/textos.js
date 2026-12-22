/* Borradores base de los reglamentos.
   Cada reglamento: {id, t, fuente?, caps:[{t, x?, arts:[{id, t, x, pz?}]}]}
   El formato del texto está explicado al inicio de motor.js.

   El texto es propio: lo redactó el equipo y se conecta a las perillas del calibrador. El
   campo `fuente` es opcional y NO es una atribución: solo se usa cuando hay una advertencia
   que dar sobre el contenido (por ejemplo, que cierto inventario es propio de cada cantón).
   No se escriben ahí créditos a planes de otros cantones. */
window.REG_BASE = window.REG_BASE || {};

window.REG_BASE['01'] = {
id: '01',
t: 'Reglamento de Zonificación y Forma Urbana',
caps: [
{ t: 'Disposiciones generales',
  x: `Que la Municipalidad de {{canton}}, reconociendo la necesidad de reglamentar el uso del suelo y la infraestructura en su jurisdicción, dicta el presente Reglamento de Zonificación, que será aplicado en la totalidad del territorio del cantón de {{canton}}, de acuerdo con lo dispuesto en la Ley de Planificación Urbana N.º 4240 del 15 de noviembre de 1968, sin perjuicio de las facultades que la ley otorga al Ministerio de Salud y a la Dirección de Urbanismo del Instituto Nacional de Vivienda y Urbanismo.
Que este reglamento se complementa con el Mapa de Zonificación y con los mapas oficiales de vialidad y de restricciones, los cuales actúan como instrumentos técnicos de referencia y aplicación, así como con las demás normas legales vigentes relacionadas con el desarrollo urbano que no se opongan a su contenido.
Que algunos usos del suelo pueden generar molestias al entorno inmediato, por lo que resulta necesario el ejercicio de controles coordinados por parte de las entidades competentes, con el fin de mitigar impactos y favorecer la adecuada convivencia en zonas de uso mixto.
Que la clasificación de los usos según su impacto sobre las actividades vecinas facilita la gestión urbana y otorga claridad en la aplicación del Reglamento; no obstante, la incorporación de nuevos usos o la modificación de los existentes únicamente podrá realizarse mediante el procedimiento formal de reforma del Plan Regulador, conforme al artículo 17 de la Ley de Planificación Urbana N.º 4240. En consecuencia, únicamente serán permitidos los usos expresamente establecidos en la Tabla de Usos del Plan Regulador debidamente aprobado y publicado en el Diario Oficial.
Que la zonificación utiliza la metodología del código inteligente de zonificación (SmartCode), con el objetivo de designar las zonas del cantón no por su uso sino con base en sus características físicas, su relación con el medio ambiente y su impacto, desde las zonas más naturales hasta las más urbanas.
Que el concepto del transecto fue desarrollado por la firma Duany Plater-Zyberk y luego adaptado al Código Urbano Inteligente (SmartCode), herramienta de uso abierto y público, que en este reglamento se adapta al español y a las condiciones y términos locales de Costa Rica y del cantón de {{canton}}.
Que no se recomienda la urbanización total de los lotes, a fin de preservar áreas verdes que mitiguen los efectos de las lluvias sobre el sistema pluvial, contribuyan al equilibrio hidrológico y mejoren la calidad urbana y arquitectónica del entorno.
Que el desarrollo debe buscar un balance entre la altura y el espacio urbano, de tal manera que no existan sensaciones de cañones aislados y no se imposibilite la vista a las montañas y paisajes.
Que una construcción en altura puede garantizar una mayor densidad habitacional, con oferta de vivienda asequible que aproveche la infraestructura actual, concentrando medios de trabajo, estudio y recreación.
Que el retiro frontal o antejardín representa una transición entre el espacio urbano y el edificio, que amplía el campo visual, minimiza el impacto de la edificación sobre el peatón y ofrece nuevo espacio a la ciudad.`,
  arts: [
  { id: 'objetivos', t: 'Objetivos de planificación', x: `Son objetivos del presente reglamento:
a) Definir la extensión futura del área urbana y rural para coordinar la provisión programada de servicios básicos, equipamiento comunal, vivienda, usos del suelo y red vial, tanto por parte de la Municipalidad como de otras entidades públicas y de la inversión privada.
b) Proteger las áreas periféricas de los centros poblados del cantón frente a un desarrollo prematuro, dentro de una previsión razonable de expansión urbana, resguardando el uso agrícola y las áreas de reserva mediante el gradiente de zonas del transecto.
c) Promover y proteger la salud, seguridad, comodidad, economía y bienestar de la población.
d) Regular el crecimiento urbano del cantón, para evitar que la tierra sea empleada en usos inadecuados en relación con su vocación, potencialidad o medio físico natural.
e) Utilizar en forma racional el suelo urbano, actual y futuro, mediante la definición de factores de ocupación y de aprovechamiento y de prácticas de desarrollo orientado al transporte.
f) Promover el desarrollo de usos mixtos por medio de proyectos integrales que satisfagan varias necesidades de los habitantes.
g) Evitar la especulación del suelo contiguo al área urbana, mediante la delimitación del crecimiento urbano y la definición de los usos y destinos del suelo.
h) Optimizar el uso del suelo con aptitud urbana, priorizando la consolidación de áreas urbanas subutilizadas, de baja densidad u ociosas, a fin de aprovechar la infraestructura y el equipamiento existentes.
i) Proponer un crecimiento racional del suelo urbano por etapas progresivas, según las tendencias previstas de crecimiento poblacional, de reservas habitacionales y otras demandas de suelo urbano, con espacios públicos diseñados para una adecuada interacción social.` },
  { id: 'gentrificacion', t: 'Mitigación de la gentrificación', x: `Se faculta al Concejo Municipal a implementar políticas, planes y programas orientados a mitigar los efectos del proceso de gentrificación que conlleva el desarrollo urbano, pudiendo para ello:
a) Establecer políticas que promuevan la construcción de viviendas asequibles dentro del área intervenida.
b) Promover, en coordinación con otras instituciones públicas competentes, mecanismos de protección a la población arrendataria en áreas sujetas a procesos de transformación urbana, conforme al marco legal vigente en materia de arrendamientos.
c) Desarrollar instrumentos de planificación territorial que contemplen zonificación inclusiva, permitiendo viviendas mixtas que incluyan unidades habitacionales de distintos niveles socioeconómicos. La proporción de vivienda asequible exigida por zona es la siguiente:
{{tabla:J03|Zonificación inclusiva}}
d) Crear o fortalecer programas de acceso a la vivienda dirigidos a personas o familias de bajos ingresos, especialmente en sectores considerados en riesgo de gentrificación.
e) Promover inversiones en desarrollo comunitario, privilegiando las iniciativas lideradas por residentes locales, que fomenten la cohesión social y la participación de la comunidad.
f) Promover y coordinar con las instancias estatales competentes la aplicación de instrumentos fiscales y de política pública orientados a desincentivar la retención improductiva del suelo urbano y a incentivar su desarrollo conforme a la planificación territorial.` },
  { id: 'transecto', t: 'El transecto', x: `a) Las comunidades deben proveer opciones para la habitación y el asentamiento humano en distintos sectores con base en sus características físicas, su relación con el medio ambiente y su impacto, no basados únicamente en usos del suelo.
b) El transecto obedece a la necesidad de contar con un instrumento de planificación urbana flexible. Su implementación establece una gradación de parámetros urbanos y de disposición de usos de menor a mayor intensidad, desde las zonas más naturales hasta las más urbanas, incrementándose los usos del suelo según su impacto y en función de la escala de las edificaciones y su densidad.
c) Las zonas descritas en las tablas de configuración establecen los lineamientos urbanos del Plan Regulador y se refieren al carácter de cada uno de estos sectores.` },
  { id: 'canton', t: 'El cantón', x: `a) El cantón debe retener y mantener su infraestructura natural y el carácter visual que se deriva de sus condiciones topográficas, bosques de galería y corredores naturales de escorrentía.
b) Las estrategias de crecimiento deben promover primordialmente el desarrollo y la renovación urbana de las áreas centrales ya establecidas.
c) Los proyectos de vivienda asequible deben distribuirse de manera equitativa dentro del cantón, con especial énfasis en los corredores centrales y polos de desarrollo, con el fin de atraer y retener habitantes y empresas que buscan ubicarse cerca del capital humano.
d) Los corredores naturales deben ser utilizados para definir y conectar las áreas urbanizadas.
e) El cantón debe incluir infraestructura de transporte colectivo y sistemas peatonales y para bicicletas, con el fin de proveer alternativas al automóvil particular. Para esto la Municipalidad debe coordinar con las entidades competentes y con las municipalidades de los cantones colindantes.
f) Los corredores de transporte deben ser planificados y diseñados en coordinación con el uso del suelo adyacente y con los planes regionales vigentes. [[Mencionar los corredores o planes regionales propios del cantón.]]` },
  { id: 'comunidad', t: 'La comunidad, el vecindario y el barrio', x: `a) Con el fin de crear un cantón caminable, los vecindarios, barrios y áreas urbanizadas deben ser compactos, orientados al peatón y contener una mezcla adecuada de usos que genere calidad de vida, sin usos molestos ni peligrosos.
b) Los vecindarios y áreas ya urbanizadas deben ser el patrón de desarrollo urbano predominante, y no los distritos o áreas especializadas en un único uso.
c) Las actividades ordinarias de la vida diaria deben ocurrir a una distancia cercana de la mayoría de las viviendas, para dar independencia a las personas que no cuentan con automóvil, especialmente personas jóvenes y adultas mayores.
d) Una red interconectada de vías públicas debe ser diseñada y gestionada con el fin de reducir el impacto vehicular sobre las vías principales, promoviendo alternativas de desplazamiento y acortando la distancia de los viajes.
e) Con el fin de disminuir la gentrificación, dentro de los vecindarios debe desarrollarse un rango variado de tipos y tamaños de vivienda que atienda a personas y familias de distintas edades y capacidad adquisitiva.
f) Deben preverse densidades apropiadas de edificios y usos del suelo en la cercanía de las estaciones de transporte colectivo.
g) Los usos cívicos, institucionales y comerciales deben estar integrados a las áreas urbanas centrales y no aislados en complejos remotos.
h) Escuelas, colegios y centros de enseñanza superior deben ubicarse en lugares a los que niños y jóvenes puedan llegar caminando o en bicicleta, con una escala apropiada al contexto.
i) Una variedad de espacios abiertos y públicos debe distribuirse dentro de los vecindarios y el cantón en general, incluyendo la conservación y creación de plazas, plazoletas, parques urbanos y áreas de juegos infantiles.` },
  { id: 'edificio', t: 'El edificio', x: `a) Los edificios, jardines y arborización deben contribuir a la definición espacial de las vías y los espacios públicos.
b) El desarrollo inmobiliario debe acomodar adecuadamente al automóvil, respetando a la vez al peatón y la configuración espacial de la vía pública, teniendo en cuenta la pirámide de movilidad.
c) El diseño de calles y edificios debe promover ambientes seguros, sin afectar la accesibilidad a los terrenos individuales.
d) La arquitectura y el diseño paisajístico deben nacer de las condiciones climatológicas, topográficas, históricas y culturales locales.
e) Las edificaciones deben responder al clima local por medio de métodos bioclimáticos, preferiblemente pasivos, que reduzcan el consumo energético de sus habitantes y usuarios.
f) Las edificaciones de carácter cívico y los espacios de convivencia pública deben reforzar la identidad de la comunidad; por su papel en el tejido de la ciudad, deben ser distintivas.
g) La preservación y rehabilitación de edificaciones con valor histórico o patrimonial debe ser facilitada y gestionada, con el fin de afirmar la continuidad y evolución de la sociedad.
h) La evolución armónica y ordenada de las áreas urbanas y de expansión debe asegurarse mediante normativas basadas en la forma.` }
  ]
},
{ t: 'Generalidades',
  arts: [
  { id: 'existentes', t: 'Situaciones existentes o de derecho', x: `a) Las superficies y frentes mínimos estipulados en este reglamento para cada zona serán exigibles a los lotes o fincas nuevas, resultado de un fraccionamiento o urbanización, en el momento de otorgar los permisos correspondientes.
b) Los lotes o fincas existentes antes de la entrada en vigencia de esta normativa, cuyas superficies o frentes sean inferiores a los mínimos de su zona, podrán optar por permisos de construcción únicamente para vivienda unifamiliar, siempre que cumplan con las demás disposiciones urbanísticas y técnicas aplicables.
c) Dichos lotes podrán agruparse voluntariamente con predios colindantes, a fin de alcanzar o superar las dimensiones mínimas requeridas y desarrollar proyectos conforme a la normativa vigente.
d) Los requisitos de las construcciones (retiros, coberturas, altura, área de piso, estacionamiento u otros) serán exigibles a las construcciones futuras y al momento de solicitar permiso de construcción, remodelación o ampliación.
e) Las construcciones existentes que no cumplan con los requisitos podrán permanecer igual o adecuarse, siempre en el sentido de ajustarse a la normativa vigente, previo trámite del permiso correspondiente.
Las situaciones existentes en cada zona se tratarán según lo siguiente:
{{tabla:K03|Tratamiento de usos y edificaciones no conformes}}` },
  { id: 'certificado', t: 'Certificado de uso del suelo', x: `a) A solicitud de cualquier interesado, la Municipalidad emitirá un certificado de uso del suelo en el que se hará constar la zona que corresponde a determinado lote o finca.
b) Para los efectos de permisos de construcción, ampliación, remodelación o reconstrucción de edificios o urbanizaciones, el certificado de uso del suelo debe obtenerse de previo a cualquier tramitación.
c) La Municipalidad exigirá el certificado de uso del suelo que especifique la condición del predio para una determinada actividad o permiso de funcionamiento, para efectos de patentes, visados de escrituras o cualesquiera otros.` },
  { id: 'patentes', t: 'Permisos de construcción, patentes y visados', x: `No se concederán patentes ni permisos de uso para inmuebles cuando la actividad solicitada no sea conforme con la zonificación o con cualquier otra disposición de este reglamento. Se exceptúan las actividades que, a la fecha de entrada en vigencia de esta normativa, cuenten con licencia de funcionamiento o permiso de uso válidamente otorgado y vigente, las cuales mantendrán su derecho de funcionamiento. Para efectos de renovación, la Municipalidad no denegará la patente por su condición de uso no conforme y emitirá la resolución de ubicación correspondiente, dejando constancia expresa de dicha condición. Estas actividades no podrán ampliarse, intensificarse ni modificarse hacia usos de mayor impacto, salvo que se ajusten a la zonificación vigente.
El tipo de trámite que corresponde en cada zona es el siguiente:
{{tabla:K01,K02|Tipo de trámite y estudios requeridos}}` }
  ]
},
{ t: 'Parámetros urbanísticos',
  arts: [
  { id: 'parametros', t: 'Parámetros urbanísticos aplicados', x: `Los parámetros urbanísticos constituyen un conjunto de disposiciones y condiciones técnicas que regulan el desarrollo de fraccionamientos y edificaciones. Todo proyecto de desarrollo urbano deberá cumplir estrictamente con los requisitos aquí estipulados para la zona en que se ubique:
a) Densidad.
b) Área de manzana.
c) Área y frente mínimos de lote.
d) Cobertura y área permeable.
e) Altura y coeficiente de aprovechamiento.
f) Retiros.
g) Estacionamientos.` },
  { id: 'incentivos', t: 'Utilización de prácticas incentivables', x: `Con el propósito de promover un desarrollo urbano sostenible, resiliente y de mayor calidad, los proyectos ubicados en {{zonas:inc}} podrán acceder a incentivos urbanísticos mediante la incorporación de las prácticas incentivables establecidas en el Reglamento de Renovación Urbana.
La aplicación de estas prácticas podrá otorgar beneficios sobre los parámetros urbanísticos aplicables al predio, tales como incrementos en la altura, el coeficiente de aprovechamiento o la densidad, hasta los valores máximos con incentivos que este reglamento fija para cada zona.
Cuando un proyecto incorpore más de una práctica incentivable, los beneficios podrán acumularse, siempre que se demuestre el cumplimiento integral de los requisitos de cada una y que la sumatoria de los incentivos no exceda los límites máximos definidos para la zona correspondiente.
Las zonas que admiten edificabilidad adicional son las siguientes:
{{tabla:D06|Zonas con bonificaciones}}
{{practicas}}
La Municipalidad verificará el cumplimiento de las condiciones técnicas aplicables y determinará la procedencia de los incentivos solicitados como parte del proceso de aprobación del proyecto.` },
  { id: 'densidad', t: 'Número máximo de unidades habitacionales', x: `En los fraccionamientos y urbanizaciones de uso residencial, el número máximo de unidades habitacionales por hectárea dependerá de la densidad asignada a la zona correspondiente, según se indica en la siguiente tabla. La densidad bruta se calcula sobre la finca madre; la densidad neta descuenta las vías y las áreas de cesión.
{{tabla:C04,D04,C09|Densidades por zona}}
Para efectos de estimar la población, se utilizará un promedio de {{hpv}} habitantes por vivienda.` },
  { id: 'manzana', t: 'Área de manzana', x: `La dimensión máxima de cada manzana o la distancia máxima entre intersecciones, en nuevas urbanizaciones, se establece en la siguiente tabla:
{{tabla:F05|Tamaño máximo de manzana por zona}}` },
  { id: 'lote', t: 'Área y frente mínimos de lote', x: `Las dimensiones mínimas de superficie y de frente a vía pública de los lotes dependerán de la zona en que se ubique el predio, por lo que deberán cumplir con los valores de la siguiente tabla. El frente mínimo se entenderá como la longitud de la línea de propiedad que colinda con una vía pública legalmente constituida.
{{tabla:C01,C02,C03|Dimensiones mínimas de lote por zona}}
La relación entre el frente y el fondo del lote no podrá exceder el valor indicado para cada zona.
Toda parcela agrícola fraccionada como tal, según el Reglamento de Fraccionamiento y Urbanizaciones, no podrá ser menor a {{v:C01:T2a}} y su uso corresponderá a fines agrícolas.` },
  { id: 'cobertura', t: 'Cobertura y área permeable', x: `Las regulaciones de cobertura se definen por la lógica del costo del terreno y del modelo de ciudad compacta, y deben garantizar una porción del lote sin impermeabilizar. Los valores por zona son los siguientes:
{{tabla:D01,D05|Cobertura máxima y área permeable mínima}}
[[Si el plan lo requiere, indicar aquí la cobertura máxima con incentivos y la condición de saneamiento para alcanzarla (por ejemplo: base con tanque séptico; máxima con sistema de tratamiento de aguas residuales).]]
El sistema de saneamiento exigido en cada zona es el siguiente:
{{tabla:G02|Saneamiento según zona}}` },
  { id: 'alturas', t: 'Alturas y coeficiente de aprovechamiento', x: `Las regulaciones de altura se definen por la lógica del desarrollo orientado al transporte y del modelo de ciudad compacta. La altura de las edificaciones está definida por la altura base, que se obtiene por derecho, más la altura adicional que se consigue por medio de las prácticas incentivables, hasta el máximo de cada zona.
{{tabla:D03,D08,D02,D07|Alturas y coeficiente de aprovechamiento por zona}}
El coeficiente de aprovechamiento resulta de multiplicar la cobertura por la altura y expresa el área construible total respecto al área del lote.
[[Si el cantón tiene zonas de control aeroportuario u otras restricciones de altura, indicar aquí la entidad que las define y el umbral a partir del cual se requiere su aprobación.]]` },
  { id: 'retiros', t: 'Retiros', x: `Las regulaciones de retiros se definen por la lógica del desarrollo orientado al transporte y del modelo de ciudad compacta. Los valores para cada zona son los siguientes:
{{tabla:E01,E02|Retiros por zona}}
El retiro frontal deberá mantenerse como área verde y libre de construcciones permanentes. No se permitirá su utilización como área de estacionamiento ni la instalación de componentes de sistemas electromecánicos u otros elementos fijos que limiten su función urbana.
Se permite el acceso vehicular a la propiedad a través del retiro frontal para ingresar a las áreas de estacionamiento ubicadas dentro del lote. Los retiros podrán contar con cerramientos perimetrales conforme a la normativa vigente.
[[Indicar si el retiro lateral aumenta en edificaciones de más de cuatro u ocho pisos y en cuánto.]]
En ningún caso el retiro podrá ser ocupado por edificaciones o estructuras que contravengan los parámetros establecidos para la zona correspondiente.` },
  { id: 'retiros-adic', t: 'Predios frente a parques públicos, rutas nacionales o vías de travesía', x: `Los predios ubicados frente a parques públicos, rutas nacionales o vías de travesía deben cumplir con un retiro frontal adicional al de su zona, según la siguiente tabla:
|# Retiros frontales adicionales
| Frente a | Retiro adicional | Zonas en que aplica
| Parques públicos | [[1,5 m]] | {{zonas:cu}}
| Rutas nacionales | [[2 a 3 m]] | [[indicar zonas]]
| Vías de travesía | [[1,5 m]] | {{zonas:cu}}
[[Indicar las rutas nacionales y las vías de travesía del cantón a las que aplica este artículo.]]` },
  { id: 'adosamiento', t: 'Adosamiento selectivo', x: `Se permite el adosamiento selectivo de máximo dos lados en {{zonas:cu}}, con el objetivo de favorecer la compacidad, la eficiencia del uso del suelo y la integración con el tejido urbano existente. Esta disposición aplica únicamente para lotes con frente menor a [[15]] metros o fondo menor a [[30]] metros.
a) Adosamiento lateral. Se podrán adosar hasta dos de los linderos laterales, siempre que se compense el retiro de los lados no adosados trasladando esa distancia al retiro frontal, y que se garantice ventilación e iluminación natural mediante patios interiores, patios laterales, cubos de luz u otras soluciones arquitectónicas equivalentes. No se permitirán ventanas ni aberturas en la fachada adosada.
b) Adosamiento posterior. Se permite el adosamiento sobre el lindero posterior siempre que el edificio no tenga ventanas, balcones ni aberturas hacia ese lindero; que el lindero no colinde con áreas verdes públicas, quebradas, servidumbres ni vías públicas; y que el retiro posterior se compense hacia el frente del lote.` },
  { id: 'frentes', t: 'Tipo de frente de las edificaciones', x: `Con el fin de regular y armonizar la estética, la funcionalidad y la seguridad de los frentes de las edificaciones, se establecen las siguientes disposiciones según el tipo de frente:
a) Galería externa: debe mantenerse alineada con la fachada del edificio, ser accesible y segura, cumplir con los estándares de accesibilidad universal y no obstruir el paso de personas.
b) Toldo y vitrina: no deberán sobresalir de los límites de la propiedad ni interferir con el tránsito peatonal.
c) Tapia: debe construirse con materiales permeables que no comprometan la seguridad pública.
d) Pórtico: debe estar alineado con la fachada principal y no obstruir el acceso público.
e) Cerca: debe ser de materiales seguros que no interfieran con la visibilidad en la vía pública.
f) Puerta del sol: puerta esquinera de doble hoja que no deberá sobresalir de los límites de la propiedad, respetando los retiros establecidos.
|# Dimensiones para frentes de edificaciones
| Dimensión | Galería externa | Toldo | Vitrina | Tapia | Pórtico | Cerca
| Ancho | > 3,00 m | 1,50 m | NA | NA | > 2,00 m | NA
| Altura | > 2,40 m | > 2,40 m | > 2,20 m | 2,00 – 2,60 m | > 2,40 m | < 1,50 m
El tipo de frente y de cerramiento exigido en cada zona es el siguiente:
{{tabla:E05|Frente y cerramientos por zona}}
Cualquier modificación de los frentes de los edificios deberá ser previamente aprobada por la Municipalidad, que verificará el cumplimiento de la normativa vigente en seguridad, accesibilidad y armonización con el entorno urbano.` },
  { id: 'estacionamientos', t: 'Estacionamientos', x: `La cantidad y la ubicación del estacionamiento en el lote se regulan según la zona, conforme a la siguiente tabla:
{{tabla:E06|Estacionamiento por zona}}
La dotación mínima de estacionamientos por uso será la establecida en el Reglamento de Construcciones. Los espacios requeridos deberán ubicarse dentro del mismo lote donde se desarrolla la actividad. Excepcionalmente podrá autorizarse su localización en otro inmueble de propiedad privada, siempre que se encuentre dentro de un radio máximo de [[definir]] metros, se formalice mediante un instrumento legal que garantice su permanencia y se asegure el cumplimiento de la cantidad total exigida.
Los estacionamientos ubicados en el derecho de vía no podrán computarse para satisfacer las obligaciones derivadas del uso del suelo y se regirán por el Reglamento de Vialidad y Movilidad.` },
  { id: 'historicos', t: 'Tratamiento especial a inmuebles históricos', x: `Los inmuebles de valor histórico, arquitectónico o cultural podrán acogerse a condiciones urbanísticas especiales para incentivar su conservación y rehabilitación, de conformidad con el Reglamento de Espacio Público y Paisaje. Se consideran inmuebles de valor histórico: (i) los declarados patrimonio histórico-arquitectónico conforme a la Ley N.º 7555; (ii) los identificados en el inventario arquitectónico del cantón [[indicar el inventario de referencia]]; y (iii) los que cuenten con declaratoria municipal de valor histórico mediante acuerdo del Concejo Municipal.
Previa solicitud de la persona propietaria y criterio técnico favorable de la unidad municipal competente en materia de patrimonio, los incentivos podrán incluir:
a) Retiros: se podrá mantener la implantación existente, exonerando los retiros de la zona cuando sean incompatibles con la conservación del inmueble.
b) Estacionamientos: podrán flexibilizarse cuando su cumplimiento afecte la conservación del inmueble.
c) Uso y aprovechamiento: se permitirán los usos compatibles con la zona y ampliaciones o nuevas construcciones en el mismo predio, siempre que se conserve la edificación o los elementos identificados como patrimoniales.
d) Implantación y volumetría: las nuevas construcciones podrán concentrarse en las áreas libres del predio, diferenciándose de la edificación histórica sin imitarla ni alterar su lectura, y armonizando con ella en escala, altura y alineamiento.
La aplicación de estos incentivos estará condicionada a la conservación efectiva de los elementos que sustentan el valor patrimonial del inmueble. En caso de demolición, pérdida o alteración sustancial de dichos elementos, los incentivos quedarán sin efecto y se aplicarán los parámetros ordinarios de la zona, sin perjuicio de las sanciones que correspondan. Tratándose de inmuebles declarados, toda intervención requerirá además la autorización previa del Ministerio de Cultura y Juventud, conforme a la Ley N.º 7555.` }
  ]
},
{ t: 'Zonificación',
  arts: [
  { id: 'zonificacion', t: 'Zonificación por transecto', x: `La zonificación del cantón de {{canton}} se establece mediante la metodología del transecto como base para la organización territorial del Plan Regulador. El territorio se divide en las siguientes zonas:
{{zonas}}
Para la delimitación y asignación de las zonas, la Municipalidad deberá considerar, como criterios mínimos:
a) El catastro oficial municipal vigente.
b) Los casos de demanda de uso del suelo debidamente identificados.
c) Los proyectos de inversión en proceso o formalmente presentados ante la Administración.
d) Los procesos de fortalecimiento distrital definidos por la política municipal.
e) La visión técnica de la comisión del Plan Regulador.
f) Los resultados de los procesos de participación ciudadana realizados para tal efecto.
g) La codificación y principios establecidos en el SmartCode como instrumento técnico de referencia.
Las zonas definidas bajo esta metodología deberán representarse oficialmente en el Mapa de Zonificación del Plan Regulador del cantón de {{canton}}.` },
  { id: 'delimitacion', t: 'Delimitación de las zonas', x: `Cada zona deberá estar representada en el Mapa de Zonificación conforme a su designación específica y el color correspondiente. El Concejo Municipal adopta como herramienta de planificación el código inteligente de zonificación, que clasifica el territorio cantonal en función de sus características físicas, su relación con el medio ambiente y su grado de urbanización, mediante una escala progresiva desde las zonas más naturales hasta las más urbanizadas.
{{tabla:A02,A04,A06|Posición en el transecto, relación con el cuadrante urbano y criterios de delimitación}}
Fuera del cuadrante urbano, la delimitación considera además el valor y la presión de ocupación de cada zona:
{{tabla:A07,A08|Caracterización de valor y de presión}}` },
  { id: 'multiples', t: 'Fincas ubicadas en más de una zona', x: `La persona propietaria de una finca ubicada en más de una zona podrá solicitar a la Municipalidad acogerse a la zona de mayor intensidad, bajo las siguientes consideraciones:
a) En fincas con una superficie superior a una hectárea, que presenten un uso preponderante de al menos [[65 %]] de su área en la zona de mayor intensidad, podrá conferirse el uso del suelo con base en esa zona. De no alcanzarse dicho porcentaje, el uso del suelo se otorgará con base en la zona de menor intensidad.
b) En fincas con una superficie inferior a una hectárea, que presenten un uso preponderante de al menos [[50 %]], podrá conferirse el uso del suelo con base en la zona de mayor intensidad.
c) En cualquier caso, la finca podrá someterse a un proceso de fraccionamiento de tal forma que se aproveche la superficie ubicada en la zona de mayor intensidad.` },
  { id: 'zona', t: 'Zona {{z:codigo}} · {{z:nombre}}', pz: '*', x: `Toda intervención en la zona {{z:codigo}} ({{z:nombre}}) deberá cumplir con los parámetros establecidos en la tabla siguiente. La estrategia de gestión de esta zona es: {{z:A03}}.
{{ficha}}` },
  { id: 'emisoras', t: 'Contribución de las zonas emisoras a la renovación urbana', x: `Las zonas emisoras de derechos de desarrollo son {{zonas:emisoras}}, y las zonas receptoras son {{zonas:receptoras}}.
Se establece una contribución especial del [[0,2 %]] sobre el monto declarado en los permisos de construcción tramitados en las zonas emisoras, con el fin de financiar intervenciones en zonas de renovación urbana por medio del fondo de infraestructura. Esta contribución se aplicará a toda obra nueva, ampliación o urbanización que requiera permiso de construcción en dichas zonas, y deberá cancelarse antes de la emisión del permiso correspondiente.
Los recursos recaudados se destinarán exclusivamente a proyectos de infraestructura, espacio público, servicios básicos y equipamientos en las zonas de renovación urbana.
{{tabla:J01,J02,J04|Instrumentos de gestión por zona}}` },
  { id: 'costera', t: 'Inmuebles de propiedad privada en la franja costera', x: `[[Artículo solo para cantones costeros. Borrar si no aplica.]]
Los inmuebles ubicados dentro de los doscientos metros contados a partir de la línea de pleamar ordinaria, inscritos en el Registro Inmobiliario a nombre de particulares y excluidos de la aplicación de la Ley N.º 6043, Ley sobre la Zona Marítimo Terrestre, conforme a su artículo 6, se regirán por la zonificación y los parámetros de este Plan Regulador correspondientes a la zona continental colindante, según el Mapa de Zonificación. Si colindan con más de una zona, se aplicará aquella con la que tengan mayor longitud de colindancia.
Lo anterior se aplicará sin perjuicio de las áreas de protección, el Patrimonio Natural del Estado y las restricciones de la Ley Forestal N.º 7575, la Ley de Aguas N.º 276, la Ley de Conservación de la Vida Silvestre N.º 7317, la Ley Orgánica del Ambiente N.º 7554 y demás normativa sectorial aplicable, las cuales prevalecerán sobre los parámetros de la zona asignada.
Para el otorgamiento de certificados de uso del suelo, visados o permisos de construcción, el interesado deberá aportar certificación literal del Registro Inmobiliario y plano catastrado. La Municipalidad podrá verificar la ubicación del inmueble respecto del amojonamiento oficial de la zona marítimo terrestre.
Si por resolución administrativa o judicial firme se determina que el inmueble, total o parcialmente, forma parte de la zona marítimo terrestre, esa área quedará sujeta a la Ley N.º 6043 y su Reglamento, y deberá ordenarse mediante el plan regulador costero correspondiente.` }
  ]
},
{ t: 'Usos del suelo',
  arts: [
  { id: 'delim-usos', t: 'Delimitación de usos', x: `Los usos del suelo y las actividades relacionadas serán permitidos, condicionados o prohibidos de acuerdo con las características y disposiciones de cada zona establecidas en el {{art:zonificacion}} del presente reglamento.
Los usos del suelo se clasifican en 31 categorías, de las cuales se deriva un conjunto de actividades específicas detalladas en el Anexo: Tabla de Usos. Estas actividades estarán también sujetas a los requisitos establecidos en los demás reglamentos del Plan Regulador y en las regulaciones nacionales relacionadas.
{{usos}}` },
  { id: 'categorias', t: 'Definición de categorías de usos del suelo', x: `Con el objeto de establecer un marco normativo claro y uniforme para la regulación del uso del suelo y el desarrollo de actividades en el cantón, se definen las siguientes categorías, con fundamento en el Clasificador de Actividades Económicas de Costa Rica (CAECR) 2023:
- Agropecuaria: explotación de recursos vegetales y animales, incluidas las actividades de cultivo, cría y reproducción de animales, explotación de madera y recolección de otras plantas o productos animales, así como actividades conexas como el procesamiento y la comercialización de productos agropecuarios.
- Almacenaje: instalaciones destinadas al almacenamiento y depósito de todo tipo de productos, incluidos silos para granos, almacenes de mercancías, cámaras frigoríficas y tanques de almacenamiento.
- Comercio A: venta directa al consumidor final de bienes de consumo general y prestación de servicios personales de baja complejidad operativa, mínimo impacto urbano-ambiental e integración armónica con entornos residenciales o mixtos.
- Comercio B: comercialización de productos específicos y servicios asociados que requieren espacios de mediana escala y una logística operativa más estructurada.
- Comercio C: comercio formal y servicios que requieren infraestructura de mediana a alta capacidad, atención a un volumen significativo de público y mayores requerimientos logísticos, con un impacto urbano alto.
- Comunidad: infraestructura y servicios orientados al bienestar y la cohesión social, de carácter principalmente no lucrativo.
- Cultura: creación artística, artes escénicas, operación de instalaciones culturales y servicios de entretenimiento, educación y preservación del patrimonio.
- Deporte: explotación de instalaciones deportivas y actividades de organización, promoción o gestión de competiciones deportivas.
- Educación A: servicios educativos, de formación o de cuidado en instituciones de tamaño pequeño o especializado.
- Educación B: educación formal o especializada en instituciones de mayor envergadura.
- Educación C: educación superior y generación de conocimiento, investigación científica y tecnológica.
- Habitación: residencia en diferentes tipologías de vivienda, individuales o compartidas.
- Industria A: producción a pequeña escala en talleres de tamaño reducido, con alto componente de trabajo manual y bajo nivel de impacto.
- Industria B: transformación o procesamiento de materias primas en productos finales o semielaborados mediante procesos mecánicos, químicos o biológicos.
- Industria C: producción masiva con tecnología avanzada y automatización, orientada a mercados amplios.
- Ambiental: operación de parques y reservas naturales y servicios de conservación y mantenimiento de áreas protegidas.
- Recreación A: instalaciones y servicios recreativos diversos, como atracciones mecánicas y acuáticas, juegos, espectáculos y lugares para picnics.
- Recreación B: preparación y servicio de bebidas para consumo en el local, en recintos orientados a la convivencia y la socialización.
- Recreación C: establecimientos de esparcimiento de adultos en horario nocturno, con música, baile, espectáculos o juegos de azar.
- Salud A: atención en instituciones con o sin alojamiento y servicios sociales directos.
- Salud B: consulta y tratamiento médico, laboratorios y otras actividades de salud que no se realizan en hospitales.
- Salud C: actividades hospitalarias de diagnóstico y tratamiento, principalmente para pacientes internos.
- Servicios A: servicios especializados a la comunidad para necesidades de la vida cotidiana.
- Servicios B: servicios comerciales, administrativos o de asistencia especializada.
- Servicios C: servicios de reparación, mantenimiento, fabricación o asistencia técnica.
- Transporte A: espacios de estacionamiento o aparcamiento de vehículos de distintas escalas.
- Transporte B: infraestructura de apoyo al transporte, como energía, recarga o intercambio modal.
- Turismo A: servicios e infraestructura turística de servicio completo.
- Turismo B: servicios e infraestructura turística de servicio limitado.
- Turismo C: servicios e infraestructura turística de servicio mínimo o servicios auxiliares que complementan la experiencia turística.
- Varios: instalaciones relacionadas con procesos a gran escala que implican impactos importantes en el medio ambiente, social o económico.
[[Revisar que las categorías coincidan con las de la Tabla de Usos del cantón.]]` },
  { id: 'regulacion-usos', t: 'Regulación de usos', x: `Con el objetivo de regular las actividades que se desarrollan en el cantón y contribuir a la consolidación de ciertos usos, se definen los siguientes tipos de usos de la tierra:
a) Uso conforme: actividades y obras de edificación que cumplen con las disposiciones de este reglamento.
b) Uso no conforme: actividades y obras de edificación que no se pueden desarrollar en un lote por no cumplir con las disposiciones de este reglamento.
c) Uso no conforme existente: actividades y edificaciones existentes a la fecha de entrada en vigencia del presente reglamento que no son compatibles con sus disposiciones. No se permitirá el crecimiento de estas actividades, y solo se permitirán intervenciones en las construcciones existentes cuando se trate de obras de mantenimiento que no impliquen cambios en la estructura primaria; cuando el inmueble sea de valor histórico, cultural o patrimonial; cuando las remodelaciones sean para cumplir normas de seguridad e higiene; o cuando el inmueble sufra daños por siniestros, caso en el cual se deberá presentar la memoria de cálculo estructural elaborada por un profesional responsable.
La mezcla de usos y la escala máxima de actividad no residencial por zona son las siguientes:
{{tabla:B04,B05|Mezcla de usos y escala máxima de actividad}}
En el suelo rural se regulan además las actividades agropecuarias, el hospedaje y la vivienda por finca:
{{tabla:B06,B07,B08|Actividades en suelo rural, hospedaje y vivienda por finca}}` },
  { id: 'condiciones', t: 'Condiciones a los usos', x: `Todos los usos del suelo deberán cumplir con los requisitos definidos en el Anexo: Tabla de Usos del presente reglamento. Dichas condiciones comprenden los siguientes aspectos:
a) Dimensión de área: valores mínimos o máximos de superficie que cada uso deberá cumplir.
b) Vialidad: compatibilidad de cada uso con el tipo de vía que lo accede y exigencia de infraestructura complementaria, como zonas de carga y descarga o tipo de estacionamiento, según la zona en que se ubique el predio.
c) Control de emisiones contaminantes, incluyendo ruido, olores u otros agentes que puedan afectar la calidad ambiental del entorno inmediato.
d) Manejo adecuado de aguas pluviales, residuales y servidas, conforme a las disposiciones técnicas y ambientales vigentes.
e) [[Restricciones particulares del cantón, por ejemplo por cercanía a un aeropuerto.]]
f) Acatamiento de las disposiciones emitidas por otras autoridades competentes o regulaciones sectoriales aplicables al uso propuesto.
El cumplimiento integral de estas condiciones será necesario para otorgar los permisos de cualquier proyecto o actividad que se pretenda desarrollar en el territorio.` },
  { id: 'restricciones', t: 'Restricciones físico-ambientales y antrópicas', x: `Para la aplicación de la normativa se empleará paralelamente el Mapa de Restricciones, que indicará las condiciones particulares o las limitantes de uso. Las restricciones por zona son las siguientes:
{{tabla:H01,H02,H04,H05|Restricciones ambientales por zona}}
Se consideran, entre otras, las siguientes restricciones:
a) Áreas de protección de ríos y quebradas, según la tabla anterior y la Ley Forestal N.º 7575.
b) Área de protección de nacientes: [[100 m]].
c) Área de protección de pozos: [[30 m]].
d) Cuerpos de agua y humedales.
e) Bosque y corredores biológicos.
f) Pendientes mayores al [[30 %]].
g) Áreas susceptibles a deslizamientos, inundación, lahares y áreas de protección de fallas.
h) Áreas de protección eléctrica: [[15 m]].
i) Áreas de protección de sitios arqueológicos: [[500 m]].
[[Agregar las restricciones propias del cantón (proyectos de infraestructura, embalses, aeropuertos, etc.).]]
Los corredores biológicos que deben conservarse dentro de los predios se regulan según la zona:
{{tabla:H03|Conectividad ecológica}}` },
  { id: 'soporte', t: 'Condiciones de soporte para habilitar el desarrollo', x: `Fuera del cuadrante urbano, no se autorizarán fraccionamientos ni construcciones sin que estén garantizadas las condiciones de soporte que se indican para cada zona. La disponibilidad de agua define la capacidad de carga del territorio.
{{tabla:G06|Condiciones de soporte por zona}}` },
  { id: 'cne', t: 'Gestión del riesgo y coordinación con la Comisión Nacional de Emergencias', x: `En los sitios de riesgo, toda actividad, obra o proyecto deberá ser consultado a la Comisión Nacional de Prevención de Riesgos y Atención de Emergencias (CNE). Con la anuencia de la CNE y sus recomendaciones, la Municipalidad tramitará el permiso respectivo, siguiendo el marco de este reglamento y de los demás reglamentos del Plan Regulador.` },
  { id: 'setena', t: 'Gestión de la variable ambiental y coordinación con la SETENA', x: `Los parámetros establecidos para cada zona se recogen en la Tabla de Usos y en las tablas de parámetros urbanísticos de este reglamento. Se aplicarán las disposiciones emanadas por la SETENA en la viabilidad ambiental del Plan Regulador, incluidas las medidas derivadas de los Índices de Fragilidad Ambiental:
{{tabla:H08|Vinculación con los Índices de Fragilidad Ambiental}}` }
  ]
},
{ t: 'Disposiciones finales',
  arts: [
  { id: 'transitorio', t: 'Transitorio único', x: `La Municipalidad no otorgará permisos de nuevas construcciones, edificios o urbanizaciones que contravengan la zonificación o cualquiera de las disposiciones del presente reglamento. En el documento en que conste el permiso de construcción se establecerán los demás requisitos que afecten la obra.` },
  { id: 'vigencia', t: 'Vigencia', x: `Rige a partir de su publicación en el Diario Oficial La Gaceta.` }
  ]
}
]
};

/* 02 Fraccionamiento y Urbanizaciones. */
window.REG_BASE['02'] = {
id: '02',
t: 'Reglamento de Fraccionamiento y Urbanizaciones',
caps: [
{ t: 'Disposiciones generales',
  x: `Que el artículo 50 de la Constitución Política establece a favor de todos los habitantes de la República el derecho a un ambiente sano y ecológicamente equilibrado, que incluye la conservación, el uso y el manejo sostenible del medio ambiente, así como el cumplimiento de la función social de la propiedad.
Que la Municipalidad de {{canton}}, de conformidad con las facultades que le confieren el artículo 169 de la Constitución Política, el Código Municipal, la Ley de Planificación Urbana N.º 4240 y la Ley General de Caminos Públicos N.º 5060, promulga el presente Reglamento de Fraccionamiento y Urbanizaciones, uno de los reglamentos de desarrollo urbano previstos en el inciso 2) del artículo 21 de la Ley N.º 4240.
Que el diseño geométrico de todo fraccionamiento o urbanización debe ser acorde con las condiciones ecológicas del área, incluyendo la vegetación y el paisaje, considerando tanto el terreno a desarrollar como sus inmediaciones; los lotes resultantes deben tener acceso adecuado a la vía pública.
Que las zonas de carácter comunal deben ser accesibles a toda la población y contribuir con el mejoramiento de la imagen urbana y la calidad de vida de la comunidad, por lo que la Ley de Planificación Urbana obliga la cesión de áreas para uso público en las urbanizaciones.
Que el fraccionamiento sin planificación y sin control es perjudicial para la calidad de vida de los habitantes, pues promueve el hacinamiento y reduce las posibilidades de crear espacios libres y verdes.
Que, para los efectos del presente reglamento, el término Cuadrante Urbano definido por el Instituto Nacional de Vivienda y Urbanismo se equipara a {{zonas:cu}}, según lo establecido en el Reglamento de Zonificación y Forma Urbana.`,
  arts: [
  { id: 'objetivo', t: 'Objetivo', x: `Fijar los principios y elementos que deben considerarse para la división y habilitación urbana de los predios donde se proyecten fraccionamientos, urbanizaciones y conjuntos residenciales. Este reglamento establece los requisitos en relación con derechos de vía, acceso a la vía pública, lotificación, amanzanamiento, parcelamiento, cesión de áreas para uso público, accesos excepcionales para uso residencial, servidumbres agrícolas, pecuarias o forestales, y normas mínimas de vialidad.` },
  { id: 'alcance', t: 'Alcance', x: `El presente reglamento se aplica en todo el cantón de {{canton}}, de acuerdo con las disposiciones locales emitidas por el Gobierno Municipal en materia de fraccionamientos y urbanizaciones. Estas disposiciones deben complementarse con los lineamientos mínimos del Reglamento de Fraccionamiento y Urbanizaciones del INVU.` },
  { id: 'responsabilidad', t: 'Responsabilidad institucional', x: `Las personas funcionarias de la Municipalidad que intervienen en la tramitación de consulta y visado de planos en lo referido a este reglamento son responsables ante los órganos superiores.` },
  { id: 'infracciones', t: 'Infracciones', x: `Las infracciones a lo dispuesto en este reglamento se sancionan de conformidad con el artículo 401, inciso 5, del Código Penal, en tanto no sean aplicables las penas del Capítulo XXI de la Ley de Construcciones N.º 833. Estas acciones pueden ser antecedidas o complementadas por las medidas de policía de los artículos 87 y 88 de la Ley de Construcciones y el artículo 10, incisos 3 al 5, de la Ley de Planificación Urbana N.º 4240.
Las personas funcionarias municipales deben además dar cumplimiento a la Ley de Protección al Ciudadano del Exceso de Requisitos y Trámites Administrativos, N.º 8220, y a la Ley contra la Corrupción y el Enriquecimiento Ilícito en la Función Pública, N.º 8422.` }
  ]
},
{ t: 'Generalidades del fraccionamiento',
  arts: [
  { id: 'tipos-fraccionamiento', t: 'Tipos de fraccionamiento', x: `Los fraccionamientos se deben realizar por medio de alguna de las siguientes modalidades, reguladas en los capítulos siguientes de este reglamento:
a) Fraccionamiento simple.
b) Fraccionamiento con fines urbanísticos.
c) Fraccionamiento para uso residencial, mediante acceso excepcional.
d) Fraccionamiento con fines agrícolas, pecuarios, forestales o mixtos.
La modalidad de fraccionamiento admitida en cada zona depende de su estrategia de gestión y de su relación con el cuadrante urbano:
{{tabla:A03|Estrategia de gestión por zona}}
{{tabla:C06|Modalidades de fraccionamiento admitidas por zona}}
[[Precisar aquí, zona por zona, qué modalidades de fraccionamiento se admiten, siguiendo el criterio: el fraccionamiento simple y el acceso excepcional se reservan a las zonas dentro del cuadrante urbano; el fraccionamiento con fines agrícolas, pecuarios, forestales o mixtos se reserva a las zonas fuera del cuadrante urbano.]]
Según las características y la ubicación del fraccionamiento, la Municipalidad debe verificar la aplicación de los artículos 10 y 36 de la Ley de Planificación Urbana para emitir el visado respectivo.` },
  { id: 'permisos-visados', t: 'Permisos de construcción, patentes y visados', x: `No se otorgará el visado del artículo 33 de la Ley de Planificación Urbana a lotes producto de un fraccionamiento o urbanización si las porciones resultantes no cumplen con los requisitos de este reglamento y de las normas generales. En caso de reunión de fincas, la Municipalidad podrá otorgar el respectivo visado.` },
  { id: 'derecho-via', t: 'Derecho de vía que enfrente la propiedad a fraccionar', x: `Para todo tipo de fraccionamiento, la Municipalidad solicitará a la persona que fracciona las mejoras que considere necesarias sobre la mitad de la calle a la que se enfrenten los lotes resultantes, incluidas su extensión y la habilitación de los servicios públicos indispensables, según el trámite que indique la Municipalidad.
Todo fraccionamiento debe contemplar, al momento de su construcción, la salida adecuada de las aguas pluviales de los lotes resultantes mediante cordón y caño, conectados al sistema de alcantarillado pluvial cuando exista. Deben construirse además aceras frente a los lotes, conforme a la Ley N.º 7600 de Igualdad de Oportunidades para las Personas con Discapacidad.
Cuando el predio a fraccionar enfrente una vía ya existente, el número de lotes resultantes y sus accesos deben ajustarse a las condiciones de conectividad de esa vía:
{{tabla:F09|Fraccionamiento frente a vía existente}}` },
  { id: 'reunion-predios', t: 'Reunión de predios', x: `La reunión de predios se permite siempre que el lote resultante, así como el resto de la finca fraccionada cuando lo hubiere, cumpla con los parámetros establecidos en el Reglamento de Zonificación y Forma Urbana según su zona.` }
  ]
},
{ t: 'Fraccionamiento simple',
  arts: [
  { id: 'fraccionamiento-simple', t: 'Fraccionamientos simples', x: `Los fraccionamientos simples de predios son permitidos siempre que los lotes resultantes cumplan las siguientes condiciones:
a) Realizar el fraccionamiento dentro de una misma finca madre ubicada en {{zonas:cu}}.
b) Tener acceso directo a vía pública.
c) Contar con disponibilidad de los servicios públicos indispensables: agua, electricidad, evacuación pluvial, residuos sólidos, telefonía e internet.
d) Cumplir con las áreas y frentes mínimos del Reglamento de Zonificación y Forma Urbana.
e) Fraccionar la finca madre en un máximo de [[8]] lotes, respetando el límite de segregaciones por finca madre de la zona:
{{tabla:C05|Segregaciones por finca madre}}
f) Estar al día con los servicios e impuestos municipales.
g) Estar libre de afectaciones o limitaciones urbanísticas que impidan su aprovechamiento, o que estas puedan conciliarse con el fraccionamiento propuesto.
h) Estar ubicado en un área sin restricciones físico-ambientales y antrópicas de las definidas en el Reglamento de Zonificación y Forma Urbana.` },
  { id: 'dimensiones-simple', t: 'Dimensiones mínimas de predios en fraccionamientos simples', x: `En los fraccionamientos simples, el fondo del predio a fraccionar y de los lotes resultantes no debe exceder la relación frente-fondo de su zona. En caso de quedar restos de finca, también deben cumplir dicha relación. El frente y el área mínimos son los establecidos para cada zona en el Reglamento de Zonificación y Forma Urbana:
{{tabla:C01,C02,C03|Dimensiones mínimas de lote en fraccionamiento simple}}
Todo lote resultante debe cumplir con el área mínima; si existen afectaciones por alineamientos, esa área no es computable para el cálculo. Cuando el fraccionamiento simple se realice en una urbanización ya aprobada y recibida por la Municipalidad, los lotes resultantes deben cumplir con el área de lote mínimo de los planos aprobados del proyecto.` },
  { id: 'frente-menor-simple', t: 'Lotes con frente menor a la norma', x: `Se permitirá el fraccionamiento simple de lotes con frente menor al establecido, únicamente dentro de {{zonas:cu}}. En cada finca madre podrá autorizarse un máximo de [[4]] lotes bajo esta condición, siempre que se garantice el aprovechamiento de la infraestructura existente y se cumpla con lo siguiente:
a) Los lotes exteriores deben tener el frente mínimo establecido para su zona.
b) Los lotes interiores deben tener un frente a vía pública de entre 3,00 m y 4,00 m.
c) Los lotes interiores deben tener una franja de acceso, llamada «acceso del predio», de hasta 30,00 m de longitud para 3,00 m de ancho, o hasta 40,00 m para 4,00 m de ancho. Esta franja no es computable para el área mínima del lote ni puede construirse sobre ella, salvo tapias; debe ser uniforme, unidireccional y terminar en ángulo recto.
d) Tanto los lotes interiores como los exteriores deben cumplir con el área mínima de su zona.
Lo anterior sin perjuicio de las disposiciones de los entes competentes en materia ambiental.` },
  { id: 'requisitos-simple', t: 'Requisitos documentales para el visado de fraccionamiento simple', x: `La Municipalidad debe verificar que la finca madre se ubique en una zona autorizada para fraccionamiento simple. Para el visado, el fraccionador debe presentar al menos:
a) Solicitud de visado debidamente llena.
b) Disponibilidad de los servicios de agua y electricidad, con el número de plano catastrado y el número de servicios otorgados.
c) Croquis de segregación georreferenciado, con la minuta de presentación ante catastro.
d) Constancia de estar al día con los tributos municipales.
e) Cuando el predio enfrente ruta nacional, los retiros dados por el MOPT.
f) Plano catastrado certificado de la finca madre, o certificado catastral.
g) Plano georreferenciado del conjunto de lotes resultantes, firmado por el profesional responsable, con frente, fondo y ancho del derecho de vía.
h) Los planos individuales de agrimensura de cada lote resultante, georreferenciados y firmados por el profesional responsable.` }
  ]
},
{ t: 'Fraccionamiento con fines urbanísticos',
  arts: [
  { id: 'fraccionamiento-urbanistico', t: 'Fraccionamientos con fines urbanísticos', x: `Los fraccionamientos con fines urbanísticos son permitidos siempre que los lotes resultantes cumplan con las siguientes condiciones:
a) Realizar el fraccionamiento dentro de una misma finca madre ubicada en una zona autorizada.
b) Cumplir con la cesión de área para uso público regulada en el {{art:cesion-publica-minima}}.
c) Tener acceso directo a vía pública.
d) Cumplir con las áreas y frentes mínimos del Reglamento de Zonificación y Forma Urbana.
e) Contar con disponibilidad de los servicios públicos indispensables: agua, electricidad, evacuación pluvial, residuos sólidos, telefonía e internet.
f) Estar al día con los servicios e impuestos municipales.
g) Estar libre de afectaciones o limitaciones urbanísticas que impidan su aprovechamiento, o que estas puedan conciliarse con el fraccionamiento propuesto.
De no contar con los servicios públicos indispensables, quien fraccione debe costear las obras necesarias fuera de su propiedad para ofrecerlos. Todo fraccionamiento con fines urbanísticos debe proveer la recolección de las aguas pluviales de los lotes para evitar su empozamiento.
Cuando el fraccionamiento se desarrolle de forma agrupada, debe reservarse el siguiente porcentaje de suelo a conservar según su zona:
{{tabla:C07|Suelo a conservar en desarrollo agrupado}}` },
  { id: 'dimensiones-urbanistico', t: 'Dimensiones mínimas de predios en fraccionamientos con fines urbanísticos', x: `El fondo del predio y de los lotes resultantes no debe exceder la relación frente-fondo de la zona. El área y el frente mínimos son los del Reglamento de Zonificación y Forma Urbana según la zona en que se ubique el desarrollo. El predio debe contar con conexión al alcantarillado sanitario o, en su defecto, con tanque séptico u otro sistema de tratamiento conforme a las disposiciones del Ministerio de Salud.
Si existen afectaciones por alineamientos oficiales, esa superficie no es computable para el área mínima de lote. La densidad bruta resultante del fraccionamiento no debe exceder la de su zona, salvo que se acojan al incentivo de densidad del artículo siguiente:
{{tabla:C04,C09|Densidad bruta máxima y con incentivos}}` },
  { id: 'convenios-cuido', t: 'Convenios para el cuido, mantenimiento y atención de áreas públicas', x: `La Municipalidad podrá suscribir convenios con asociaciones de vecinos o personas jurídicas que, por interés directo como beneficiarias, vecinas o usuarias, tengan voluntad de hacerse cargo de la limpieza, el mantenimiento, la vigilancia y la atención de las áreas de cesión pública.` },
  { id: 'cesion-urbanistico', t: 'Cesión de áreas públicas en fraccionamientos con fines urbanísticos', x: `Todo fraccionamiento con fines urbanísticos debe ceder un porcentaje de área para uso público según {{art:cesion-publica-minima}}, siempre que esa área sea igual o mayor a 90 m² y la suma de los lotes a fraccionar sea de 8 o más, ambas condiciones en conjunto. El área cedida debe destinarse a juegos recreativos, parques y facilidades comunales, en ese orden de prioridad.
Cuando el área a ceder esté entre 90,00 m² y 250,00 m², la cesión puede darse en el sitio o en otro predio que determine la Municipalidad según sus necesidades. Si el área a ceder es mayor a 250,00 m², la cesión debe darse en el sitio.
Las áreas cedidas deben traspasarse a favor del dominio municipal y utilizarse según lo indicado para urbanizaciones de uso residencial. La Municipalidad debe llevar el registro de los fraccionamientos y las cesiones de cada finca madre.` },
  { id: 'requisitos-urbanistico', t: 'Certificado de anteproyecto y requisitos documentales', x: `Para solicitar el certificado de anteproyecto de fraccionamiento con fines urbanísticos deben presentarse, entre otros:
a) Plano catastrado de la finca madre o certificado catastral.
b) Certificado de uso de suelo, con el número de planos catastrados, uso, retiros, cobertura, densidad, altura, frente y área mínima aplicables, y su plazo de vigencia.
c) Cuando el predio esté afectado por dos o más zonas, un croquis que identifique las áreas comprendidas en cada una.
d) Anteproyecto digital con la finca madre, los lotes propuestos, las áreas públicas por ceder y un cuadro de áreas, frentes mínimos y numeración de cada lote.
e) Plano georreferenciado del conjunto de lotes y del área a ceder, firmado por el profesional responsable, con frente-fondo, ancho del derecho de vía y mejoras a media calle.
f) Planos individuales de agrimensura de cada lote y de las áreas públicas a ceder, incluido el equipamiento de juegos recreativos.
g) Disponibilidad de los servicios de agua y energía.
La Municipalidad cuenta con un plazo de 15 días hábiles para otorgar el visado; si requiere modificaciones, cuenta con 8 días hábiles adicionales para resolver una vez presentados los documentos.` }
  ]
},
{ t: 'Fraccionamiento para uso residencial',
  arts: [
  { id: 'acceso-excepcional', t: 'Acceso excepcional para uso residencial', x: `Cuando un predio, por su relación de frente y fondo, por la irregularidad de su forma o por su pendiente, resulte imposible de dividir en lotes con acceso directo a la vía pública que cumplan con el área mínima de su zona, se puede admitir la excepción del fraccionamiento mediante la apertura de un acceso excepcional para uso residencial, para una única vivienda unifamiliar por cada lote resultante.
Cualquier autoridad o funcionario de las entidades que prestan servicios públicos puede acceder a los lotes resultantes mediante este acceso, para fines de control municipal, seguridad pública, salud, bomberos y similares. La Municipalidad y otras instituciones públicas no tienen obligación de dar mantenimiento o prestar servicios al acceso ni a los lotes que sirve.` },
  { id: 'ubicacion-acceso', t: 'Ubicación del acceso excepcional', x: `Los accesos excepcionales para uso residencial se permiten únicamente dentro de una misma finca madre ubicada en una zona autorizada para esta modalidad.` },
  { id: 'condiciones-acceso', t: 'Condiciones del acceso excepcional para uso residencial', x: `El acceso excepcional no constituye una vía pública, aunque es de uso común para los lotes resultantes. Debe cumplir con:
a) Un ancho de 6,00 m en todos los casos, dentro de los cuales se debe contemplar cordón y caño y aceras frente a los lotes resultantes, según el Reglamento de Vialidad y Movilidad y la Ley N.º 7600.
b) Una longitud que no exceda 60,00 m medidos desde la vía pública.
c) No ser computable para el área mínima de los lotes que sirve.
d) Frente a este acceso solo se puede fraccionar un máximo de [[6]] lotes, en uno o ambos lados. Los lotes que enfrenten la vía pública no pueden usar el acceso excepcional, salvo que ya estén contabilizados dentro de ese máximo.
No se permiten dos accesos excepcionales paralelos, contiguos ni continuos, salvo que se demuestre con certeza técnica que resulta imposible ubicarlos en otro lugar, análisis que debe autorizar el INVU junto con la Municipalidad.` },
  { id: 'dimensiones-acceso', t: 'Dimensiones mínimas de predios en la excepción para uso residencial', x: `El área mínima de los lotes resultantes y sus frentes deben ser los de su zona. Todo lote resultante debe cumplir con el área mínima; si existen afectaciones por alineamientos, esa área no es computable para el cálculo. El área del acceso no es computable para el área mínima del lote, y sobre ella no pueden hacerse construcciones, salvo tapias en línea de propiedad.` },
  { id: 'requisitos-acceso', t: 'Requisitos documentales para el visado de esta excepción', x: `Debe presentarse, entre otros: solicitud de visado, copia del plano madre, disponibilidad de electricidad y agua potable, constancia de estar al día con los tributos municipales, los retiros dados por el MOPT cuando se enfrente a ruta nacional, la escritura pública del acceso excepcional, el croquis del fraccionamiento y los planos individuales de agrimensura de cada lote, georreferenciados y firmados por el profesional responsable.` },
  { id: 'redes-acceso', t: 'Localización de redes de servicios en la excepción para uso residencial', x: `Las redes de electricidad, acueductos, alcantarillados, telecomunicaciones u otros sistemas deben ubicarse sobre la vía pública. Quien fraccione debe costear las obras necesarias para la conexión de dichos servicios.` }
  ]
},
{ t: 'Fraccionamiento con fines agrícolas, pecuarios, forestales o mixtos',
  arts: [
  { id: 'fraccionamiento-agricola', t: 'Fraccionamiento con fines agrícolas, pecuarios, forestales o mixtos', x: `Los fraccionamientos de parcelas con fines agrícolas, pecuarios, forestales o mixtos tienen acceso a través de una servidumbre agrícola, pecuaria o forestal, y se permiten únicamente dentro de una misma finca madre ubicada en {{zonas:fuera}}.` },
  { id: 'dimensiones-agricola', t: 'Dimensiones mínimas de parcelas', x: `Las parcelas pueden fraccionarse con fines agrícolas, pecuarios, forestales o mixtos siempre que el área mínima de cada una no sea menor a {{v:C01:T2a}} frente a la servidumbre agrícola, y cumpla con los demás parámetros de su zona en el Reglamento de Zonificación y Forma Urbana.` },
  { id: 'cobertura-agricola', t: 'Cobertura máxima', x: `El fraccionamiento de predios y parcelas con fines agrícolas, pecuarios, forestales o mixtos debe ajustarse a los parámetros de cobertura de su zona, y su cobertura no podrá ser mayor al [[25 %]].
De dicha cobertura, hasta un [[10 %]] podrá destinarse, de forma conjunta, a una única vivienda unifamiliar de hasta [[300 m²]], viviendas para trabajadores agrícolas e infraestructura agroturística asociada a la actividad productiva. El porcentaje restante podrá destinarse a infraestructura agropecuaria vinculada a la actividad.
|# Distribución de la cobertura máxima permitida
| Porcentaje del área de la parcela | Tipo de edificaciones permitidas
| 10 % | Una vivienda unifamiliar de hasta 300 m², viviendas de trabajadores agrícolas, infraestructura agroturística
| 15 % | Bodegas, establos, invernaderos, plantas de tratamiento, estanques, corrales, lecherías, silos, caminos internos y demás infraestructura agropecuaria` },
  { id: 'accesos-servidumbre', t: 'Accesos por servidumbre a parcelas con fines agrícolas, pecuarios, forestales o mixtos', x: `Estos accesos deben tener conexión directa a la vía pública y un ancho mínimo de [[7,00 m]]. Deben constituirse en los asientos registrales a favor de cada parcela fraccionada y en contra de la finca que genera el fraccionamiento. El material de la capa de rodamiento debe ser permeable. Este acceso no se categoriza como vía pública, por lo que frente a él no puede realizarse ningún otro tipo de fraccionamiento que no sea el de este capítulo.` },
  { id: 'parcelas-bosque', t: 'Parcelas con cobertura boscosa', x: `Para el fraccionamiento de parcelas con cobertura boscosa, el área mínima debe ser de [[20 000 m²]], de conformidad con la Ley Forestal N.º 7575; para estos casos no aplica el área mínima de la zona que las contenga. La cobertura boscosa existente debe protegerse tanto en los frentes a calle pública como al interior de las parcelas. La Administración Forestal del Estado puede autorizar la intervención del bosque hasta en un [[10 %]] de su área total, de forma gradual.` },
  { id: 'excepcion-cesion', t: 'Excepción de cesión de área pública', x: `Cuando el fraccionamiento se realice en parcelas con fines agrícolas, pecuarios, forestales o mixtos, no se exige la cesión de área pública.` },
  { id: 'requisitos-agricola', t: 'Requisitos documentales para el visado', x: `Debe presentarse, entre otros: solicitud de parcelamiento, constancia de estar al día con los tributos, plano catastrado certificado o certificado catastral, certificado de uso de suelo, el estudio de suelos y capacidad de uso de las tierras aprobado por el INTA, el plano georreferenciado del conjunto de parcelas y de los accesos por servidumbre, y los planos individuales de agrimensura de cada parcela resultante.` }
  ]
},
{ t: 'Generalidades de las urbanizaciones',
  arts: [
  { id: 'condiciones-urbanizar', t: 'Condiciones para urbanizar predios', x: `El desarrollo de urbanizaciones es permitido siempre que el predio a urbanizar:
a) Tenga acceso directo a vía pública.
b) Cuente con sistema de abastecimiento de agua potable, sistema de tratamiento de aguas residuales, sistema de alcantarillado pluvial, disponibilidad de servicio eléctrico y red de telecomunicaciones. De no contar con ellos, quien urbanice debe costear las obras necesarias fuera de su propiedad.
c) Esté libre de afectaciones o limitaciones urbanísticas que impidan su aprovechamiento, o que estas puedan conciliarse con la urbanización propuesta.
Cuando en la colindancia exista una urbanización ya construida, debe darse continuidad a la infraestructura vial mediante su integración física y funcional. El profesional responsable debe considerar en el diseño las condiciones naturales del predio y de sus inmediaciones.` },
  { id: 'agua-potable-urb', t: 'Sistema de abastecimiento de agua potable', x: `Toda urbanización debe contar con un sistema de abastecimiento de agua potable que garantice la disponibilidad del servicio para todos los lotes resultantes. La disponibilidad debe ser otorgada por el AyA, una ASADA u otro operador, conforme al artículo 117 del Reglamento de Construcciones del INVU.
{{tabla:G01|Agua potable por zona}}
Cuando se requiera aumentar el número de lotes o unidades habitacionales de una urbanización o conjunto residencial ya aprobado, también debe contarse con la disponibilidad de agua para los lotes adicionales.` },
  { id: 'tratamiento-aguas-residuales', t: 'Sistema de tratamiento de aguas residuales', x: `En todo proyecto de urbanización, las aguas residuales deben conducirse hacia un alcantarillado sanitario, tanque séptico o sistema de tratamiento equivalente, que garantice la capacidad de depuración. Debe contarse con un documento que certifique la disponibilidad de este servicio.
{{tabla:G02|Saneamiento por zona}}
De no contarse con alcantarillado sanitario, debe construirse hacia una planta de tratamiento (con permiso de ubicación del MINSA) o un tanque séptico o similar (con pruebas de infiltración del suelo).` },
  { id: 'pruebas-infiltracion', t: 'Pruebas de infiltración', x: `Toda urbanización que no cuente con alcantarillado sanitario debe realizar pruebas de infiltración para evaluar la permeabilidad del suelo, conforme al reglamento nacional de aprobación de sistemas de tratamiento de aguas residuales. En caso de alteración sustancial de las condiciones naturales del predio, se requiere una nueva prueba para los niveles finales.` },
  { id: 'alcantarillado-pluvial', t: 'Sistema de alcantarillado pluvial', x: `Las aguas pluviales de todo proyecto de urbanización deben conducirse hacia un sistema de alcantarillado pluvial que garantice el vertido de las aguas de lluvia hacia lugares naturales de disposición, conforme a la normativa técnica del AyA.
{{tabla:G03|Aguas pluviales por zona}}
Para la descarga final debe contarse con autorización de desfogue de la Municipalidad, y las obras de infraestructura deben entregarse al gobierno municipal.` },
  { id: 'terrenos-pendiente', t: 'Terrenos con pendiente y movimiento de tierras', x: `Cuando el terreno donde se desarrolla la urbanización tenga pendiente, deben determinarse las condiciones del movimiento de tierra en cortes, rellenos y taludes:
a) Pendientes mayores al [[15 %]]: debe presentarse un estudio preliminar de suelos y terraceo.
b) Pendientes mayores al [[30 %]]: debe presentarse un estudio de estabilidad del terreno.
Las hileras de lotes y las vías deben colocarse preferiblemente paralelas a las curvas de nivel. La capa vegetal removida debe reutilizarse en el tratamiento final de las áreas, y no deben dejarse escombros en las áreas destinadas a futuras construcciones ni en las zonas públicas.` },
  { id: 'lotificacion-urb', t: 'Lotificación', x: `Los lotes resultantes de una urbanización deben cumplir con lo siguiente:
a) Las áreas y frentes mínimos de su zona, y la relación frente-fondo correspondiente.
b) Linderos laterales preferiblemente a 90° respecto a la línea de cordón y caño.
c) Quedar completamente libres de cualquier afectación.
d) En lotes esquineros, el frente menor permitido debe ser el mínimo de la zona más el retiro frontal.
{{tabla:C01,C02,C03|Lotificación en urbanizaciones}}
Las dimensiones de las manzanas resultantes deben ajustarse al tamaño máximo de manzana de la zona:
{{tabla:F05|Tamaño máximo de manzana}}` },
  { id: 'areas-proteccion-forestal', t: 'Áreas de protección forestal y de nacientes de agua', x: `En predios que contengan o colinden con áreas protegidas, es obligatorio solicitar el alineamiento respectivo ante el INVU, conforme a la Ley Forestal N.º 7575. Cuando el predio colinde con una naciente de agua, debe tramitarse el Dictamen de Cuerpo de Agua ante la Dirección de Aguas del MINAE.
El área de protección forestal y de nacientes no se computa dentro del área urbanizable ni en el porcentaje de uso público; en ella no pueden realizarse movimientos de tierra que alteren la topografía natural.
Todo desarrollo sujeto a estudio de impacto ambiental debe además presentar, para su aprobación municipal, un plan de protección del arbolado existente y un plan de arborización:
{{tabla:I05|Planes de protección y de arborización en desarrollos}}` },
  { id: 'localizacion-redes-urb', t: 'Localización de redes de servicios', x: `Las redes de electricidad, acueductos, alcantarillados, telecomunicaciones u otros sistemas deben ubicarse preferiblemente en los derechos de vía o sobre áreas de uso público. Únicamente la servidumbre de uso pluvial puede localizarse en áreas de parque y de juegos infantiles.
{{tabla:G04|Energía y telecomunicaciones}}
Toda urbanización debe garantizar además la recolección y el manejo adecuado de los residuos sólidos:
{{tabla:G05|Residuos sólidos}}` },
  { id: 'parametros-urb-residencial', t: 'Parámetros urbanísticos en urbanizaciones de uso residencial', x: `El fondo de los lotes resultantes de una urbanización no debe exceder la relación frente-fondo de su zona. El área, el frente mínimo y los parámetros de edificación de los lotes y las edificaciones deben coincidir con los establecidos para cada zona en el Reglamento de Zonificación y Forma Urbana. Si existen afectaciones por alineamientos, esa área no es computable para el área mínima.` }
  ]
},
{ t: 'Cesión de área pública',
  arts: [
  { id: 'cesion-publica-minima', t: 'Cesión de área pública para juegos recreativos, parques y facilidades comunales', x: `Todo fraccionamiento con fines urbanísticos y toda urbanización debe ceder gratuitamente, a favor del dominio municipal, el siguiente porcentaje de área para uso público según la zona:
{{tabla:C08|Cesión de áreas públicas por zona}}
La cesión podrá realizarse, previa autorización municipal y con fundamento en criterios técnicos, en áreas prioritarias del territorio cantonal donde se identifique mayor carencia de espacios públicos, siempre que se garantice un beneficio equivalente o superior para la comunidad.` },
  { id: 'cesion-vias', t: 'Cesión de área pública destinada a vías', x: `Toda urbanización debe ceder y traspasar al uso público las vías de la urbanización, que deben cumplir con la clasificación de vías del Reglamento de Vialidad y Movilidad.` },
  { id: 'distribucion-area-publica', t: 'Distribución del área pública en urbanizaciones de uso residencial', x: `El área cedida para uso público debe destinarse a juegos recreativos, parques y facilidades comunales, en este orden de prioridad, y distribuirse así:
a) Juegos recreativos: [[10 m²]] por lote o unidad habitacional.
b) Parque: un tercio del área pública restante, una vez descontada el área de juegos recreativos.
c) Facilidades comunales: las dos terceras partes restantes.
Cuando el área a ceder sea menor que el área mínima de lote, debe destinarse prioritariamente a juegos recreativos y parques.` },
  { id: 'disposiciones-lotes-publicos', t: 'Disposiciones generales para lotes destinados a área pública', x: `Los lotes donde se ubiquen las áreas públicas deben estar contiguos a áreas ya establecidas para ese uso, o en la periferia si las propiedades colindantes no se han desarrollado; deben distribuirse equidistantes de las viviendas y tener un frente mínimo de [[10,00 m]]. Las áreas de juegos recreativos y facilidades comunales deben contar con agua potable y electricidad, y su topografía no debe superar el promedio del predio a urbanizar.` },
  { id: 'juegos-recreativos', t: 'Juegos recreativos', x: `Además de lo indicado en el artículo anterior, las áreas de juegos recreativos deben:
a) Ubicarse a no más de [[300,00 m]] de la vivienda más alejada, medidos sobre calles.
b) No formar ángulos agudos ni tener zonas de difícil vigilancia.
c) Proveer aceras, cerramiento con seto o malla de al menos 1 m de altura, y bebederos de agua potable.
d) Estar enzacatadas y arborizadas.
e) Incluir un núcleo de juegos por cada [[50]] unidades habitacionales o lotes, con equipamiento para cada grupo etario: infancia, adolescencia, adultez y adulta mayor.
f) Proveer un área de resguardo mínima de [[6,00 m²]] por cada 500 m².` },
  { id: 'parques-facilidades', t: 'Parques y facilidades comunales', x: `Las áreas de parque deben ubicarse preferiblemente en un mismo lote, enzacatadas y arborizadas. Las áreas de facilidades comunales pueden destinarse a educación, salud, deporte, servicios públicos, centros comunales, bibliotecas y guarderías, según la densidad de población; su ubicación debe tener una topografía no mayor al promedio del terreno urbanizable.` },
  { id: 'obligaciones-cesion', t: 'Obligaciones del urbanizador en la cesión de áreas públicas', x: `Quien urbanice debe entregar el área de juegos recreativos con el equipamiento necesario, y tanto esta como el área de parque deben entregarse enzacatadas y arborizadas, según {{art:parques-facilidades}}. Los planos constructivos deben incluir una lámina completa con las obras y el equipamiento a instalar.` }
  ]
},
{ t: 'Sistema vial de las urbanizaciones',
  arts: [
  { id: 'aceras-urb', t: 'Aceras y franjas verdes en urbanizaciones', x: `La construcción de aceras debe cumplir con el Reglamento de Vialidad y Movilidad y con la Ley N.º 7600 de Igualdad de Oportunidades para las Personas con Discapacidad. Las franjas verdes deben cumplir con lo establecido en el Reglamento de Espacio Público y Paisaje.` },
  { id: 'ochavos', t: 'Ochavos en predios esquineros', x: `En las propiedades esquineras de una urbanización deben recortarse las esquinas en el límite de propiedad mediante un ochavo de [[2,50 m]] a cada lado. El radio de la curva será el establecido en el Reglamento de Vialidad y Movilidad.` },
  { id: 'clasificacion-vias-urb', t: 'Clasificación y diseño de las vías', x: `Las vías de una urbanización se clasifican y diseñan de acuerdo con las disposiciones del Reglamento de Vialidad y Movilidad de este Plan Regulador.` }
  ]
},
{ t: 'Trámites de anteproyectos para urbanizaciones y conjuntos residenciales',
  arts: [
  { id: 'tramite-anteproyecto', t: 'Trámite de anteproyecto', x: `El trámite de revisión de anteproyectos para urbanizaciones y conjuntos residenciales se realiza a través de las plataformas digitales de tramitación del CFIA. En todo proyecto que se desarrolle por etapas, el trámite de anteproyecto ante el INVU es obligatorio; en caso contrario, es optativo.` },
  { id: 'requisitos-anteproyecto', t: 'Requisitos documentales para el visado de anteproyectos', x: `Para autorizar el visado de anteproyectos debe presentarse al INVU, entre otros:
a) Certificación literal de la propiedad o autorización del propietario.
b) Plano catastrado del predio, con el amarre vial a la vía existente.
c) Certificado de uso de suelo, con el número de planos catastrados, uso, retiros, cobertura, densidad, altura, frente y área mínima.
d) El alineamiento vial según el tipo de vía que enfrente el predio: vías nacionales (MOPT) o vías cantonales (Municipalidad).
e) La lámina de diseño de sitio del anteproyecto.
Cuando corresponda, deben presentarse además los alineamientos de áreas de protección forestal, de nacientes de agua, de pozos, de torres eólicas, de vías férreas, de oleoductos, de colectores sanitarios o el dictamen de proximidad a aeropuertos.` },
  { id: 'diseno-sitio-anteproyecto', t: 'Diseño de sitio de anteproyectos', x: `La lámina de diseño de sitio debe contener, como mínimo: escala y orientación; el polígono del plano catastrado con sus colindantes; la topografía con curvas de nivel; el diseño geométrico acotado de los derechos de vía, calzadas, aceras y franjas verdes; la lotificación con el tamaño y la forma de las manzanas; la ubicación de las áreas públicas; la disposición final de las aguas residuales; y una tabla de áreas (total, urbanizable, no urbanizable, pública, derechos de vía, lotes vendibles por uso, área mínima y promedio de lote, y número de lotes).` }
  ]
},
{ t: 'Proyectos especiales para renovación urbana',
  arts: [
  { id: 'variacion-norma', t: 'Variación de la norma', x: `La variación de la norma consiste en aceptar, para proyectos de urbanización y conjuntos residenciales, dimensiones mínimas diferentes a las de este reglamento en derechos de vía, áreas y frentes de lote. El INVU y la Municipalidad deben evaluar cada variación conforme a los principios de oportunidad y conveniencia, debidamente justificada en el anteproyecto, de acuerdo con el Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo.` },
  { id: 'causas-variacion', t: 'Causas para la variación de la norma', x: `Pueden aceptarse variaciones cuando la causa sea la atención de asentamientos informales o asentamientos irregulares o con estructuras inhabitables, definidos como polígonos de renovación en el Reglamento de Renovación Urbana.` }
  ]
},
{ t: 'Plano general de urbanización o conjuntos residenciales',
  arts: [
  { id: 'contenido-plano-general', t: 'Contenido del plano general de agrimensura', x: `El plano general de agrimensura debe estar georreferenciado al sistema oficial de coordenadas vigente y contar con la firma del profesional responsable. Debe contener el diseño general de la urbanización o del conjunto residencial, incluyendo área y ubicación de los lotes, zonas comerciales, calles, juegos recreativos, facilidades comunales, parque y áreas de protección forestal, con su tabla de áreas y secciones típicas de calles.` },
  { id: 'tramite-visado-plano-general', t: 'Trámite de visado del plano general', x: `Posterior al permiso de construcción de las obras, debe tramitarse el visado del plano general: la Municipalidad verifica que el proyecto se construyó según los planos aprobados, realiza la inspección correspondiente y el Concejo Municipal autoriza la recepción de las obras mediante acuerdo municipal. Con el visado municipal, el profesional responsable gestiona el visado ante el INVU, que realiza su propia inspección. Con ambos visados, el plano general se transforma en Mapa Oficial, y el profesional responsable tramita ante el Registro Inmobiliario la segregación de los lotes y áreas públicas.` },
  { id: 'garantias-cumplimiento', t: 'Garantías de cumplimiento de obra faltante', x: `Excepcionalmente, cuando la Municipalidad esté anuente a autorizar la segregación de lotes sin que se hayan concluido las obras, estas deben presentar un avance de al menos el [[90 %]]. Para el [[10 %]] faltante debe exigirse garantía de cumplimiento (garantía bancaria, póliza o fianza, certificado de depósito a plazo, o fideicomiso de garantía), que se hace efectiva si transcurridos 5 años desde la aprobación de los planos constructivos las obras no se han ejecutado.` },
  { id: 'venta-lotes', t: 'Venta de lotes y fraccionamiento posterior', x: `La venta de lotes de una urbanización o conjunto residencial solo es permitida si se ejecutaron las obras de urbanización, o si se rindió la garantía de cumplimiento del artículo anterior. Para fraccionar lotes dentro de una urbanización ya constituida, debe garantizarse que la nueva segregación cumpla con los parámetros de densidad del Reglamento de Zonificación y Forma Urbana.` }
  ]
}
]
};

/* 03 Mapa Oficial.
   Este reglamento es, sobre todo, un inventario cartográfico propio de cada cantón: las grandes
   tablas de bienes públicos, vialidad y zonas de interés municipal quedan como [[ ]] para que
   cada municipalidad incorpore su propio inventario como anexo. */
window.REG_BASE['03'] = {
id: '03',
t: 'Reglamento de Mapa Oficial',
fuente: 'Las tablas de inventario (bienes públicos, vialidad, zonas de interés municipal) son propias de cada cantón y deben incorporarse como anexo.',
caps: [
{ t: 'Disposiciones generales',
  x: `Que el Mapa Oficial es la representación cartográfica del conjunto de planos que indica con claridad los trazados de vías públicas y las áreas de reserva para usos y servicios comunales, que se rigen por el régimen jurídico aplicable conforme a la Ley de Planificación Urbana N.º 4240 y demás normativa vigente en materia de dominio público.
Que, de conformidad con el artículo 44 de la Ley N.º 4240, los bienes públicos no requieren inscripción registral para consolidar su condición de tales, bastando su identificación en el Mapa Oficial, sin perjuicio de que puedan inscribirse en el Registro Público dejando constancia de su destino público y del acuerdo municipal que aprueba la cesión.
Que, conforme al párrafo segundo de ese mismo artículo, el Mapa Oficial adquiere carácter normativo una vez aprobado por la autoridad competente, constituyéndose en el instrumento técnico-legal que regula el uso del suelo en el ámbito territorial correspondiente.
Que los bienes de dominio público quedan afectados a un destino público específico, por lo que cualquier acto que implique su disposición, desafectación o cambio de destino solo puede realizarse mediante una norma legal expresa que así lo autorice.`,
  arts: [
  { id: 'finalidad-bienes', t: 'Finalidad de los bienes públicos', x: `Los bienes indicados en el Mapa Oficial, como las vías públicas y las áreas de reserva para usos y servicios comunales, son bienes de dominio público. Su condición demanial no depende de su inscripción en el Registro Público; cuando proceda inscribirlos conforme al artículo 44 de la Ley N.º 4240, debe dejarse constancia expresa de su destino público y del acuerdo municipal que aprueba la cesión. Los parques, jardines, paseos y demás espacios públicos del artículo 16 de la Ley N.º 4240 son de libre acceso para la población y deben conservarse conforme a su destino.` },
  { id: 'naturaleza-mapa', t: 'Naturaleza del Mapa Oficial como registro público', x: `El Mapa Oficial del cantón de {{canton}} constituye el registro técnico, cartográfico y jurídico de los bienes de dominio público y de las áreas afectadas a uso público, integrado al sistema de catastro municipal. Su contenido tiene carácter fehaciente para efectos administrativos y sirve de base para la gestión territorial, sin perjuicio de su eventual inscripción en el Registro Nacional.` },
  { id: 'cesion-terrenos-mapa', t: 'Cesión de terrenos', x: `Se incorporan al Mapa Oficial los terrenos que, conforme a la normativa vigente, deban ser obligatoriamente cedidos por fraccionadores y urbanizadores, según lo establecido en el Reglamento de Fraccionamiento y Urbanizaciones; estos terrenos se entregan formalmente al uso público y se integran al dominio público municipal. Las áreas verdes de uso público son inalienables, imprescriptibles e inembargables, conforme al artículo 40 de la Ley de Planificación Urbana.` },
  { id: 'incorporacion-planos', t: 'Incorporación de planos al Mapa Oficial', x: `El Mapa Oficial se integra con los planos debidamente aprobados por la autoridad competente en los que se definan alineamientos, afectaciones, vías, áreas públicas u otros elementos de interés urbanístico. La incorporación se realiza una vez otorgado el visado o permiso correspondiente y aprobado, cuando proceda, el acto administrativo que dispone la cesión. El destino de las áreas cedidas será el que conste en el documento inscribible aprobado por la Municipalidad y no podrá variarse salvo mediante los procedimientos legales establecidos.
El Mapa Oficial debe integrarse y mantenerse actualizado en el Sistema de Información Geográfica Municipal y en el Sistema de Catastro Municipal.` }
  ]
},
{ t: 'Disposiciones particulares',
  arts: [
  { id: 'contenido-mapa', t: 'Contenido del Mapa Oficial', x: `En el Mapa Oficial se identifican los equipamientos, dotaciones y espacios recreativos públicos del cantón: cementerios, edificios institucionales, mercados, paradas municipales, centros de cuido en propiedad municipal, salones comunales, edificios históricos de uso público, estadios, parques y plazas. La omisión de algún elemento o su incorrecta ubicación en el mapa no implica la falta de titularidad pública de ese elemento; es potestad de la Municipalidad incorporarlo o corregirlo.
El nivel de equipamiento exigido por tipo de asentamiento es el siguiente:
{{tabla:I02|Equipamientos exigidos por zona}}` },
  { id: 'terrenos-municipales', t: 'Terrenos municipales', x: `Los terrenos municipales se agrupan en las siguientes clasificaciones de suelo: áreas de vialidad (ampliaciones y vía pública); parques (infantiles, municipales, áreas verdes); plazas y canchas; y terrenos municipales baldíos o con infraestructura.` },
  { id: 'inventario-bienes', t: 'Inventario de bienes públicos', x: `El inventario de bienes públicos se define conforme a los registros del catastro municipal y se utiliza como insumo para la gestión del espacio público.
[[Incorporar aquí, como anexo, la tabla de inventario de bienes públicos del cantón: ubicación, distrito, folio real, número de plano, condición registral, uso actual, área y categoría de cada predio municipal.]]` },
  { id: 'vialidad-mapa', t: 'Vialidad en el Mapa Oficial', x: `El Mapa Oficial incorpora el inventario vial del cantón, clasificado conforme al tipo de vía, el derecho de vía y el control de accesos establecidos en el Reglamento de Vialidad y Movilidad:
{{tabla:F01,F02,F04|Tipo de vía, derecho de vía y control de accesos}}
[[Incorporar aquí, como anexo, la tabla de inventario vial del cantón con el nombre, la clasificación y la longitud de cada vía.]]` },
  { id: 'zim', t: 'Zonas de interés municipal (ZIM)', x: `La Municipalidad dispone, dentro del Mapa Oficial, de los inmuebles cuyo uso y gestión resultan estratégicos para el desarrollo del cantón, conforme al artículo 42 de la Ley de Planificación Urbana sobre zonas de reserva. Estas propiedades se clasifican en dos grupos:
a) Propiedades de conservación y protección (ZIM-A): terrenos de valor ambiental, ecológico, paisajístico o patrimonial, vinculados con las zonas de renovación urbana por causa medioambiental del Reglamento de Renovación Urbana, y cuyo tratamiento corresponde al instrumento de transferencia de potencial edificable de ese reglamento.
b) Propiedades destinadas a la dotación de infraestructura (ZIM-I): áreas prioritarias para equipamientos, espacios públicos, vialidad u otra infraestructura, en zonas donde exista déficit.
El propósito de esta identificación es facilitar a la Municipalidad el acceso a estas propiedades mediante los instrumentos urbanísticos de los reglamentos de Zonificación y de Renovación Urbana.
[[Incorporar aquí, como anexo, el listado de zonas de interés municipal del cantón (ZIM-A y ZIM-I), con nombre, área y categoría de cada una.]]` },
  { id: 'areas-vialidad-propuesta', t: 'Áreas destinadas a vialidad propuesta', x: `Las áreas destinadas a vialidad propuesta para mejorar el tejido urbano se definen en el mapa de vialidad propuesta del Reglamento de Vialidad y Movilidad.` }
  ]
},
{ t: 'Interpretaciones del mapa',
  arts: [
  { id: 'simbologia', t: 'Simbología del mapa', x: `La simbología del Mapa Oficial facilita la correcta interpretación de los elementos territoriales representados y debe utilizarse como referencia obligatoria para toda consulta, aplicación o análisis del plan regulador. Distingue, mediante colores, líneas y tramas:
a) Vialidad nacional: líneas continuas de trazo medio.
b) Vialidad cantonal: líneas continuas de trazo fino.
c) Límites del plan regulador: líneas de trazo grueso que representan el cantón y sus distritos.
d) Zonas de interés municipal: rellenos sólidos diferenciados según su función (ZIM-A y ZIM-I).
e) Terrenos municipales: polígonos sólidos según su tipología.` },
  { id: 'tabla-datos', t: 'Tabla de datos', x: `Las tablas de datos que acompañan el Mapa Oficial constituyen un insumo técnico complementario de carácter normativo para la identificación de las propiedades dentro del ámbito territorial del cantón. Se incorporan como anexos del Mapa Oficial la tabla de inventario vial y la tabla de terrenos municipales, con el mismo carácter normativo para efectos de identificación, clasificación y gestión del suelo.` },
  { id: 'escalas', t: 'Escalas', x: `El Mapa Oficial utiliza las escalas cartográficas que correspondan según el nivel de detalle requerido y el tipo de análisis territorial a desarrollar.` }
  ]
},
{ t: 'Actualizaciones y modificaciones al mapa',
  arts: [
  { id: 'actualizacion-mapa', t: 'Actualización del mapa', x: `La cartografía de este reglamento podrá actualizarse cuando exista justificación técnica, de acuerdo con los siguientes criterios:
a) Cambios geográficos: alteraciones relevantes como desplazamientos de cuerpos de agua, modificaciones de fronteras o movimientos sísmicos.
b) Cambios en infraestructura: construcción, eliminación o modificación de carreteras, puentes, edificios e instalaciones públicas.
c) Actualización de datos demográficos y sociales: cambios en la población, el uso del suelo o la distribución geográfica de actividades.
d) Avances tecnológicos y científicos: imágenes satelitales, nuevas metodologías geodésicas u otras tecnologías que generen datos más precisos del terreno.
El Mapa Oficial puede ser actualizado por la Municipalidad según se incorporen nuevos planos de los terrenos correspondientes.` }
  ]
}
]
};

/* 04 Renovación Urbana e Instrumentos de Gestión del Suelo.
   Los listados de proyectos (RUA/RUV/RUU) y sus áreas son inventarios propios de cada cantón y
   quedan como [[ ]]. */
window.REG_BASE['04'] = {
id: '04',
t: 'Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo',
fuente: 'Los listados de proyectos de renovación urbana son propios de cada cantón.',
caps: [
{ t: 'Disposiciones generales',
  x: `Que el artículo 50 de la Constitución Política consagra el derecho de toda persona a un ambiente sano y ecológicamente equilibrado, lo cual implica la obligación del Estado y de las municipalidades de velar por el uso sostenible del suelo urbano, el acceso equitativo a los servicios y espacios públicos, y la función social de la propiedad.
Que el inciso 4) del artículo 21 de la Ley de Planificación Urbana N.º 4240 establece, como uno de los reglamentos de desarrollo urbano, el de Renovación Urbana, que debe contener las regulaciones para la conservación, rehabilitación o remodelación de las áreas urbanas defectuosas, deterioradas o en estado de decadencia, por su inconveniente parcelación o edificación, la carencia de servicios y facilidades comunales, o cualquier otra condición adversa a la seguridad, salubridad y bienestar general.
Que el presente reglamento se rige por los principios de participación ciudadana y democracia del artículo 5 del Código Municipal, Ley N.º 7794.`,
  arts: [
  { id: 'objetivo-ru', t: 'Objetivo', x: `Establecer el marco normativo aplicable a los procesos de rehabilitación, remodelación, regeneración y conservación de áreas urbanas disfuncionales o estratégicas dentro del cantón de {{canton}}, orientados a la recuperación integral del tejido urbano, con el fin de garantizar condiciones adecuadas de habitabilidad, funcionalidad, sostenibilidad ambiental, seguridad y bienestar colectivo.` },
  { id: 'ambito-aplicacion', t: 'Ámbito de aplicación', x: `El presente reglamento se aplica, exclusivamente, dentro de los perímetros de las zonas de renovación urbana delimitados en el Mapa de Zonificación y en el Mapa Oficial de Renovación Urbana, los cuales forman parte integrante del Plan Regulador. Para cada zona de renovación urbana, los instrumentos de gestión del suelo, sus condiciones de aplicación y los parámetros urbanísticos correspondientes se establecen de manera específica en el Reglamento de Zonificación y Forma Urbana y en el presente reglamento, conforme al artículo 52 de la Ley N.º 4240.` },
  { id: 'alcance-ru', t: 'Alcance de la renovación urbana', x: `Los proyectos de renovación urbana están orientados a recuperar y revivir zonas deprimidas, vulnerables o conflictivas, promoviendo su integración y desarrollo dentro del tejido urbano y la comunidad; a potenciar las áreas urbanas existentes, mejorando su funcionalidad, valor patrimonial y calidad ambiental; a rehabilitar áreas urbanas disfuncionales, optimizando su uso y adaptándolas a las necesidades actuales de la población; y a gestionar los asentamientos informales e irregulares, garantizando condiciones de habitabilidad dignas y sostenibles.
La renovación urbana tiene los siguientes ámbitos de acción: ambiental, de asentamientos humanos, y urbano.` }
  ]
},
{ t: 'Renovación urbana',
  arts: [
  { id: 'tipos-intervencion', t: 'Tipos de intervención para la renovación urbana', x: `La formulación de un plan proyecto de renovación urbana podrá contemplar los siguientes tipos de intervención, conforme al marco normativo nacional vigente: rehabilitación, regeneración, remodelación y conservación.` },
  { id: 'causas-ru', t: 'Causas para la renovación urbana', x: `De conformidad con los ámbitos de acción del {{art:alcance-ru}}, constituyen causas justificadas para la implementación de procesos de renovación urbana:
a) Ámbito ambiental: riesgo por amenazas naturales (sectores con factores físicos y ambientales que aumentan la vulnerabilidad de sus habitantes, con o sin declaratoria de inhabitabilidad); y protección ambiental de recursos naturales (sectores con recursos naturales invadidos o contaminados por la urbanización, que requieren dictamen del MINAE, SINAC o SENARA).
b) Ámbito urbano: infraestructura deficiente o inexistente; áreas de parques y facilidades comunales deficientes o inexistentes; tejido urbano inadecuado (patrones dispersos, congestión o falta de conectividad); potencial de revitalización urbana; y presencia de patrimonio arquitectónico o intangible.
c) Ámbito de asentamientos humanos: presencia de asentamientos informales (sin tenencia legal de la tierra); y presencia de asentamientos irregulares o con estructuras inhabitables (desarrollados sin observar las normas de fraccionamiento, urbanización o construcción).` }
  ]
},
{ t: 'Proyecto de renovación urbana',
  arts: [
  { id: 'objetivo-proyecto', t: 'Objetivo del Proyecto de Renovación Urbana', x: `A partir de los ámbitos de acción y las causas del {{art:causas-ru}}, cada Proyecto de Renovación Urbana define objetivos específicos: identificar los riesgos y zonas de interés municipal (ZIM) en el ámbito ambiental; coordinar con las instituciones nacionales o con el programa municipal el tratamiento de los asentamientos en el ámbito de asentamientos humanos; y, en el ámbito urbano, mejorar el espacio público, la movilidad, el equipamiento y el patrimonio edificado.
[[Incorporar aquí, como anexo, el listado de Proyectos de Renovación Urbana del cantón por ámbito de acción (ambiental, asentamientos humanos, urbano), con su código, área, localidad, distrito, causa y caracterización.]]` },
  { id: 'ejecucion-proyecto', t: 'Ejecución del Proyecto', x: `La ejecución de los Proyectos de Renovación Urbana debe seguir el siguiente procedimiento: los actores responsables generan los planos constructivos, las especificaciones técnicas y los demás requisitos; cuando corresponda, el proyecto se tramita según la clasificación existente para cada tipo de obra; y el gobierno municipal emite el permiso de construcción respectivo, con las autorizaciones necesarias de las entidades competentes.
Cuando la escala o la complejidad del proyecto lo requieran, la Municipalidad exigirá la formulación previa de un Plan Proyecto conforme al {{art:plan-proyecto}}:
{{tabla:J06|Exigencia de planificación de detalle por zona}}` },
  { id: 'fiscalizacion-proyecto', t: 'Fiscalización del Proyecto', x: `La fiscalización técnica-constructiva del Proyecto de Renovación Urbana está a cargo del gobierno municipal, conforme al artículo 169 de la Constitución Política y la Ley de Construcciones, sin perjuicio de la de cualquier otra autoridad competente. El profesional responsable de la obra debe además fiscalizar el proyecto según la normativa del Colegio Federado de Ingenieros y Arquitectos.` },
  { id: 'norma-excepcional', t: 'Aplicación de norma excepcional', x: `El gobierno municipal, en conjunto con el INVU, podrá aplicar en los Proyectos de Renovación Urbana, en asentamientos irregulares e informales existentes al momento de aprobarse el Plan Regulador, las normas de excepción establecidas en el Reglamento para el Control Nacional de Fraccionamientos y Urbanizaciones, siempre que cuenten con un estudio técnico que justifique la intervención en el sitio.` }
  ]
},
{ t: 'Plan Proyecto de Renovación Urbana',
  arts: [
  { id: 'plan-proyecto', t: 'Plan Proyecto', x: `Se requiere de un Plan Proyecto en los casos de Proyectos de Renovación Urbana que no estén ya contemplados y caracterizados conforme al {{art:objetivo-proyecto}}. El Plan Proyecto puede ser propuesto por el gobierno municipal, el concejo municipal, entes públicos o instituciones del Estado, personas físicas o jurídicas, y organizaciones sociales y comunitarias; su aprobación final corresponde en todos los casos a la Municipalidad.
La Municipalidad debe verificar que el documento del Plan Proyecto contenga, al menos: justificación; diagnóstico; ámbitos de acción; tipos de intervención; actores; delimitación del área; factibilidad y proyección financiera; la propuesta de instrumentos de gestión del suelo a utilizar, con sus incentivos, restricciones urbanísticas y estrategias contra la especulación inmobiliaria; y la propuesta de diseño.` },
  { id: 'proceso-aprobacion', t: 'Proceso para revisión y aprobación del Plan Proyecto', x: `Para la aprobación del Plan Proyecto de Renovación Urbana se deben seguir los siguientes pasos:
a) Presentación del Plan Proyecto a la comisión designada en el {{art:comision-designada}}, para su revisión y emisión de criterio técnico favorable o no favorable.
b) Con el criterio técnico municipal favorable y el certificado de uso de suelo, los actores responsables remiten el Plan Proyecto a la Dirección de Urbanismo del INVU para su visto bueno, salvo los proyectos exclusivos de foresta urbana y corredores biológicos interurbanos.
c) La Dirección de Urbanismo del INVU evalúa el Plan Proyecto conforme a los artículos sobre alcance, tipos de intervención y causas de este reglamento, y emite su visto bueno en un plazo de un mes calendario. Cuando el proyecto implique la integración de calles públicas, gestiona la aprobación ante la unidad técnica de gestión vial municipal o ante el MOPT, según corresponda.
d) Con el visto bueno de la Dirección de Urbanismo, el Plan Proyecto se remite al Concejo Municipal para su aprobación, previa justificación; en caso de rechazo, el expediente se archiva.` },
  { id: 'comision-designada', t: 'Comisión designada', x: `La Comisión de Plan Regulador del cantón de {{canton}} es la instancia competente para participar en las distintas etapas del proceso de planificación, revisión y seguimiento de los Planes Proyecto de Renovación Urbana. Entre sus funciones están: acompañar y asesorar técnicamente la formulación del Plan Proyecto; realizar la revisión técnica inicial y emitir un informe técnico consolidado; coordinar la gestión interinstitucional con el INVU; emitir criterio complementario previo a la decisión final del Concejo Municipal cuando este lo solicite; y dar seguimiento a los Planes Proyecto ya aprobados.` },
  { id: 'participacion-ciudadana-ru', t: 'Participación ciudadana', x: `Para todo Plan Proyecto de Renovación Urbana, la Municipalidad implementa mecanismos que promueven la participación ciudadana de la población beneficiada, en sus etapas de formulación y gestión. El seguimiento del Proyecto de Renovación Urbana se realiza mediante la comisión designada en el {{art:comision-designada}}.` }
  ]
},
{ t: 'Instrumentos de gestión del suelo',
  arts: [
  { id: 'instrumentos-por-causa', t: 'Instrumentos de gestión por causa de renovación urbana', x: `Para cada una de las causas de renovación urbana definidas en el {{art:causas-ru}}, se establece un conjunto de instrumentos de gestión del suelo específicos: transferencia de potencial edificable, bonos de edificabilidad, prácticas urbanísticas incentivables, integración inmobiliaria, reajuste de terrenos por vialidad, gestión con instituciones nacionales y programa municipal. La Municipalidad puede otorgar incentivos específicos a los proyectos que apliquen alguno o varios de estos instrumentos.` },
  { id: 'mecanismo-compensacion', t: 'Mecanismo de compensación urbanística', x: `El mecanismo de compensación urbanística consiste en el otorgamiento, por parte de la Municipalidad, de una mayor edificabilidad a los proyectos que incorporen, financien o ejecuten instrumentos de gestión del suelo o prácticas urbanísticas incentivables que generen mejoras verificables para el espacio público, la infraestructura urbana, la movilidad, el ambiente, el paisaje o la calidad urbana del cantón.
La mayor edificabilidad se materializa mediante incrementos en la altura y la cobertura definidos en el Reglamento de Zonificación y Forma Urbana:
{{tabla:D06,D07,D08|Bonificaciones y edificabilidad con incentivos}}
El factor de cambio —la relación de equivalencia entre la mayor edificabilidad otorgada y el beneficio urbano generado— varía según el transecto en que se localice el proyecto, y es mayor dentro de las zonas de renovación urbana.` },
  { id: 'transferencia-potencial', t: 'Transferencia de potencial edificable', x: `Los propietarios pueden transferir la totalidad de sus derechos de propiedad sobre inmuebles ubicados en Zonas de Interés Municipal Ambiental (ZIM-A) o de Infraestructura (ZIM-I), identificadas en el Reglamento de Mapa Oficial, con el fin de trasladar el potencial edificable correspondiente a proyectos ubicados en otras zonas del cantón, siempre que se cumpla con los parámetros del Reglamento de Zonificación y Forma Urbana.
Las zonas emisoras y receptoras de este instrumento son:
{{tabla:J01|Transferencia de derechos por zona}}
Zonas emisoras: {{zonas:emisoras}}. Zonas receptoras: {{zonas:receptoras}}.
[[Precisar aquí el factor de cambio del incentivo —m² de ZIM por cada m² de construcción otorgado— dentro y fuera del polígono de renovación urbana, por zona.]]` },
  { id: 'integracion-inmobiliaria', t: 'Integración inmobiliaria', x: `La Municipalidad puede autorizar un mayor aprovechamiento del suelo en proyectos que desarrollen procesos de integración inmobiliaria, conforme al Reglamento de Fraccionamiento y Urbanizaciones y al manual del INVU. La integración inmobiliaria permite la agrupación voluntaria de predios colindantes que, por su configuración o dimensiones, no cumplen con los parámetros urbanísticos de este plan, con el fin de redefinir sus límites catastrales y registrales y adecuar los lotes resultantes a los estándares técnicos y jurídicos.
[[Precisar aquí el factor de cambio del incentivo —capacidad constructiva adicional— dentro y fuera del polígono de renovación urbana, por zona.]]` },
  { id: 'reajuste-terrenos', t: 'Reajuste de terrenos por vialidad', x: `El reajuste de terrenos permite la agrupación voluntaria de predios colindantes con el fin de ajustar la vialidad existente o proyectada, logrando una organización más eficiente y funcional del tejido urbano; implica redefinir catastral y registralmente los límites prediales. Su aplicación se rige por los artículos 52 y 53 de la Ley de Planificación Urbana y, en lo aplicable, por la Guía de Reajuste de Terrenos del INVU.
La Municipalidad puede otorgar a los propietarios participantes un incentivo de mayor capacidad constructiva, proporcional al área efectivamente cedida para vialidad, conforme a la herramienta H3 de la {{art:practicas-incentivables}}. El proceso se desarrolla bajo el Modelo de Reparto de Cargas y Beneficios del {{art:reparto-cargas}}.` },
  { id: 'bonos-edificabilidad', t: 'Bonos de edificabilidad asociados a inversión en obras', x: `La Municipalidad puede autorizar un incremento de los metros cuadrados (pisos o cobertura) de bienes inmuebles, cuando se realice una inversión en obras de interés público mediante la adquisición de bonos de edificabilidad. Los recursos generados se destinan al Fondo Municipal de Infraestructura del {{art:fondo-infraestructura}}. Las obras financiadas pueden ejecutarse en parques, espacios públicos, facilidades comunales o infraestructura urbana, conforme a las prioridades municipales.
Este incentivo tiene una vigencia máxima de [[5 años]] y está sujeto a una metodología técnica aprobada por la Municipalidad, que define los parámetros aplicables, los límites del incremento y los criterios de valoración de los bonos; ver la herramienta H2 de la {{art:practicas-incentivables}}.` },
  { id: 'practicas-incentivables', t: 'Prácticas urbanísticas incentivables', x: `La Municipalidad puede autorizar incentivos a proyectos que incorporen prácticas urbanísticas que generen beneficios públicos verificables, tales como la cesión adicional de espacio público o la ejecución de mejoras permanentes en el entorno urbano. Los incentivos pueden consistir en el incremento de la cobertura del terreno o del número de pisos permitidos, sin transgredir los parámetros urbanísticos de cada zona:
{{practicas}}
Entre estas prácticas, la mezcla de usos cuenta además con un requisito mínimo de proporción no residencial por zona:
{{tabla:B04|Mezcla de usos mínima por zona}}` },
  { id: 'reduccion-lote-ru', t: 'Reducción del tamaño mínimo de lote en áreas de renovación urbana', x: `Dentro de los polígonos de Renovación Urbana se permite reducir hasta en un [[20 %]] el tamaño mínimo de lote establecido para la zona correspondiente, siempre que el proyecto contribuya a los objetivos de regeneración urbana y cumpla con las demás disposiciones urbanísticas aplicables. Como condición para este incentivo, la Municipalidad puede requerir una mayor cesión de espacio público, mejoras urbanísticas, infraestructura pública o cualquier otra medida que contribuya al fortalecimiento de la estructura urbana. Este incentivo no es aplicable fuera de los polígonos de Renovación Urbana.` },
  { id: 'fondo-vivienda', t: 'Fondo Municipal de Vivienda', x: `La Municipalidad establece un Fondo Municipal de Vivienda, destinado a canalizar los recursos provenientes del instrumento de transferencia de potencial edificable, aplicable a las zonas emisoras. La transferencia de potencial edificable permite el traslado de beneficios urbanísticos —incremento de edificabilidad o de densidad— desde las zonas emisoras hacia las zonas receptoras definidas como zonas de renovación urbana, condicionando dicho beneficio a la generación de recursos para el Fondo.
Los recursos del Fondo se destinan exclusivamente al financiamiento de proyectos de vivienda de interés social y asequible, y a programas de apoyo habitacional para población en condición de vulnerabilidad, preferentemente dentro de las zonas de renovación urbana. La Municipalidad administra y fiscaliza el Fondo, y debe publicar un informe anual sobre su recaudación, uso y resultados. El porcentaje asignado al Fondo puede revisarse cada cinco años mediante acuerdo del Concejo Municipal, con base en un informe técnico.` },
  { id: 'fondo-infraestructura', t: 'Fondo Municipal de Infraestructura', x: `Este Fondo canaliza recursos obtenidos de patentes y permisos de construcción en las zonas emisoras, para la ejecución de proyectos de obra pública relacionados con el desarrollo y mantenimiento de infraestructura en zonas de renovación urbana. Su objetivo es mejorar la calidad del entorno urbano y rural mediante la inversión en vialidad, equipamiento público, redes de servicios básicos y otros proyectos estratégicos que repartan los beneficios del desarrollo del cantón entre las comunidades vulnerables.
La Municipalidad administra el Fondo y debe publicar un informe anual sobre el uso de los recursos recaudados. El porcentaje establecido puede revisarse cada cinco años mediante acuerdo del Concejo Municipal, con base en un informe técnico.` },
  { id: 'gestion-instituciones', t: 'Gestión con instituciones nacionales', x: `En presencia de asentamientos informales, los departamentos municipales competentes deben coordinar y gestionar proyectos de renovación urbana en conjunto con las instituciones nacionales correspondientes, con el fin de legalizar el uso y la tenencia del territorio ocupado y promover soluciones integrales para la población involucrada. Dichos asentamientos se identifican en el mapa del {{art:mapa-ru}}.` },
  { id: 'programa-municipal', t: 'Programa Municipal', x: `En caso de asentamientos irregulares o de estructuras inhabitables, los departamentos municipales competentes están facultados para elaborar y ejecutar programas de renovación urbana, con el objetivo de regularizar el uso del suelo y garantizar la seguridad estructural de las edificaciones existentes. Los asentamientos sujetos a intervención se identifican en el mapa del {{art:mapa-ru}}.` },
  { id: 'reparto-cargas', t: 'Modelo de reparto de cargas y beneficios', x: `En los Planes Proyecto de Renovación Urbana en que se aplique el reajuste de terrenos, la Municipalidad implementa un Modelo de Reparto de Cargas y Beneficios equitativo, de manera que los participantes públicos o privados reciban beneficios proporcionales a su aporte inicial. Para ello, la Municipalidad define el aporte inicial de cada participante; identifica el área bruta sujeta a reajuste; delimita el área neta (área bruta menos restricciones urbanísticas y ambientales); determina el área urbanizable (área neta menos las cesiones públicas); verifica el uso del suelo de los predios; y calcula el aumento del valor de los bienes inmuebles resultante de la operación.
El actor que promueva el reajuste de terrenos presenta a la Municipalidad un Convenio de Reparto de Cargas y Beneficios que incluye, como mínimo: la delimitación del área bruta y neta sujeta al reajuste; la configuración predial existente; las restricciones urbanísticas y ambientales obligatorias; las concesiones para la trama vial, el espacio público y el equipamiento urbano; el valor inicial del suelo y los aportes respectivos; la norma urbanística, densidad y usos aplicables; el costo de construcción de las cesiones, cuando existan edificaciones; la asignación de costos entre las partes; los incentivos urbanísticos; y el reparto de beneficios entre los participantes.` },
  { id: 'sociedades-mixtas', t: 'Sociedades públicas de economía mixta para la renovación urbana', x: `La Municipalidad puede establecer y participar en sociedades públicas de economía mixta para la gestión específica de los Planes Proyecto de Renovación Urbana y para la proyección urbanística del cantón, conforme al Código Municipal y a la Ley Reguladora de la Actividad de las Sociedades Públicas de Economía Mixta. Su objetivo es establecer un modelo de gestión conjunto entre el sector público y privado, facilitando la compra de terrenos para equipamiento urbano, vivienda y áreas verdes y recreativas, bajo los lineamientos de este reglamento y procurando el reparto equitativo de cargas y beneficios.` },
  { id: 'contribucion-valorizacion', t: 'Contribución por valorización', x: `La contribución por valorización es un mecanismo de financiamiento destinado a recuperar el costo de obras públicas que generen beneficios directos a determinados inmuebles, bajo el principio de equidad, según el impacto positivo de la obra en cada propiedad. El monto a recaudar se establece según el costo de la obra y dentro de los límites del beneficio generado, sin superar el valor de la inversión; los recursos obtenidos se destinan exclusivamente al Fondo Municipal de Infraestructura del {{art:fondo-infraestructura}}.
{{tabla:J02|Mecanismo de captura de plusvalías}}
El monto a recaudar toma en cuenta: el costo total de la obra, la definición del área de influencia, el incremento en el valor del suelo e inmuebles, la asignación proporcional del costo, un factor de ajuste, y el período y la forma de pago. El costo se distribuye entre los predios beneficiados en proporción al incremento de valor de cada uno respecto de la suma de los incrementos del área de influencia.` },
  { id: 'contribuciones-especiales', t: 'Contribuciones especiales', x: `Cuando la Municipalidad invierta en obra pública y mejoras urbanas que beneficien a la comunidad, puede establecer un tributo que no debe tener un destino ajeno a la financiación de esas obras, con la intención de recuperar la inversión inicial realizada. Las contribuciones especiales se aplican según el Código de Normas y Procedimientos Tributarios, la Ley de Planificación Urbana y el Código Municipal.` }
  ]
},
{ t: 'Áreas con potencial de renovación',
  arts: [
  { id: 'mapa-ru', t: 'Mapa de áreas con potencial de renovación urbana', x: `La Municipalidad establece un mapa de zonas con potencial de renovación urbana, en el cual identifica, localiza y georreferencia las áreas con potencial de renovación, conforme a la Ley de Planificación Urbana, la normativa del INVU para la elaboración de planes reguladores y lo indicado en el {{art:causas-ru}}.
[[Incorporar aquí, como anexo, la tabla y el mapa de áreas de renovación urbana del cantón, por ámbito de acción y causa de intervención, con su extensión en hectáreas.]]` },
  { id: 'actualizacion-mapa-ru', t: 'Actualización al mapa de Renovación Urbana', x: `La Comisión de Plan Regulador puede recomendar al Concejo Municipal la actualización del Mapa de Renovación Urbana y sus respectivas tablas de proyectos según los ámbitos de acción.` }
  ]
}
]
};

/* 05 Construcciones.
   Este reglamento no repite el Reglamento de Construcciones del INVU: se limita a las
   particularidades locales que ese cuerpo normativo nacional remite a cada plan regulador
   (edificabilidad, retiros, estacionamientos e incentivos por zona), conforme al {{art:...}}
   complementariedad del primer capítulo. Para todo lo demás —seguridad humana, instalaciones,
   accesibilidad, sismorresistencia— rige el Reglamento de Construcciones vigente y sus reformas. */
window.REG_BASE['05'] = {
id: '05',
t: 'Reglamento de Construcciones',
caps: [
{ t: 'Disposiciones generales',
  x: `Que el Reglamento de Construcciones del Instituto Nacional de Vivienda y Urbanismo (INVU) constituye la norma técnica nacional aplicable a toda edificación en el territorio costarricense, y que corresponde a cada plan regulador particularizar, dentro de su propio cantón, los parámetros de edificabilidad, emplazamiento y servicios que esa norma nacional remite expresamente a la reglamentación local.
Que, en consecuencia, el presente reglamento no sustituye ni reproduce las disposiciones técnicas del Reglamento de Construcciones del INVU en materias como la seguridad humana, la protección contra incendios, las instalaciones electromecánicas, la accesibilidad o el diseño sismorresistente, las cuales mantienen plena vigencia y se aplican de forma directa y complementaria a lo dispuesto en este cuerpo normativo.
Que la edificabilidad de cada zona —cobertura, coeficiente de aprovechamiento, altura, retiros y área permeable— ya fue fijada, zona por zona, en la ficha de parámetros del Reglamento de Zonificación y Forma Urbana; este reglamento desarrolla la forma en que esos parámetros se miden, se aplican y se excepcionan al momento de tramitar un permiso de construcción.`,
  arts: [
  { id: 'objeto', t: 'Objeto y alcance', x: `El presente reglamento tiene por objeto establecer las disposiciones constructivas propias del cantón de {{canton}} que complementan al Reglamento de Construcciones del INVU, en lo relativo a la edificabilidad por zona, el emplazamiento de las edificaciones dentro del lote, los estacionamientos, la infraestructura mínima de servicios, la gestión del riesgo, el paisaje y el patrimonio, y los incentivos constructivos.
Toda persona física o jurídica que construya, amplíe, remodele o demuela una edificación dentro del cantón debe cumplir, además de lo dispuesto en este reglamento, con el Reglamento de Construcciones del INVU, el Código Sísmico de Costa Rica, el Código Eléctrico Nacional y las demás normas técnicas sectoriales vigentes. En caso de discrepancia entre este reglamento y la normativa nacional citada, prevalecerá la disposición más restrictiva en materia de seguridad y la más específica en materia de ordenamiento territorial.` },
  { id: 'permiso-construccion', t: 'Permiso de construcción y profesional responsable', x: `Ninguna obra de construcción, ampliación, remodelación o demolición puede iniciarse sin contar previamente con el permiso de construcción municipal y, cuando corresponda, con el visado del Colegio Federado de Ingenieros y de Arquitectos de Costa Rica.
Todo proyecto debe contar con un profesional responsable debidamente incorporado al colegio profesional correspondiente, quien responde técnica y legalmente por el cumplimiento de los planos constructivos, las especificaciones técnicas y la normativa aplicable durante la ejecución de la obra.
La documentación técnica mínima para el trámite del permiso —planos constructivos, memoria de cálculo, certificado de uso de suelo y disponibilidad de servicios— es la establecida por el Reglamento de Construcciones del INVU y por los requisitos administrativos vigentes de la Municipalidad.` },
  { id: 'obras-menores', t: 'Obras menores', x: `Se consideran obras menores aquellas intervenciones de bajo impacto estructural y urbanístico —tales como reparaciones, cerramientos, obras de mantenimiento o ampliaciones de pequeña escala— que, por su naturaleza, pueden tramitarse mediante el procedimiento simplificado que defina la Municipalidad, conforme a los criterios que para ello establece el Reglamento de Construcciones del INVU.
La calificación de una obra como menor no exime del cumplimiento de los parámetros de edificabilidad, retiros y demás disposiciones de este reglamento, ni de las normas de seguridad estructural aplicables.` }
  ]
},
{ t: 'Edificabilidad y volumetría',
  x: `Que los parámetros de edificabilidad fijados por zona en el Reglamento de Zonificación y Forma Urbana requieren reglas uniformes de medición, de forma que su aplicación sea verificable y consistente en todo el cantón, independientemente de la forma particular de cada lote.`,
  arts: [
  { id: 'cobertura', t: 'Cobertura del terreno', x: `La cobertura máxima autorizada por zona es la establecida en la ficha de parámetros de cada zona del Reglamento de Zonificación y Forma Urbana.
{{tabla:D01|Cobertura máxima por zona}}
Para efectos de este cálculo, se computa como cobertura la proyección horizontal de toda construcción techada, cubierta o volada sobre el nivel del terreno, incluidos los aleros que excedan de [[0,60 m]] de vuelo. No computan dentro de la cobertura las piscinas descubiertas, las terrazas sin techar al nivel del terreno natural ni las áreas permeables bajo cubiertas ligeras desmontables.` },
  { id: 'aprovechamiento', t: 'Coeficiente de aprovechamiento', x: `El coeficiente de aprovechamiento urbano (CAU) máximo autorizado por zona, sin incentivos, es el establecido en la ficha de parámetros de cada zona.
{{tabla:D02|Coeficiente de aprovechamiento por zona}}
El coeficiente de aprovechamiento se calcula como la razón entre el área total construida, sumada en todos los niveles de la edificación, y el área del lote. No se contabilizan dentro del área construida los entrepisos técnicos no habitables, los tanques de agua, los cuartos de máquinas y las áreas comunes de estacionamiento techado.` },
  { id: 'altura', t: 'Altura máxima', x: `La altura máxima autorizada por zona, expresada en número de pisos, es la establecida en la ficha de parámetros de cada zona.
{{tabla:D03|Altura máxima por zona}}
La altura se mide verticalmente desde el nivel de piso de la construcción, definido conforme al Reglamento de Construcciones del INVU, hasta la cara superior del entrepiso del último nivel habitable. No se contabilizan dentro de la altura los tanques de agua, cuartos de máquinas, antenas, pararrayos ni demás elementos técnicos que sobresalgan de la cubierta, siempre que su área no exceda [[25 %]] del área de la cubierta y se retiren de la fachada al menos la misma distancia que su propia altura.` },
  { id: 'permeabilidad', t: 'Área permeable mínima', x: `El área permeable mínima exigida por zona es la establecida en la ficha de parámetros de cada zona.
{{tabla:D05|Área permeable mínima por zona}}
Se considera área permeable toda superficie del lote que permita la infiltración natural del agua de lluvia al subsuelo: suelo natural, jardines, y pavimentos o superficies permeables certificadas conforme a las soluciones basadas en la naturaleza que defina la Municipalidad. El cumplimiento de este requisito se verifica de forma conjunta con el sistema de retención o infiltración de aguas pluviales exigido en el {{art:infraestructura-servicios}}.` },
  { id: 'retiros', t: 'Retiros', x: `Los retiros mínimos frontal, laterales y posterior exigidos por zona son los establecidos en la ficha de parámetros de cada zona.
{{tabla:E01,E02|Retiros por zona}}
Dentro del retiro frontal se permiten únicamente casetas de guarda, cubiertas de ingreso, rampas de acceso vehicular y jardineras, sin que estas construcciones puedan techarse de forma continua ni destinarse a un uso habitable. Los retiros laterales y posterior pueden ocuparse con cuartos de basura, tanques de agua y cuartos de máquinas, siempre que no excedan [[2,20 m]] de altura y se ubiquen separados de la colindancia conforme a lo dispuesto sobre ventanas y construcciones cerca de colindancias en el Reglamento de Construcciones del INVU.` },
  { id: 'tipologias', t: 'Tipologías edificatorias', x: `Las tipologías edificatorias permitidas por zona son las establecidas en la ficha de parámetros de cada zona, y se definen de la siguiente manera:
a) Aislada: la edificación se separa de todas sus colindancias mediante retiros.
b) Pareada: la edificación comparte una colindancia lateral con la edificación vecina, dejando libres el retiro frontal, el retiro posterior y el retiro lateral restante.
c) Continua: la edificación se adosa a ambas colindancias laterales, dejando libres únicamente el retiro frontal y el posterior, conforme a la configuración de fachada continua propia de las zonas más urbanas del transecto.
d) Multifamiliar: varias unidades habitacionales comparten una misma edificación, estructura o terreno, bajo el régimen de propiedad horizontal o de condominio que corresponda.
e) Edificación agrícola: construcciones vinculadas a la producción agropecuaria, con parámetros de retiro y cobertura propios de las zonas rurales del transecto.
{{tabla:E03|Tipologías permitidas por zona}}` },
  { id: 'estacionamiento', t: 'Estacionamiento', x: `La cantidad de espacios de estacionamiento exigidos, o el máximo permitido según el uso de la edificación, así como su ubicación dentro del lote, son los siguientes:
{{tabla:E06|Estacionamiento por zona}}
Los espacios de estacionamiento no pueden ubicarse dentro del retiro frontal como área techada ni invadir la acera; su diseño, dimensiones, pendientes y señalización deben coordinarse con el Reglamento de Vialidad y Movilidad. Del total de espacios exigidos, al menos uno de cada [[25]] debe reservarse y señalizarse para personas con discapacidad, conforme a la Ley N.º 7600 y su reglamento.` }
  ]
},
{ t: 'Usos de mayor escala',
  arts: [
  { id: 'escala-actividad', t: 'Escala máxima de actividad no residencial', x: `El área máxima de piso autorizada para un establecimiento no residencial dentro de cada zona es la siguiente:
{{tabla:B05|Escala máxima de actividad por zona}}
Un proyecto que exceda este umbral debe fraccionar su operación en unidades independientes que cumplan individualmente con el límite de escala, o bien ubicarse en una zona cuya escala máxima lo permita. Esta limitación busca mantener una escala de actividad compatible con el carácter urbano de cada zona del transecto.` },
  { id: 'hospedaje', t: 'Hospedaje y turismo', x: `El tipo y el tamaño máximo de los establecimientos de hospedaje autorizados por zona son los siguientes:
{{tabla:B07|Hospedaje y turismo por zona}}
Los establecimientos de hospedaje deben, además, contar con la declaratoria turística correspondiente del Instituto Costarricense de Turismo cuando la actividad así lo requiera, sin perjuicio del cumplimiento de los demás parámetros de edificabilidad y estacionamiento de la zona donde se ubiquen.` }
  ]
},
{ t: 'Emplazamiento y movimientos de tierra',
  arts: [
  { id: 'emplazamiento-cerramientos', t: 'Emplazamiento en el terreno y cerramientos', x: `[[El emplazamiento en el terreno aplica fuera del cuadrante urbano; los cerramientos aplican en todas las zonas.]]
Fuera del cuadrante urbano, la ubicación de la edificación dentro del lote debe responder a las siguientes condiciones del terreno:
{{tabla:E04|Emplazamiento en el terreno por zona}}
a) Debe evitarse el emplazamiento sobre pendientes superiores al [[30 %]], cumbres y bordes de bosque, salvo que un estudio técnico avale la estabilidad del sitio.
b) La edificación debe orientarse de manera que minimice la afectación de las cuencas visuales protegidas conforme al {{art:paisaje-patrimonio}}.
El tipo de cerramiento permitido hacia la vía pública, su porcentaje mínimo de transparencia y la posibilidad de sustituirlo por cercas vivas son los siguientes:
{{tabla:E05|Frente y cerramientos por zona}}` },
  { id: 'movimientos-tierra', t: 'Movimientos de tierra', x: `[[Artículo aplicable fuera del cuadrante urbano. Revisar si corresponde dentro de él según la topografía del cantón.]]
La altura máxima de corte y de relleno autorizada para habilitar un lote fuera del cuadrante urbano es la siguiente:
{{tabla:E07|Movimientos de tierra por zona}}
Todo movimiento de tierra que exceda este umbral, o que se realice sobre taludes y laderas con pendientes pronunciadas, requiere un estudio geotécnico que respalde la estabilidad del talud resultante, conforme a lo dispuesto sobre cimentaciones y taludes en el Reglamento de Construcciones del INVU. Los taludes resultantes deben protegerse contra la erosión mediante cobertura vegetal u obras de estabilización.` }
  ]
},
{ t: 'Infraestructura y servicios públicos',
  arts: [
  { id: 'infraestructura-servicios', t: 'Disponibilidad de servicios públicos', x: `Todo permiso de construcción está condicionado a la disponibilidad de los servicios públicos básicos exigidos para la zona correspondiente:
{{tabla:G01,G02,G03,G04,G05|Infraestructura y servicios públicos por zona}}
a) Agua potable: debe acreditarse mediante constancia de disponibilidad emitida por el ente operador (AyA, ASADA o acueducto municipal) que corresponda, con indicación del caudal disponible.
b) Saneamiento: el sistema exigido —tanque séptico, planta de tratamiento o conexión al alcantarillado sanitario— depende de la densidad del proyecto y debe contar con la aprobación del Ministerio de Salud.
c) Aguas pluviales: todo proyecto debe retener o infiltrar en sitio el volumen de agua pluvial que determine el estudio hidrológico correspondiente, conforme al {{art:permeabilidad}}.
d) Energía y telecomunicaciones: el proyecto debe prever la infraestructura necesaria para su conexión a las redes de energía eléctrica y telecomunicaciones existentes, soterrada cuando así lo exija la zona.
e) Residuos sólidos: todo proyecto debe disponer de un espacio de acopio para la separación de residuos, dimensionado según el uso y la población de la edificación, conforme a la Ley para la Gestión Integral de Residuos N.º 8839.` }
  ]
},
{ t: 'Riesgo, paisaje y patrimonio',
  arts: [
  { id: 'amenazas', t: 'Amenazas naturales', x: `Las restricciones constructivas aplicables por nivel de amenaza natural —inundación, deslizamiento, falla geológica o incendio forestal— son las siguientes:
{{tabla:H04|Amenazas naturales por zona}}
Todo proyecto ubicado en una zona con amenaza media o alta debe sustentarse en el estudio técnico correspondiente, avalado por la Comisión Nacional de Prevención de Riesgos y Atención de Emergencias (CNE) cuando así lo exija la normativa sectorial, como condición previa al otorgamiento del permiso de construcción.` },
  { id: 'paisaje-patrimonio', t: 'Paisaje y patrimonio cultural', x: `Las edificaciones deben respetar las cuencas visuales, cumbres e hitos paisajísticos protegidos, así como los bienes y sitios de valor patrimonial o arqueológico identificados por zona:
{{tabla:H06,H07|Paisaje y patrimonio cultural por zona}}
Toda intervención sobre un inmueble con declaratoria de patrimonio histórico-arquitectónico requiere el criterio previo del Centro de Investigación y Conservación del Patrimonio Cultural (CICPC) y debe conservar los elementos que motivaron su declaratoria, conforme a la Ley de Patrimonio Histórico-Arquitectónico N.º 7555. El hallazgo de bienes arqueológicos durante una obra obliga a su paralización inmediata y a la notificación al Museo Nacional, conforme a la Ley N.º 6703.` }
  ]
},
{ t: 'Arborización e incentivos constructivos',
  arts: [
  { id: 'arborizacion', t: 'Protección y plan de arborización', x: `[[Artículo exigible dentro del cuadrante urbano.]]
Todo desarrollo que requiera evaluación de impacto ambiental, así como las obras municipales que intervengan el arbolado urbano, deben contar con un Plan de Protección del Árbol Urbano o un Plan de Arborización, según corresponda:
{{tabla:I05|Planes de protección y arborización por zona}}
Estos planes deben identificar los individuos arbóreos existentes, su estado fitosanitario y las medidas de protección, trasplante o reposición aplicables, conforme a la Ley de Protección al Ciudadano del Exceso de Requisitos y Trámites Administrativos N.º 10939 y a la Ley Orgánica del Ambiente N.º 7554.` },
  { id: 'incentivos-construccion', t: 'Aplicación constructiva de los incentivos', x: `Cuando un proyecto cuente con el aval municipal para acceder a los incentivos urbanísticos definidos en el Reglamento de Zonificación y Forma Urbana y en el Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo, el beneficio constructivo que se traslada a los parámetros del permiso de construcción —altura, coeficiente de aprovechamiento o cobertura adicional— es el siguiente:
{{tabla:J05|Beneficio constructivo por incentivos, por zona}}
La verificación del cumplimiento de las condiciones que dan derecho al incentivo corresponde a la Municipalidad, como parte del trámite ordinario de aprobación del permiso de construcción, y debe constar expresamente en los planos constructivos visados.` }
  ]
},
{ t: 'Disposiciones finales',
  arts: [
  { id: 'complementariedad-invu', t: 'Complementariedad con la normativa nacional', x: `En todo lo no previsto expresamente en este reglamento, rige de forma directa y complementaria el Reglamento de Construcciones del INVU y las demás normas técnicas nacionales vigentes en materia de seguridad humana, protección contra incendios, instalaciones electromecánicas, accesibilidad y diseño sismorresistente.
Las infracciones a este reglamento se sancionan conforme al procedimiento y a las sanciones que establece el Reglamento de Construcciones del INVU, sin perjuicio de las potestades propias de la Municipalidad en materia de clausura y demolición de obras.` },
  { id: 'vigencia-05', t: 'Vigencia', x: `El presente reglamento rige a partir de su publicación en el Diario Oficial La Gaceta, conforme a lo dispuesto en el artículo 17 de la Ley de Planificación Urbana N.º 4240, y se mantiene vigente mientras no sea modificado mediante el mismo procedimiento.` }
  ]
}
]
};

/* 06 Vialidad y Movilidad.
   Es el reglamento más extenso del plan: organiza la red vial cantonal y reparte el derecho
   de vía entre peatones, bicicletas, transporte público y vehículos. Dos ejes se cruzan acá y
   conviene no confundirlos: la CLASE de vía (calle local A/B/C, bulevar, alameda, camino
   vecinal), que fija mínimos de calzada y acera, y la ZONA del transecto en que esa vía se
   inserta, que fija el derecho de vía total y la franja verde (perillas F01, F02 y F10). El
   derecho de vía exigible es el mayor de los dos. La clasificación de las rutas nacionales, el
   inventario vial y los proyectos de vialidad propuesta son inventarios propios de cada cantón
   y quedan como [[ ]]. Lo que ya rige por ley nacional —Ley 9976 de Movilidad Peatonal, Ley
   9660 de Movilidad y Seguridad Ciclística, Ley 7600, Decreto 42111 de infraestructura
   ciclista— no se repite: se cita y se complementa. */
window.REG_BASE['06'] = {
id: '06',
t: 'Reglamento de Vialidad y Movilidad',
fuente: 'La clasificación de las rutas nacionales del cantón, el inventario vial y el listado de proyectos de vialidad propuesta son propios de cada cantón y deben incorporarse como anexo.',
caps: [
{ t: 'Disposiciones generales',
  x: `Que la movilidad constituye un componente esencial del ordenamiento territorial y un factor determinante para la seguridad vial, la accesibilidad universal, la cohesión social y la sostenibilidad ambiental del cantón de {{canton}}.
Que corresponde a la Municipalidad la administración de la red vial cantonal, conforme a la Ley General de Caminos Públicos N.º 5060 y a la Ley N.º 9329, Primera Ley Especial para la Transferencia de Competencias: Atención Plena y Exclusiva de la Red Vial Cantonal.
Que el presente reglamento se fundamenta en los principios de pacificación del tránsito, calles completas y jerarquía de la movilidad, conforme a la Ley de Movilidad y Seguridad Ciclística N.º 9660 y a la Ley de Movilidad Peatonal N.º 9976, que ubican en primer lugar a la persona que camina, luego a quien se moviliza en bicicleta, después al transporte público y por último al vehículo particular.
Que las funciones, dimensiones y condiciones de diseño de una vía deben responder al grado de urbanización del sector en que se inserta, razón por la cual este reglamento adopta como criterio de diferenciación el transecto establecido en el Reglamento de Zonificación y Forma Urbana, y no un estándar único para todo el territorio.
Que la red vial cumple funciones que exceden la circulación de vehículos: clasifica la trama urbana, formaliza el paisaje al que se abren las edificaciones, acoge la circulación peatonal y ciclística, da acceso a los predios, sirve de espacio de estancia y relación social, y ordena el fraccionamiento y la disposición de la edificación.`,
  arts: [
  { id: 'objeto-vialidad', t: 'Objeto y ámbito de aplicación', x: `El presente reglamento tiene por objeto establecer las disposiciones aplicables a la planificación, el diseño, la gestión y la conservación de la red vial del cantón de {{canton}}, así como la distribución del derecho de vía entre los distintos modos de desplazamiento.
Su ámbito geográfico de aplicación es la totalidad del territorio del cantón. Sus disposiciones son de acatamiento obligatorio para toda intervención pública o privada que afecte la red vial cantonal, y constituyen el marco al que deben ajustarse todos los planes y proyectos en que se definan las características de los elementos viales.` },
  { id: 'marco-normativo-vial', t: 'Marco normativo y aplicación supletoria', x: `Toda materia relativa a vialidad se rige por este reglamento, por la Ley General de Caminos Públicos N.º 5060, la Ley de Planificación Urbana N.º 4240, la Ley de Tránsito por Vías Públicas Terrestres y Seguridad Vial N.º 9078, la Ley de Movilidad Peatonal N.º 9976, la Ley de Movilidad y Seguridad Ciclística N.º 9660, el Reglamento de Fraccionamiento y Urbanizaciones del INVU, el Reglamento de Construcciones del INVU y el Reglamento sobre el Manejo, Normalización y Responsabilidad para la Inversión Pública en la Red Vial Cantonal.
Ante vacíos o ausencia de regulación expresa en este reglamento, se aplican de forma supletoria las normas técnicas que el INVU y el Ministerio de Obras Públicas y Transportes (MOPT) hayan establecido en materia de planificación urbana, vialidad y transporte.
Cuando una ley o un reglamento de rango superior establezca parámetros distintos a los de este reglamento, prevalece la norma nacional. Toda modificación a este reglamento debe seguir el procedimiento del artículo 17 de la Ley N.º 4240, incluida la consulta pública.` },
  { id: 'interpretacion-vial', t: 'Carácter e interpretación de las determinaciones', x: `La interpretación técnica de este reglamento corresponde a la unidad municipal competente en materia de planificación y gestión vial, mediante criterio debidamente fundamentado, y debe hacerse de forma integral con los reglamentos de Zonificación y Forma Urbana, de Fraccionamiento y Urbanizaciones y de Mapa Oficial.
La Municipalidad deniega la aprobación de los planes y proyectos que no cumplan las disposiciones de este reglamento o que, al proponer soluciones alternativas, no demuestren técnicamente su idoneidad para el caso concreto.
Cuando se observen discrepancias en parámetros cuantitativos o especificaciones técnicas entre este reglamento y otra disposición municipal, prevalece la solución que garantice la seguridad y la funcionalidad del sistema vial y el interés público.` },
  { id: 'objetivos-vialidad', t: 'Objetivos', x: `Son objetivos del presente reglamento:
a) Lograr una relación directa entre el sistema vial y las zonas del transecto establecidas en el Reglamento de Zonificación y Forma Urbana, de modo que cada vía responda al carácter del sector que atraviesa.
b) Jerarquizar las vías con base en parámetros de ingeniería de tránsito y urbanísticos, canalizando el tránsito pesado por un número limitado de arterias y reduciendo las molestias en las áreas residenciales.
c) Lograr un sistema de desplazamientos integrado y eficiente, que respete el orden de prioridad entre los distintos usuarios del espacio público.
d) Reducir la dependencia del vehículo particular mediante el fomento del transporte público, la movilidad peatonal y el uso de la bicicleta.
e) Completar la trama vial del cantón y mejorar la redundancia de la red, de forma que existan rutas alternativas ante cierres o emergencias.
f) Garantizar la accesibilidad universal en todo el espacio público destinado a la circulación.` },
  { id: 'aplicacion-control-vial', t: 'Aplicación y control', x: `La Municipalidad verifica el cumplimiento de este reglamento en todas las etapas de planificación, diseño, ejecución y recepción de obras viales, y puede requerir ajustes, estudios técnicos o medidas correctivas para garantizar la funcionalidad del sistema.
No se aprueban visados, permisos de construcción, urbanizaciones ni patentes que contravengan las disposiciones de este reglamento.
Toda intervención sobre tramos de la red vial nacional que atraviesen el cantón debe coordinarse entre la Municipalidad, el INVU y el MOPT, conforme a los mecanismos de articulación interinstitucional vigentes.` }
  ]
},
{ t: 'Clasificación y jerarquía de la red vial',
  x: `Que la jerarquización funcional de las vías es el principio que permite relacionar el tipo y el tamaño de las actividades urbanas con la categoría de la vía que las atiende, y que esa jerarquía se refleja en el mapa de vialidad que forma parte integral de este reglamento.`,
  arts: [
  { id: 'principios-movilidad', t: 'Principios de la movilidad', x: `Este reglamento se rige por los siguientes principios:
a) Pacificación del tránsito: las personas que caminan y quienes usan medios de movilidad activa son la prioridad por proteger, para lo cual debe procurarse la reducción de la velocidad de los vehículos automotores en las zonas urbanas del transecto.
b) Calles completas: las calles deben ser planificadas, diseñadas, operadas y mantenidas para permitir el tránsito seguro y cómodo de personas de todas las edades y capacidades, sin importar su modo de movilidad.
c) Jerarquía de la movilidad: el uso del espacio público se ordena ubicando en primer lugar a los peatones, en segundo a la movilidad activa, en tercero al transporte público colectivo, luego al transporte de carga y por último a los vehículos particulares.
d) Accesibilidad universal: toda estructura de movilidad debe garantizar el desplazamiento de las personas con discapacidad y movilidad reducida, conforme a la Ley N.º 7600.` },
  { id: 'clasificacion-red', t: 'Clasificación de la red vial y retiros', x: `La red vial se clasifica en red vial nacional y red vial cantonal, de acuerdo con su función dentro del sistema de movilidad. Esta clasificación funcional es de aplicación obligatoria en los procesos de diseño, evaluación y aprobación de proyectos, mantenimiento y gestión del tránsito.
Los retiros aplicables a las vías nacionales son los que determine el MOPT conforme a la normativa vigente. Los retiros aplicables a las vías cantonales son los establecidos en el Reglamento de Zonificación y Forma Urbana y en el Reglamento de Construcciones de este plan.` },
  { id: 'vias-nacionales', t: 'Clasificación de las vías nacionales', x: `Conforme a la Ley General de Caminos Públicos N.º 5060, las vías nacionales están bajo administración del MOPT y se clasifican en:
a) Primarias: interconectan las principales carreteras nacionales y enlazan los centros urbanos, aeropuertos y zonas industriales, comerciales y recreativas de importancia nacional.
b) Secundarias: enlazan los principales centros urbanos no servidos por las vías primarias.
c) Terciarias: sirven de colectoras del tránsito de las vías primarias y secundarias y enlazan centros urbanos de segundo orden.
d) Rutas de travesía: carreteras nacionales que atraviesan el cuadrante de un área urbana, o calles que unen dos secciones de carretera nacional dentro de esa área.
[[Indicar los números de ruta de las vías nacionales presentes en el cantón, agrupados por categoría, y señalar si existen o no rutas de travesía.]]` },
  { id: 'vias-cantonales', t: 'Clasificación de las vías cantonales', x: `Las vías cantonales se clasifican según su función, localización y características operativas:
a) Calles locales: vías urbanas ubicadas dentro de las áreas de desarrollo urbano y centros de población, cuya función es dar acceso a las propiedades y estructurar los desplazamientos internos hacia las vías de mayor jerarquía. Se subdividen en tipo A, estructurantes, que concentran los mayores flujos y articulan los sectores del centro de población; tipo B, de distribución, que enlazan las calles tipo A con las áreas residenciales, comerciales y de servicios; y tipo C, de acceso, destinadas a dar acceso directo a las propiedades, con volúmenes de tránsito y velocidades reducidas.
b) Bulevares: vía vehicular con alto valor paisajístico por la presencia de una mediana central arborizada.
c) Alamedas peatonales: vías públicas destinadas a la movilidad no motorizada de acceso a las viviendas. Solo se autoriza la conservación y regulación de las alamedas existentes; no se permite la creación de nuevas alamedas en proyectos futuros, porque una vez desarrolladas tienden a ser presionadas para su conversión en accesos vehiculares, lo que desnaturaliza su función.
d) Vías de uso restringido: se permiten únicamente en urbanizaciones de uso residencial; son calles sin salida de longitud limitada, conforme a la tabla de condiciones de diseño de este reglamento.
e) Caminos vecinales: caminos públicos que dan acceso directo a fincas y a otras actividades económicas rurales, y enlazan caseríos y poblados con la red vial nacional, con bajos volúmenes de tránsito y alta proporción de viajes locales de corta distancia.
f) Caminos no clasificados: caminos públicos no comprendidos en las categorías anteriores, tales como sendas y veredas. Se distinguen los que están en uso de los que están en desuso.
g) Vías propuestas: trazados previstos en este plan para garantizar la continuidad de la red y estructurar el crecimiento urbano y rural. Su representación cartográfica tiene carácter indicativo y puede ajustarse en etapas posteriores de diseño geométrico, siempre que se mantengan la función y la conectividad previstas.` },
  { id: 'dominio-publico-vial', t: 'Integración de la red vial cantonal al dominio público', x: `La red vial cantonal prevista en este plan debe integrarse al dominio público mediante los mecanismos de gestión legalmente establecidos, conforme a este reglamento y al Reglamento de Fraccionamiento y Urbanizaciones. Tanto el uso de su superficie como el de su subsuelo quedan sujetos al régimen general del dominio público.
La incorporación de vías al dominio público debe reflejarse en el inventario vial cantonal, en el Mapa Oficial y en los sistemas de información municipal correspondientes.` },
  { id: 'composicion-sistema', t: 'Composición del sistema de vialidad', x: `El sistema de vialidad del cantón se conforma por los espacios destinados a la circulación de peatones, de bicicletas y dispositivos de movilidad personal, de transporte público, de transporte de carga y de vehículos particulares. La distribución de estos espacios dentro del derecho de vía atiende al orden de prioridad establecido en el artículo {{art:principios-movilidad}}.
Las especificaciones técnicas de cada uno de estos espacios se desarrollan en los capítulos siguientes.` },
  { id: 'vias-propuestas-estudios', t: 'Estudios previos para vías propuestas', x: `Para las vías propuestas, así como en los procesos de recuperación vial, deben realizarse los estudios de factibilidad técnica y ambiental necesarios. En los sitios donde existan ocupaciones precarias, deben habilitarse primero los procesos de renovación urbana correspondientes, conforme al Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo.
La categoría que se asigne a una vía nueva corresponde a la clasificación de la Ley N.º 5060 y a las categorías establecidas en el artículo {{art:vias-cantonales}}, con la aprobación del INVU cuando corresponda.` }
  ]
},
{ t: 'Condiciones de diseño de las vías',
  x: `Que el diseño de una vía pública depende del volumen de tránsito promedio diario, de la topografía, de las pendientes y de la densidad de uso del sector, y que por ello este plan fija dos conjuntos de parámetros que operan en conjunto: los mínimos propios de cada clase de vía y el derecho de vía total que corresponde a la zona del transecto en que la vía se inserta.`,
  arts: [
  { id: 'condiciones-diseno-via', t: 'Condiciones de diseño según la clase de vía', x: `Las condiciones de diseño y operación de las vías cantonales, según su clasificación funcional, son las siguientes:
|# Condiciones de diseño según la clase de vía cantonal
| Especificación | Calle local A | Calle local B | Calle local C | Bulevar | Alameda peatonal | Uso restringido | Camino vecinal
| Velocidad máxima | [[50 km/h]] | [[30 km/h]] | [[30 km/h]] | [[50 km/h]] | [[20 km/h]] | [[20 km/h]] | [[50 km/h]]
| Ancho mínimo de acera | [[3,00 m]] | [[2,00 m]] | [[2,00 m]] | [[3,00 m]] | [[1,20 m]] | [[1,20 m]] | Según condición
| Ancho mínimo de carril | [[3,50 m]] | [[3,10 m]] | [[3,10 m]] | [[3,50 m]] | No aplica | [[2,50 m]] | [[3,10 m]]
| Carriles mínimos | 1 por sentido | 1 por sentido | 1 por sentido | 1 por sentido | No aplica | 1 por sentido | 1 por sentido
| Derecho de vía mínimo | [[14 m]] | [[11 m]] | [[9 m]] | [[14 m]] | [[6 m]] | [[7,40 m]] | [[9 m]]
| Cruces peatonales | A nivel de calzada | A nivel de acera | A nivel de acera | A nivel de calzada | No aplica | A nivel de acera | A nivel de calzada
| Cordón y caño | Requerido | Requerido | Requerido | Requerido | No aplica | Integrado al perfil | Según necesidad
| Franja verde y mobiliario | Requerida | Requerida | Opcional | Requerida | Integrada | Opcional | No requerida
| Ciclovía | Carril segregado | Carril compartido | Carril compartido | Carril segregado | Carril compartido | Carril compartido | Carril compartido
| Estacionamiento lateral | Donde el derecho de vía lo permita | Solo en vías de un sentido | Solo en vías de un sentido | No permitido | No permitido | No permitido | Solo en vías de un sentido
| Transporte pesado | Restringido | Restringido en centros urbanos | Restringido en centros urbanos | Restringido | No permitido | No permitido | Restringido
Las dimensiones de acera y carril corresponden exclusivamente a la calzada y a las aceras, por lo que no incluyen el cordón y caño, la franja verde, el área de mobiliario urbano ni el ancho de la ciclovía cuando esta se prevea dentro del perfil; estos elementos deben considerarse de forma adicional dentro del derecho de vía.
En las vías tipo C el diseño debe garantizar que la suma de los anchos de carril y acera se ajuste al derecho de vía establecido, realizando los ajustes técnicos necesarios para asegurar su compatibilidad funcional.
Cuando se requieran parámetros no contemplados en esta tabla, se aplican los criterios técnicos de los manuales nacionales vigentes. El cumplimiento de estos parámetros es condición para la aprobación, construcción y recepción de obras viales.` },
  { id: 'derecho-via-zona', t: 'Derecho de vía y franja verde según la zona', x: `A cada zona del transecto le corresponde una clase de vía estructurante, un derecho de vía y una franja verde, conforme a la siguiente tabla:
{{tabla:F01,F02,F10|Clase de vía, derecho de vía y franja verde por zona}}
El derecho de vía exigible a un proyecto es el mayor entre el mínimo que corresponde a la clase de vía, según el artículo {{art:condiciones-diseno-via}}, y el que esta tabla asigna a la zona en que la vía se ubica. La franja verde es el área enzacatada y arborizada entre la calzada y la acera, o entre la acera y la propiedad, y sus condiciones de arborización se desarrollan en el Reglamento de Espacio Público y Paisaje.` },
  { id: 'seccion-tipo', t: 'Sección tipo de la vía', x: `La distribución del derecho de vía entre calzada, espaldón, cuneta o zanja, franja verde, acera, ciclovía y arborización, para cada zona del transecto, es la siguiente:
{{tabla:F03|Sección tipo por zona}}
Todo proyecto de urbanización o de obra vial debe presentar el esquema de sección transversal de cada vía, acotado, demostrando el cumplimiento de la sección tipo que corresponde a su zona.` },
  { id: 'movilidad-activa-zona', t: 'Infraestructura de movilidad activa exigible', x: `La infraestructura peatonal y ciclística exigible en cada zona, con sus anchos mínimos de circulación, es la siguiente:
{{tabla:F06|Aceras, ciclovías y senderos exigidos por zona}}
La ausencia de exigencia en una zona no impide que un proyecto incorpore voluntariamente estas infraestructuras, en cuyo caso deben cumplir las condiciones de diseño de los capítulos correspondientes de este reglamento.` },
  { id: 'accesos-rutas-nacionales', t: 'Control de accesos a rutas nacionales', x: `Fuera del cuadrante urbano, la distancia mínima entre accesos a una ruta nacional y la necesidad de carriles de incorporación se rigen por la siguiente tabla, sin perjuicio de las competencias del MOPT sobre la red vial nacional:
{{tabla:F04|Distancia mínima entre accesos a rutas nacionales}}
Todo acceso nuevo a una ruta nacional requiere la autorización previa del MOPT. La Municipalidad no otorga visado ni permiso de construcción a proyectos que no cuenten con esa autorización.` },
  { id: 'tratamiento-superficie', t: 'Tratamiento de la superficie de rodamiento', x: `El tratamiento de superficie exigible fuera del cuadrante urbano, según la zona, es el siguiente:
{{tabla:F08|Tratamiento de superficie por zona}}
La capa de rodamiento debe construirse según las normas de espesor, materiales y procedimiento que determine el MOPT o la Municipalidad, conforme a sus respectivas competencias. Ambas instancias pueden rechazar los materiales o las especificaciones propuestas cuando no sean acordes con la topografía o con el flujo de tránsito previsto.` },
  { id: 'conectividad-red-vial', t: 'Conectividad de la red', x: `Dentro del cuadrante urbano, el tamaño máximo de manzana y la distancia máxima entre intersecciones son los establecidos en el Reglamento de Fraccionamiento y Urbanizaciones, con el fin de mantener una red interconectada que reduzca el impacto vehicular sobre las vías principales y acorte la distancia de los viajes.
No se autorizan trazados que generen manzanas de dimensiones superiores a las permitidas en la zona, salvo que se garantice la permeabilidad peatonal mediante alamedas o pasos públicos intermedios debidamente cedidos al dominio público.` }
  ]
},
{ t: 'Vialidad en urbanizaciones',
  x: `Que todas las vías de una urbanización pasan a formar parte de la red vial cantonal una vez recibidas, por lo que su trazado y diseño deben resolverse desde el anteproyecto y no al momento de la recepción de las obras.`,
  arts: [
  { id: 'vialidad-urbanizaciones', t: 'Vialidad en urbanizaciones', x: `Todas las vías de una urbanización forman parte de las calles locales de la red vial cantonal y deben integrar un sistema vial que cumpla las siguientes disposiciones:
a) Presentar continuidad con las calles públicas existentes de la red vial nacional o cantonal, según corresponda.
b) Contar con la autorización de acceso de la Municipalidad o del MOPT, según la jerarquía de la vía de acceso.
c) Demostrar la adecuada integración con la red vial existente y proyectada, mediante análisis de conectividad, jerarquía vial y capacidad operativa.
d) Someter a revisión municipal, a nivel de anteproyecto, la clase de vía a utilizar en cada caso, considerando el relieve, el número de viviendas servidas, la generación de tránsito y la continuidad vial.
Cuando el proyecto tenga acceso únicamente por la calle pública de una urbanización existente, la Municipalidad debe analizar la infraestructura y el derecho de vía de esa urbanización antes de otorgar el visto bueno al nuevo proyecto. Según las dimensiones y la cantidad de lotes resultantes, la Municipalidad puede exigir un mínimo de dos accesos a la urbanización para garantizar un flujo vial continuo.` },
  { id: 'vias-enfrentan-predio', t: 'Vías públicas que enfrentan el predio a urbanizar', x: `La vía pública que enfrenta el predio a urbanizar debe cumplir con el derecho de vía que corresponde a su clasificación, conforme a la Ley N.º 5060 o al artículo {{art:condiciones-diseno-via}} de este reglamento.
Cuando la vía no cumpla ese derecho de vía, el urbanizador debe realizar la ampliación en todo el frente del predio. Las ampliaciones y mejoras corren por cuenta del urbanizador y deben ajustarse a las normas exigidas en la mitad del derecho de vía que enfrentan, lo que incluye media calzada, cordón y caño, acera y franja verde; en el lado opuesto al caño deben ejecutarse las obras necesarias para proteger el pavimento.
Cuando el derecho de vía no pueda completarse del lado opuesto, la Municipalidad puede, mediante acuerdo del Concejo Municipal, exigir la cesión de una franja mayor de terreno para regularizar el ancho de la vía pública.` },
  { id: 'excepciones-derecho-via', t: 'Excepciones en el ancho del derecho de vía', x: `En urbanizaciones ubicadas en áreas que permitan una integración adecuada con el resto de la zona, el INVU y la Municipalidad pueden aceptar derechos de vía distintos a los establecidos en este reglamento, siempre que el diseño geométrico propuesto cumpla con las dimensiones mínimas de acera, carril y ciclovía del artículo {{art:condiciones-diseno-via}} y exista un estudio técnico elaborado por las unidades municipales competentes.` },
  { id: 'vialidad-industrial', t: 'Vialidad en función de los usos industriales', x: `Los usos industriales definidos en la tabla de usos del Reglamento de Zonificación y Forma Urbana deben garantizar accesibilidad adecuada para el tránsito de vehículos de carga y conexión funcional con la red vial nacional.
Las actividades que generen tránsito frecuente de vehículos pesados deben contar con acceso directo desde una ruta nacional, o mediante una vía cantonal cuyas características geométricas y operativas sean compatibles con ese tránsito. La Municipalidad puede requerir estudios de impacto vial cuando la magnitud del proyecto lo amerite, y no autoriza usos industriales cuya operación resulte incompatible con la clasificación funcional y las condiciones de la red vial existente.` },
  { id: 'libre-circulacion', t: 'Libre circulación en las urbanizaciones', x: `Toda urbanización debe brindar libre acceso vehicular y peatonal mediante redes viales públicas. Se aplican las disposiciones de la Ley N.º 8892, Regulación de mecanismos de vigilancia del acceso a barrios residenciales con el fin de garantizar el derecho fundamental a la libertad de tránsito, sus reformas o la normativa que la sustituya.` }
  ]
},
{ t: 'Uso, señalización y conservación de la vía pública',
  arts: [
  { id: 'uso-via-publica', t: 'Uso de la vía pública', x: `Toda ocupación, intervención o instalación en la vía pública requiere autorización previa de la Municipalidad.
a) Superficie: se permite únicamente la instalación de infraestructura vial y peatonal y de equipamiento urbano de carácter público, incluidos alumbrado, semáforos, bancas, jardineras y marquesinas de transporte público. Excepcionalmente pueden autorizarse elementos de uso especial y privativo, tales como buzones, quioscos de prensa o de venta de boletos de transporte público, siempre que formen parte de un programa municipal debidamente regulado.
b) Subsuelo: su uso queda restringido a la instalación de infraestructura urbana, sistemas de transporte colectivo y estacionamientos bajo régimen de concesión.
Corresponde a la Municipalidad otorgar las concesiones y permisos para la ocupación de la vía pública con mobiliario urbano, nomenclatura, obras provisionales, ferias y espectáculos públicos. El uso comercial del espacio público se rige por el Reglamento de Espacio Público y Paisaje.` },
  { id: 'senaletica', t: 'Señalética', x: `Toda infraestructura vial, pública o privada, debe contar con señalización vertical y horizontal que cumpla las siguientes disposiciones:
a) Ajustarse al Manual Centroamericano de Dispositivos Uniformes para el Control del Tránsito y a las disposiciones complementarias del MOPT.
b) Cumplir criterios de visibilidad, uniformidad, durabilidad y accesibilidad.
c) Colocarse en puntos que garanticen la seguridad de todos los actores viales, en especial peatones, personas con movilidad reducida y ciclistas.
d) Reforzarse con dispositivos de advertencia visual o auditiva en zonas escolares, de alto flujo peatonal o con presencia de población vulnerable.
e) Toda señalética u objeto saliente colocado en acera debe situarse a una altura mínima de 2,20 m, no entorpecer la franja caminable y no sobrepasar la distancia transversal del ancho del cordón y caño.
La señalización debe formar parte de los planos constructivos y es requisito para la recepción de las obras. En desarrollos privados o intervenciones que impacten la vía pública, su implementación es exigible como parte de los requisitos técnicos de aprobación y recepción.` },
  { id: 'mantenimiento-vias', t: 'Mantenimiento de vías', x: `La Municipalidad es responsable de garantizar el mantenimiento preventivo, correctivo y rutinario de la red vial cantonal, con el fin de preservar las condiciones de seguridad, accesibilidad y funcionalidad para todos los usuarios del sistema de movilidad.` },
  { id: 'obligaciones-usuarios', t: 'Obligaciones de los usuarios de las vías', x: `Todas las personas usuarias de la infraestructura vial del cantón deben:
a) Respetar las señales de tránsito, los dispositivos de control y las normas de circulación establecidas.
b) Velar por su propia seguridad y la de las demás personas, adoptando una conducta preventiva.
c) Dar prioridad a la circulación de peatones, personas con movilidad reducida y modos de transporte no motorizados.
d) Abstenerse de estacionar u obstaculizar aceras, rampas, pasos peatonales, ciclovías, zonas de carga y descarga, calzadas, bulevares, parques o zonas verdes de forma que se afecte el libre tránsito o la visibilidad.
e) Acatar las instrucciones de las autoridades competentes en situaciones de control, mantenimiento o emergencia vial.
f) Hacer uso responsable de los bienes públicos viales, evitando actos que generen daño o riesgo a terceros.
El incumplimiento de estas obligaciones da lugar a las sanciones administrativas, económicas o penales que corresponda conforme al ordenamiento jurídico vigente.` },
  { id: 'inspectores-transito', t: 'Competencias de los inspectores municipales de tránsito', x: `Las personas inspectoras municipales de tránsito debidamente investidas pueden confeccionar boletas de infracción únicamente en los supuestos que habilita la Ley de Tránsito N.º 9078 y su reglamentación. En accidentes de tránsito, su competencia se limita a custodiar la escena y regular el tránsito mientras se presenta un oficial de la Dirección General de la Policía de Tránsito.` },
  { id: 'educacion-vial', t: 'Educación vial', x: `La Municipalidad debe promover e implementar programas permanentes de educación vial dirigidos a todos los sectores de la población, con el objetivo de fomentar una cultura de movilidad segura, responsable y sostenible.` },
  { id: 'inventario-vial', t: 'Inventario vial', x: `El inventario vial del cantón se define conforme a los registros técnicos de la Municipalidad, integrados en el Sistema de Información Geográfica y en el catastro municipal, y se utiliza como insumo para la planificación, gestión, mantenimiento y mejora de la red vial cantonal. Incluye información georreferenciada sobre el trazado, el derecho de vía, el tipo de superficie, el estado de conservación, la conectividad y el uso predominante de cada tramo.
Su actualización sigue estos pasos:
a) Planificación: la unidad técnica de gestión vial elabora un plan de actualización con cronograma, zonas a inspeccionar y recursos requeridos.
b) Recolección: levantamiento en campo apoyado en sistemas de información geográfica.
c) Procesamiento: georreferenciación de los datos y correspondencia con los registros previos.
d) Validación: revisión por una comisión técnica que valida inconsistencias y emite observaciones.
e) Incorporación: una vez aprobado, el inventario se integra a la base de datos municipal y se remite a la Dirección de Planificación Sectorial del MOPT.
[[Incorporar aquí, como anexo, la tabla de inventario vial del cantón: código, nombre, clasificación, longitud, derecho de vía y estado de cada tramo.]]` }
  ]
},
{ t: 'Espacio para la circulación de peatones',
  x: `Que conforme a la Ley de Movilidad Peatonal N.º 9976 la movilidad peatonal se rige por los principios de movilidad inclusiva, protección a la vida, calidad de vida, pacificación vial, integridad y accesibilidad, y que el espacio peatonal es el primero en la jerarquía de la movilidad y, por lo tanto, el primero en resolverse dentro del derecho de vía.`,
  arts: [
  { id: 'tipos-espacios-peatonales', t: 'Tipos de espacios peatonales', x: `Son espacios diseñados exclusiva o preferentemente para el uso peatonal:
a) Paseo peatonal: eje masivo de peatones cuya función es optimizar el tiempo de recorrido entre puntos específicos de la ciudad y fomentar el intercambio social.
b) Alamedas: vías públicas de movilidad no motorizada que dan acceso a las viviendas.
c) Senderos: pasos para recorridos internos entre espacios urbanos, parques y otros espacios recreativos.
d) Aceras: franja de circulación peatonal contigua a la calzada, integrada al perfil de la vía.` },
  { id: 'diseno-aceras', t: 'Condiciones de diseño de aceras', x: `El diseño del espacio de uso prioritario de los peatones debe cumplir las siguientes condiciones:
a) Ajustarse a la Ley N.º 9976 de Movilidad Peatonal y a la Ley N.º 7600 de Igualdad de Oportunidades para las Personas con Discapacidad.
b) Las aceras de obra nueva deben tener las dimensiones establecidas en el artículo {{art:condiciones-diseno-via}}.
c) Contar con losas podotáctiles a lo largo de su desarrollo.
d) Mantener una pendiente transversal de entre 2 % y 3 %.
e) Ubicar todo elemento urbano —postes, hidrantes, arborización, rótulos y similares— preferentemente en la franja de mobiliario urbano o en la franja verde, manteniendo siempre libre de obstáculos la franja caminable. En vías de uso restringido o secciones sin franja de mobiliario, estos elementos pueden ubicarse sobre la acera siempre que se garantice un ancho libre continuo accesible.
f) Las cajas, registros y medidores situados en la acera deben quedar al nivel final de esta y contar con su tapa; su mantenimiento corresponde a la persona propietaria del predio.
g) Garantizar la conectividad de los espacios peatonales y su integración con las paradas de transporte público.
Cuando el ancho existente del derecho de vía no permita construir la acera conforme a este reglamento, la Municipalidad puede gestionar la adquisición del terreno requerido mediante los procedimientos legales correspondientes, incluida la expropiación. Ante un nuevo permiso de construcción, urbanización o fraccionamiento, la obligación de construir la acera y, de ser necesario, ceder el área, se rige por la normativa urbanística aplicable.` },
  { id: 'materiales-peatonales', t: 'Materiales y texturas', x: `Los espacios peatonales deben construirse con materiales sostenibles y prácticas constructivas que minimicen el impacto ambiental, y con superficies antideslizantes verificadas en condiciones de humedad máxima. Cuando una superficie en buen estado presente riesgo por no ser antideslizante, deben realizarse las mejoras necesarias para hacerla porosa y antideslizante.` },
  { id: 'rampas-acceso-universal', t: 'Rampas para acceso universal', x: `Los espacios públicos, aceras, parques, calles, puentes peatonales y plazas deben disponer de rampas para el acceso universal, que cumplan las siguientes condiciones:
a) Donde exista desnivel entre la vía de circulación peatonal y la senda de cruce de la calzada, debe implementarse infraestructura que garantice un cruce directo y fluido.
b) Gradiente máxima de 10 %.
c) Construirse en los dos sentidos de cada esquina.
d) Contar con barandilla a 90 cm de altura o con poste de seguridad.
e) Ancho mínimo conforme a la Ley N.º 7600.
f) Ubicarse fuera de la sección curva de la intersección, para facilitar el acceso a la acera.` },
  { id: 'cruces-peatonales', t: 'Cruces peatonales', x: `El diseño de los cruces peatonales debe cumplir los siguientes requisitos:
a) Contar con prioridad de paso propiciada por medidas de pacificación vial, como demarcación, señalética y rampa correspondiente.
b) Tener un ancho mínimo equivalente al ancho de la acera.
c) Estar demarcados como paso de cebra, sea que se resuelvan a nivel de acera o a nivel de calzada.
d) Demarcar los vados peatonales en amarillo para visibilidad de los conductores y con líneas blancas el paso del peatón.
e) No colocar vados peatonales en las esquinas, para no generar riesgo de accidente.
f) Presentar superficies accesibles, firmes, antideslizantes y sin piezas sueltas, con adecuada canalización de aguas.
En las vías tipo A y en los bulevares deben construirse rampas conforme a la Ley N.º 7600 y su reglamento. En los cruces con semáforo, la duración de la luz verde debe ser suficiente para que las personas con discapacidad o adultas mayores crucen con seguridad.` },
  { id: 'extension-acera', t: 'Extensión de acera', x: `Se promueve la ampliación de las aceras en las esquinas o cerca de ellas, con el fin de acortar la distancia del cruce peatonal, hacer más prominente el área peatonal, reducir el radio de giro y mantener libre el área necesaria en la intersección para que las personas usuarias anticipen los conflictos con suficiente antelación.
Los espacios residuales que genere esa extensión pueden destinarse a franja de mobiliario urbano, cicloparqueo o estacionamiento paralelo, respetando ese orden de prioridad.` },
  { id: 'alamedas', t: 'Características de las alamedas', x: `Las alamedas existentes deben cumplir las siguientes condiciones:
a) Derecho de vía mínimo de 6 m.
b) Contar con aceras, cordón y caño respectivos.
c) Destinar al menos el 50 % de su superficie a área verde.
d) Contar con una senda para micromovilidad no motorizada.
e) Favorecer la incorporación de mobiliario de estancia.
Queda prohibido cerrar cualquier acceso a una alameda.` },
  { id: 'iluminacion-peatonal', t: 'Iluminación peatonal', x: `La iluminación de los espacios peatonales se rige por lo establecido en el Reglamento de Espacio Público y Paisaje de este plan.` }
  ]
},
{ t: 'Uso y conservación del espacio peatonal',
  arts: [
  { id: 'prohibiciones-peatonales', t: 'Prohibiciones en los espacios peatonales', x: `En los espacios destinados a peatones se prohíbe:
a) Usar la vía pública para aumentar el área utilizable de un predio o de una construcción, en forma aérea o subterránea.
b) Ocupar la vía pública para establecer puestos con fines comerciales de cualquier clase, salvo los permisos regulados en el artículo {{art:permisos-peatonales}}.
c) Colocar postes, cobertizos, quioscos publicitarios u otros elementos que obstaculicen el libre tránsito peatonal.
d) Instalar aparatos y recipientes para desechos sólidos que entorpezcan el tránsito.` },
  { id: 'permisos-peatonales', t: 'Permisos en espacios peatonales', x: `Los permisos sobre espacios peatonales se rigen por las siguientes disposiciones:
a) La ejecución de obras, públicas o privadas, que incluyan el rompimiento de la vía pública requiere permiso municipal, que debe indicar las condiciones bajo las cuales se concede. Finalizadas las obras, la reparación corre a cargo de la persona física o jurídica responsable.
b) Las instalaciones provisionales y el depósito de materiales o escombros en la vía pública requieren el permiso correspondiente.
c) En vías, parques y plazas, la Municipalidad puede otorgar permisos temporales y revocables, mediante acuerdo del Concejo Municipal, para aprovecharlas con determinados fines, incluidos los privados y de lucro. Estas concesiones deben respaldarse en programas integrales de renovación y embellecimiento.
[[Emitir, dentro del plazo del transitorio de este reglamento, la normativa municipal que regule el otorgamiento de los permisos del inciso c).]]` },
  { id: 'limpieza-peatonal', t: 'Limpieza y mantenimiento a cargo de los propietarios', x: `Las personas propietarias o responsables de inmuebles deben mantener limpios y en buen estado los espacios peatonales contiguos a su propiedad, construir y conservar las aceras conforme a la normativa municipal, evitar obstáculos que impidan el libre tránsito, garantizar el adecuado manejo de aguas pluviales y cumplir con el sistema cantonal de gestión de residuos.` },
  { id: 'mantenimiento-peatonal', t: 'Mantenimiento municipal de los espacios peatonales', x: `Toda acera, rampa o cruce peatonal cuyo deterioro supere el cuarenta por ciento (40 %) de la totalidad de su área se considera obra nueva y debe reconstruirse totalmente.` },
  { id: 'obras-nuevas-peatonales', t: 'Disposiciones para las obras nuevas', x: `Toda obra nueva debe entregar los proyectos finales con los diseños de movilidad peatonal internos y externos que resulten necesarios, conforme a este reglamento. La Municipalidad no otorga permisos de construcción a proyectos que omitan esos diseños.` },
  { id: 'inversion-peatonal', t: 'Inversión en el espacio peatonal', x: `La Municipalidad queda facultada para ejecutar directamente la construcción de obra nueva de acera, previa notificación a la persona propietaria, con el fin de garantizar la accesibilidad y la seguridad. El costo efectivo de estas obras se traslada a la persona propietaria o poseedora, y la Municipalidad queda autorizada a establecer mecanismos de facilidades de pago para su cobro.
Conforme a la Ley N.º 9976, la Municipalidad dispone como capital de trabajo para obras de movilidad peatonal del cinco por ciento (5 %) de los recursos provenientes de la Ley N.º 7509, Impuesto sobre Bienes Inmuebles, porcentaje que se reduce de forma escalonada en un uno por ciento (1 %) anual hasta llegar a un mínimo permanente de uno por ciento (1 %); además puede disponer de los fondos del inciso b) del artículo 5 de la Ley N.º 8114 y de la Ley N.º 9329, e incorporarlos en la planificación anual y en el plan quinquenal.` }
  ]
},
{ t: 'Espacio para la circulación de bicicletas',
  x: `Que la Ley de Movilidad y Seguridad Ciclística N.º 9660 y la Guía Técnica de Diseño de Infraestructura Ciclista del Decreto Ejecutivo N.º 42111 establecen los criterios de diseño de la infraestructura ciclista, los cuales este reglamento adopta y adapta a las zonas del transecto del cantón.`,
  arts: [
  { id: 'espacio-bicicletas', t: 'Características del espacio para bicicletas', x: `La Municipalidad desarrollará un proyecto de ciclovías acorde con la capacidad real de soporte de las vías existentes. El espacio para la circulación de bicicletas se resuelve en dos formas:
a) Carril compartido: trazado en recorridos netamente urbanos, ligado a la calzada y al nivel de esta, con señalización horizontal y vertical de uso compartido y prioridad de paso para la bicicleta.
b) Carril segregado: trazado en recorridos suburbanos y sobre rutas nacionales, completamente segregado de la calzada.
La forma exigible en cada zona es la establecida en el artículo {{art:condiciones-diseno-via}} y en la tabla de movilidad activa del artículo {{art:movilidad-activa-zona}}.` },
  { id: 'diseno-ciclovias', t: 'Diseño de las ciclovías', x: `El diseño y la construcción de las ciclovías deben cumplir las siguientes disposiciones, conforme a la Ley N.º 9660 y al Decreto Ejecutivo N.º 42111:
a) Ancho mínimo de 1,40 m en ciclovías unidireccionales y de 2,20 m en bidireccionales.
b) Demarcación de la dirección de circulación mediante flecha.
c) Señalización vertical y horizontal.
d) Separación de la acera peatonal mediante elementos de diseño que garanticen la seguridad de ambos modos.
e) Pavimentación con la mayor regularidad posible; en ningún caso adoquinada.
f) En intersecciones con semáforo, disposición de una caja de seguridad para ciclistas.
g) Cuando se dispongan obstáculos para impedir el acceso de otros vehículos, la distancia libre no puede ser inferior a la anchura mínima de la ciclovía, y esos elementos deben tener un color contrastante y un diseño claramente identificable.` },
  { id: 'condiciones-circulacion-bici', t: 'Condiciones de circulación', x: `En ausencia de ciclovía, debe respetarse un distanciamiento mínimo de 1,5 m entre el vehículo y la persona ciclista, por la derecha del carril.
La velocidad máxima en la franja de ciclovía es de 50 km/h y de 30 km/h en los centros de mayor flujo peatonal. No se permite estacionar vehículos automotores sobre las ciclovías. Los cruces afectados por la presencia de ciclovías deben diseñarse atendiendo las exigencias de la bicicleta.` },
  { id: 'dispositivos-micromovilidad', t: 'Dispositivos de movilidad personal', x: `Se permite la circulación sobre las ciclovías únicamente a vehículos de propulsión humana o con motor de electroasistencia, tales como bicicletas regulares y eléctricas, monopatines eléctricos, scooters, monociclos y patinetas motorizadas. No se permite la circulación de vehículos con motor de combustión interna.
Estos dispositivos deben:
a) Utilizar prioritariamente la infraestructura ciclista o las vías compartidas designadas y, en su defecto, la calzada en zonas de velocidad controlada de 30 km/h o menor, salvo prohibición expresa.
b) No circular sobre aceras, pasos peatonales, parques ni zonas de uso exclusivo peatonal, salvo donde esté expresamente autorizado y señalizado.
c) Respetar la señalización vial y las prioridades establecidas, especialmente la del peatón.
d) Contar con sistemas de freno, elementos reflectivos y, cuando corresponda, luces delanteras y traseras.
e) No exceder los 25 km/h en la vía pública, en el caso de los dispositivos eléctricos.` },
  { id: 'estacionamiento-bicicletas', t: 'Estacionamientos para bicicletas', x: `Los estacionamientos para bicicletas, públicos y privados, deben cumplir los siguientes requisitos:
a) Su dotación mínima se establece conforme a los requerimientos de la normativa urbanística vigente y no está sujeta a restricción por uso del suelo, salvo disposición expresa del Reglamento de Zonificación y Forma Urbana.
b) Contar con dispositivos seguros de anclaje y condiciones adecuadas de accesibilidad.
c) En estacionamientos públicos o de alta afluencia, procurar equipamiento complementario para la persona usuaria, tal como inflador de aire y acceso a agua potable.
d) Cuando operen bajo sistema de cobro, la tarifa para bicicletas no puede superar el cincuenta por ciento (50 %) de la establecida para vehículos motorizados.` },
  { id: 'intervenciones-ciclisticas', t: 'Intervenciones autorizadas y sistemas de préstamo', x: `Quedan autorizadas las intervenciones y actividades orientadas a desarrollar, promover y regular el uso de la bicicleta como medio de transporte, teniendo como prioridad la seguridad integral de la persona ciclista. Entre ellas se contemplan estudios técnicos, ciclovías segregadas y demarcadas, zonas 30, carriles compartidos, pasos peatonales a nivel de acera, cojines reductores de velocidad, desviadores de tránsito, cicloparqueos equipados, centros de alquiler de bicicletas, señalización luminosa especializada e infraestructura para lograr la intermodalidad con el transporte público.
La Municipalidad otorgará los permisos correspondientes para la existencia de sistemas públicos de alquiler de bicicletas. Las tarifas, obligaciones de las personas usuarias y condiciones de mantenimiento de esos sistemas se definen por vía reglamentaria.` }
  ]
},
{ t: 'Espacio para transporte público y de carga',
  arts: [
  { id: 'transporte-publico-zona', t: 'Paradas y cobertura del transporte público', x: `La exigencia de paradas de transporte público y la distancia máxima desde cualquier punto edificable hasta una parada, según la zona del transecto, son las siguientes:
{{tabla:F07|Paradas y distancia máxima a una parada, por zona}}
Los espacios destinados a funciones de transporte se clasifican en espacios de transporte público —estaciones de intercambio, bahías y terminales— y espacios de transporte logístico, y su localización actual y futura se determina en el Reglamento de Zonificación y Forma Urbana.` },
  { id: 'bahias-transporte', t: 'Bahías para transporte público', x: `En urbanizaciones que contemplen la construcción de más de 50 lotes y que enfrenten una vía primaria, debe proveerse un área de estacionamiento para vehículos de transporte público y un sitio adecuado en la acera para la eventual construcción de refugios de espera a cubierto, ampliando el derecho de vía en no menos de 2,50 m a lo largo de una longitud de 14,00 m.` },
  { id: 'estaciones-intercambio', t: 'Estaciones de intercambio', x: `Son las áreas destinadas de forma permanente a facilitar el intercambio de pasajeros entre diversos modos de transporte. Pueden desarrollarse en los sectores urbanos que determinen las unidades municipales competentes, previo análisis técnico.
Su edificabilidad no supera, en metros cuadrados, el equivalente al 100 % de la cobertura del suelo calificado como dotacional de transporte en su clase de intercambiadores. Los proyectos detallados deben incluir los estudios de transporte y tráfico que analicen el impacto de la estación en el sistema de transporte.` },
  { id: 'terminal-transporte', t: 'Terminal de transporte público', x: `La terminal se concibe no solo como sitio de abordaje del transporte público, sino como núcleo incentivador del desarrollo de actividades urbanas en la zona donde se ubica, por lo que su diseño debe buscar la formación de un centro polifuncional de alta densidad, compatible con actividades comerciales y de servicios y con posibilidad de crecimiento futuro.
La terminal debe contar, al menos, con área para estacionamiento y maniobras de las unidades de transporte público según el volumen de servicio esperado; andenes o aceras de abordaje según la cantidad estimada de pasajeros; y área de espera con servicios mínimos de información, servicios sanitarios, bancas y venta de tiquetes.` },
  { id: 'zona-logistica', t: 'Zonas de transporte logístico', x: `El uso dotacional de zona logística de transporte se destina a concentrar y facilitar las labores de fraccionamiento y consolidación de cargas, el estacionamiento y mantenimiento de vehículos pesados y las labores auxiliares de preparación de mercancías.
Su desarrollo se rige por las siguientes condiciones:
a) Requiere la previa redacción del correspondiente proyecto detallado; en tanto este no se desarrolle, solo se autorizan las obras de reparación o adaptación necesarias en las instalaciones y edificios existentes.
b) Los parámetros de cobertura, ocupación y edificabilidad son los establecidos en el Reglamento de Zonificación y Forma Urbana, conforme al artículo 24 de la Ley N.º 4240.
c) Se recomienda reservar para vialidad interna un 35 % de la superficie total.
d) El proyecto de detalle debe incluir los estudios de transporte y tráfico que analicen su impacto en el sistema de transporte, y definir las condiciones específicas de edificación y los usos compatibles, los cuales no pueden contradecir los porcentajes de cobertura ni las demás disposiciones urbanísticas vigentes.
e) Su aprobación requiere la intervención conjunta de la Municipalidad, del MOPT en materia de conexiones viales a la red nacional y del INVU en la evaluación del proyecto.` },
  { id: 'carga-descarga-horarios', t: 'Distribución de carga y descarga', x: `Los horarios de distribución de carga y descarga se establecen según la clase de vía:
|# Horarios de carga y descarga por clase de vía
| Clase de vía | Horario permitido
| Calle local A | [[Fuera de hora pico]]
| Calles locales B y C | [[De 9:00 a 18:00 horas]]
| Bulevares | [[De 9:00 a 18:00 horas]]
| Alamedas y vías de uso restringido | No permitido
Estos horarios son complementarios a las restricciones de circulación del artículo {{art:restricciones-carga}} y pueden ajustarse por la Municipalidad mediante acuerdo motivado cuando las condiciones de tránsito del centro de población lo requieran.` },
  { id: 'restricciones-carga', t: 'Restricciones de circulación de transporte pesado', x: `Los vehículos de transporte pesado se sujetan a las siguientes condiciones:
a) En las calles locales tipo A y en los bulevares se restringe su circulación al peso máximo que defina la Municipalidad mediante estudio técnico, conforme a la capacidad estructural de la vía.
b) En las calles locales tipo B se restringe su circulación dentro de los centros urbanos.
c) En las calles locales tipo C, alamedas y vías de uso restringido se prohíbe la circulación de transporte pesado.
[[Indicar el peso máximo en toneladas admitido en cada clase de vía, según el estudio de capacidad estructural de la red vial cantonal.]]` },
  { id: 'materiales-peligrosos', t: 'Transporte de materiales peligrosos', x: `Los criterios para el diseño de las vías destinadas al transporte de carga de materiales peligrosos son los que establecen la Dirección de Ingeniería de Tránsito del MOPT y el Reglamento para el Transporte Terrestre de Productos Peligrosos, Decreto N.º 24715-S-MINAE-MOPT-MEIC.
Toda obra vial debe ser objeto de evaluación ambiental conforme a la normativa vigente y respetar las regulaciones emanadas de la SETENA como resultado de la viabilidad ambiental de este plan. En los procesos de recuperación del derecho de vía deben tomarse las previsiones ambientales relacionadas con la corta de árboles.` }
  ]
},
{ t: 'Espacio para la circulación de vehículos particulares',
  arts: [
  { id: 'carriles-vehiculares', t: 'Carriles vehiculares y materiales', x: `El ancho de los carriles vehiculares es el establecido en el artículo {{art:condiciones-diseno-via}}. Debe respetarse la prohibición de estacionamiento en las inmediaciones de los hidrantes y a una distancia prudencial de las esquinas, con el fin de garantizar la visibilidad en los cruces y el acceso para la atención de emergencias.
La capa de rodamiento se construye conforme al artículo {{art:tratamiento-superficie}} y a las especificaciones del MOPT o de la Municipalidad, según sus competencias.` },
  { id: 'radios-curvas', t: 'Radios en curvas e intersecciones', x: `Los radios de giro, curvas horizontales, sobreanchos y demás elementos geométricos de las vías nuevas o sujetas a reconstrucción deben diseñarse de acuerdo con la velocidad de diseño, la clasificación funcional de la vía y el vehículo de diseño correspondiente, conforme al Manual de Especificaciones Generales para la Construcción de Carreteras, Caminos y Puentes vigente del MOPT.
Debe considerarse lo dispuesto en el artículo 6 de la Ley N.º 7717 en cuanto a dimensiones y porcentajes de reserva para la circulación de vehículos de mayor tamaño, garantizando su maniobrabilidad dentro del sistema vial.` },
  { id: 'intersecciones', t: 'Intersecciones', x: `En una urbanización, la distancia mínima entre dos intersecciones vehiculares es de 40,00 m, medidos entre las líneas de centro de las calles.
Toda intersección de vías tiene una vía principal; las que empaten con ella deben tener una pendiente máxima del 5 % en una distancia mínima de 15,00 m fuera del derecho de vía de la principal, antes del empate.
Los niveles de calle y de alcantarillado que desemboquen en calles públicas existentes son definidos por la Municipalidad en congruencia con lo existente. Si el empate es con carretera pública existente o proyectada, el urbanizador debe presentar el perfil longitudinal al MOPT para su estudio.
Cuando el derecho de vía lo permita, el inicio de los espacios de estacionamiento público sobre la vía no puede quedar a menos de 100,00 m de una intersección de carreteras ni a menos de 40,00 m en el caso de calles.` },
  { id: 'calles-sin-salida', t: 'Calles sin salida', x: `Las calles sin salida en urbanizaciones deben rematarse con un ensanchamiento que facilite el viraje de los vehículos, mediante rotonda, media rotonda, te o martillo. La unidad técnica de gestión vial puede dictaminar excepciones mediante criterio técnico para casos particulares.` },
  { id: 'rampas-vehiculares', t: 'Rampas de acceso vehicular', x: `Cuando un lote requiera acceso vehicular, el desnivel entre la acera y la calzada debe salvarse con rampas vehiculares que cumplan las siguientes disposiciones:
a) El desarrollo de la rampa abarca desde el inicio del cordón del caño hasta el inicio del espacio de acera, e incluye el ancho de la franja de mobiliario o de la franja verde.
b) Los cortes para construir la entrada de vehículos deben respetar el espacio de acera, cordón de caño o cunetas, y no pueden entorpecer el tránsito peatonal.
c) Los desniveles que se generen en los costados de la rampa deben resolverse con pendientes no mayores al 30 % de la que tiene la acera.
d) Donde el nivel de acera y calzada dificulte el acceso al predio, pueden colocarse rejillas metálicas que no obstruyan la escorrentía, removibles o abatibles para facilitar la limpieza del cordón de caño.
e) Por ningún motivo puede obstruirse o modificarse el sistema de drenaje existente.` },
  { id: 'rectangulo-antibloqueo', t: 'Rectángulo antibloqueo', x: `El rectángulo antibloqueo debe implementarse en intersecciones críticas, zonas de alta congestión vehicular o puntos estratégicos definidos en los planes locales de movilidad, conforme a estudios técnicos de tránsito.
Se prohíbe a las personas conductoras detenerse sobre la zona demarcada como rectángulo antibloqueo, aun cuando la señal de semáforo o la prioridad de paso les sea favorable, si no existe espacio suficiente para cruzar completamente la intersección sin obstruirla.` }
  ]
},
{ t: 'Estacionamiento de vehículos',
  x: `Que el estacionamiento ocupa espacio que compite directamente con los demás modos de desplazamiento, por lo que su cantidad y su ubicación dentro del lote se gradúan según la zona del transecto, reduciéndose en las zonas centrales donde la oferta de transporte público y la movilidad activa son mayores.`,
  arts: [
  { id: 'definicion-estacionamiento', t: 'Definición y régimen del estacionamiento', x: `El espacio de estacionamiento se diferencia según el régimen del suelo: el situado sobre la vía pública y el situado en suelo privado. Sus disposiciones deben cumplir lo establecido en el Reglamento de Construcciones del INVU y ubicarse donde este plan lo permita.
Los estacionamientos públicos son los establecimientos en propiedad privada que ofrecen servicio de aparcamiento a todo público como actividad lucrativa y requieren patente municipal para funcionar. Los estacionamientos privados son los espacios en propiedad privada que forman parte del funcionamiento de un establecimiento comercial, de servicios, industrial o institucional, cuyo servicio es complementario a la actividad principal y no genera actividad lucrativa, por lo que no requieren patente.` },
  { id: 'numero-espacios', t: 'Número de espacios de estacionamiento por zona', x: `La cantidad mínima o máxima de espacios de estacionamiento exigible y su ubicación dentro del lote, según la zona del transecto, son las siguientes:
{{tabla:E06|Estacionamiento exigible por zona}}
El número de espacios para automóviles que no resulte de esta tabla se determina conforme al Reglamento de Construcciones del INVU. Las condiciones de estacionamiento propias de cada zona se rigen además por el Reglamento de Zonificación y Forma Urbana.` },
  { id: 'estacionamiento-via-publica', t: 'Estacionamiento en la vía pública', x: `Son las plazas de estacionamiento situadas sobre la vía pública, libres o sujetas a condiciones de pago mediante parquímetros. Su implementación está sujeta a diseño previo y se supedita a la clase de vía:
a) En vías tipo A se permite el estacionamiento lateral solo cuando existe más de un carril por sentido de circulación.
b) En vías tipo B y C se permite solo cuando la vía tiene un único sentido de circulación.
c) En bulevares, alamedas y vías de uso restringido no se permite.
[[Si el cantón cuenta con sistema de parquímetros, remitir aquí al reglamento municipal que regula su administración y operación.]]` },
  { id: 'prohibicion-estacionamiento', t: 'Prohibición de estacionamiento en la vía pública', x: `Se prohíbe el estacionamiento:
a) En paradas de autobús y de taxi.
b) Sobre tapas de alcantarilla, registros y servicios.
c) A menos de 10 m de un cruce peatonal y a menos de 3 m de pasos peatonales en el centro de la calle, como vados o pasarelas a nivel.
d) En zonas o calles peatonales y en bulevares.
e) En curvas, cerca de puentes o en sitios peligrosos para las personas usuarias.
f) Sobre aceras, ciclovías y franjas verdes.` },
  { id: 'estacionamiento-motocicletas', t: 'Estacionamiento para bicimotos y motocicletas', x: `En las áreas sobre la vía pública utilizadas para el estacionamiento de vehículos dentro de las zonas urbanas, debe reservarse al menos un diez por ciento (10 %) para uso exclusivo de bicimotos y motocicletas, debidamente señalizado.` },
  { id: 'dimensiones-estacionamiento', t: 'Dimensiones del espacio de estacionamiento', x: `Los estacionamientos en suelo privado pueden construirse en superficie, en el subsuelo y en altura. Se entiende por sitio de aparcamiento una porción de suelo de fácil acceso con las siguientes dimensiones mínimas:
|# Dimensiones mínimas según el tipo de vehículo
| Tipo de vehículo o usuario | Largo | Ancho
| Vehículos de dos ruedas | 2,50 m | 1,50 m
| Automóviles | 5,50 m | 2,60 m
| Plaza para persona con discapacidad | 5,50 m | 3,30 m
| Vehículos industriales ligeros | 5,70 m | 2,50 m
| Vehículos industriales grandes | 12,00 m | 3,50 m
Las anchuras deben incrementarse en 25 cm por cada lado que linde con una pared. La pendiente máxima de la plaza es del 15 %. Para el cumplimiento de las medidas de evacuación y de protección contra incendios se aplica la reglamentación nacional vigente.` },
  { id: 'ubicacion-estacionamiento', t: 'Ubicación del estacionamiento en suelo privado', x: `Los tipos posibles de ubicación del estacionamiento en suelo privado son los siguientes, y la zona determina cuáles se admiten conforme al artículo {{art:numero-espacios}}:
|# Tipos de ubicación del estacionamiento en suelo privado
| Ubicación | Descripción
| Subterráneo | Bajo el nivel del suelo; optimiza el uso del espacio urbano y reduce el impacto visual.
| Fuera del lote | En otra propiedad destinada a ese uso, cuando la zona lo permita.
| Posterior dentro del edificio | En la parte trasera del edificio, dentro de su estructura o espacio cerrado.
| Posterior en superficie | En el patio trasero, a nivel del suelo y sin cubierta.
| Frontal en superficie | En la parte delantera de la propiedad, a nivel del suelo, junto a la vía pública.
El estacionamiento frontal en superficie es el que mayor impacto genera sobre el espacio peatonal, por lo que su admisión se restringe progresivamente en las zonas centrales del transecto.` },
  { id: 'diseno-estacionamientos', t: 'Condiciones de diseño de los estacionamientos', x: `Los estacionamientos deben cumplir las siguientes condiciones:
a) No se permiten accesos a menos de 8 m de la esquina más cercana.
b) En los estacionamientos frontales en superficie, donde la zona los permita, puede usarse como máximo dos tercios del frente del lote, manteniendo el resto como zona verde; el retiro de la línea de construcción con ese objetivo no puede ser menor a 6 m de la línea de propiedad, y el acceso debe resolverse mediante una única rampa sobre la acera con un ancho máximo de 5 m.
c) Debe marcarse claramente la separación entre los espacios de estacionamiento y la acera, con una línea blanca pintada en el pavimento.
d) Deben contar con entrada y salida diferenciadas y rotuladas.
e) La persona propietaria debe asegurar el estacionamiento de los vehículos dentro de los límites de su predio, sin obstaculizar el paso peatonal por la acera. Cuando no pueda hacerlo por falta de espacio, debe abstenerse de modificar el cordón de caño y la acera para construir rampas de acceso.
f) El cambio de jardín a estacionamiento, o cualquier remodelación con ese fin, requiere permiso municipal de construcción.` },
  { id: 'implantacion-estacionamientos', t: 'Implantación de nuevos estacionamientos', x: `Los proyectos de nuevas zonas de estacionamiento que superen los 3.000 m² de lote, o una capacidad mayor a 200 sitios, deben buscar soluciones de desarrollo que usen el espacio de forma más intensiva, tales como aparcamientos subterráneos o en altura.
Pueden construirse estacionamientos en el subsuelo siempre que el uso sea compatible con la zonificación establecida; en las zonas donde la normativa específica lo prohíba, no se permite su construcción.
Todo proyecto de nuevo aparcamiento debe presentar, además de los requisitos ordinarios, un estudio de viabilidad que justifique su contribución a la mejora de la movilidad general y un informe ambiental que justifique el proyecto y demuestre el mantenimiento o la mejora de los recorridos peatonales y ciclistas, su continuidad y su comodidad.` },
  { id: 'carga-descarga-privada', t: 'Estacionamiento para carga y descarga', x: `El diseño y la disposición del estacionamiento de carga y descarga deben cumplir las siguientes condiciones:
a) La habilitación de zonas de carga y descarga está ligada a las condiciones establecidas para cada uso en la tabla de usos del Reglamento de Zonificación y Forma Urbana.
b) Deben ubicarse de forma que no afecten el tránsito ni la movilidad peatonal o ciclística, previo estudio técnico que valore sus impactos.
c) Los espacios de uso exclusivo de carga y descarga se disponen a razón de uno por cada 150 m² construidos, con dimensiones de 3,00 m por 15,00 m.
d) Las plazas de carga y descarga se localizan en los espacios libres interiores de la parcela. Solo se permite su localización en el interior de la edificación cuando se garantice un espacio exclusivo delimitado físicamente para ese uso.` },
  { id: 'recarga-electrica', t: 'Puntos de recarga para vehículos eléctricos', x: `La instalación de puntos de recarga para vehículos eléctricos se permite en todo el cantón, siempre que cumpla con la normativa nacional vigente, en particular con el Reglamento de Fraccionamientos y Urbanizaciones, Decreto Ejecutivo N.º 40137 y sus reformas, y con la normativa técnica que regule la infraestructura eléctrica, la seguridad y la accesibilidad.` }
  ]
},
{ t: 'Obras en el espacio público vial y apertura de calles',
  x: `Que la vía pública es soporte de redes de servicios y de mobiliario urbano, y que la intervención no regulada de esos elementos deteriora la superficie de circulación y compromete la accesibilidad, por lo que toda obra sobre ella requiere autorización y restitución a cargo de quien la ejecuta.`,
  arts: [
  { id: 'bolardos', t: 'Postes de seguridad', x: `Los criterios para la instalación de postes de seguridad son los siguientes:
a) Su diámetro o grosor no puede ser mayor de 12 cm, y su altura desde la acera no inferior a 0,90 m ni mayor a 1,20 m.
b) Deben instalarse con una separación mínima de 1,20 m entre ellos.
c) Sus materiales pueden ser acero, concreto o similar; en esquinas, el espacio mínimo de paso libre sobre la acera no puede ser inferior a 1,50 m, y la distancia de los postes al cordón de caño es de 10 cm.
d) No se permite el uso de cadenas u otros cerramientos entre los postes.
e) Todos los costos de instalación y mantenimiento corren por cuenta de quien los solicita.
La Municipalidad puede colocar este tipo de postes en las aceras para evitar que los vehículos se estacionen sobre ellas, previa evaluación técnica.` },
  { id: 'cajas-pozos', t: 'Cajas y pozos de registro', x: `Los elementos de conexión a las redes de servicios públicos ubicados en el espacio público deben cumplir los siguientes lineamientos:
a) Nivelación: por todos sus lados deben quedar al mismo nivel de la superficie final de rodamiento o circulación.
b) Material: la tapa debe ser de material antideslizante y soportar las cargas sin producir vibraciones ni hundimientos.
c) Junta: la junta de construcción entre la tapa y la superficie de acera o calzada debe ser mínima.` },
  { id: 'rotura-superficies', t: 'Rotura de superficies de rodamiento', x: `La rotura de la superficie de rodamiento de la vía pública local para la ejecución de obras públicas o privadas requiere licencia municipal, que fija en cada caso las condiciones bajo las cuales se concede. Quien la solicita queda obligado a ejecutar la reparación correspondiente a la mayor brevedad y, como garantía, debe depositar previamente el valor de esa reparación.` },
  { id: 'autorizaciones-obras-vias', t: 'Autorizaciones de obras en la vía pública', x: `Para colocar estructuras de cualquier tipo, depositar materiales de construcción o escombros, o hacer instalaciones de carácter provisional en las vías públicas de administración municipal, es obligatorio obtener autorización de la Municipalidad. En vías nacionales, esa aprobación requiere el visto bueno previo del MOPT.
Para eventos deportivos, recreativos o culturales en vías públicas se aplica el Reglamento para el Cierre y Utilización de las Vías Públicas Terrestres, Decreto N.º 40864 del MOPT.
De no cumplirse estas disposiciones, la Municipalidad procede a la clausura de la obra y a la eliminación del obstáculo, cargando los costos a la cuenta de la persona propietaria.` },
  { id: 'arborizacion-vial', t: 'Arborización de la vía pública', x: `La arborización de la vía pública debe acatar el plan de arborización municipal vigente y las disposiciones del Reglamento de Espacio Público y Paisaje.
Bajo el tendido eléctrico y de telecomunicaciones rigen las siguientes restricciones de especie y distancia:
{{tabla:F11|Arbolado bajo tendido aéreo, por zona}}
Las redes de telecomunicaciones instaladas en el espacio público deben ajustarse a la normativa nacional vigente.` },
  { id: 'apertura-calles', t: 'Apertura de calles públicas', x: `El derecho de vía de una calle nueva es evaluado caso por caso por la unidad técnica de gestión vial y por la dependencia municipal de planificación urbana en la fase de anteproyecto, con el objetivo de asegurar la coherencia del trazado y la continuidad de la red existente.
En los casos de ampliación vial se procede a la expropiación de terrenos cuando sea necesario; sin embargo, en los supuestos del artículo 40 de la Ley N.º 4240 y del Reglamento de Fraccionamiento y Urbanizaciones, la ampliación debe ser cedida por la persona desarrolladora como parte del proceso de urbanización o segregación.
Todos los procesos de aceptación, rechazo o condicionamiento de proyectos viales, desde su diseño hasta su mantenimiento, deben estar respaldados por informes técnicos. En la aplicación de este reglamento se respetan las disposiciones de vialidad otorgadas por el INVU y por la Municipalidad en los proyectos de urbanización formalmente aprobados antes de su vigencia.` },
  { id: 'declaratoria-calle', t: 'Declaratoria e inclusión en el inventario vial', x: `Cuando exista interés en gestionar la declaratoria e inclusión de una nueva vía en el inventario vial, debe seguirse el siguiente procedimiento:
a) Presentar solicitud escrita ante la Alcaldía, por parte de asociaciones de desarrollo, instituciones estatales, un grupo de vecinos o la unidad técnica de gestión vial, para que se gestione ante el Concejo Municipal la ratificación de la calle pública. La solicitud debe indicar las calidades de la persona solicitante, la dirección exacta de la calle a recibir, su ubicación en la hoja cartográfica, los planos de referencia y el estudio de registro de la propiedad.
b) Realizar inspección en el sitio por parte de la unidad técnica de gestión vial, que emite informe técnico con recomendaciones al Concejo Municipal y a las personas interesadas.
c) Cuando se requiera ampliar el derecho de vía existente, presentar croquis para visto bueno, levantar el plano de catastro —costeado por las personas interesadas— indicando las fincas a modificar para la donación de la franja que pasará a ser calle pública, y reubicar las cercas conforme al ancho mínimo del plano, lo que se verifica mediante inspección.
d) Otorgar la escritura pública correspondiente, costeada por las personas interesadas, dentro del plazo de caducidad de un año del plano catastrado.
e) Llenar las boletas del inventario vial y remitirlas a la Dirección de Planificación Sectorial del MOPT.
El Concejo Municipal debe resolver dentro de los 30 días hábiles siguientes a la recepción de la solicitud completa, con las debidas recomendaciones. Este procedimiento se aplica conforme al Protocolo de Declaratoria de Calles Públicas en la Red Vial Cantonal del MOPT. La recepción de calles por medio de urbanización se rige por el Reglamento de Fraccionamiento y Urbanizaciones.` },
  { id: 'requisitos-recepcion-vias', t: 'Requisitos de las vías para ser recibidas como públicas', x: `La calle que se pretenda entregar al dominio público debe contar con declaratoria de interés municipal del Concejo Municipal, considerando la utilidad que le hayan dado los vecinos de la comunidad, y cumplir lo indicado en el Decreto N.º 40137-MOPT.
Toda solicitud de apertura de vía debe respetar la normativa ambiental emanada de la SETENA en la viabilidad ambiental de este plan, realizar las consultas correspondientes ante esa Secretaría y atender las restricciones existentes en materia de riesgo y de zonas de protección. No pueden recibirse vías que no cumplan los criterios mínimos establecidos por la unidad técnica de gestión vial.
Excepcionalmente puede asignarse código a un camino para su inclusión en el inventario vial cuando:
a) Exista un caserío consolidado con todos los servicios públicos cuyo derecho de vía sea inferior a 8,50 m pero no menor a 7,00 m, con una longitud de 500 m, y no sea posible ampliarlo por el área de los lotes existentes.
b) Se trate de caminos en desuso que las unidades competentes consideren de interés por su valor estratégico en términos de interconectividad, turismo, comercio o actividades agrícolas.` },
  { id: 'requisitos-tecnicos-calles', t: 'Requisitos técnicos de diseño y drenaje', x: `Las vías que se incorporen al inventario vial deben cumplir los siguientes requisitos técnicos:
a) Derecho de vía y ancho de calzada correspondientes a la categoría de la vía, conforme al artículo {{art:condiciones-diseno-via}}.
b) Radio mínimo de curvatura de 10 m.
c) Remate con rotonda o martillo cuando la calle no se comunique con otra, con las medidas que establezca la unidad técnica de gestión vial.
d) Bombeo del 6 % hacia ambos lados a partir del centro del camino en tramos rectos, y 6 % de sobreelevación en curvas.
e) Cunetas con área mínima de sección transversal de 0,30 m² y tirante mínimo de 0,50 m respecto del nivel de rasante existente; cuando las pendientes superen el 10 %, deben revestirse y contar con quiebragradientes. Las contracunetas, cuando se requieran, deben tener un área mínima de sección transversal de 0,135 m².
f) Pasos de alcantarilla con diámetro nominal mínimo de 0,61 m, gradiente longitudinal máxima del 5 %, estructuras de entrada y salida con cabezales, delantales y aletones, relleno compactado y espesor mínimo de relleno sobre la corona del tubo de 0,60 m. Los tubos deben cumplir la norma oficial de tubo de concreto reforzado vigente.
g) En calles con superficie de ruedo de material granular, estructura constituida por subbase y base con un espesor mínimo de 15 cm cada una, definido según el caso en consulta con la unidad técnica de gestión vial, conforme a las Especificaciones Generales para la Construcción de Caminos, Carreteras y Puentes vigentes.
h) Los vados húmedos, cuando se requieran, se definen según los criterios del profesional responsable, considerando las condiciones topográficas, hidráulicas, litológicas, de arrastre de sedimento y de tráfico vehicular.` }
  ]
},
{ t: 'Propuesta de movilidad y disposiciones finales',
  arts: [
  { id: 'plan-cantonal-movilidad', t: 'Plan cantonal de movilidad', x: `Con fundamento en la Ley N.º 9660, la Municipalidad puede elaborar, actualizar y ejecutar un plan cantonal de movilidad integrada y seguridad ciclística, en el cual se establece el orden de priorización de las intervenciones a realizar.
Ese plan debe contemplar, al menos una vez al año, un proceso participativo en el que se discuta y construya de manera conjunta con la ciudadanía y los actores relevantes la lista de posibles intervenciones a incorporar.
La Municipalidad aplica asimismo lo dispuesto en el artículo 7 de la Ley N.º 9976, Ley de Movilidad Peatonal, integrando sus obligaciones en los instrumentos de planificación y gestión municipal correspondientes.` },
  { id: 'proyectos-propuestos', t: 'Proyectos propuestos de vialidad y movilidad', x: `Con el objetivo de completar la red vial y de movilidad del cantón, mejorar la redundancia vial y la accesibilidad intercantonal, y fomentar el transporte público, la bicicleta y la peatonización, este plan propone un conjunto de proyectos categorizados según la jerarquía de la movilidad: circulación de peatones, circulación de bicicletas, circulación de transporte público y circulación de vehículos y mercancías.
Estos proyectos deben ser incorporados por la unidad técnica de gestión vial en el plan quinquenal de conservación y desarrollo vial.
[[Incorporar aquí, como anexo, la tabla de proyectos propuestos del cantón, agrupada por categoría de movilidad, con el nombre, la extensión en kilómetros y la descripción de cada propuesta, así como el mapa de vialidad y movilidad propuesta.]]` },
  { id: 'estado-vias', t: 'Estado de las vías', x: `La unidad técnica de gestión vial debe contar con un diagnóstico actualizado del estado de la infraestructura vial del cantón, con el objetivo de identificar y atender oportunamente las deficiencias que presente.` },
  { id: 'sanciones-viales', t: 'Sanciones', x: `Por cualquier alteración o modificación de las aceras o vías peatonales en cuanto a geometría, anchos, niveles, acabados y materiales, sin previa autorización municipal, se impone a quien realice la alteración una sanción equivalente a medio salario base mensual del Auxiliar Administrativo 1 definido en el artículo 2 de la Ley N.º 7337.
Quien no cumpla con la obligación de mantener el estacionamiento dentro de los límites de su predio queda sujeto a la multa que establece el artículo 76 del Código Municipal.` },
  { id: 'recursos-viales', t: 'Recursos administrativos', x: `Cuando la persona administrada no esté de acuerdo con lo señalado en las disposiciones sancionatorias de este reglamento, puede presentar recurso de revocatoria ante el órgano que lo dictó y de apelación ante la Alcaldía Municipal.` },
  { id: 'vigencia-06', t: 'Vigencia y derogatoria', x: `Para las normas de diseño, constructivas y demás disposiciones asociadas que no se encuentren en este reglamento, la Municipalidad recurre supletoriamente a las normas que el INVU y el MOPT hayan establecido al respecto.
El presente reglamento rige a partir de su publicación en el Diario Oficial La Gaceta, conforme al artículo 17 de la Ley de Planificación Urbana N.º 4240, y deroga las anteriores disposiciones reglamentarias municipales en materia de vialidad en todo lo que se le opongan.
[[Incorporar los transitorios que requiera el cantón, indicando el plazo para emitir la normativa municipal de permisos en espacios peatonales y el tratamiento de los sistemas de parquímetros existentes.]]` }
  ]
}
]
};

/* 07 Espacio Público y Paisaje.
   Reúne tres materias que suelen ir sueltas: el espacio público como dotación (cuánto le
   toca a cada habitante y cómo se conecta en red), su uso y conservación cotidiana (parques,
   permisos, arbolado), y la lectura del territorio desde el paisaje y el patrimonio. Las
   perillas propias son I01 (m² por habitante), I04 (infraestructura verde), I03 (arbolado
   urbano), I06 (uso comercial del espacio público), H06 (paisaje) y H07 (patrimonio). Las
   disposiciones de acera, bolardos, rampas y rotura de pavimento NO se repiten acá: son del
   Reglamento de Vialidad y Movilidad, y este reglamento remite a él. El inventario de
   espacios públicos, de hitos paisajísticos y de bienes patrimoniales es propio de cada
   cantón y queda como [[ ]]. */
window.REG_BASE['07'] = {
id: '07',
t: 'Reglamento de Espacio Público y Paisaje',
fuente: 'El inventario de parques y espacios públicos, el catálogo de especies para arborización, los hitos paisajísticos y la lista de bienes patrimoniales son propios de cada cantón y deben incorporarse como anexo.',
caps: [
{ t: 'Disposiciones generales',
  x: `Que el artículo 50 de la Constitución Política reconoce el derecho de toda persona a un ambiente sano y ecológicamente equilibrado, y que el espacio público es el soporte físico donde ese derecho se ejerce de forma colectiva.
Que los parques, jardines, paseos y demás espacios públicos a que se refiere el artículo 16 de la Ley de Planificación Urbana N.º 4240 son bienes de dominio público, de libre acceso para la población, y deben conservarse conforme a su destino.
Que el espacio público no es únicamente el remanente que queda entre las edificaciones: es una dotación que debe medirse, planificarse y conectarse en red, de modo que cada habitante del cantón de {{canton}} tenga acceso real a áreas verdes y de encuentro a una distancia caminable.
Que el paisaje y el patrimonio cultural son componentes del ordenamiento territorial que condicionan la forma de las edificaciones y del espacio público, y que su protección requiere identificar previamente qué cuencas visuales, hitos y bienes se busca proteger.
Que la conservación efectiva de estos bienes depende tanto de la actuación municipal como de la corresponsabilidad de las personas usuarias, por lo que este reglamento regula ambas.`,
  arts: [
  { id: 'objeto-espacio-publico', t: 'Objeto y ámbito de aplicación', x: `El presente reglamento tiene por objeto regular la dotación, el diseño, el uso, el mantenimiento, la conservación y el aprovechamiento responsable de los parques y demás espacios públicos del cantón de {{canton}}, incluidos su infraestructura, equipamiento urbano, arbolado, flora y fauna, así como la protección del paisaje y del patrimonio cultural y arqueológico.
Su ámbito comprende todos los espacios públicos ubicados dentro del cantón que sean propiedad de la Municipalidad, sea registralmente o por el principio de inmatriculación, y aquellos destinados al uso público.
Procura, además, fomentar la corresponsabilidad y la participación de la ciudadanía en la protección, vigilancia y adecuada utilización de estos espacios, promoviendo el sentido de apropiación y pertenencia comunitaria.` },
  { id: 'derechos-deberes-usuarias', t: 'Derechos y deberes de las personas usuarias', x: `Las personas usuarias tienen derecho al uso y disfrute de los parques y espacios públicos de acuerdo con su naturaleza, respetando el destino para el que fueron designados.
Deben cumplir las disposiciones de este reglamento y las que figuren en sitio mediante rótulos y señales sobre usos y prohibiciones, así como acatar las indicaciones del personal municipal competente y de la Fuerza Pública, quienes deben estar debidamente identificados.
Toda persona es responsable de la vigilancia, la seguridad y el buen uso de estas instalaciones.` },
  { id: 'deberes-municipalidad-ep', t: 'Deberes de la Municipalidad', x: `La Municipalidad debe procurar la seguridad, el buen uso, el mantenimiento y la protección adecuada de los parques y demás espacios públicos, mediante la realización de las obras, labores y actividades necesarias, incluida la gestión ante el ente responsable del alumbrado público para su iluminación.
Se exceptúan los espacios públicos originados en fraccionamientos o urbanizaciones, en cuyo caso corresponde a la persona fraccionadora o urbanizadora entregarlos a la Municipalidad con ese servicio ya instalado.` },
  { id: 'responsabilidad-danos-ep', t: 'Responsabilidad por uso inadecuado', x: `Quien cause daños de cualquier tipo a la flora, la fauna, el mobiliario urbano, la infraestructura o cualquier otro elemento existente en los espacios públicos queda obligado a su reparación, de manera que los elementos dañados se devuelvan a su estado original o a mejor condición, o bien al pago de la indemnización económica correspondiente según los precios de mercado vigentes y el criterio técnico del área municipal responsable.
Lo anterior es independiente de las demás sanciones aplicables y de la responsabilidad civil y penal que corresponda.` },
  { id: 'autoridad-responsable-ep', t: 'Autoridad responsable y acciones de control', x: `La fiscalización del cumplimiento de este reglamento corresponde a la Policía Municipal y a la Fuerza Pública, en el ámbito de sus respectivas competencias, quienes elaboran los informes sobre los incumplimientos detectados y los remiten a la Alcaldía Municipal para el trámite respectivo.
El personal de vigilancia de los parques y espacios públicos, o el que la Municipalidad designe para tales fines, cuenta con el respaldo de la Policía Municipal y puede levantar los informes correspondientes. Se requiere la intervención de la Policía Municipal o de la Fuerza Pública para retirar del espacio público a las personas que, con sus actos u omisiones, violenten el orden público, limiten el acceso inclusivo a estas áreas o incumplan las disposiciones de este reglamento.` }
  ]
},
{ t: 'Dotación y red de espacio público',
  x: `Que la cantidad de espacio público por habitante es un indicador de calidad urbana que debe fijarse por zona y verificarse en cada proyecto, y que su distribución importa tanto como su cantidad: un solo parque grande no sustituye una red de espacios accesibles a pie desde toda el área urbana.`,
  arts: [
  { id: 'estandar-espacio-publico', t: 'Estándar de espacio público por habitante', x: `La dotación mínima de área verde y espacio público por habitante exigible en cada zona es la siguiente:
{{tabla:I01|Espacio público por habitante, por zona}}
Este estándar se verifica en los procesos de urbanización y de planificación de detalle, y orienta la priorización de la inversión municipal en adquisición, habilitación y mejora de espacios públicos. La cesión de áreas públicas que corresponde a cada proyecto se rige por el Reglamento de Fraccionamiento y Urbanizaciones.
[[Incorporar aquí, como anexo, el inventario de parques y espacios públicos del cantón, con su ubicación, distrito, área, tipo y estado, y el cálculo del déficit o superávit por distrito respecto del estándar de esta tabla.]]` },
  { id: 'infraestructura-verde', t: 'Infraestructura verde urbana', x: `La infraestructura verde urbana es la red interconectada de espacios verdes y azules, públicos y privados, que presta servicios ecosistémicos dentro del área urbana: regulación del escurrimiento pluvial, mitigación de la isla de calor, conectividad para la fauna urbana y espacio de recreación.
El porcentaje del área de cada zona que debe integrarse a esa red y su representación cartográfica son los siguientes:
{{tabla:I04|Infraestructura verde urbana, por zona}}
Los corredores de esta red se apoyan en las áreas de protección de cauces y nacientes, en las franjas verdes de la vialidad y en las áreas de cesión de los proyectos, de modo que formen trazados continuos y no fragmentos aislados.
[[Incorporar aquí, como anexo, el mapa de la red de infraestructura verde del cantón, identificando corredores existentes, corredores propuestos y los puntos donde la red se interrumpe.]]` },
  { id: 'tipos-espacio-publico', t: 'Tipos de espacio público', x: `Para efectos de este reglamento, el espacio público del cantón comprende:
a) Parques municipales e infantiles, plazas y áreas verdes de uso público.
b) Canchas e instalaciones deportivas de uso público al aire libre.
c) Paseos, bulevares, alamedas, aceras y franjas verdes integradas al perfil de la vía.
d) Áreas de protección de cauces y nacientes en suelo de dominio público.
e) Terrenos municipales destinados a equipamiento o a futura habilitación como espacio público.
La identificación de cada uno de estos bienes se realiza en el Mapa Oficial, conforme a su propio reglamento.` }
  ]
},
{ t: 'Uso y aprovechamiento del espacio público',
  arts: [
  { id: 'uso-espacio-publico-actividades', t: 'Uso del espacio público para actividades', x: `La Municipalidad determina, respetando el ancho mínimo de circulación peatonal y vehicular establecido en el Reglamento de Vialidad y Movilidad, el permiso de uso del espacio público para actividades urbanas tales como ferias, conciertos, ferias del libro e intervenciones de urbanismo táctico.` },
  { id: 'horarios-uso', t: 'Horarios de uso', x: `La definición del horario de uso de los parques corresponde a la dependencia municipal competente en materia de parques y ornato.
[[Fijar aquí el horario de apertura y cierre de los parques municipales infantiles, y el criterio para valorar el horario de los demás parques según su uso y según los convenios que suscriba la Municipalidad.]]` },
  { id: 'administracion-espacios', t: 'Administración de espacios públicos', x: `Previo aval de la Alcaldía Municipal y mediante convenio aprobado por el Concejo Municipal, la administración de un espacio público puede estar a cargo de organizaciones legalmente constituidas —asociaciones, fundaciones, asociaciones de desarrollo comunal o integral— o de personas físicas mayores de edad, comités de seguridad ciudadana de barrios organizados, juntas o grupos de vecinos próximos al espacio.
Quien asuma esa administración no puede variar el horario ni la disposición de uso del espacio, salvo autorización expresa de la dependencia municipal competente.` },
  { id: 'huertos-comunitarios', t: 'Huertos comunitarios', x: `Se permiten huertos comunitarios en las áreas dispuestas para ese fin. Las autorizaciones se otorgan a grupos o asociaciones de carácter comunitario legalmente organizadas, mediante convenio con la Municipalidad y previo criterio técnico de la unidad municipal competente. Su administración y mantenimiento quedan a cargo de la organización autorizada.` },
  { id: 'actividades-no-permitidas', t: 'Actividades no permitidas', x: `Por su condición de bienes de dominio y uso público, estos espacios no pueden ser objeto de usos privativos cuya finalidad, contenido o características constituyan detrimento de su naturaleza y destino. En consecuencia, no se permite:
a) La instalación permanente o prolongada de cualquier clase de industria, comercio, restaurante o puesto de venta en parques y espacios públicos, salvo lo autorizado conforme al artículo {{art:uso-comercial-ep}}.
b) Acampar, instalar tiendas de campaña, ingresar o permanecer con vehículos, salvo en los lugares habilitados para ello.
c) Lavar vehículos, lavar o tender ropa, o utilizar el agua de las bocas de riego para fines distintos de aquellos a los que fue destinada.
d) La ingesta, el expendio y la venta de bebidas alcohólicas y de drogas de uso no autorizado.
e) Las actividades de carácter lucrativo de interés privado que no cuenten con autorización municipal.
f) Los actos que atenten contra la moral y las buenas costumbres.
Las actividades y espectáculos públicos y el uso de atracciones mecánicas requieren aprobación expresa del Concejo Municipal, previa recomendación de las dependencias municipales competentes en materia de parques y de patentes.` },
  { id: 'autorizacion-uso', t: 'Autorización del uso de las instalaciones', x: `Toda actividad de carácter público, de interés general, filantrópico, benéfico o de interés comunal comprobado requiere autorización del Concejo Municipal, previa gestión de las dependencias municipales de patentes y de planificación urbana. La solicitud debe presentarse mediante el formulario correspondiente, con la antelación que fije la Municipalidad, e indicar:
a) Nombre y calidades de la persona solicitante; tratándose de persona jurídica, la persona física responsable, su número de cédula y la certificación de cédula jurídica.
b) Descripción de la actividad.
c) Fecha y duración.
d) Croquis con la distribución de las actividades, respetando en todo momento las zonas enzacatadas.
e) Número estimado de personas participantes.
Para actividades y espectáculos públicos, atracciones mecánicas, conciertos, ferias, turnos, topes y demás actividades lucrativas se exige, además: el plan de manejo de residuos sólidos y de limpieza diaria y de cierre del evento; la disposición de aguas residuales y de las redes mecánica y eléctrica; las pólizas de responsabilidad civil y daños a terceros a nombre de la Municipalidad; y la licencia municipal cuando corresponda.
[[Fijar los plazos mínimos de anticipación con que debe presentarse cada tipo de solicitud.]]` },
  { id: 'uso-comercial-ep', t: 'Uso comercial del espacio público', x: `Las categorías de comercio al aire libre admisibles en aceras, plazas y bulevares, la proporción del espacio que pueden ocupar y el ancho libre que debe quedar para la circulación peatonal son los siguientes:
{{tabla:I06|Uso comercial del espacio público, por zona}}
En las vías, parques y plazas, la Municipalidad puede otorgar permisos temporales y revocables, mediante acuerdo del Concejo Municipal, para aprovecharlos con determinados fines, incluidos los privados y de lucro, tales como cafeterías, floristerías, casetas, servicios bancarios y servicios sanitarios. Estas concesiones deben respaldarse en programas integrales de renovación y embellecimiento del espacio público, y en ningún caso pueden reducir el ancho libre de circulación por debajo del que fija esta tabla.` },
  { id: 'canon-uso', t: 'Canon por uso temporal con fines lucrativos', x: `La autorización para el uso temporal de parques y demás espacios públicos con fines lucrativos está sujeta al pago del canon correspondiente, conforme a las tarifas aprobadas por la Municipalidad.
Cuando no exista tarifa específica para la actividad solicitada, la Municipalidad determina el monto con base en criterios técnicos y financieros que consideren el área ocupada, la duración, el tipo de evento, la afectación al espacio público y los costos de administración, limpieza y restauración que pudiera generar.
Los recursos recaudados por este concepto se destinan prioritariamente al mantenimiento, conservación, mejoramiento y recuperación de los parques y demás espacios públicos del cantón.` }
  ]
},
{ t: 'Protección del espacio público',
  arts: [
  { id: 'proteccion-general-ep', t: 'Protección general', x: `Toda persona usuaria está obligada a no dañar y a proteger los elementos que integran los espacios públicos, sea fauna, flora o cualquier otro elemento biótico o abiótico, así como el mobiliario de instalación temporal o permanente, bancas, muros, toldos y monumentos, y los instrumentos, equipos y medios con los que se les da mantenimiento o se prestan los servicios de telecomunicaciones, alumbrado, agua y vigilancia.` },
  { id: 'proteccion-flora-fauna', t: 'Protección de la flora y la fauna', x: `Toda iniciativa de arborización en los espacios públicos del cantón debe responder a las disposiciones legales vigentes y ser concordante con el plan de arborización municipal, previo aval de la dependencia municipal de gestión ambiental. La corta y la poda de árboles en zonas públicas, estrictamente necesarias, solo pueden ser realizadas por la dependencia municipal a cargo de esa gestión o por las empresas contratadas para ese fin, sin perjuicio de los convenios que la Municipalidad suscriba.
Para la conservación de la flora y la fauna no se permite:
a) Manipular árboles y plantas, salvo que lo haga la Municipalidad mediando criterio técnico.
b) Cortar flores, ramas o especies vegetales; talar, podar, arrancar o partir árboles; grabar o arrancar sus cortezas; o aplicar pinturas que los dañen.
c) Verter sobre los árboles y las zonas verdes productos tóxicos de cualquier clase.
d) Arrojar en zonas verdes y jardines residuos, plásticos, grasas, productos fermentables o cualquier elemento que pueda dañar la flora.
e) Encender fuego en lugares no autorizados expresamente, y encender petardos o fuegos artificiales sin la autorización de las entidades competentes.
f) Cazar, espantar, inquietar o perseguir animales, o tolerar que animales domésticos bajo custodia propia los persigan o dañen.
g) Portar utensilios o armas destinadas a la caza, o hacer ejercicios de tiro.
h) Causar daños o arrojar objetos y desperdicios a las fuentes que alberguen fauna.
i) Desnaturalizar el crecimiento normal de los árboles, salvo cuando exista afectación al alcantarillado, aceras, tendido eléctrico, alumbrado, visibilidad de las señales de tránsito u otras obras de infraestructura, o riesgo para las personas usuarias.
Las personas propietarias de mascotas deben disponer adecuadamente de sus deposiciones.
Cuando se sustituyan árboles, debe procurarse que las especies sean autóctonas de la zona, mediando criterio técnico o conforme al plan de arborización municipal.` },
  { id: 'proteccion-entorno', t: 'Protección del entorno', x: `En orden a la protección de la estética, el ambiente, la tranquilidad y el decoro propios de las aceras, parques, jardines y zonas verdes, no se permite:
a) Causar molestias o daños a las personas, o perturbar de cualquier forma la tranquilidad pública.
b) Causar daños o deterioros a plantas, árboles, bancas y demás elementos del mobiliario urbano.
c) Dificultar el paso de personas o interrumpir la accesibilidad, la permanencia temporal y la circulación.
d) Circular en patineta, patines, bicicleta, motocicleta o cualquier otro vehículo de diversión o deporte en los parques, en los lugares no destinados específicamente a ese fin, salvo los de uso de personas con discapacidad.
e) Hacer acrobacias en gradas, rampas, aceras y bulevares, o en cualquier sitio no diseñado expresamente para ello, donde se ponga en riesgo la integridad física de las personas usuarias.
f) Consumir, distribuir o vender bebidas alcohólicas o drogas.
g) Hacer necesidades fisiológicas, permanecer bajo los efectos del alcohol o las drogas, o pasar la noche en estos espacios.
h) Realizar actos que atenten contra el decoro y las buenas costumbres.` },
  { id: 'proteccion-mobiliario', t: 'Protección del mobiliario urbano', x: `El mobiliario urbano de los parques y espacios públicos —bancas, ranchos, juegos infantiles, basureros, fuentes, señalización, faroles, infraestructura de telecomunicaciones y elementos decorativos— debe mantenerse en adecuado estado de conservación. Quien lo deteriore o destruya, intencionalmente o por uso inadecuado, debe resarcir los daños y perjuicios causados. En relación con su conservación:
a) No se permite el uso de bancas de forma contraria a su utilización normal, ni arrancarlas, trasladarlas, agruparlas desordenadamente, escribir en ellas, rayarlas, pintarlas o ensuciarlas.
b) Debe respetarse el rango de edad permitido para cada juego infantil según su señalización, y no se permite su uso de forma distinta a la normal. El uso de los juegos debe manejarse de forma inclusiva, sin restringir el acceso de ninguna persona. Su cumplimiento es responsabilidad de las personas encargadas de los menores.
c) Los residuos deben depositarse en los colectores establecidos. No se permite manipular, mover, incendiar, volcar o arrancar los depósitos de residuos, ni hacer inscripciones o adherir elementos sobre ellos.
d) En faroles, reflectores, esculturas, murales, bebederos, fuentes, infraestructura de telecomunicaciones, cámaras de vigilancia, mallas, portones y cerramientos no se permite escalar, subirse, columpiarse, pintar, escribir ni realizar cualquier acto que ensucie, deteriore o menoscabe su uso.
e) No se permite utilizar el mobiliario urbano para la colocación de propaganda o publicidad, salvo en los casos que autorice expresamente el Reglamento de Publicidad Exterior.` },
  { id: 'cerramientos-perimetrales', t: 'Cerramientos perimetrales de parques', x: `La Alcaldía Municipal, previo informe técnico del área competente, puede disponer el cierre perimetral de un parque municipal, siempre que se garantice su uso público común con acceso inclusivo y cómodo en las horas habituales de visita.
Todo cierre debe hacerse con malla, reja o verja que mantenga visibilidad hacia el interior, a efecto de permitir la vigilancia desde el exterior, observando la razonabilidad y la proporcionalidad con los fines públicos que el bien satisface.` }
  ]
},
{ t: 'Arbolado urbano y franjas verdes',
  x: `Que el arbolado urbano cumple funciones de sombra, confort térmico, calidad del aire y hábitat para la fauna urbana, y que su plantación sin criterio técnico termina rompiendo aceras, interfiriendo con el tendido aéreo o introduciendo especies que no prosperan en el sitio, razón por la cual este reglamento lo somete al plan de arborización municipal.`,
  arts: [
  { id: 'arbolado-urbano', t: 'Arbolado urbano', x: `Las especies, la distribución y la cobertura de copa exigibles al arbolado urbano en cada zona son las siguientes:
{{tabla:I03|Arbolado urbano, por zona}}
Toda intervención sobre el arbolado urbano debe ajustarse al plan de gestión del arbolado público municipal vigente. Bajo el tendido eléctrico y de telecomunicaciones rigen las restricciones de especie y distancia establecidas en el Reglamento de Vialidad y Movilidad.
[[Incorporar aquí, como anexo, el catálogo de especies recomendadas para el cantón, distinguiendo las aptas para franja verde estrecha, para franja amplia y para bajo tendido aéreo, con indicación de cuáles son nativas.]]` },
  { id: 'franjas-verdes', t: 'Franjas verdes', x: `Las franjas verdes con arborización que genere sombra sobre las aceras deben incluirse en el diseño del espacio público, con el fin de mitigar la radiación solar, mejorar la calidad ambiental y proporcionar confort térmico a la persona que camina.
Estas franjas deben funcionar además como elemento de seguridad física entre la calzada y la acera, evitando la circulación peatonal en el borde del tráfico rodado. Su ancho por zona es el establecido en el Reglamento de Vialidad y Movilidad.` },
  { id: 'franjas-esquinas', t: 'Franjas verdes en las esquinas', x: `La franja verde debe interrumpirse 2,00 m antes del inicio del arco de curvatura de la esquina, y la arborización 8,00 m antes de ese mismo punto.
En la longitud comprendida entre la interrupción de la arborización y la de la franja verde puede colocarse vegetación enana, setos, arbustos, mobiliario urbano u otros elementos cuya altura no supere los 60 cm, de modo que no se comprometa la visibilidad en la intersección.` },
  { id: 'vegetacion-franjas', t: 'Vegetación en las franjas verdes', x: `Las especies arbóreas deben ser congruentes con el plan de arborización vigente. Al menos el 50 % de las especies de plantas polinizadoras utilizadas en las franjas verdes debe ser nativo de la zona.
Las características de tamaño, forma y crecimiento deben ser tales que los árboles utilizados no alteren la infraestructura existente y, en particular, que sus raíces no rompan la acera.` },
  { id: 'arborizacion-mobiliario', t: 'Arborización y mobiliario en el espacio público', x: `Para plantar árboles o instalar mobiliario urbano —bancas, basureros, casetas de parada de autobús, postes de alumbrado, pasamanos y barreras de protección— en el espacio público se observan los siguientes lineamientos:
a) El paso libre entre la línea de propiedad y el elemento a instalar no puede ser menor de 1,80 m.
b) En las esquinas debe respetarse una distancia libre de 8,00 m en ambas direcciones.
c) En vías de más de 12,00 m de sección total debe reservarse siempre superficie para arbolado, en grupos o en alineación.
d) Debe predominar el uso de especies nativas y endémicas, aptas para la conservación del suelo y que favorezcan la subsistencia de la avifauna.
e) Los proyectos de arborización y reforestación deben diseñarse y ejecutarse minimizando el riesgo para la salud y la seguridad de las personas.
f) La alineación del mobiliario y del arbolado debe concentrarse siempre del mismo lado de la acera, preferentemente sobre la zona verde o a 0,50 m desde el cordón de caño, dejando libre y continuo un ancho de acera no inferior a 1,80 m.
g) El diseño debe considerar las condiciones climáticas locales, de modo que el tejido vegetal y el urbano se integren.
La evaluación de las propuestas de arborización y de mobiliario urbano corresponde a las dependencias municipales de planificación urbana y de gestión ambiental, que se pronuncian para el otorgamiento de los permisos.` }
  ]
},
{ t: 'Paisaje',
  x: `Que el paisaje es el resultado de la percepción del territorio y no un elemento accesorio, y que su protección exige identificar previamente qué se protege: las cuencas visuales desde los recorridos y miradores de uso público, las cumbres y los bordes que definen el perfil del cantón, y los hitos construidos o naturales que la población reconoce como propios.`,
  arts: [
  { id: 'criterios-paisaje', t: 'Criterios de protección del paisaje', x: `Las cuencas visuales, cumbres e hitos que se protegen en cada zona, y los criterios de intervención aplicables, son los siguientes:
{{tabla:H06|Paisaje: cuencas visuales, cumbres e hitos por zona}}
Estos criterios condicionan la altura, la volumetría y el emplazamiento de las edificaciones en los términos del Reglamento de Construcciones y del Reglamento de Zonificación y Forma Urbana, y orientan el diseño del espacio público y de la publicidad exterior.
[[Incorporar aquí, como anexo, el inventario de hitos paisajísticos del cantón: miradores y recorridos escénicos de uso público, cumbres y bordes que definen el perfil del cantón, e hitos naturales y construidos reconocidos por la población, con su ubicación y el criterio de protección aplicable a cada uno.]]` },
  { id: 'contaminacion-visual', t: 'Contaminación visual', x: `Con el fin de evitar la contaminación visual en los parques y demás espacios públicos, la Municipalidad debe prevenir y sancionar las siguientes acciones:
a) Las obras o instalaciones que perjudiquen el paisaje o desmejoren el aspecto general de los espacios públicos del cantón, conforme a la Ley de Construcciones, la Ley de Planificación Urbana, la Ley Orgánica del Ambiente y este plan.
b) La instalación de rótulos y vallas publicitarias comerciales, torres y antenas en áreas de parques, áreas de protección de ríos, orillas de calles y demás espacios a que se refiere este reglamento. Los rótulos solo pueden colocarse conforme al Reglamento de Publicidad Exterior y, cuando corresponda, mediante convenio con la Municipalidad.
La realización de murales o grafitis debe coordinarse con la dependencia municipal de gestión ambiental, previo estudio orientado a la mejora del paisaje.
Cuando se detecte alguna de estas situaciones, la Municipalidad ordena la eliminación de los elementos descritos. Son responsables solidarios por la infracción la persona funcionaria que autorice la acción y la empresa que coloque, pague o subvencione la publicidad exhibida; a cualquiera de ellas, o a todas en conjunto, puede ordenárseles la eliminación de los elementos y el pago de la indemnización que corresponda.` }
  ]
},
{ t: 'Patrimonio cultural y arqueológico',
  x: `Que la Ley de Patrimonio Histórico-Arquitectónico de Costa Rica N.º 7555 y la Ley sobre Patrimonio Nacional Arqueológico N.º 6703 asignan al Estado la tutela de estos bienes, y que corresponde al plan regulador identificarlos dentro del cantón y fijar las condiciones de intervención en su entorno inmediato.`,
  arts: [
  { id: 'bienes-patrimoniales', t: 'Bienes y sitios a proteger', x: `Los bienes inmuebles y sitios de valor patrimonial y arqueológico identificados en el cantón, y los criterios de intervención aplicables en cada zona, son los siguientes:
{{tabla:H07|Patrimonio cultural y arqueológico, por zona}}
La declaratoria de patrimonio histórico-arquitectónico corresponde al Ministerio de Cultura y Juventud conforme a la Ley N.º 7555, y la tutela del patrimonio arqueológico al Museo Nacional de Costa Rica conforme a la Ley N.º 6703. La inclusión de un bien en este reglamento no sustituye esas declaratorias ni las condiciona, pero obliga a la Municipalidad a considerarlo en el otorgamiento de permisos.
[[Incorporar aquí, como anexo, la lista de bienes inmuebles de valor patrimonial del cantón y de sitios arqueológicos registrados, con su ubicación, condición de declaratoria y estado de conservación.]]` },
  { id: 'hallazgos-arqueologicos', t: 'Hallazgos durante la obra', x: `Cuando durante la ejecución de cualquier obra, pública o privada, aparezcan vestigios arqueológicos, la persona responsable debe suspender de inmediato los trabajos en el sector del hallazgo y dar aviso al Museo Nacional de Costa Rica y a la Municipalidad, conforme a la Ley N.º 6703. Las obras solo pueden reanudarse conforme a lo que disponga la autoridad competente.` },
  { id: 'entorno-patrimonial', t: 'Intervenciones en el entorno de bienes patrimoniales', x: `Las intervenciones en el espacio público contiguo a un bien patrimonial —pavimentos, mobiliario, iluminación, arbolado y publicidad— deben diseñarse de modo que no compitan visualmente con el bien ni alteren su percepción desde los recorridos de uso público.
La instalación de rótulos en edificaciones, sectores o elementos declarados patrimonio histórico o cultural se rige por el Reglamento de Publicidad Exterior y requiere la autorización expresa de la entidad competente.` }
  ]
},
{ t: 'Elementos asociados y obras en el espacio público',
  arts: [
  { id: 'aceras-rampas-ep', t: 'Aceras, rampas y bolardos', x: `Las aceras de los parques y espacios públicos deben cumplir, en cuanto a medidas, acabados y retiros, lo estipulado en el Reglamento de Vialidad y Movilidad y en el Reglamento de Construcciones de este plan.
Los espacios públicos, aceras, parques, calles, puentes peatonales y plazas deben disponer de rampas para el acceso universal conforme al Reglamento de Vialidad y Movilidad y a la Ley N.º 7600. La instalación de postes de seguridad o bolardos se rige igualmente por el Reglamento de Vialidad y Movilidad.` },
  { id: 'estacionamiento-aceras', t: 'Estacionamiento sobre aceras', x: `No se permite el estacionamiento de vehículos sobre las aceras. Cuando existan o se diseñen estacionamientos contiguos a una acera, debe separarse físicamente la acera del espacio de estacionamiento.` },
  { id: 'afectacion-via-ep', t: 'Afectación de la vía pública y rotura de superficies', x: `Cuando una persona física, institución o empresa pública o privada requiera romper o afectar la vía pública —acera, cordón y caño u otros elementos— para el desarrollo de sus actividades, debe solicitar el permiso correspondiente a la Municipalidad, adjuntando el cronograma de los trabajos y el compromiso escrito de reparar los daños causados. Los trabajos no pueden iniciarse hasta que el permiso sea otorgado.
La rotura de la superficie de rodamiento, las cajas y pozos de registro y las autorizaciones de obra en el espacio público vial se rigen por el Reglamento de Vialidad y Movilidad.` },
  { id: 'infraestructura-ep', t: 'Instalación de infraestructura en el espacio público', x: `Las redes de telecomunicaciones instaladas en el espacio público deben ajustarse a la normativa nacional vigente.
La instalación de quioscos, cicloparqueos y elementos similares requiere autorización municipal y debe respetar el ancho libre de circulación peatonal establecido en el artículo {{art:uso-comercial-ep}} y en el Reglamento de Vialidad y Movilidad.` }
  ]
},
{ t: 'Disposiciones finales',
  arts: [
  { id: 'incumplimientos-ep', t: 'Incumplimientos', x: `Cuando se incumplan las obligaciones dispuestas en el artículo 84 del Código Municipal, la Municipalidad cobra trimestralmente al munícipe los montos actualizados anualmente correspondientes a las multas del artículo 83 de ese mismo cuerpo legal.` },
  { id: 'debido-proceso-ep', t: 'Debido proceso', x: `La Municipalidad debe velar de oficio por el cumplimiento de las disposiciones de este reglamento e iniciar el procedimiento sancionatorio en los casos en que detecte una infracción, cumpliendo con la garantía constitucional del debido proceso.` },
  { id: 'vigencia-07', t: 'Normas supletorias y vigencia', x: `Para las normas técnicas y demás disposiciones asociadas que no se encuentren en este reglamento, la Municipalidad recurre supletoriamente a la legislación nacional vigente y a las normas del INVU.
El presente reglamento rige a partir de su publicación en el Diario Oficial La Gaceta, conforme al artículo 17 de la Ley de Planificación Urbana N.º 4240, y deroga las anteriores disposiciones reglamentarias municipales en esta materia en todo lo que se le opongan.` }
  ]
}
]
};

/* 08 Publicidad Exterior.
   Una sola perilla propia, E08, pero que carga con todo: qué tipo de rótulo se admite en cada
   zona, con qué área máxima y a qué distancia. El texto fija las condiciones técnicas y el
   procedimiento, y remite a esa tabla para lo que cambia de zona a zona. Los montos de la
   licencia y los plazos de trámite son decisiones tarifarias de cada municipalidad y quedan
   como [[ ]]: ponerlos como cifra fija sería inventar la hacienda del cantón. */
window.REG_BASE['08'] = {
id: '08',
t: 'Reglamento de Publicidad Exterior',
fuente: 'Los montos de la licencia, los plazos de trámite y el inventario de rótulos existentes son propios de cada cantón y deben definirse conforme a su normativa tarifaria.',
caps: [
{ t: 'Disposiciones generales',
  x: `Que corresponde a la Municipalidad regular la publicidad exterior dentro de su jurisdicción, conforme al artículo 4 inciso a) y al artículo 13 inciso d) del Código Municipal, a los artículos 29, 78 y 79 de la Ley de Construcciones, a los artículos 15 y 70 de la Ley de Planificación Urbana N.º 4240 y al artículo 71 de la Ley Orgánica del Ambiente N.º 7554.
Que la publicidad exterior incide directamente sobre el paisaje urbano y rural, sobre la seguridad vial y sobre la percepción de los bienes patrimoniales, por lo que su regulación busca un equilibrio entre la obra urbano-arquitectónica, el mensaje publicitario y el entorno paisajístico.
Que la intensidad admisible de la publicidad no puede ser la misma en todo el territorio: debe graduarse según el carácter de cada zona del transecto, admitiéndose en las zonas comerciales y restringiéndose en las zonas de valor natural, paisajístico o residencial.`,
  arts: [
  { id: 'objeto-publicidad', t: 'Objeto', x: `El presente reglamento tiene por objeto regular y administrar la publicidad exterior y los rótulos en el cantón de {{canton}}, con el fin de lograr un equilibrio entre la obra urbano-arquitectónica, el mensaje publicitario y el entorno paisajístico como medio de comunicación, información e identificación.` },
  { id: 'alcance-publicidad', t: 'Alcance', x: `Se rige por este reglamento la exhibición exterior de anuncios, rótulos, letreros, avisos, mantas publicitarias y vallas —en adelante, rótulos— en todo el cantón. Comprende no solo las vías públicas, sino también las áreas de antejardín y cualquier espacio donde se ubique un rótulo que pueda ser apreciado desde la vía pública.
Queda excluida la señalización vial oficial aprobada por las instituciones competentes y los rótulos que no puedan ser apreciados desde la vía pública.
Toda publicidad móvil, aérea o temporal —incluida la instalada sobre vehículos, remolques, plataformas móviles, aeronaves no tripuladas, globos cautivos, estructuras desmontables, ferias y festivales— requiere autorización municipal y debe cumplir las disposiciones de este reglamento.` },
  { id: 'superficie-rotulo', t: 'Cómputo de la superficie del rótulo', x: `Se entiende por superficie del rótulo la parte que encierra la imagen o el texto que lo conforman, independientemente de su forma de soporte. Los elementos de iluminación del rótulo forman parte de él para efectos de este cálculo.
Si el rótulo está pintado sobre un área mayor, como una fachada o una tapia, se computa el área rectangular que abarque todo el mensaje exhibido. En todos los casos se toma en cuenta el número de caras que tenga el rótulo.` }
  ]
},
{ t: 'Publicidad admisible por zona',
  x: `Que la zona del transecto en que se ubica un rótulo determina qué tipo de publicidad resulta compatible con el carácter del sector, y que esa graduación es la que permite proteger el paisaje sobre las rutas y en las zonas de valor natural sin impedir la identificación de los establecimientos comerciales.`,
  arts: [
  { id: 'publicidad-por-zona', t: 'Tipo, área máxima y distancia según la zona', x: `El tipo de rótulo admisible, su área máxima y la distancia exigible en cada zona son los siguientes:
{{tabla:E08|Publicidad exterior admisible por zona}}
En las zonas donde solo se admiten rótulos de funcionamiento, estos identifican la actividad que se desarrolla en el mismo inmueble y no pueden exhibir publicidad de terceros.
Los rótulos deben colocarse paralelos a la fachada, a una altura no menor de 2,50 m, y no pueden sobrepasar el nivel máximo de la precinta. Pueden colocarse sobre la precinta de la edificación, pero no sobre los techos.
[[Precisar, zona por zona, el área máxima en metros cuadrados y la cantidad de rótulos admitidos por patentado, siguiendo el criterio: área reducida y un solo rótulo de funcionamiento en las zonas rurales y de valor natural; área mayor en las zonas centrales y corredores comerciales.]]` },
  { id: 'centros-comerciales', t: 'Proyectos de centros comerciales', x: `En los proyectos de centros comerciales se exige que la propuesta de rótulos de la fachada venga diseñada como parte del proyecto, con la firma del profesional responsable.
Se permite un único espacio para refundir todos los rótulos que se ubiquen en la fachada, sin perjuicio de un rótulo independiente en el terreno cuando cumpla las normas de este reglamento.` },
  { id: 'mobiliario-publicidad', t: 'Publicidad en mobiliario urbano y paradas', x: `En la modalidad de mobiliario urbano, el elemento debe ubicarse a una distancia mínima de 15,00 m del vértice o esquina de la calle. El área de publicidad no puede sobrepasar los 2,60 m de altura, con una superficie máxima de 2,20 m² por cada espacio publicitario.
En los sitios de parada de autobús y escampaderos solo se permiten 2,20 m² de publicidad. La publicidad adosada al mobiliario urbano requiere autorización previa de la Municipalidad y, cuando el mobiliario se ubique frente a la red vial nacional, debe observar lo dispuesto en la normativa del MOPT sobre publicidad en el derecho de vía.` }
  ]
},
{ t: 'Condiciones técnicas de instalación',
  arts: [
  { id: 'rotulos-independientes', t: 'Rótulos independientes', x: `Se entiende por rótulo independiente aquel cuya estructura se sostiene por medios propios y no depende de la edificación. Debe cumplir:
a) Área máxima de 0,50 m² por cada metro lineal de frente del local o establecimiento, sin superar el máximo que para la zona fija el artículo {{art:publicidad-por-zona}}.
b) Altura total de la estructura no mayor a 12,00 m.
c) No invadir, sobresalir ni proyectarse sobre el espacio público, ni traspasar la línea de propiedad.
d) En zonas peatonales, garantizar una altura libre mínima de 2,60 m desde el nivel de piso hasta el punto más bajo del rótulo o de su estructura.
e) No obstaculizar la visibilidad ni generar riesgo cuando se ubique próximo a intersecciones, accesos vehiculares o pasos peatonales.` },
  { id: 'rotulos-marquesina', t: 'Rótulos bajo marquesina, alero o cubierta', x: `Los rótulos suspendidos bajo marquesina, alero, techo o estructura similar deben cumplir:
a) Área máxima de 0,75 m² por rótulo.
b) Borde inferior a una altura mínima de 2,40 m desde el nivel de piso terminado, que se eleva a 2,60 m en zonas de alto tránsito peatonal.
c) Instalación perpendicular a la fachada y alineada con la marquesina, para garantizar uniformidad visual.
d) No generar deslumbramiento hacia el espacio público ni hacia las propiedades vecinas, conforme a los límites de luminancia que establezca la normativa técnica aplicable.` },
  { id: 'rotulos-adosados', t: 'Rótulos adosados a la fachada', x: `Los rótulos paralelos al plano del muro, fijados directamente a la estructura del edificio, deben cumplir:
a) Área máxima de 0,50 m² por cada metro lineal de frente del local.
b) Quedar completamente dentro de la línea de propiedad, sin sobresalir hacia la vía pública.
c) No requerir estructuras independientes ni causar afectaciones a la fachada o a elementos patrimoniales.
d) En edificaciones de valor histórico, armonizar en diseño, color y proporción con los criterios de la entidad competente y con lo dispuesto en el Reglamento de Espacio Público y Paisaje.` },
  { id: 'requisitos-tecnicos-rotulos', t: 'Requisitos técnicos y responsabilidad', x: `Todo rótulo que por sus dimensiones o posición se considere peligroso por las cargas a que está sometido, o por cualquier otra razón de seguridad, debe fijarse mediante anclajes de metal, pernos o tornillos de expansión. No se permite que sea clavado a listones. En zonas urbanas solo se autoriza el empleo de metal y de postes de concreto en el levantamiento de estructuras.
El profesional responsable que firme la solicitud o los planos constructivos del rótulo responde por su estabilidad y por el riesgo estructural. Los daños a terceros ocasionados por el desprendimiento total o parcial del rótulo son responsabilidad de la persona propietaria, quien debe contar con póliza de daños a terceros.` },
  { id: 'publicidad-digital', t: 'Publicidad digital', x: `Los dispositivos de comunicación visual digitales quedan sujetos a las mismas condiciones de área, altura y ubicación que los rótulos análogos de su misma tipología, y además a las siguientes:
a) No se permiten animaciones, efectos intermitentes o estroboscópicos que distraigan a quienes conducen o caminan.
b) El brillo debe ajustarse a los límites que establezca la normativa técnica aplicable, con reducción automática en horario nocturno.
c) No se permite ningún contenido que pueda confundirse con una señal de tránsito.
[[Fijar los valores máximos de luminancia diurna y nocturna admisibles, conforme a la norma técnica que adopte la Municipalidad.]]` }
  ]
},
{ t: 'Prohibiciones',
  arts: [
  { id: 'prohibiciones-ubicacion', t: 'Prohibiciones de ubicación', x: `Ningún rótulo puede invadir el espacio público, incluidas aceras, calzadas, ciclovías, zonas verdes, mobiliario urbano y servidumbres de uso público. Queda prohibida su instalación en:
a) Parques públicos y áreas recreativas.
b) Árboles, áreas forestales y zonas de protección ambiental.
c) Jardines, plazas y elementos de ornato municipal.
d) El derecho de vía de carreteras, calles y caminos.
e) Postes de alumbrado, energía, telecomunicaciones y señales de tránsito.
f) Estructuras de iluminación pública, puentes peatonales y pasarelas.
g) Monumentos, esculturas, fuentes y mobiliario urbano especial.
h) Linderos de colindancia con otros predios, y fachadas a colindancia proyectadas al predio vecino.
Se exceptúa el rótulo adosado al mobiliario urbano que haya sido previamente autorizado por la Municipalidad, conforme al artículo {{art:mobiliario-publicidad}}.` },
  { id: 'prohibiciones-seguridad', t: 'Prohibiciones por seguridad y visibilidad', x: `No se permiten rótulos que:
a) Obstruyan la visibilidad de las señales de tránsito, intersecciones, semáforos o pasos peatonales; deben distanciarse al menos 3,00 m de los rótulos de señalamiento y nomenclatura vial en cualquier dirección, o la distancia mayor que resulte necesaria.
b) Presenten iluminación intermitente o estroboscópica, concentraciones intensas de luz, reflexiones o contrastes que perturben la visibilidad de quienes conducen o transitan.
c) Se mantengan en estado de deterioro, corrosión, inestabilidad estructural o con cables expuestos.
d) Generen riesgo por desprendimiento, sobrepeso o materiales inflamables no protegidos.
e) Sobrepasen la altura permitida de un tercio del ancho del derecho de vía.
f) Se adhieran mediante métodos improvisados como cintas, amarras o sogas que no garanticen seguridad estructural, o que cuelguen de barandas, balcones, rejas o ventanas hacia el espacio público.
g) Presenten extensiones eléctricas visibles, transformadores expuestos o cualquier instalación que incumpla la normativa eléctrica nacional.
Tampoco se permiten los rótulos perpendiculares a las fachadas sobre aceras, salvo los suspendidos bajo marquesina conforme al artículo {{art:rotulos-marquesina}}.` },
  { id: 'prohibiciones-patrimonio', t: 'Prohibiciones en áreas patrimoniales', x: `No se permite instalar rótulos en edificaciones, sectores o elementos declarados patrimonio histórico o cultural, salvo autorización expresa de la entidad competente.
Queda prohibida la instalación de rótulos que alteren la composición arquitectónica de inmuebles en zonas consolidadas o de valor urbano, conforme a los criterios de paisaje y patrimonio del Reglamento de Espacio Público y Paisaje.` },
  { id: 'prohibiciones-tapias', t: 'Prohibición en tapias', x: `Quedan prohibidas las tapias con rótulos publicitarios de cualquier clase. Solo se permiten aquellas utilizadas como cerramiento durante el proceso constructivo de una obra, siempre que cuenten con el permiso de construcción aprobado; pueden construirse en línea de propiedad, colocarse únicamente al iniciar la etapa de construcción y deben removerse al finalizar la obra, junto con la publicidad que contengan.
Cuando los paneles de la tapia tengan iluminación, los reflectores solo pueden colocarse dentro de la línea de propiedad.
Se exceptúan de esta prohibición las expresiones artísticas en que la visibilidad de la marca no supere el 5 % de la superficie.` },
  { id: 'contenidos-prohibidos', t: 'Contenidos prohibidos y cantidad máxima', x: `No se permiten mensajes que promuevan actividades ilícitas o contravengan leyes especiales, ni contenidos ofensivos, discriminatorios o que promuevan la violencia.
Cada establecimiento puede instalar un máximo de dos rótulos exteriores, independientemente de su tipología, salvo que un criterio técnico justifique una excepción, y siempre dentro del máximo que para la zona fija el artículo {{art:publicidad-por-zona}}.` }
  ]
},
{ t: 'Vallas publicitarias',
  x: `Que el riesgo y el impacto de una valla dependen de la velocidad a la que es leída, razón por la cual su área, su altura y la separación entre vallas se gradúan según la velocidad permitida en la vía que enfrentan, y no de manera uniforme.`,
  arts: [
  { id: 'vallas-velocidad', t: 'Área, altura y separación según la velocidad de la vía', x: `La instalación de vallas se rige por los siguientes lineamientos, tomando como punto de partida la velocidad permitida en la vía:
|# Condiciones de la valla según la velocidad permitida en la vía
| Velocidad permitida | Área máxima | Separación mínima entre vallas | Altura total máxima | Ángulo de visibilidad
| De 60 a 100 km/h | 50 m² | 100 m | 18 m sobre la calzada | 20° sobre su eje
| De 40 a menos de 60 km/h | 30 m² | 50 m | 12 m sobre la calzada | 30° sobre su eje
| Menos de 40 km/h | 15 m² | 50 m | 9 m sobre la calzada | 35° sobre su eje
La separación mínima se mide entre vallas de un mismo sentido de vía. Debe respetarse además un retiro mínimo respecto de rotondas, pasos a desnivel, puentes vehiculares o peatonales, túneles, curvas peligrosas, intersecciones, cruces viales y accesos, según lo determine la Dirección General de Ingeniería de Tránsito o la Municipalidad, previo estudio técnico.
Ninguna valla puede invadir el derecho de vía, en forma terrestre ni aérea, por lo que la base de la estructura que soporta el anuncio debe ubicarse en su totalidad dentro de la propiedad privada. El retiro respecto de los predios vecinos colindantes debe ser, como mínimo, igual a la altura total de la valla.` },
  { id: 'vallas-disposicion', t: 'Disposición y criterios técnicos', x: `Las vallas frente a carreteras pueden instalarse de forma individual, en estructuras en V de dos caras —tándem horizontal o vertical— o en doble tándem de cuatro caras.
Cuando una estructura en V se instale en vías de dos o más sentidos en contrario, se prohíbe la instalación de otra valla enfrente de ella; para colocar otra valla debe respetarse igualmente la separación mínima que fija el artículo {{art:vallas-velocidad}}.
Independientemente de la imagen, solo se permite un máximo de diez palabras por mensaje.
Solo se autoriza el empleo de estructuras multiposte o uniposte de metal y de postes de concreto. El uso de maderas tratadas con preservantes o de postes plásticos se autoriza únicamente en zonas de alta salinidad.` }
  ]
},
{ t: 'Licencias',
  arts: [
  { id: 'licencia-rotulos', t: 'Licencia', x: `Para colocar o fijar cualquier rótulo, con excepción de los expresamente exentos en este reglamento, debe solicitarse la autorización municipal correspondiente. La licencia es solicitada por la persona titular de la actividad comercial, del establecimiento o del inmueble donde se pretenda ubicar el rótulo. Cuando el rótulo esté adosado al mobiliario urbano, en los casos autorizados, el permiso lo solicita la persona interesada directa.
La autorización para la instalación de rótulos es un trámite independiente de la licencia comercial o patente municipal y está sujeta al pago de los tributos, tasas o derechos que correspondan. La Municipalidad puede gestionar en un mismo documento de cobro los tributos de la patente comercial y los de la instalación de rótulos, siempre que se desglosen de forma independiente los montos de cada concepto.` },
  { id: 'cobro-licencia', t: 'Cobro y precio de la licencia', x: `Las personas propietarias de los inmuebles o patentadas de los negocios donde se instalen rótulos, y las empresas que vendan o alquilen espacios para publicidad, pagan un impuesto anual dividido en cuatro tractos trimestrales, calculado como un porcentaje del salario mínimo que contemple la relación de puestos de la Municipalidad al primer día de enero de cada año, según el tipo de rótulo instalado. Para que una licencia surta efecto es indispensable que su importe haya sido cancelado.
[[Fijar el porcentaje del salario mínimo aplicable a cada tipo de rótulo: adosado a fachada, con soporte independiente en propiedad privada, con iluminación incorporada, en predios sin edificaciones contiguos a vías públicas, y vallas. El porcentaje corresponde al rótulo de mayor tamaño de cada categoría y se aplica proporcionalmente a los demás.]]` },
  { id: 'exencion-licencia', t: 'Exención del pago', x: `Están exentos del pago de la licencia los rótulos de interés público previamente reconocidos como tales por la Municipalidad, por cumplir exclusivamente una finalidad pública de provecho evidente para la comunidad, siempre que no exhiban publicidad.
Se incluyen en esta categoría los rótulos de nomenclatura de calles, avenidas, predios, parques o plazas, las placas de ubicación de sitios históricos, las placas de homenaje y los rótulos guía de indicación de servicios públicos.` },
  { id: 'plazo-licencia', t: 'Plazo y renovación', x: `La licencia para la colocación de rótulos tiene la vigencia que fije la Municipalidad, vencida la cual debe solicitarse su renovación o procederse a la remoción total del rótulo.
La renovación procede previa inspección municipal del estado del rótulo. Si se constatan cambios no autorizados posteriores a su colocación, malas condiciones por falta de mantenimiento o incumplimiento de este reglamento, no se autoriza la renovación hasta que la situación se ponga a derecho.
[[Fijar el plazo de vigencia de la licencia y el plazo de resolución del trámite, conforme al artículo 80 del Código Municipal.]]` }
  ]
},
{ t: 'Régimen sancionatorio y disposiciones finales',
  arts: [
  { id: 'sanciones-rotulos', t: 'Sanciones', x: `Cuando un rótulo haya sido modificado en incumplimiento de este reglamento, o se encuentre en mal estado por falta de cuidado y conservación, la Municipalidad puede ordenar su retiro o remoción conforme a las siguientes reglas:
a) Tratándose de rótulos con licencia municipal, la cancelación de la licencia sigue el debido proceso: la dependencia municipal competente notifica a la persona permisionaria y le otorga un término de tres a quince días hábiles, según la situación, para corregir la anomalía, advirtiéndole que en caso de incumplimiento se ordenará la cancelación de la licencia y la demolición del rótulo a su costo. De no hacerlo, la Municipalidad lo ejecuta y le cobra el costo más un cincuenta por ciento en concepto de multa.
b) Tratándose de rótulos que no requirieron licencia, la Municipalidad puede ordenar su retiro o demolición a costa de la persona propietaria cuando incumplan este reglamento, se encuentren abandonados o en estado de deterioro evidente, o puedan confundirse con señales de tránsito. Antes de aplicar la sanción se notifica a la persona infractora para que, dentro del plazo improrrogable de tres días hábiles, corrija la infracción.
c) Tratándose de tapias publicitarias o vallas construidas sin permiso, la Municipalidad queda facultada para desmantelarlas y cobrar a la persona propietaria el costo del desmantelamiento más un cincuenta por ciento. Se notifica por una sola vez y, de no desmantelarla la persona propietaria dentro de los cinco días hábiles siguientes, la Municipalidad procede a hacerlo.
Lo anterior es sin perjuicio de lo dispuesto en el artículo 386 inciso 2) del Código Penal y en el artículo 14 de la Ley N.º 6890.` },
  { id: 'rotulos-existentes', t: 'Rótulos existentes', x: `Las disposiciones de este reglamento rigen para las licencias nuevas desde su entrada en vigencia. Los rótulos existentes legalizados ante la Municipalidad deben ponerse a derecho y ajustarse a este reglamento dentro del plazo que se fije al efecto.
[[Fijar el plazo de adecuación de los rótulos existentes, contado a partir de la entrada en vigencia del plan.]]` },
  { id: 'vigencia-08', t: 'Vigencia', x: `El presente reglamento rige a partir de su publicación en el Diario Oficial La Gaceta, conforme al artículo 17 de la Ley de Planificación Urbana N.º 4240, y deroga las anteriores disposiciones reglamentarias municipales en materia de rótulos y publicidad exterior en todo lo que se le opongan.` }
  ]
}
]
};

/* 09 Audiencia Pública.
   No tiene perillas propias: no es un reglamento que gradúe parámetros por zona, sino el
   procedimiento del artículo 17 de la Ley 4240. La única perilla que lo toca es K01, que dice
   qué trámites llegan a audiencia, y por eso se cita en el capítulo de ámbito. Conviene
   distinguir dos audiencias que suelen confundirse: la del plan regulador y sus
   modificaciones, que es la del artículo 17, y la de un proyecto concreto cuya zona exige
   consulta según K01. El reglamento regula ambas y las diferencia. */
window.REG_BASE['09'] = {
id: '09',
t: 'Reglamento de Audiencia Pública',
caps: [
{ t: 'Disposiciones generales',
  x: `Que el artículo 17 de la Ley de Planificación Urbana N.º 4240 exige convocar a audiencia pública antes de aprobar, modificar o derogar un plan regulador o sus reglamentos, y que ese acto es un requisito de validez del procedimiento, no una formalidad.
Que el artículo 5 del Código Municipal N.º 7794 establece la participación ciudadana y la democracia como principios de la gestión municipal, y que la participación en la planificación territorial es un proceso continuo del que la audiencia pública es el hito formal, y no su totalidad.
Que el acceso oportuno a la información es condición de una participación efectiva: sin documentos disponibles y comprensibles con antelación suficiente, la audiencia se convierte en un trámite sin contenido.
Que la participación debe ser accesible para todas las personas, por lo que este reglamento habilita las modalidades presencial, virtual e híbrida y dispone medidas para reducir las barreras físicas, tecnológicas y comunicacionales.`,
  arts: [
  { id: 'objeto-audiencia', t: 'Objeto', x: `El presente reglamento tiene por objeto regular la organización, convocatoria, desarrollo y seguimiento de las audiencias públicas relacionadas con la formulación, modificación, actualización, evaluación y revisión de los instrumentos de ordenamiento territorial del cantón de {{canton}}, garantizando la participación ciudadana efectiva, el acceso a la información pública y la transparencia en la toma de decisiones.` },
  { id: 'naturaleza-audiencia', t: 'Naturaleza de la audiencia pública', x: `La audiencia pública se desarrolla en el marco de una sesión extraordinaria del Concejo Municipal, de conformidad con el Código Municipal y la Ley de Planificación Urbana. Durante esa sesión únicamente se conocen los asuntos relacionados con el instrumento de ordenamiento territorial sometido a consulta.` },
  { id: 'ambito-audiencia', t: 'Ámbito de aplicación', x: `Las disposiciones de este reglamento son de aplicación obligatoria en los procesos de consulta pública, participación ciudadana y audiencia pública relacionados con la formulación, revisión, modificación, actualización, evaluación o aprobación de:
a) El plan regulador del cantón y sus reglamentos.
b) Las modificaciones parciales o integrales del plan.
c) Las evaluaciones quinquenales del plan.
d) Los planes maestros urbanos y los planes parciales o de planificación de detalle.
e) Los planes de movilidad y de espacio público.
f) Los instrumentos de planificación ambiental asociados al ordenamiento territorial.
g) Cualquier otro instrumento territorial cuya aprobación requiera consulta pública conforme al ordenamiento jurídico.
Lo anterior es sin perjuicio de la consulta que corresponda a un proyecto concreto cuando la zona en que se ubica así lo exija, conforme al artículo {{art:audiencia-proyectos}}.` },
  { id: 'principios-audiencia', t: 'Principios', x: `Las audiencias públicas se rigen por los siguientes principios:
a) Participación ciudadana: garantiza el derecho de las personas a intervenir de manera informada y efectiva en los procesos de planificación territorial.
b) Transparencia: asegura que la información, los procedimientos y los resultados sean accesibles, verificables y comprensibles.
c) Publicidad: garantiza la adecuada difusión de las convocatorias, documentos, actividades y resultados.
d) Acceso a la información: procura que toda persona pueda acceder oportunamente a la información necesaria para comprender, analizar y formular observaciones.
e) Inclusión y accesibilidad: promueve la participación efectiva de todas las personas, eliminando barreras físicas, tecnológicas, comunicacionales o culturales.
f) Equidad territorial: procura la participación equilibrada de los distintos distritos, comunidades y sectores potencialmente afectados.
g) Buena fe: las personas participantes y las autoridades actúan con respeto, honestidad y apego a los fines legítimos del proceso.
h) Rendición de cuentas: la Administración informa sobre los resultados de la participación y sobre la consideración otorgada a las observaciones recibidas.
i) Desarrollo sostenible: orienta la decisión hacia el equilibrio entre las dimensiones ambiental, social, económica y cultural.` },
  { id: 'modalidades-audiencia', t: 'Modalidades de participación', x: `Las audiencias públicas pueden realizarse en modalidad presencial, mediante la asistencia física de las personas participantes en el lugar definido por la Municipalidad; virtual, mediante plataformas tecnológicas que permitan la participación remota; o híbrida, combinando simultáneamente ambos mecanismos.
La Municipalidad debe procurar la modalidad híbrida, por ser la que facilita la participación del mayor número posible de personas.` },
  { id: 'audiencia-proyectos', t: 'Proyectos sujetos a consulta', x: `Además de la audiencia que corresponde a los instrumentos de planificación, determinadas zonas sujetan la aprobación de un proyecto a consulta previa. El tipo de trámite aplicable en cada zona es el siguiente:
{{tabla:K01|Tipo de trámite por zona}}
Cuando la zona exija audiencia para un proyecto concreto, se aplican las reglas de convocatoria, desarrollo y seguimiento de este reglamento en lo que resulten compatibles, sin que esa consulta sustituya ni interrumpa la audiencia del artículo 17 de la Ley N.º 4240 cuando esta proceda.` }
  ]
},
{ t: 'Convocatoria y acceso a la información',
  arts: [
  { id: 'convocatoria', t: 'Convocatoria', x: `La audiencia pública se convoca mediante acuerdo del Concejo Municipal o en cumplimiento de una disposición legal expresa.
La convocatoria debe publicarse con una antelación mínima de quince días hábiles a la fecha de realización de la audiencia, por los siguientes medios:
a) El Diario Oficial La Gaceta.
b) El sitio web institucional de la Municipalidad.
c) Las redes sociales oficiales de la Municipalidad.
d) Cualquier otro medio que garantice amplia divulgación, incluidos los medios de alcance local en los distritos alejados del centro del cantón.` },
  { id: 'contenido-convocatoria', t: 'Contenido de la convocatoria', x: `La convocatoria debe contener, como mínimo:
a) La fecha y la hora de realización.
b) El lugar físico donde se llevará a cabo, cuando corresponda.
c) La plataforma tecnológica o el medio virtual habilitado para la participación remota, cuando corresponda.
d) La modalidad de la audiencia: presencial, virtual o híbrida.
e) El objeto o asunto sometido a consulta pública.
f) Los mecanismos y plazos de inscripción de las personas participantes, cuando esta sea requerida.
g) Los medios y plazos habilitados para la presentación de observaciones, comentarios o propuestas.
h) La ubicación física o electrónica donde pueden consultarse los documentos, estudios, informes y demás antecedentes del asunto.` },
  { id: 'disponibilidad-informacion', t: 'Disponibilidad de la información', x: `La totalidad de los documentos, estudios, informes y antecedentes que fundamentan la propuesta sometida a consulta deben estar disponibles para la ciudadanía desde la fecha de publicación de la convocatoria y hasta la conclusión del proceso de participación. La documentación debe incluir, cuando resulte aplicable:
a) Los reglamentos, normas o textos propuestos.
b) Los mapas, planos y cartografía asociada.
c) Los informes técnicos de sustento.
d) Los estudios ambientales y sus anexos.
e) Los demás anexos técnicos y documentales.
f) Las presentaciones, resúmenes ejecutivos o materiales explicativos elaborados para facilitar la comprensión de la propuesta.
La Municipalidad debe garantizar que esa información pueda consultarse por medios físicos y electrónicos, en formatos accesibles y de fácil comprensión.` }
  ]
},
{ t: 'Participación ciudadana',
  arts: [
  { id: 'derecho-participacion', t: 'Derecho de participación', x: `Toda persona física o jurídica interesada puede participar en las audiencias públicas y presentar observaciones, consultas o propuestas relacionadas con el instrumento territorial sometido a conocimiento.` },
  { id: 'inscripcion', t: 'Inscripción', x: `La Municipalidad debe habilitar mecanismos presenciales y digitales para la inscripción de las personas participantes. La inscripción tiene fines organizativos y no puede utilizarse para restringir el derecho de participación.` },
  { id: 'participacion-virtual', t: 'Participación virtual', x: `Las personas participantes pueden intervenir mediante las plataformas digitales o herramientas tecnológicas que la Municipalidad autorice, por medio de:
a) Intervenciones orales en tiempo real mediante audio o video.
b) Mensajes escritos en los canales de chat habilitados durante la audiencia.
c) Formularios electrónicos u otros mecanismos digitales dispuestos para la recepción de consultas, observaciones, comentarios o propuestas.
La audiencia debe grabarse íntegramente y el archivo audiovisual forma parte del expediente administrativo. La Municipalidad debe procurar mantener la grabación disponible por medios electrónicos institucionales para consulta pública.` },
  { id: 'participacion-escrita', t: 'Participación escrita', x: `Las personas interesadas pueden presentar observaciones, comentarios, propuestas o recomendaciones por escrito respecto del asunto sometido a consulta, desde la fecha de publicación de la convocatoria y hasta ocho días hábiles posteriores a la celebración de la audiencia, mediante los medios físicos o electrónicos que la Municipalidad disponga.` },
  { id: 'accesibilidad-audiencia', t: 'Accesibilidad universal y brechas digitales', x: `La Municipalidad debe procurar que las audiencias públicas sean accesibles para las personas con discapacidad, las personas adultas mayores y los demás grupos con necesidades específicas de acceso, conforme a la Ley N.º 7600.
Asimismo, debe promover mecanismos alternativos de participación para las personas que no cuenten con acceso a internet o a medios tecnológicos adecuados, de modo que la modalidad virtual amplíe la participación y no la restrinja.` }
  ]
},
{ t: 'Desarrollo de la audiencia',
  arts: [
  { id: 'apertura-audiencia', t: 'Apertura', x: `La audiencia pública es presidida por la Presidencia del Concejo Municipal o por la persona designada formalmente para tal efecto.
Al inicio se informa a las personas participantes sobre el objeto de la actividad, la metodología de participación, el tiempo asignado para las intervenciones y las reglas de orden que regirán su desarrollo.` },
  { id: 'presentacion-tecnica', t: 'Presentación técnica', x: `Previo al período de intervenciones ciudadanas, el equipo técnico responsable realiza una exposición sobre los alcances, objetivos, fundamentos, criterios técnicos y principales implicaciones del instrumento sometido a audiencia.
La presentación debe efectuarse en lenguaje claro y comprensible, sin perjuicio del rigor técnico de la información suministrada.` },
  { id: 'intervenciones', t: 'Intervenciones ciudadanas, orden y registro', x: `Las personas participantes pueden formular preguntas, observaciones, comentarios y recomendaciones relacionadas con el asunto objeto de la audiencia. La Presidencia debe garantizar condiciones de igualdad, respeto y no discriminación, procurando una distribución equitativa de las intervenciones y el uso razonable del tiempo disponible.
Las intervenciones deben realizarse de manera respetuosa y conforme al objeto de la audiencia. No se permiten manifestaciones ofensivas, discriminatorias o que alteren el orden, la seguridad o el adecuado desarrollo de la actividad; la Presidencia puede adoptar las medidas necesarias para preservar el orden y garantizar la continuidad del proceso.
Toda audiencia pública debe registrarse mediante grabación de audio, video o ambos. Las grabaciones, las listas de asistencia, las observaciones recibidas y los demás documentos relacionados forman parte integral del expediente administrativo y están disponibles para consulta conforme a la normativa vigente.` }
  ]
},
{ t: 'Transparencia y seguimiento',
  x: `Que la participación pierde sentido si las observaciones recibidas no reciben respuesta, por lo que este capítulo obliga a registrarlas, responderlas una por una y publicar el resultado.`,
  arts: [
  { id: 'registro-observaciones', t: 'Registro de observaciones', x: `La Municipalidad debe mantener un registro público de todas las observaciones recibidas, que incluya, para cada una: su identificación, el tema tratado, la fecha de recepción y el medio de presentación.` },
  { id: 'informe-respuesta', t: 'Informe de respuesta técnica', x: `Finalizado el período de recepción de observaciones, el equipo técnico elabora un informe de respuesta que debe contener, para cada observación presentada: la recomendación técnica, el resultado final —acogida, acogida parcialmente o no acogida— y la justificación correspondiente.` },
  { id: 'publicacion-informe', t: 'Publicación', x: `El informe de respuesta técnica se publica en el sitio web institucional y forma parte del expediente público del instrumento territorial.` }
  ]
},
{ t: 'Disposiciones finales',
  arts: [
  { id: 'participacion-continua', t: 'Participación continua y audiencias complementarias', x: `La Municipalidad puede realizar talleres, mesas de trabajo, consultas temáticas y otras actividades participativas complementarias a lo largo de la formulación del instrumento territorial. Estas actividades no sustituyen la audiencia pública requerida por la legislación vigente, pero forman parte del proceso participativo y sus resultados deben incorporarse al expediente.` },
  { id: 'archivo-publico', t: 'Archivo público', x: `Toda la documentación, grabaciones, presentaciones, observaciones e informes derivados de las audiencias públicas permanecen disponibles en formato digital como parte del expediente público del instrumento territorial correspondiente.` },
  { id: 'vigencia-09', t: 'Vigencia', x: `El presente reglamento rige a partir de su publicación en el Diario Oficial La Gaceta.` }
  ]
}
]
};

/* 00 Generalidades.
   Es el paraguas de los otros nueve: fija el fundamento jurídico, la jerarquía de fuentes, la
   vigencia, quién aplica e interpreta el plan, qué pasa con lo que ya existía, y el órgano
   que acompaña su aplicación. Conecta las cinco perillas del bloque de gestión que ningún
   otro reglamento tenía como propias: K01 tipo de trámite, K02 estudios requeridos, K03
   situaciones existentes, K04 indicadores de seguimiento y J05 incentivos.

   El capítulo de terminología NO se escribe acá: se arma con {{glosario}} desde el glosario
   de la herramienta. Así una definición se corrige en un solo lugar y llega a la pantalla y
   al reglamento a la vez; antes el riesgo era que el glosario dijera una cosa y el articulado
   otra. Las categorías que describen la herramienta misma —alertas de coherencia, resultados
   y fórmulas— quedan fuera por no tener efecto normativo (ver GLOS_NORM en motor.js). */
window.REG_BASE['00'] = {
id: '00',
t: 'Reglamento de Generalidades',
fuente: 'La conformación de la comisión territorial, los plazos de trámite y las metas de los indicadores de seguimiento son decisiones propias de cada municipalidad.',
caps: [
{ t: 'Generalidades y fundamento',
  x: `Que el artículo 169 de la Constitución Política pone la administración de los intereses y servicios locales a cargo del Gobierno Municipal, y que el artículo 15 de la Ley de Planificación Urbana N.º 4240 reconoce expresamente la competencia y autoridad de las municipalidades para planificar y controlar el desarrollo urbano dentro de su territorio.
Que el artículo 13 del Código Municipal N.º 7794 atribuye al Concejo Municipal fijar la política y las prioridades de desarrollo, dictar sus reglamentos y adoptar medidas de ordenamiento urbano; que el artículo 1 de la Ley de Construcciones encarga a las municipalidades velar por la seguridad, salubridad, comodidad y belleza de las vías públicas y de las edificaciones; y que el artículo 28 de la Ley Orgánica del Ambiente N.º 7554 les asigna responsabilidad sobre el ordenamiento territorial.
Que el plan regulador del cantón de {{canton}} es un instrumento técnico-jurídico que ordena el territorio, da seguridad jurídica a las personas administradas y permite a la Municipalidad ejercer sus competencias de planificación, regulación y control.
Que toda regulación territorial busca armonizar los derechos individuales con la obligación institucional de garantizar el bienestar colectivo; es propio de ella que ciertas expectativas particulares no queden plenamente satisfechas, por lo que el plan procura maximizar los beneficios compartidos y minimizar los impactos negativos.
Que el presente reglamento establece las disposiciones comunes a todos los reglamentos del plan, de modo que lo que es general no deba repetirse en cada uno de ellos.`,
  arts: [
  { id: 'objetivos-plan', t: 'Objetivos del plan regulador', x: `Son objetivos del plan regulador del cantón de {{canton}}:
a) Instaurar un modelo de gestión del territorio que procure la utilización óptima del suelo, resguarde los espacios de protección ambiental y prevenga los efectos del cambio climático.
b) Proteger y promover el aprovechamiento de los espacios e inmuebles de interés histórico, arquitectónico y paisajístico.
c) Asegurar la dotación de servicios públicos y equipamientos de salud, educación y demás necesidades de la población actual y futura.
d) Promover una red vial eficiente que mejore la conectividad y la accesibilidad del cantón e incentive la movilidad sostenible.
e) Regular la ocupación de los espacios vulnerables a amenazas naturales y de las áreas de protección ambiental, y establecer los mecanismos para recuperarlos.
f) Impulsar mecanismos de gestión del desarrollo que minimicen las externalidades negativas de la construcción y garanticen el respeto del modelo de ocupación propuesto.
g) Fortalecer la participación activa y democrática de los distintos actores sociales en la implementación y modificación del plan.` },
  { id: 'jerarquia-fuentes', t: 'Jerarquía de fuentes normativas', x: `Para efectos del ordenamiento territorial y de la planificación y gestión urbana en el cantón, rige el siguiente orden de prelación:
a) La Constitución Política.
b) Los tratados internacionales.
c) Las leyes especiales en la materia: Ley de Planificación Urbana, Ley de Construcciones, Código Municipal y sus concordantes.
d) El resto de las normas con rango de ley.
e) Los decretos ejecutivos, con primacía de las disposiciones especiales sobre la materia.
f) El plan regulador del cantón de {{canton}} y sus reglamentos.
g) El resto de la normativa infralegal.
h) Supletoriamente, los reglamentos emitidos por el INVU conforme al Transitorio II de la Ley de Planificación Urbana.
Por haberse elaborado este plan en consideración del marco jurídico de mayor jerarquía, su aplicación es directa por parte de la persona funcionaria municipal, sin que se requiera verificar caso por caso la viabilidad jurídica de la norma aplicada.` },
  { id: 'ambito-plan', t: 'Ámbito de aplicación y reglamentos que lo integran', x: `El plan regulador se aplica en la totalidad del territorio del cantón de {{canton}}, salvo que un reglamento en particular acote su alcance.
Integran el plan los reglamentos que exige el artículo 21 de la Ley de Planificación Urbana —Zonificación y Forma Urbana, Fraccionamiento y Urbanizaciones, Mapa Oficial, Renovación Urbana y Construcciones— y, adicionalmente, los reglamentos de Generalidades, Vialidad y Movilidad, Espacio Público y Paisaje, Publicidad Exterior y Audiencia Pública.
Forman parte integral del plan los mapas oficiales, las tablas de parámetros por zona, la tabla de usos y los anexos técnicos que cada reglamento identifique.` },
  { id: 'zonas-transecto', t: 'Zonificación por transecto', x: `El plan organiza el territorio mediante un gradiente de zonas que va de lo más natural a lo más urbano, y asigna a cada zona un juego común de parámetros con valores distintos. Las zonas del plan son las siguientes:
{{zonas}}
La estrategia de gestión de cada zona expresa la actitud del plan ante el desarrollo en ella: fomentar, controlar, condicionar, restringir o prohibir. Los parámetros de cada zona constan en el Reglamento de Zonificación y Forma Urbana y en los demás reglamentos según su materia.` }
  ]
},
{ t: 'Aplicación, interpretación y vigencia',
  arts: [
  { id: 'aplicacion-plan', t: 'Aplicación del plan regulador', x: `La administración y aplicación del plan corresponde a las dependencias municipales relacionadas con las materias que cada reglamento regula, y es responsabilidad de la persona funcionaria encargada, quien puede solicitar el criterio de la comisión territorial a que se refiere el capítulo correspondiente de este reglamento.
Ninguna dependencia municipal puede otorgar visados, permisos de construcción, licencias comerciales ni recibir obras que contravengan el plan.` },
  { id: 'interpretacion-plan', t: 'Interpretación del plan regulador', x: `Las regulaciones de este plan procuran ser suficientemente específicas, claras y detalladas para que no sea necesaria su interpretación. Cada reglamento, capítulo y artículo cuenta con las consideraciones que fundamentan sus disposiciones.
Cuando resulte necesario interpretar un punto no previsto, la persona funcionaria encargada elabora una propuesta que se eleva a conocimiento del Concejo Municipal, el cual resuelve a partir del dictamen de la comisión territorial.
Ante discrepancia entre dos reglamentos del plan, prevalece la disposición más específica en la materia de que se trate y, en materia de seguridad, la más restrictiva.` },
  { id: 'vigencia-plan', t: 'Vigencia y revisión del plan', x: `El plan regulador tiene una vigencia proyectada de veinte años a partir de su publicación oficial, con revisiones parciales cada cinco años para evaluar su pertinencia, eficacia y coherencia con las condiciones territoriales, ambientales, sociales, económicas y normativas del cantón.
El cumplimiento del plazo de vigencia no implica por sí solo la derogatoria del plan: en ausencia de una actualización formal, el instrumento continúa siendo válido y de acatamiento obligatorio hasta que sea modificado, actualizado o sustituido mediante los procedimientos legales correspondientes.
Toda modificación debe cumplir el procedimiento del artículo 17 de la Ley de Planificación Urbana N.º 4240, incluida la audiencia pública regulada en su propio reglamento.` }
  ]
},
{ t: 'Trámites y estudios',
  x: `Que no todas las solicitudes requieren el mismo nivel de análisis: una obra menor en una zona consolidada y un proyecto de gran escala en una zona condicionada no pueden seguir la misma ruta, por lo que el plan gradúa el tipo de trámite y los estudios exigibles según la zona en que se ubica el predio.`,
  arts: [
  { id: 'tipo-tramite', t: 'Tipo de trámite según la zona', x: `El tipo de trámite aplicable en cada zona es el siguiente:
{{tabla:K01|Tipo de trámite por zona}}
Los trámites se clasifican en:
a) Directo: la solicitud se resuelve por verificación del cumplimiento de los parámetros de la zona.
b) Con condiciones: la autorización queda sujeta al cumplimiento verificable de condiciones expresas, que deben constar en el acto de aprobación.
c) Plan parcial o planificación de detalle: la solicitud requiere, previamente, la aprobación de un instrumento de detalle conforme al Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo.
d) Con audiencia: la solicitud requiere consulta previa conforme al Reglamento de Audiencia Pública.` },
  { id: 'estudios-requeridos', t: 'Estudios requeridos según la zona', x: `Los estudios técnicos exigibles para tramitar una solicitud en cada zona son los siguientes:
{{tabla:K02|Estudios requeridos por zona}}
La Municipalidad no puede exigir estudios adicionales a los previstos en esta tabla y en la normativa nacional, salvo que un criterio técnico fundamentado acredite una condición particular del predio que lo justifique; ese criterio debe notificarse a la persona solicitante junto con el requerimiento.
Los estudios presentados conservan su validez por el plazo que indique la normativa sectorial aplicable o, en su defecto, por el que fije la Municipalidad mediante acuerdo.` },
  { id: 'requisitos-comunes', t: 'Requisitos comunes de toda solicitud', x: `Toda solicitud relacionada con el uso o la transformación del suelo debe acompañarse, al menos, del plano catastrado del predio, del certificado de uso de suelo cuando corresponda y de la documentación técnica que exija el reglamento aplicable a la materia.
La información aportada se presume veraz y su falsedad acarrea la nulidad del acto que con base en ella se dicte, sin perjuicio de las responsabilidades que correspondan.` }
  ]
},
{ t: 'Situaciones existentes',
  x: `Que un plan nuevo se aplica sobre un territorio ya ocupado, y que negar toda continuidad a lo existente sería tan inviable como permitir que lo existente se amplíe indefinidamente en contra del modelo adoptado; por eso el plan distingue entre reconocer lo que ya está y autorizar su crecimiento.`,
  arts: [
  { id: 'situaciones-existentes', t: 'Régimen de las situaciones existentes', x: `La regla aplicable a las edificaciones, los fraccionamientos y las actividades existentes a la entrada en vigencia del plan es la siguiente, según la zona:
{{tabla:K03|Situaciones existentes por zona}}
Se entiende por uso no conforme la actividad o edificación existente y legalmente establecida antes del plan que la zonificación nueva ya no permitiría.` },
  { id: 'uso-no-conforme', t: 'Continuidad del uso no conforme', x: `El uso no conforme puede continuar en las condiciones en que fue autorizado, con las siguientes limitaciones:
a) No puede ampliarse en área, altura ni intensidad, salvo que la ampliación lo acerque al cumplimiento de los parámetros de la zona.
b) No puede sustituirse por otro uso igualmente no conforme.
c) Si cesa por un plazo continuo mayor al que fije la Municipalidad mediante acuerdo, pierde esa condición y el predio queda sujeto plenamente a los parámetros de la zona.
d) Si la edificación se destruye en una proporción mayor a la que fije la Municipalidad, su reconstrucción debe ajustarse al plan vigente.
[[Fijar el plazo de cese y el porcentaje de destrucción a partir de los cuales el uso no conforme pierde su condición.]]` },
  { id: 'derechos-adquiridos', t: 'Proyectos aprobados antes de la vigencia', x: `Se respetan las aprobaciones, visados y permisos otorgados válidamente antes de la entrada en vigencia del plan, por el plazo de vigencia que les sea propio. Vencido ese plazo sin que la obra se haya iniciado, la solicitud debe ajustarse al plan vigente.
Los rótulos, las obras y las actividades existentes que este plan sujeta a adecuación disponen del plazo que fije cada reglamento para ponerse a derecho.` }
  ]
},
{ t: 'Incentivos urbanísticos',
  x: `Que el plan no actúa solo por prohibición: reconoce que ciertas prácticas de interés público —vivienda asequible, conservación, infraestructura verde, movilidad— merecen un beneficio urbanístico a cambio, y que ese intercambio debe quedar reglado para que sea verificable y no discrecional.`,
  arts: [
  { id: 'incentivos', t: 'Incentivos aplicables por zona', x: `Los incentivos urbanísticos a que puede acceder un proyecto en cada zona son los siguientes:
{{tabla:J05|Incentivos por zona}}
El beneficio concreto que cada incentivo otorga sobre los parámetros de edificabilidad se desarrolla en el Reglamento de Zonificación y Forma Urbana y en el Reglamento de Construcciones; las prácticas que dan derecho a él y su factor de cambio, en el Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo.` },
  { id: 'practicas-incentivables', t: 'Prácticas incentivables', x: `Las prácticas que dan derecho a incentivo, su tipo, su prioridad y el beneficio que generan en cada zona son las siguientes:
{{practicas}}
El acceso a un incentivo requiere acuerdo expreso de la Municipalidad, en el que consten la práctica comprometida, el beneficio otorgado y la forma de verificar su cumplimiento. El incumplimiento de la práctica comprometida deja sin efecto el beneficio y obliga a ajustar la obra a los parámetros ordinarios de la zona.` }
  ]
},
{ t: 'Comisión territorial',
  x: `Que la aplicación y el control del plan es un esfuerzo combinado entre el Concejo Municipal, las personas funcionarias y los grupos organizados del cantón, y que conviene dar a esa colaboración una estructura estable en lugar de resolverla caso por caso.`,
  arts: [
  { id: 'creacion-comision', t: 'Creación y propósito', x: `Créase la comisión territorial del cantón de {{canton}} como comisión permanente del Concejo Municipal, conforme al artículo 13 inciso m) del Código Municipal y al artículo 59 de la Ley de Planificación Urbana, como instancia consultiva en la que personas funcionarias, regidurías y vecinas participan en la elaboración de interpretaciones, informes y dictámenes vinculados a la gestión urbana y a la aplicación del plan.
Su propósito es crear una estructura en la que tanto las personas funcionarias como las vecinas puedan apoyarse para tomar decisiones sobre el ordenamiento y el uso del territorio. La Municipalidad debe garantizarle apoyo administrativo, espacio físico y las demás condiciones necesarias para su operación.` },
  { id: 'funciones-comision', t: 'Funciones', x: `Son funciones de la comisión territorial:
a) Colaborar con la dependencia municipal de planificación en la interpretación del plan.
b) Servir de puente de comunicación entre la Municipalidad y la comunidad para quejas y denuncias.
c) Sugerir al Concejo Municipal modificaciones, suspensiones o derogatorias, totales o parciales, del plan.
d) Atender las denuncias sobre construcciones sin permiso o que incumplan los reglamentos, y velar por que sean verificadas y fiscalizadas.
e) Divulgar las normas del plan y sus posibles modificaciones entre los distintos públicos del cantón.
f) Las demás que le asigne el Concejo Municipal mediante acuerdo.
Cada persona integrante es responsable de conocer el plan, sus reglamentos, mapas y anexos.` },
  { id: 'conformacion-comision', t: 'Conformación y selección', x: `La comisión se integra con representación del Concejo Municipal, de la dependencia municipal de planificación, de los concejos de distrito y de la comunidad, de modo que ninguna de esas representaciones alcance por sí sola la mayoría.
Las personas representantes del Concejo Municipal y de los concejos de distrito se eligen con el cambio de gobierno local, conforme a los procedimientos de las comisiones municipales. La persona funcionaria es designada por la Alcaldía. Las personas representantes de la comunidad se eligen por postulación, acompañada de una nota que exponga las razones del interés; los únicos requisitos son ser habitante comprobado del cantón y mayor de edad.
Nadie puede asumir doble representación en un mismo período. Los puestos pueden ser reelectos.
[[Precisar el número de integrantes por cada representación, según el tamaño del Concejo y la cantidad de distritos del cantón.]]` },
  { id: 'remocion-funcionamiento', t: 'Remoción y funcionamiento', x: `Ante falta de ética o irresponsabilidad comprobada de una persona integrante, las representaciones del Concejo Municipal pueden anular su membresía; tratándose de representantes de concejos de distrito o de la administración, solicitan un nuevo nombramiento, y tratándose de representantes de la comunidad, anuncian la vacante para una nueva postulación.
La comisión sesiona regularmente, no necesariamente de forma periódica, para analizar los asuntos en que las personas funcionarias o administradas pidan apoyo. Cuenta con una coordinación y una secretaría, nombradas anualmente entre sus integrantes. Las decisiones y votaciones se rigen por el Código Municipal.
La comisión puede consultar a personas expertas y convocar asambleas territoriales en casos que requieran la opinión de las personas afectadas.` },
  { id: 'fiscales-territoriales', t: 'Fiscales territoriales', x: `Son fiscales territoriales las personas habitantes del cantón, mayores de edad, registradas ante la comisión, que de forma voluntaria vigilan el cumplimiento del plan. La comisión les proporciona una guía sencilla de las principales normas que debe cumplir la infraestructura en cada zona.
Cuando detecten una irregularidad deben comunicarla por escrito a la comisión, para que la Municipalidad ejecute las acciones administrativas de comprobación. Cualquier persona habitante del cantón tiene derecho a ser fiscal territorial.` }
  ]
},
{ t: 'Administración y seguimiento',
  x: `Que un plan sin seguimiento no se puede evaluar ni corregir, y que la revisión quinquenal exige haber medido algo durante esos cinco años; por eso el plan fija desde su inicio qué se va a medir y con qué meta.`,
  arts: [
  { id: 'dependencia-responsable', t: 'Dependencia responsable', x: `La dependencia municipal de planificación urbana es responsable de administrar el plan, llevar su expediente, mantener actualizados los mapas y el inventario de bienes públicos, atender las consultas de las personas administradas y preparar los informes de seguimiento.
Debe mantener el plan y sus anexos disponibles para consulta pública, en formato físico y electrónico.` },
  { id: 'plan-quinquenal', t: 'Plan quinquenal', x: `La Municipalidad formula y remite al INVU el plan quinquenal de aplicación del plan regulador, en el que programa las obras, los estudios y las acciones necesarias para implementarlo, con su fuente de financiamiento.
El plan quinquenal es el instrumento que vincula el plan regulador con el presupuesto municipal y con el plan de desarrollo cantonal.` },
  { id: 'indicadores-seguimiento', t: 'Indicadores de seguimiento', x: `El seguimiento del plan se realiza mediante los siguientes indicadores y metas, por zona:
{{tabla:K04|Indicadores de seguimiento por zona}}
La dependencia responsable levanta y publica anualmente el valor de cada indicador, y lo incorpora al informe que sirve de base a la revisión quinquenal prevista en el artículo {{art:vigencia-plan}}. Cuando un indicador se aparte sostenidamente de su meta, el informe debe señalar si la causa es de aplicación o de diseño de la norma, y recomendar al Concejo Municipal el ajuste que corresponda.
[[Definir, para cada indicador, la fuente de la que se obtiene el dato y la periodicidad de su levantamiento, de modo que la medición sea repetible por una administración distinta a la que formuló el plan.]]` }
  ]
},
{ t: 'Procedimientos y sanciones',
  arts: [
  { id: 'sanciones-plan', t: 'Sanciones', x: `La infracción a las normas del plan da lugar a las medidas administrativas que la Municipalidad está facultada para imponer: multa, suspensión de la obra, clausura y demolición, según corresponda a la gravedad del incumplimiento.
Además de las infracciones contempladas en el artículo 89 de la Ley de Construcciones, se considera infracción el incumplimiento de las regulaciones establecidas en cualquiera de los reglamentos que integran el plan.
Al tener conocimiento de un incumplimiento, la Municipalidad levanta el informe correspondiente y notifica a la persona infractora para que se ponga a derecho, y comunica a las instituciones nacionales competentes en materia de tránsito, salud o ambiente cuando el hecho recaiga en su ámbito. Cuando el hecho pueda configurar responsabilidad civil o penal, lo pone en conocimiento de la autoridad judicial.` },
  { id: 'responsabilidad-funcionarios', t: 'Responsabilidad de las personas funcionarias', x: `Las personas funcionarias municipales que intervienen en la tramitación de consultas, visados y permisos responden ante las instancias superiores de la Municipalidad y pueden ser corregidas disciplinariamente cuando falten al cumplimiento de las disposiciones de este plan o a las instrucciones que deben acatar en el desempeño de sus tareas, sin perjuicio de las demás responsabilidades que correspondan.` },
  { id: 'recursos-plan', t: 'Recursos administrativos', x: `Toda resolución que dicten las dependencias municipales en aplicación de este plan admite los recursos que regula el Código Municipal.` }
  ]
},
{ t: 'Terminología aplicable',
  x: `Que la aplicación uniforme del plan depende de que sus términos signifiquen lo mismo para quien lo redacta, quien lo aplica y quien lo cumple, y que esa terminología es común a todos los reglamentos y por eso se publica una sola vez en este.`,
  arts: [
  { id: 'definiciones', t: 'Definiciones utilizadas en los reglamentos', x: `Para la aplicación de este plan y de los reglamentos que lo integran, rigen las siguientes definiciones:
{{glosario:Términos normativos|Definiciones utilizadas en los reglamentos}}
Los términos no definidos acá se entienden en el sentido que les dé la normativa nacional aplicable y, en su defecto, en su sentido técnico usual.` },
  { id: 'definiciones-sistema', t: 'Términos del sistema de zonificación', x: `El plan emplea además los siguientes términos propios de su sistema de zonificación por transecto, de los parámetros que fija por zona y de los instrumentos de gestión que habilita:
{{glosario:Transecto y zonas,Parámetros urbanísticos,Usos del suelo,Prácticas incentivables,Instrumentos de gestión|Términos del sistema de zonificación}}` },
  { id: 'acronimos', t: 'Acrónimos utilizados en los reglamentos', x: `{{glosario:Siglas|Acrónimos utilizados en los reglamentos}}` }
  ]
},
{ t: 'Disposiciones finales',
  arts: [
  { id: 'supletoriedad-00', t: 'Normas supletorias', x: `En todo lo no previsto expresamente en los reglamentos de este plan, la Municipalidad recurre supletoriamente a las normas que el INVU y las demás instituciones competentes hayan establecido en la materia, conforme al orden de prelación del artículo {{art:jerarquia-fuentes}}.` },
  { id: 'vigencia-00', t: 'Vigencia y derogatoria', x: `El presente reglamento rige a partir de su publicación en el Diario Oficial La Gaceta, conforme al artículo 17 de la Ley de Planificación Urbana N.º 4240, y deroga las disposiciones reglamentarias municipales anteriores en las materias que regula, en todo lo que se le opongan.
[[Incorporar los transitorios que requiera el cantón, en particular los plazos de adecuación de las situaciones existentes y la fecha de la primera medición de los indicadores de seguimiento.]]` }
  ]
}
]
};
