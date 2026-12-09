/* Cartas importantes — oficios tipo que la municipalidad necesita enviar en distintos
   momentos del proceso del Plan Regulador: pedir información a otras instituciones, presentar
   al equipo que hace el levantamiento de campo, arrancar el trámite de la variable ambiental
   ante SETENA (y SENARA cuando aplica), convocar la Audiencia Pública y remitir el Plan
   Regulador al INVU para su revisión.

   De dónde sale cada uno (para no inventar un trámite que no existe):
   - El deber de las instituciones públicas de coordinarse y darse información entre sí, con un
     plazo de 3 días naturales para responder (prorrogable si se justifica), es el artículo 6 del
     Reglamento a la Ley de Protección al Ciudadano del Exceso de Trámites y Requisitos
     Administrativos, Decreto Ejecutivo N.°37045-MP-MEIC — es la base legal de la carta de
     solicitud de información.
   - El levantamiento de campo (2.9.1.1 del MAPRIOT) y la recopilación y sistematización de
     datos (2.9.1) son los que piden identificar y traer al Equipo Planificador al terreno.
   - La variable ambiental (2.8 del MAPRIOT, Decreto Ejecutivo N.°44710) es el trámite que arranca
     con una solicitud a SETENA; la resolución hidrogeológica de SENARA aplica solo en los casos
     que cubre el voto de la Sala Constitucional citado en el propio MAPRIOT.
   - La Audiencia Pública (2.12 del MAPRIOT) exige convocatoria en La Gaceta con al menos 15
     días hábiles de antelación.
   - El oficio de remisión del Plan Regulador al INVU y lo que debe adjuntar (transcripción del
     acuerdo del Concejo Municipal, Diagnóstico, Pronóstico, Propuesta, Informe de Audiencia
     Pública, Resolución de SETENA, recibo de pago) están en el numeral 3.1 y las Tablas 8-10.
   - La consulta a pueblos indígenas (2.12.5, Ley N.°7316) solo aplica a cantones con Territorios
     Indígenas; la solicitud formal a la Unidad Técnica de Consulta Indígena (UTCI) es el primer
     paso del procedimiento que describe el MAPRIOT.

   Cada carta es un objeto { id, t, etapa, destinatario, asunto, fundamento, cuerpo }: "cuerpo"
   es un primer borrador con marcadores [ENTRE CORCHETES] para lo que cada municipalidad debe
   completar (nombres, fechas, número de oficio); no es un formato legal cerrado, es un punto de
   partida para que el Órgano Local de Planificación Territorial lo ajuste y lo firme. */

window.CARTAS_DATA = [
  { id: 'solicitud-informacion', etapa: 'Diagnóstico Territorial',
    t: 'Solicitud de información a una institución pública',
    destinatario: '[Nombre de la institución — ej. Instituto Costarricense de Electricidad (ICE)]',
    asunto: 'Solicitud de información para el Diagnóstico Territorial del Plan Regulador del cantón de [CANTÓN]',
    fundamento: 'Art. 6, Reglamento a la Ley de Protección al Ciudadano del Exceso de Trámites y Requisitos Administrativos (Decreto Ejecutivo N.°37045-MP-MEIC) — deber de coordinación interinstitucional; numeral 2.9.1 del MAPRIOT.',
    cuerpo: `La Municipalidad de [CANTÓN] se encuentra elaborando el Diagnóstico Territorial de su Plan Regulador, conforme al Manual de Planes Reguladores como Instrumento de Ordenamiento Territorial (MAPRIOT) del Instituto Nacional de Vivienda y Urbanismo.

Para sustentar este trabajo con información oficial y actualizada, solicitamos respetuosamente la siguiente información, en el formato digital que esa institución disponga: [DETALLAR: ej. cobertura y capacidad de la red de distribución eléctrica en el cantón, proyectos de ampliación previstos, puntos de generación o subestaciones existentes].

De conformidad con el artículo 6 del Reglamento a la Ley de Protección al Ciudadano del Exceso de Trámites y Requisitos Administrativos (Decreto Ejecutivo N.°37045-MP-MEIC), las entidades públicas deben coordinarse e intercambiar la información necesaria para resolver los trámites que se les planteen, en un plazo de tres días naturales, prorrogable solo cuando exista una justificación técnica motivada.

Agradecemos remitir la información a [CORREO/DIRECCIÓN DE CONTACTO DEL ÓRGANO LOCAL DE PLANIFICACIÓN TERRITORIAL]. Quedamos atentos a cualquier consulta adicional que facilite la atención de esta solicitud.` },

  { id: 'autorizacion-campo', etapa: 'Diagnóstico Territorial',
    t: 'Presentación del equipo para el levantamiento de campo',
    destinatario: '[A quien interese / Concejo de Distrito de [DISTRITO] / vecinos del sector]',
    asunto: 'Presentación del equipo técnico que realizará el levantamiento de campo del Diagnóstico Territorial',
    fundamento: 'Numeral 2.9.1.1 del MAPRIOT (Visitas de Campo).',
    cuerpo: `La Municipalidad de [CANTÓN] informa que, como parte de la elaboración del Diagnóstico Territorial de su Plan Regulador, el Equipo Planificador realizará visitas de campo en [DISTRITO(S)/SECTOR(ES)] entre el [FECHA INICIO] y el [FECHA FIN], con el fin de verificar el uso actual del suelo, la infraestructura existente y las condiciones generales del territorio.

Las personas autorizadas a realizar este levantamiento son:
- [NOMBRE, cédula/carné profesional, cargo]
- [NOMBRE, cédula/carné profesional, cargo]

Se solicita a las autoridades distritales, fuerzas de policía y vecinos del sector brindar a este equipo las facilidades razonables para desarrollar su labor, la cual se limita a observación directa y registro fotográfico o cartográfico desde el espacio público, sin que implique ingreso a propiedad privada sin autorización expresa de la persona propietaria.

Cualquier consulta sobre esta actividad puede dirigirse a [NOMBRE DE CONTACTO Y TELÉFONO DEL ÓRGANO LOCAL DE PLANIFICACIÓN TERRITORIAL].` },

  { id: 'solicitud-setena', etapa: 'Incorporación de la Variable Ambiental',
    t: 'Solicitud a SETENA — inicio de la variable ambiental',
    destinatario: 'Secretaría Técnica Nacional Ambiental (SETENA)',
    asunto: 'Solicitud de inicio del proceso de incorporación de la variable ambiental del Plan Regulador del cantón de [CANTÓN]',
    fundamento: 'Decreto Ejecutivo N.°44710 (metodologías EIVA-POT); numeral 2.8 del MAPRIOT.',
    cuerpo: `La Municipalidad de [CANTÓN] se encuentra formulando su Plan Regulador y, en cumplimiento del Decreto Ejecutivo N.°44710, solicita a esa Secretaría dar inicio al proceso de incorporación de la variable ambiental, bajo la metodología de [ELEGIR: Índice de Fragilidad Ambiental (EIVA-POT) / Diagnóstico Ambiental-Resumen de Información Complementaria-Informe de Medidas (DAM-RIC-IME)].

Se adjunta a la presente: el mapa base del área de planificación, la delimitación preliminar del área a planificar y [DEMÁS INSUMOS CARTOGRÁFICOS DISPONIBLES].

Solicitamos la orientación de esa Secretaría sobre los requisitos específicos, los plazos previstos y los pasos siguientes del trámite, para la obtención oportuna de la viabilidad ambiental del instrumento propuesto.

Quedamos a su disposición para ampliar cualquier información que se requiera, a través de [NOMBRE DE CONTACTO DEL ÓRGANO LOCAL DE PLANIFICACIÓN TERRITORIAL].` },

  { id: 'solicitud-senara', etapa: 'Incorporación de la Variable Ambiental',
    t: 'Solicitud de resolución hidrogeológica a SENARA',
    destinatario: 'Servicio Nacional de Aguas Subterráneas, Riego y Avenamiento (SENARA)',
    asunto: 'Solicitud de análisis y resolución hidrogeológica para el Plan Regulador del cantón de [CANTÓN]',
    fundamento: 'Voto de la Sala Constitucional citado en el numeral 3.1 y Tabla 8 del MAPRIOT (aplica solo cuando el área de planificación está cubierta por la jurisdicción que ese voto establece).',
    cuerpo: `La Municipalidad de [CANTÓN] se encuentra formulando su Plan Regulador y, dado que el área de planificación está comprendida dentro de la cobertura que establece el voto de la Sala Constitucional en materia de protección de aguas subterráneas, solicita a ese Servicio el análisis y la resolución hidrogeológica correspondiente.

Se adjunta el mapa base y la delimitación del área de planificación para orientar el análisis.

Agradecemos indicar los requisitos y el plazo estimado para contar con dicha resolución, de forma que pueda incorporarse al expediente que se remitirá al INVU junto con el resto de los entregables del Plan Regulador.` },

  { id: 'comunicacion-concejo', etapa: 'Trámite de Revisión',
    t: 'Transcripción del acuerdo del Concejo Municipal',
    destinatario: 'Alcaldía Municipal / Órgano Local de Planificación Territorial',
    asunto: 'Transcripción del acuerdo del Concejo Municipal que avala la remisión del Plan Regulador al INVU',
    fundamento: 'Numeral 3.1 y Tabla 8 del MAPRIOT (primer documento exigido en el oficio de remisión).',
    cuerpo: `Quien suscribe, Secretario(a) del Concejo Municipal de [CANTÓN], hace constar que en la sesión [ORDINARIA/EXTRAORDINARIA] N.°[NÚMERO], celebrada el [FECHA], artículo [NÚMERO], el Concejo Municipal acordó:

"Avalar la remisión del Plan Regulador del cantón de [CANTÓN] ante el Instituto Nacional de Vivienda y Urbanismo (INVU), para su respectiva revisión, de conformidad con lo establecido en la Ley de Planificación Urbana N.°4240 y el Manual de Planes Reguladores como Instrumento de Ordenamiento Territorial (MAPRIOT)."

Acuerdo [DEFINITIVAMENTE APROBADO / EN FIRME], según consta en el acta respectiva.

Se extiende la presente transcripción para los fines correspondientes.` },

  { id: 'oficio-remision-invu', etapa: 'Trámite de Revisión',
    t: 'Oficio de remisión del Plan Regulador al INVU',
    destinatario: 'Instituto Nacional de Vivienda y Urbanismo (INVU)',
    asunto: 'Remisión del Plan Regulador del cantón de [CANTÓN] para su revisión',
    fundamento: 'Numeral 3.1 y Tablas 8-10 del MAPRIOT (Remisión del Plan Regulador para revisión).',
    cuerpo: `La Municipalidad de [CANTÓN] remite a ese Instituto, para su revisión, el Plan Regulador del cantón, elaborado de conformidad con el Manual de Planes Reguladores como Instrumento de Ordenamiento Territorial (MAPRIOT).

El Órgano Local de Planificación Territorial está conformado por: [NOMBRES Y CARGOS]. El Equipo Planificador está conformado por: [NOMBRES Y CARGOS, O INDICAR SI COINCIDE CON EL ANTERIOR].

Se adjunta la siguiente documentación:
- Transcripción del acuerdo del Concejo Municipal que avala esta remisión (sesión [NÚMERO] del [FECHA]).
- Diagnóstico Territorial (informes por eje y Atlas Cartográfico).
- Pronóstico Territorial.
- Propuesta del Plan Regulador: Política de Desarrollo Urbano, Reglamentos de Desarrollo Urbano y Atlas Cartográfico de la Propuesta.
- Informe de Audiencia Pública.
- Resolución Ambiental de SETENA y su cartografía.
- Análisis y resolución de SENARA [CUANDO APLIQUE].
- Recibo de pago al INVU por concepto de revisión del Plan Regulador.

Quedamos atentos a la asignación del número de trámite y a cualquier observación que esa revisión genere, a través de [NOMBRE DE CONTACTO DEL ÓRGANO LOCAL DE PLANIFICACIÓN TERRITORIAL].` },

  { id: 'convocatoria-audiencia', etapa: 'Audiencia Pública',
    t: 'Convocatoria a Audiencia Pública (para La Gaceta)',
    destinatario: 'Diario Oficial La Gaceta / población del cantón de [CANTÓN]',
    asunto: 'Convocatoria a Audiencia Pública del Plan Regulador del cantón de [CANTÓN]',
    fundamento: 'Numeral 2.12 del MAPRIOT — convocatoria con al menos quince días hábiles de antelación.',
    cuerpo: `La Municipalidad de [CANTÓN] convoca a la población en general a la Audiencia Pública de la propuesta de Plan Regulador del cantón, de conformidad con la Ley de Planificación Urbana N.°4240 y el MAPRIOT.

Fecha: [FECHA]
Hora: [HORA]
Lugar: [LUGAR]

La propuesta completa (Diagnóstico Territorial, Pronóstico Territorial, Política de Desarrollo Urbano, Reglamentos de Desarrollo Urbano y Atlas Cartográfico) estará disponible para consulta previa, a partir del [FECHA], en [OFICINA MUNICIPAL / SITIO WEB].

Las personas interesadas podrán presentar sus observaciones de forma verbal durante la Audiencia o por escrito, dirigidas a [DIRECCIÓN/CORREO], hasta el [FECHA LÍMITE].

Se extiende esta convocatoria con al menos quince días hábiles de antelación a la fecha de la Audiencia, conforme lo exige el MAPRIOT.` },

  { id: 'solicitud-consulta-indigena', etapa: 'Audiencia Pública',
    t: 'Solicitud de consulta a pueblos indígenas (UTCI)',
    destinatario: 'Unidad Técnica de Consulta Indígena (UTCI), Ministerio de Justicia y Paz',
    asunto: 'Solicitud de inicio del proceso de Consulta a Pueblos Indígenas — Plan Regulador del cantón de [CANTÓN]',
    fundamento: 'Ley N.°7316 (Convenio 169 OIT); numeral 2.12.5 del MAPRIOT — aplica solo a cantones con Territorios Indígenas dentro de su jurisdicción.',
    cuerpo: `La Municipalidad de [CANTÓN], como entidad responsable del Plan Regulador del cantón, presenta ante esa Unidad Técnica la solicitud formal para iniciar el proceso de Consulta a Pueblos Indígenas, dado que el Área de Planificación incluye el(los) Territorio(s) Indígena(s) de [NOMBRE DEL/LOS TERRITORIO(S)].

Se detalla a continuación la información requerida por el artículo 28 del Decreto que regula la materia:
- Descripción general de la propuesta del Plan Regulador: [RESUMEN].
- Pueblos indígenas y territorios que podrían verse afectados: [DETALLE].
- Derechos colectivos que podrían resultar impactados: [DETALLE, cuando se haya identificado alguno].

Quedamos atentos a la revisión de admisibilidad de esta solicitud y a la coordinación de los acuerdos preparatorios para la consulta, a través de [NOMBRE DE CONTACTO DEL ÓRGANO LOCAL DE PLANIFICACIÓN TERRITORIAL].` }
];
