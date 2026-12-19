/*
  FICHAS DE NORMA VIVA
  ====================
  Aquí está todo el contenido de la web. Para agregar una norma, copia una
  ficha completa (desde la llave { hasta la llave },), pégala al final de la
  lista y cambia los textos. Reglas:

  - "id": una palabra corta sin espacios ni tildes, distinta para cada ficha
    (se usa en el enlace: norma-viva.vercel.app/#ficha/ese-id).
  - "tema": uno de los temas de la lista TEMAS (abajo).
  - "sector": uno de los sectores de la lista SECTORES (abajo).
  - "pendientes": datos que aún hay que confirmar. Se muestran en naranja en
    la ficha. Cuando lo confirmes, bórralo de la lista.
  - "revisada": pon true solo cuando tú (o un especialista) haya revisado la
    ficha contra el texto oficial. Mientras sea false, la ficha muestra el
    aviso "Generada con IA, pendiente de revisión".
  - PLANTILLA DE FICHA (campos nuevos, dic-2026):
      urlOficial: enlace al texto oficial (sale como botón "Leer el texto oficial").
      aQuienAfecta: a quién aplica la norma.
      queObliga: 3 a 5 obligaciones concretas, con su artículo.
      plazosSanciones: plazos, multas y otras sanciones, con su artículo.
      ultimaRevision: fecha de la última revisión de la ficha.
    Las fichas ley-28611, ley-27446, ley-29338, dleg-1278 y
    reinfo-ampliacion-2026 ya usan esta plantilla: cópialas como ejemplo.
  - Si una URL todavía no la tienes, pon url: null y la web mostrará
    "enlace oficial por agregar".
*/

window.TEMAS = {
  mineria: "Minería",
  bosques: "Bosques",
  olas: "Olas y rompientes",
  agua: "Agua",
  residuos: "Residuos",
  clima: "Cambio climático",
  eia: "Evaluación de impacto",
  calidad: "Calidad ambiental (ECA)",
  anp: "Áreas naturales protegidas",
  pueblos: "Pueblos indígenas",
  general: "Marco general"
};

window.SECTORES = {
  congreso: "Congreso de la República",
  minam: "Ambiente (MINAM)",
  minem: "Energía y Minas (MINEM)",
  midagri: "Desarrollo Agrario y Riego (MIDAGRI)",
  defensa: "Defensa (DICAPI)"
};

window.FICHAS = [
  {
    id: "reinfo-ampliacion-2026",
    titulo: "Ley 32537: amplía el REINFO hasta el 31 de diciembre de 2026",
    tipo: "Ley",
    numero: "32537",
    emisor: "Congreso de la República",
    publicada: "Diciembre de 2025 (promulgada el 25-12-2025)",
    tema: "mineria",
    sector: "congreso",
    estado: "Vigente",
    plazo: "2026-12-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2471915-1",
    ultimaRevision: "6-dic-2026 · cifras verificadas con el texto oficial",
    etiquetas: ["REINFO", "formalización", "pequeña minería", "minería artesanal", "Ley MAPE", "Madre de Dios", "D. Leg. 1293", "D. Leg. 1107"],
    sumilla: "Modifica el D. Leg. 1293 para extender el proceso de formalización de la pequeña minería y la minería artesanal hasta el 31 de diciembre de 2026, o hasta que entre en vigencia la Ley MAPE, lo que ocurra primero. Además exige actualizar la ubicación de las operaciones y endurece los controles a quienes compran minerales.",
    aQuienAfecta: [
      { quien: "Mineros inscritos en el REINFO", como: "Siguen en proceso de formalización hasta el 31-12-2026 y deben corregir la ubicación de su operación." },
      { quien: "Compradores de oro y otros minerales", como: "Deben verificar el origen del mineral y los datos de quien les vende." },
      { quien: "Gobiernos regionales", como: "Deben entregar al MINEM todo el archivo de la formalización." },
      { quien: "Comunidades en zonas mineras", como: "Especialmente en Madre de Dios, Puno, La Libertad y Arequipa, donde se concentra esta actividad." }
    ],
    queObliga: [
      "El proceso de formalización sigue hasta el 31-12-2026 o hasta que entren en vigencia la Ley MAPE y su reglamento, lo que ocurra primero (artículo único, modifica el art. 6 del D. Leg. 1293).",
      "Los inscritos en el REINFO deben corregir la ubicación real de su operación, solo a través de la Ventanilla Única de Formalización Minera del MINEM.",
      "Quien compra minerales debe verificar su origen: identidad y datos tributarios del vendedor, código de concesión vigente, autorización de explotación y estado en el REINFO (modifica el art. 11 del D. Leg. 1107).",
      "Los gobiernos regionales deben transferir al MINEM todo el archivo documentario de la formalización.",
      "El INEI, con el MINEM y el INGEMMET, hará un censo nacional de pequeña minería y minería artesanal."
    ],
    plazosSanciones: [
      "31-12-2026: termina el proceso de formalización (antes, si entra en vigencia la Ley MAPE).",
      "120 días calendario: para que los inscritos corrijan la ubicación de sus operaciones.",
      "60 días: el Ejecutivo modifica el reglamento del REINFO; los gobiernos regionales entregan el archivo al MINEM; SUNAFIL dicta reglas para verificar que los inscritos tengan a sus trabajadores en planilla; el Ejecutivo presenta un proyecto de régimen tributario para la MAPE.",
      "Censo: debe empezar en 6 meses y terminar en 12 meses.",
      "La ley no fija multas nuevas. La consecuencia expresa es la responsabilidad funcional de los funcionarios regionales que no entreguen el archivo."
    ],
    porQueImporta: "El REINFO se creó como un paso temporal hacia la formalización, pero se ha ampliado varias veces desde 2017. Organizaciones ambientales y gremios advierten que esa permanencia ha permitido que actividades ilegales operen bajo la apariencia de estar \"en proceso\". La nueva Ley MAPE (promulgada el 18-12-2026) cierra el REINFO el 31-12-2026 sin más prórrogas. Solo quienes tengan inscripción vigente a esa fecha pasan a un periodo de adecuación de un año, del 1-1-2027 al 31-12-2027, improrrogable.",
    fechasClave: [
      { fecha: "2016", texto: "D. Leg. 1293: crea el REINFO." },
      { fecha: "2017-2025", texto: "Ampliaciones sucesivas del plazo." },
      { fecha: "Dic. 2025", texto: "Ley 32537: amplía el REINFO hasta el 31-12-2026." },
      { fecha: "04-12-2026", texto: "Diputados aprueban el cierre del REINFO; pasa al Senado." },
      { fecha: "12-12-2026", texto: "El Senado aprueba la Ley MAPE (40 votos a favor)." },
      { fecha: "18-12-2026", texto: "Se promulga la Ley MAPE." },
      { fecha: "31-12-2026", texto: "Cierra el REINFO, sin prórroga.", destacar: true },
      { fecha: "2027", texto: "Año de adecuación, solo para inscritos vigentes." }
    ],
    fuentes: [
      { texto: "El Peruano: se promulga la Ley MAPE (18-12-2026)", url: "https://elperuano.pe/noticia/311418-presidenta-fujimori-promulga-autografa-de-ley-de-la-pequena-mineria-y-mineria-artesanal" },
      { texto: "Texto oficial de la Ley 32537 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2471915-1" },
      { texto: "Andina: Diputados aprueban dictamen que propone cerrar el REINFO (4-12-2026)", url: "https://andina.pe/agencia/noticia-peru-chamber-of-deputies-approves-minority-report-proposing-to-end-reinfo-1102634.aspx" },
      { texto: "Actualidad Ambiental (SPDA): Congreso amplía nuevamente el Reinfo", url: "https://www.actualidadambiental.pe/congreso-amplia-nuevamente-el-reinfo-esta-vez-hasta-el-31-de-diciembre-del-2026/" }
    ],
    relacionadas: ["ley-mape", "dleg-1100"],
    pendientes: [
      "Fecha exacta de publicación en El Peruano.",
      "Agregar el enlace oficial de la Ley MAPE cuando esté en el buscador de El Peruano."
    ],
    revisada: true
  },
  {
    id: "ley-mape",
    titulo: "Ley MAPE: nuevo régimen de la pequeña minería y la minería artesanal",
    tipo: "Ley",
    numero: "32757 (por confirmar)",
    emisor: "Congreso de la República",
    publicada: "Diciembre de 2026 (promulgada el 18-12-2026, edición extraordinaria)",
    tema: "mineria",
    sector: "congreso",
    estado: "Vigente",
    etiquetas: ["MAPE", "REINFO", "pequeña minería", "minería artesanal", "formalización", "mercurio", "minería ilegal"],
    sumilla: "Crea un régimen único y permanente para la pequeña minería y la minería artesanal y cierra el REINFO el 31-12-2026, sin prórroga. Durante 2027 hay un año de adecuación, solo para quienes tengan inscripción vigente en el REINFO a fin de 2026.",
    aQuienAfecta: [
      { quien: "Mineros con REINFO vigente", como: "Pueden seguir operando en sus coordenadas declaradas durante 2027, mientras completan sus requisitos, previa validación del MINEM." },
      { quien: "Mineros con REINFO suspendido o excluidos", como: "No pasan al periodo de adecuación. Los excluidos no se reincorporan, salvo resolución administrativa o judicial firme." },
      { quien: "Titulares de concesiones mineras", como: "Responden de forma solidaria por el daño ambiental si no hay contrato vigente con quien opera y se prueba que participaron." },
      { quien: "Comunidades en zonas mineras", como: "Las nuevas reglas definen quién puede operar y con qué controles cerca de sus territorios." }
    ],
    queObliga: [
      "Contar con autorización previa para iniciar o reiniciar operaciones dentro del régimen único.",
      "Cumplir requisitos de información, trazabilidad del mineral, supervisión y fiscalización.",
      "Eliminar el uso de mercurio hasta el 31-12-2030.",
      "El MINEM sanciona las infracciones y tendrá una Ventanilla Única para las autorizaciones."
    ],
    plazosSanciones: [
      "31-12-2026: termina el proceso de formalización y el REINFO, sin prórroga.",
      "1-1-2027 al 31-12-2027: periodo de adecuación, temporal, improrrogable y de acceso cerrado.",
      "Multas de 1 a 200 UIT, según la categoría del productor (lo detalla el reglamento).",
      "Otras sanciones: amonestación escrita, suspensión de actividades hasta por 180 días, cierre definitivo, comiso y exclusión de los registros.",
      "Penal: minería ilegal, de 5 a 8 años de prisión (art. 307-A del Código Penal); tráfico de minerales ilegales, de 6 a 9 años (art. 307-F)."
    ],
    porQueImporta: "Después de varias prórrogas del REINFO desde 2017, esta ley fija un cierre definitivo. Su efecto real dependerá del reglamento y de que el Estado controle quién sigue operando en 2027.",
    fuentes: [
      { texto: "El Peruano: se promulga la Ley MAPE (18-12-2026)", url: "https://elperuano.pe/noticia/311418-presidenta-fujimori-promulga-autografa-de-ley-de-la-pequena-mineria-y-mineria-artesanal" },
      { texto: "Andina: oficializan la Ley de la Pequeña Minería y Minería Artesanal", url: "https://andina.pe/agencia/noticia-normas-legales-oficializan-ley-de-pequena-mineria-y-mineria-artesanal-1104331.aspx" },
      { texto: "Texto oficial en El Peruano", url: null }
    ],
    relacionadas: ["reinfo-ampliacion-2026", "dleg-1105", "dleg-1100"],
    pendientes: ["Confirmar el número de ley (32757 según Andina) y la fecha exacta de publicación.", "Enlace al texto oficial en El Peruano.", "Confirmar artículos de cada obligación y sanción con el texto oficial."],
    revisada: false
  },
  {
    id: "dleg-1100",
    titulo: "D. Leg. 1100: interdicción de la minería ilegal",
    tipo: "Decreto legislativo",
    numero: "1100",
    emisor: "Poder Ejecutivo",
    publicada: "18 de febrero de 2012",
    tema: "mineria",
    sector: "minem",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/754506-1",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto oficial",
    etiquetas: ["minería ilegal", "interdicción", "zonas de exclusión", "Madre de Dios", "dragas", "decomiso"],
    sumilla: "Declara de interés nacional la interdicción de la minería ilegal: permite decomisar o destruir maquinaria usada en minería ilegal, prohíbe dragas en ríos y define, en un anexo, las únicas zonas de Madre de Dios donde se puede hacer pequeña minería.",
    aQuienAfecta: [
      { quien: "Mineros fuera de las zonas permitidas", como: "Sus operaciones pueden ser objeto de interdicción." },
      { quien: "Comunidades de Madre de Dios", como: "El anexo define dónde no se puede hacer minería en la región." }
    ],
    queObliga: [
      "Para operar se necesita autorización de inicio o reinicio de operaciones; tener solo la concesión o el petitorio no basta (art. 3).",
      "Prohíbe el uso de dragas y artefactos similares en ríos, lagos y otros cursos de agua (art. 5).",
      "En Madre de Dios solo se permite la pequeña minería en las zonas del Anexo 1; fuera de ellas no se otorgan concesiones (Tercera Disposición).",
      "La interdicción la ejecutan el Ministerio Público, la Policía Nacional y la DICAPI, con apoyo de las Fuerzas Armadas (arts. 6 y 7)."
    ],
    plazosSanciones: [
      "Decomiso de maquinaria, equipos e insumos usados en minería ilegal; si no es viable, su destrucción o demolición (art. 7).",
      "Las sanciones penales vienen del Código Penal (delitos ambientales); la Procuraduría puede iniciar acciones (Primera Disposición)."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/754506-1" }],
    relacionadas: ["reinfo-ampliacion-2026", "ley-mape", "dleg-1105"],
    pendientes: ["Confirmar si el anexo de Madre de Dios tuvo modificaciones posteriores."],
    revisada: false
  },
  {
    id: "ley-29763",
    titulo: "Ley Forestal y de Fauna Silvestre (Ley 29763)",
    tipo: "Ley",
    numero: "29763",
    emisor: "Congreso de la República",
    publicada: "2011",
    tema: "bosques",
    sector: "midagri",
    estado: "Vigente",
    etiquetas: ["SERFOR", "bosques", "tala", "concesiones", "fauna silvestre", "deforestación"],
    sumilla: "Fija las reglas para el uso de los bosques, las concesiones forestales y la protección de la fauna silvestre. La autoridad nacional es el SERFOR.",
    aQuienAfecta: [
      { quien: "Concesionarios y madereros", como: "Necesitan títulos habilitantes y planes de manejo para aprovechar el bosque." },
      { quien: "Comunidades nativas y campesinas", como: "Tienen reglas propias para el manejo forestal en sus territorios." }
    ],
    urlOficial: "https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/3579-29763",
    fuentes: [{ texto: "Texto oficial (gob.pe)", url: "https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/3579-29763" }],
    relacionadas: ["ley-28611", "ley-26834"],
    pendientes: ["Completar qué obliga y sanciones con la plantilla nueva."],
    revisada: false
  },
  {
    id: "ley-29338",
    titulo: "Ley de Recursos Hídricos (Ley 29338)",
    tipo: "Ley",
    numero: "29338",
    emisor: "Congreso de la República",
    publicada: "31 de marzo de 2009",
    tema: "agua",
    sector: "midagri",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/330691-1",
    ultimaRevision: "6-dic-2026 · cifras verificadas con el texto oficial",
    etiquetas: ["ANA", "agua", "licencias de uso", "calidad del agua", "vertimientos", "multas"],
    sumilla: "Define quién puede usar el agua, cómo se otorgan los derechos de uso, cómo se autorizan los vertimientos y qué multas hay por usarla o contaminarla sin permiso. La autoridad es la Autoridad Nacional del Agua (ANA).",
    aQuienAfecta: [
      { quien: "Quien usa agua para producir", como: "Agricultores, empresas, mineras, hidroeléctricas y empresas de saneamiento necesitan un derecho de uso." },
      { quien: "Quien vierte aguas residuales", como: "Necesita autorización de la ANA antes de verter en ríos, lagos o el mar." },
      { quien: "Familias y comunidades", como: "El uso primario (beber, cocinar, asearse, sin fines de lucro) no necesita permiso." }
    ],
    queObliga: [
      "Para usar el agua, salvo el uso primario, se necesita un derecho de uso otorgado por la Autoridad Administrativa del Agua (art. 44).",
      "Hay tres clases de derecho de uso: licencia, permiso y autorización de uso de agua (art. 45).",
      "Para verter agua residual tratada en ríos, lagos o el mar se necesita autorización de la ANA, con opinión favorable de las autoridades ambiental y de salud (art. 79), y un instrumento ambiental aprobado (art. 80).",
      "Los titulares pagan, según el caso, retribución por uso de agua, retribución por vertimiento y tarifas de distribución, de infraestructura hidráulica y de monitoreo de aguas subterráneas (art. 90)."
    ],
    plazosSanciones: [
      "Son infracciones, entre otras, usar agua sin derecho, verter sin autorización y contaminar el agua por encima de los parámetros de calidad (art. 120).",
      "Las infracciones se califican como leves, graves o muy graves (art. 121).",
      "Sanción: trabajo comunitario en la cuenca o multa de 0,5 a 10,000 UIT (art. 122). La escala exacta está en el Reglamento."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/330691-1" }],
    relacionadas: ["ley-28611"],
    pendientes: ["Escala de multas del Reglamento de la ley."],
    revisada: true
  },
  {
    id: "dleg-1278",
    titulo: "Ley de Gestión Integral de Residuos Sólidos (D. Leg. 1278)",
    tipo: "Decreto legislativo",
    numero: "1278",
    emisor: "Poder Ejecutivo",
    publicada: "23 de diciembre de 2016",
    tema: "residuos",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/normaslegales/decreto-legislativo-que-aprueba-la-ley-de-gestion-integral-d-decreto-legislativo-n-1278-1466666-4/",
    ultimaRevision: "6-dic-2026 · cifras verificadas con el texto oficial",
    etiquetas: ["residuos", "basura", "municipios", "reciclaje", "SIGERSOL", "residuos peligrosos", "economía circular", "Ley 32212"],
    sumilla: "Establece las obligaciones de hogares, empresas y municipios para separar, almacenar, valorizar y disponer los residuos. Fue modificada por la Ley 32212 (diciembre de 2024).",
    aQuienAfecta: [
      { quien: "Empresas e instituciones (generadores no municipales)", como: "Deben segregar, almacenar, valorizar, declarar y disponer bien sus residuos." },
      { quien: "Hogares y comercios", como: "Deben entregar sus residuos separados según lo que indique su municipalidad." },
      { quien: "Municipalidades", como: "Prestan el servicio de limpieza pública y fiscalizan a los generadores de su zona." }
    ],
    queObliga: [
      "Hogares y generadores municipales: entregar sus residuos segregados al servicio de limpieza pública o a un operador autorizado, según los criterios de su municipalidad (art. 34).",
      "Empresas: segregar y caracterizar sus residuos, almacenarlos en áreas y contenedores adecuados y priorizar su valorización (art. 55).",
      "Empresas: asegurar el tratamiento y la disposición final adecuada de sus residuos (art. 55).",
      "Empresas: llevar un registro interno y reportar la Declaración Anual de Manejo de Residuos en el SIGERSOL (art. 55).",
      "Empresas: presentar los manifiestos de residuos peligrosos (art. 55)."
    ],
    plazosSanciones: [
      "Es infracción no cumplir las obligaciones del decreto o de su reglamento (art. 81).",
      "Las sanciones son las del art. 136 de la Ley General del Ambiente: multas de hasta 30,000 UIT, paralización o clausura, entre otras (art. 82).",
      "Sancionan el OEFA (disposición final), las autoridades sectoriales (residuos de empresas) y las municipalidades (generadores de su jurisdicción)."
    ],
    fechasClave: [
      { fecha: "23-12-2016", texto: "Se publica el D. Leg. 1278." },
      { fecha: "21-12-2024", texto: "Ley 32212: la modifica (limpieza pública como servicio esencial, economía circular, cobro de arbitrios en recibos de servicios)." }
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano (versión original 2016)", url: "https://busquedas.elperuano.pe/normaslegales/decreto-legislativo-que-aprueba-la-ley-de-gestion-integral-d-decreto-legislativo-n-1278-1466666-4/" },
      { texto: "Ley 32212 que modifica el D. Leg. 1278 (texto del Congreso)", url: "https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/32212-TXM.pdf" }
    ],
    relacionadas: ["ley-28611"],
    pendientes: [
      "Revisar si la Ley 32212 cambió el texto de los arts. 34, 55, 81 y 82.",
      "Fecha límite anual para presentar la Declaración de Manejo de Residuos (está en el Reglamento)."
    ],
    revisada: true
  },
  {
    id: "ley-30754",
    titulo: "Ley Marco sobre Cambio Climático (Ley 30754)",
    tipo: "Ley",
    numero: "30754",
    emisor: "Congreso de la República",
    publicada: "2018",
    tema: "clima",
    sector: "minam",
    estado: "Vigente",
    etiquetas: ["cambio climático", "mitigación", "adaptación", "emisiones"],
    sumilla: "Da el marco para las metas de mitigación y adaptación al cambio climático del Perú y reparte las tareas entre las entidades del Estado.",
    urlOficial: "https://busquedas.elperuano.pe/normaslegales/ley-marco-sobre-cambio-climatico-ley-n-30754-1638161-1/",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/normaslegales/ley-marco-sobre-cambio-climatico-ley-n-30754-1638161-1/" }],
    pendientes: ["Completar qué obliga y sanciones con la plantilla nueva."],
    revisada: false
  },
  {
    id: "ley-27446",
    titulo: "Ley del Sistema Nacional de Evaluación del Impacto Ambiental (Ley 27446)",
    tipo: "Ley",
    numero: "27446",
    emisor: "Congreso de la República",
    publicada: "23 de abril de 2001",
    tema: "eia",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=89",
    ultimaRevision: "6-dic-2026 · cifras verificadas con el texto oficial",
    etiquetas: ["SEIA", "SENACE", "estudio de impacto ambiental", "certificación ambiental", "EIA", "DIA", "OEFA"],
    sumilla: "Indica que ningún proyecto que pueda causar impactos ambientales negativos significativos puede empezar sin certificación ambiental, y qué tipo de estudio debe presentar según su nivel de riesgo.",
    aQuienAfecta: [
      { quien: "Titulares de proyectos de inversión", como: "Públicos, privados o mixtos, incluidas obras, comercio y servicios que puedan causar impactos negativos significativos." },
      { quien: "Autoridades que aprueban proyectos", como: "No pueden autorizarlos sin certificación ambiental." },
      { quien: "Comunidades cercanas a proyectos", como: "El estudio ambiental es el momento para conocer y opinar sobre los impactos." }
    ],
    queObliga: [
      "No se puede iniciar la ejecución de un proyecto incluido en el SEIA sin certificación ambiental previa (art. 3).",
      "Ninguna autoridad puede aprobar, autorizar o permitir esos proyectos sin la certificación (art. 3).",
      "El proyecto se clasifica por riesgo: Categoría I, Declaración de Impacto Ambiental (DIA), impactos leves; Categoría II, EIA semidetallado, impactos moderados; Categoría III, EIA detallado, impactos altos (art. 4).",
      "La resolución que aprueba el estudio es la certificación ambiental. La otorgan el SENACE, el sector o el gobierno regional o local, según el proyecto; el MINAM es el ente rector (arts. 12 y 18)."
    ],
    plazosSanciones: [
      "La certificación ambiental pierde vigencia si el titular no inicia la ejecución del proyecto en 5 años (art. 12.2).",
      "La autoridad competente supervisa, controla y sanciona (art. 15). El OEFA fiscaliza y sanciona en los sectores a su cargo (Reglamento, D.S. 019-2009-MINAM).",
      "El incumplimiento puede llevar a sanciones e incluso a la cancelación de la certificación (Reglamento, art. 55)."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano (con su reglamento)", url: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=89" }],
    relacionadas: ["ley-28611"],
    pendientes: [],
    revisada: true
  },
  {
    id: "ley-27280",
    titulo: "Ley 27280: Ley de Preservación de las Rompientes",
    tipo: "Ley",
    numero: "27280",
    emisor: "Congreso de la República",
    publicada: "2000",
    tema: "olas",
    sector: "congreso",
    estado: "Vigente",
    etiquetas: ["olas", "rompientes", "surf", "costa", "Registro Nacional de Rompientes"],
    sumilla: "Protege las olas aptas para la práctica deportiva. Una vez inscrita en el Registro Nacional de Rompientes, no se pueden hacer obras que alteren la ola, como muelles, espigones o rellenos.",
    aQuienAfecta: [
      { quien: "Surfistas y escuelas de surf", como: "Pueden pedir la inscripción de una ola para protegerla." },
      { quien: "Proyectos en la costa", como: "No pueden alterar una rompiente inscrita." }
    ],
    urlOficial: "https://leyes.congreso.gob.pe/Documentos/Leyes/27280.pdf",
    fuentes: [{ texto: "Texto de la ley en el archivo del Congreso (escaneo)", url: "https://leyes.congreso.gob.pe/Documentos/Leyes/27280.pdf" }],
    relacionadas: ["ds-015-2013-de", "rd-rompientes"],
    pendientes: ["Confirmar el título exacto de la ley (el escaneo no se lee bien)."],
    revisada: false
  },
  {
    id: "ds-015-2013-de",
    titulo: "Reglamento de la Ley de Rompientes (D.S. 015-2013-DE)",
    tipo: "Decreto supremo",
    numero: "015-2013-DE",
    emisor: "Ministerio de Defensa",
    publicada: "2013",
    tema: "olas",
    sector: "defensa",
    estado: "Vigente",
    etiquetas: ["rompientes", "olas", "DICAPI", "Marina", "registro"],
    sumilla: "Fija cómo se inscribe una rompiente en el Registro Nacional de Rompientes, a cargo de la Dirección General de Capitanías y Guardacostas (DICAPI).",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    relacionadas: ["ley-27280", "rd-rompientes"],
    pendientes: ["Enlace al texto oficial."],
    revisada: false
  },
  {
    id: "rd-rompientes",
    titulo: "Resoluciones de inscripción de rompientes",
    tipo: "Resoluciones directorales",
    numero: "Varias",
    emisor: "DICAPI (Marina de Guerra)",
    publicada: "Varias fechas",
    tema: "olas",
    sector: "defensa",
    estado: "Vigente",
    etiquetas: ["rompientes", "olas", "DICAPI", "inscripción"],
    sumilla: "Cada ola protegida tiene su propia resolución, con su ubicación y sus límites. Por ejemplo, la R.D. 755-2016-MGP/DGCG.",
    fuentes: [
      { texto: "Ejemplo: R.D. 755-2016-MGP/DGCG en El Peruano", url: "https://busquedas.elperuano.pe/normaslegales/aprueban-la-inscripcion-y-proteccion-de-la-rompiente-denomin-resolucion-directoral-no-755-2016-mgpdgcg-1424881-1/" },
      { texto: "Actualidad Ambiental (SPDA): 11 nuevas olas protegidas por ley", url: "https://www.actualidadambiental.pe/una-buena-noticia-para-el-deporte-11-nuevas-olas-ya-estan-protegidas-por-ley/" }
    ],
    relacionadas: ["ley-27280", "ds-015-2013-de"],
    pendientes: ["Lista completa de olas inscritas, comparada con el registro oficial."],
    revisada: false
  },
  {
    id: "ley-28611",
    titulo: "Ley General del Ambiente (Ley 28611)",
    tipo: "Ley",
    numero: "28611",
    emisor: "Congreso de la República",
    publicada: "15 de octubre de 2005",
    tema: "general",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=74",
    ultimaRevision: "6-dic-2026 · cifras verificadas con el texto oficial",
    etiquetas: ["ambiente", "principios", "derechos ambientales", "norma base", "sanciones", "OEFA", "daño ambiental"],
    sumilla: "Es la norma base del derecho ambiental peruano. Reúne los principios, derechos y deberes ambientales, y fija las sanciones que usan muchas otras normas: multas de hasta 30,000 UIT, paralización de actividades o clausura.",
    aQuienAfecta: [
      { quien: "Empresas y personas con actividades que impactan el ambiente", como: "Responden por sus emisiones, efluentes y descargas, y pueden ser sancionadas." },
      { quien: "Entidades del Estado", como: "Deben aplicar sus principios al aprobar políticas, planes y proyectos." },
      { quien: "Ciudadanos", como: "Tienen derecho a un ambiente saludable, a la información ambiental y a participar en las decisiones." }
    ],
    queObliga: [
      "Todo titular de operaciones responde por las emisiones, efluentes, descargas y demás impactos negativos de su actividad, por acción u omisión (art. 74).",
      "Debe priorizar la prevención del daño en la fuente, en todas las etapas de su operación (art. 75).",
      "Las actividades que puedan causar impactos ambientales significativos deben pasar por el Sistema Nacional de Evaluación del Impacto Ambiental, SEIA (art. 24).",
      "Quien realiza una actividad que puede dañar el ambiente asume los costos de prevención, mitigación y vigilancia (art. 142)."
    ],
    plazosSanciones: [
      "Multa no mayor de 30,000 UIT vigentes a la fecha del pago (art. 136.2).",
      "Otras sanciones: amonestación, decomiso, paralización o restricción de la actividad, suspensión o cancelación del permiso o licencia, y clausura parcial o total del local (art. 136.2).",
      "Pagar la multa no libera de la obligación; si la infracción continúa, puede haber multas de hasta 100 UIT por mes (art. 136.3).",
      "Medidas correctivas: cursos de capacitación ambiental pagados por el infractor, medidas para mitigar el daño, obligaciones compensatorias y procesos de adecuación (art. 136.4).",
      "No tiene un plazo de adecuación general: rige desde 2005."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano (versión actualizada)", url: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=74" }],
    relacionadas: ["ley-27446", "dleg-1278", "ley-29338"],
    pendientes: [],
    revisada: true
  },
  {
    id: "ley-29325",
    titulo: "Ley 29325: Sistema Nacional de Evaluación y Fiscalización Ambiental (OEFA)",
    tipo: "Ley",
    numero: "29325",
    emisor: "Congreso de la República",
    publicada: "5 de marzo de 2009",
    tema: "general",
    sector: "congreso",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/normas/ley-sinefa",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto actualizado (con la Ley 30011)",
    etiquetas: ["OEFA", "SINEFA", "fiscalización ambiental", "multas", "sanciones", "EFA", "medidas correctivas"],
    sumilla: "Crea el sistema que vigila que las empresas y el Estado cumplan las normas ambientales y pone al OEFA a la cabeza. Le da poder para supervisar, investigar, sancionar y ordenar que se repare el daño.",
    aQuienAfecta: [
      { quien: "Empresas con actividades bajo fiscalización del OEFA", como: "Minería, energía, pesca e industria, entre otras: pueden ser supervisadas y sancionadas." },
      { quien: "Entidades de fiscalización ambiental (EFA)", como: "Ministerios, gobiernos regionales y municipalidades que fiscalizan deben seguir las reglas del OEFA." },
      { quien: "Ciudadanía", como: "Puede presentar denuncias ambientales ante el OEFA." }
    ],
    queObliga: [
      "El SINEFA lo forman el MINAM, el OEFA y las entidades de fiscalización ambiental nacionales, regionales y locales (art. 4).",
      "El OEFA tiene funciones evaluadora, supervisora, fiscalizadora y sancionadora, y también normativa (art. 11).",
      "El OEFA tipifica las infracciones y aprueba la escala de sanciones, con base en el art. 136 de la Ley General del Ambiente (art. 19).",
      "Las EFA actúan con independencia, pero deben cumplir las disposiciones que dicte el OEFA como ente rector (art. 7)."
    ],
    plazosSanciones: [
      "Las multas siguen el tope de la Ley General del Ambiente: hasta 30,000 UIT (art. 136 de la Ley 28611).",
      "Medidas cautelares para evitar un daño irreparable: decomiso temporal, paralización o cierre temporal (art. 21).",
      "Medidas correctivas: decomiso definitivo, cierre definitivo y obligación de restaurar, reparar o compensar el daño (art. 22).",
      "Si no se cumple una medida cautelar o correctiva: multa coercitiva de 1 a 100 UIT, que se duplica si el incumplimiento sigue (arts. 21 y 22)."
    ],
    porQueImporta: "Es la norma que le da dientes a la regulación ambiental: sin fiscalización y sanción, las obligaciones de los estudios ambientales quedan en el papel.",
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/ley-sinefa" }],
    relacionadas: ["ley-28611", "ley-27446"],
    pendientes: ["Confirmar si hubo modificaciones posteriores a la Ley 30011 (2013)."],
    revisada: false
  },
  {
    id: "ds-004-2017-minam",
    titulo: "Estándares de Calidad Ambiental (ECA) para Agua",
    tipo: "Decreto supremo",
    numero: "004-2017-MINAM",
    emisor: "Ministerio del Ambiente",
    publicada: "7 de junio de 2017",
    tema: "calidad",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-agua-establecen-disposiciones",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto oficial",
    etiquetas: ["ECA", "agua", "calidad del agua", "ANA", "ríos", "lagunas", "riego", "agua potable", "monitoreo"],
    sumilla: "Fija cuánta contaminación puede tener el agua de ríos, lagos y mar según su uso: para tomar, para recreación, para pesca, para riego o para conservar el ecosistema. Es la vara con la que se mide si un cuerpo de agua está contaminado.",
    aQuienAfecta: [
      { quien: "Empresas con vertimientos o que usan agua", como: "Sus estudios ambientales deben tomar estos valores como referencia." },
      { quien: "Autoridad Nacional del Agua (ANA)", como: "Asigna a cada río, lago o zona marina su categoría." },
      { quien: "Comunidades y usuarios de agua", como: "Pueden comparar los resultados del monitoreo con estos valores." }
    ],
    queObliga: [
      "Cuatro categorías: 1) poblacional y recreacional; 2) extracción y cultivo marino costero y continental; 3) riego de vegetales y bebida de animales; 4) conservación del ambiente acuático (art. 3).",
      "La ANA asigna la categoría de cada cuerpo de agua; si hay varias posibles, prioriza el uso poblacional (art. 4).",
      "Los ECA son referente obligatorio para diseñar y aplicar los instrumentos de gestión ambiental (art. 5).",
      "Los ECA se verifican fuera de la zona de mezcla del vertimiento (art. 7)."
    ],
    plazosSanciones: [
      "No fija multas: superar un ECA no es por sí solo una infracción. Lo sancionable es incumplir los límites y compromisos del estudio ambiental de cada empresa.",
      "No se aplica el ECA cuando el exceso se debe a condiciones naturales comprobadas, como la geología o sequías e inundaciones (art. 6)."
    ],
    porQueImporta: "Cuando una comunidad denuncia un río contaminado, estos valores son la referencia técnica para saber si el agua está por encima de lo permitido.",
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-agua-establecen-disposiciones" }],
    relacionadas: ["ley-29338", "ds-003-2017-minam", "ds-011-2017-minam"],
    pendientes: [],
    revisada: false
  },
  {
    id: "ds-003-2017-minam",
    titulo: "Estándares de Calidad Ambiental (ECA) para Aire",
    tipo: "Decreto supremo",
    numero: "003-2017-MINAM",
    emisor: "Ministerio del Ambiente",
    publicada: "7 de junio de 2017",
    tema: "calidad",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-aire-establecen-disposiciones",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto oficial",
    etiquetas: ["ECA", "aire", "calidad del aire", "PM2.5", "PM10", "contaminación", "estados de alerta"],
    sumilla: "Fija los niveles máximos de 10 contaminantes en el aire que respiramos, como el material particulado (PM2.5 y PM10), el dióxido de azufre y el plomo.",
    aQuienAfecta: [
      { quien: "Empresas que emiten gases o polvo", como: "Sus estudios ambientales deben usar estos valores como referencia." },
      { quien: "Ciudades con aire contaminado", como: "Sirven para medir la calidad del aire y preparar planes para mejorarla." }
    ],
    queObliga: [
      "Regula 10 parámetros: benceno, dióxido de azufre, dióxido de nitrógeno, PM2.5, PM10, mercurio gaseoso, monóxido de carbono, ozono, plomo y sulfuro de hidrógeno (Anexo).",
      "Los ECA son referente obligatorio para los instrumentos de gestión ambiental (art. 2).",
      "El Ministerio de Salud declara los estados de alerta por contaminación del aire, junto con el MINAM (Sexta Disposición)."
    ],
    plazosSanciones: [
      "No fija multas por sí mismo: lo sancionable es incumplir el estudio ambiental o los límites de emisión de cada actividad.",
      "Derogó los ECA de aire anteriores (D.S. 074-2001-PCM y otros)."
    ],
    porQueImporta: "La contaminación del aire afecta la salud en ciudades como Lima y en zonas industriales o mineras. Estos valores permiten saber si el aire es seguro.",
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-aire-establecen-disposiciones" }],
    relacionadas: ["ds-004-2017-minam", "ds-011-2017-minam"],
    pendientes: [],
    revisada: false
  },
  {
    id: "ds-011-2017-minam",
    titulo: "Estándares de Calidad Ambiental (ECA) para Suelo",
    tipo: "Decreto supremo",
    numero: "011-2017-MINAM",
    emisor: "Ministerio del Ambiente",
    publicada: "2 de diciembre de 2017",
    tema: "calidad",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-suelo",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto oficial",
    etiquetas: ["ECA", "suelo", "sitios contaminados", "metales pesados", "arsénico", "plomo", "mercurio", "hidrocarburos", "remediación"],
    sumilla: "Fija cuánto arsénico, plomo, mercurio, hidrocarburos y otras sustancias puede tener el suelo según su uso: agrícola, residencial y parques, o comercial, industrial y extractivo.",
    aQuienAfecta: [
      { quien: "Empresas mineras, petroleras e industriales", como: "Si el suelo supera estos valores por su actividad, deben evaluarlo y remediarlo." },
      { quien: "Vecinos de sitios contaminados", como: "Pueden usar estos valores para saber si el suelo es un riesgo." }
    ],
    queObliga: [
      "Tres usos de suelo con valores distintos: agrícola; residencial y parques; comercial, industrial y extractivo (Anexo).",
      "Ejemplo: el plomo no debe pasar de 70 mg/kg en suelo agrícola, 140 en residencial y 800 en industrial (Anexo).",
      "Si una actividad hace que el suelo supere los ECA, el responsable debe evaluar y, si corresponde, remediar el sitio contaminado (art. 3)."
    ],
    plazosSanciones: [
      "No aplica cuando el exceso es menor que los niveles de fondo, es decir, de origen natural (art. 3).",
      "Las reglas para gestionar sitios contaminados están en el D.S. 012-2017-MINAM."
    ],
    porQueImporta: "Es la referencia para exigir la limpieza de suelos contaminados por relaves, derrames de petróleo o actividad industrial.",
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-suelo" }],
    relacionadas: ["ds-004-2017-minam", "ds-003-2017-minam"],
    pendientes: [],
    revisada: false
  },
  {
    id: "ds-019-2009-minam",
    titulo: "Reglamento de la Ley del SEIA",
    tipo: "Decreto supremo",
    numero: "019-2009-MINAM",
    emisor: "Ministerio del Ambiente",
    publicada: "25 de septiembre de 2009",
    tema: "eia",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/normas/aprueban-reglamento-ley-no-27446-ley-sistema-nacional-evaluacion-impacto",
    ultimaRevision: "19-dic-2026 · preparada con IA, falta revisar artículos",
    etiquetas: ["SEIA", "reglamento", "EIA", "DIA", "certificación ambiental", "participación ciudadana", "SENACE"],
    sumilla: "Desarrolla cómo funciona la evaluación de impacto ambiental: qué proyectos deben presentar estudio, cómo se clasifican, cómo participa la población y qué pasa después de aprobado.",
    aQuienAfecta: [
      { quien: "Titulares de proyectos de inversión", como: "Deben clasificar su proyecto y presentar la DIA o el EIA que corresponda." },
      { quien: "Autoridades ambientales", como: "SENACE, ministerios y gobiernos regionales y locales evalúan y aprueban los estudios." },
      { quien: "Población del área del proyecto", como: "Tiene derecho a participar e informarse durante la evaluación." }
    ],
    queObliga: [
      "Ningún proyecto incluido en el listado del SEIA puede empezar sin certificación ambiental.",
      "El proyecto se clasifica en Categoría I (DIA), II (EIA semidetallado) o III (EIA detallado), según sus impactos.",
      "La participación ciudadana es parte de la evaluación; en los EIA detallados la audiencia pública es obligatoria.",
      "El titular debe cumplir los compromisos de su estudio y actualizarlo cuando cambie el proyecto."
    ],
    plazosSanciones: [
      "La certificación pierde vigencia si el proyecto no empieza en el plazo legal (5 años según la Ley 27446).",
      "Incumplir el estudio aprobado puede llevar a sanciones de la autoridad fiscalizadora (OEFA u otra) e incluso a perder la certificación."
    ],
    porQueImporta: "Es el manual práctico del SEIA: aquí está el detalle de plazos, etapas y derechos de participación que la ley solo enuncia.",
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/aprueban-reglamento-ley-no-27446-ley-sistema-nacional-evaluacion-impacto" }],
    relacionadas: ["ley-27446", "ley-29325"],
    pendientes: ["Agregar el número de artículo de cada obligación.", "Confirmar plazos de evaluación y reglas de actualización del estudio con el texto vigente."],
    revisada: false
  },
  {
    id: "ds-014-2017-minam",
    titulo: "Reglamento de la Ley de Gestión Integral de Residuos Sólidos",
    tipo: "Decreto supremo",
    numero: "014-2017-MINAM",
    emisor: "Ministerio del Ambiente",
    publicada: "21 de diciembre de 2017",
    tema: "residuos",
    sector: "minam",
    estado: "Vigente (con modificaciones)",
    urlOficial: "https://www.gob.pe/institucion/minam/normas-legales/3695-014-2017-minam",
    ultimaRevision: "19-dic-2026 · preparada con IA, falta revisar artículos",
    etiquetas: ["residuos sólidos", "reglamento", "segregación", "residuos peligrosos", "EO-RS", "municipalidades", "SIGERSOL"],
    sumilla: "Desarrolla cómo se aplica la Ley de Residuos Sólidos (D. Leg. 1278): qué deben hacer las municipalidades, las empresas que generan residuos y las empresas operadoras que los recogen, tratan o disponen.",
    aQuienAfecta: [
      { quien: "Empresas que generan residuos", como: "Deben separarlos, almacenarlos bien, declararlos cada año y entregarlos a operadores autorizados." },
      { quien: "Municipalidades", como: "Organizan la recolección, la separación en la fuente y los rellenos sanitarios." },
      { quien: "Empresas operadoras de residuos (EO-RS)", como: "Necesitan registro ante el MINAM para operar." }
    ],
    queObliga: [
      "Separar los residuos en la fuente y entregarlos a una empresa operadora registrada.",
      "Presentar la declaración anual de manejo de residuos en el SIGERSOL.",
      "Usar manifiestos para el traslado de residuos peligrosos.",
      "Las municipalidades deben planificar la gestión de residuos y dar el servicio de limpieza."
    ],
    plazosSanciones: [
      "Las sanciones siguen la Ley General del Ambiente; fiscalizan el OEFA, los sectores y las municipalidades según el caso.",
      "Tuvo modificaciones, entre ellas el D.S. 001-2022-MINAM."
    ],
    porQueImporta: "Define en la práctica quién es responsable de la basura desde que se genera hasta su disposición final.",
    fuentes: [{ texto: "Texto oficial (gob.pe, MINAM)", url: "https://www.gob.pe/institucion/minam/normas-legales/3695-014-2017-minam" }],
    relacionadas: ["dleg-1278", "ley-30884"],
    pendientes: ["Agregar el número de artículo de cada obligación.", "Confirmar que la versión enlazada incluya las modificaciones vigentes."],
    revisada: false
  },
  {
    id: "ley-29785",
    titulo: "Ley 29785: derecho a la consulta previa de los pueblos indígenas",
    tipo: "Ley",
    numero: "29785",
    emisor: "Congreso de la República",
    publicada: "7 de septiembre de 2011",
    tema: "pueblos",
    sector: "congreso",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/normas/ley-derecho-consulta-previa-pueblos-indigenas-originarios-reconocidos",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto oficial",
    etiquetas: ["consulta previa", "pueblos indígenas", "comunidades nativas", "comunidades campesinas", "Convenio 169", "OIT", "Ministerio de Cultura"],
    sumilla: "Obliga al Estado a consultar a los pueblos indígenas antes de aprobar leyes, actos o proyectos que afecten directamente sus derechos colectivos, siguiendo el Convenio 169 de la OIT.",
    aQuienAfecta: [
      { quien: "Pueblos indígenas u originarios", como: "Incluidas comunidades campesinas y nativas que cumplan los criterios de la ley." },
      { quien: "Entidades del Estado", como: "La obligación de consultar es solo del Estado, no de las empresas." },
      { quien: "Proyectos extractivos y de infraestructura", como: "Cuando la medida que los aprueba afecta a pueblos indígenas, debe consultarse antes." }
    ],
    queObliga: [
      "Consultar las medidas legislativas o administrativas que afecten directamente los derechos colectivos de los pueblos indígenas (art. 2).",
      "El proceso tiene 7 etapas: identificar la medida, identificar los pueblos, publicidad, información, evaluación interna, diálogo y decisión (art. 8).",
      "Si hay acuerdo, es obligatorio para ambas partes; si no, el Estado decide, pero debe garantizar los derechos colectivos (art. 15).",
      "El órgano técnico es el Viceministerio de Interculturalidad del Ministerio de Cultura (art. 19)."
    ],
    plazosSanciones: [
      "La ley exige un plazo razonable para que los pueblos analicen la medida (art. 4); el reglamento (D.S. 001-2012-MC) fija los plazos del proceso.",
      "La ley no fija multas; el acuerdo es exigible en sede administrativa y judicial (art. 15)."
    ],
    porQueImporta: "Es la herramienta legal de los pueblos indígenas para ser escuchados antes de que se decidan proyectos en sus territorios.",
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/ley-derecho-consulta-previa-pueblos-indigenas-originarios-reconocidos" }],
    relacionadas: ["ley-27446"],
    pendientes: [],
    revisada: false
  },
  {
    id: "dleg-1105",
    titulo: "D. Leg. 1105: formalización de la pequeña minería y la minería artesanal",
    tipo: "Decreto legislativo",
    numero: "1105",
    emisor: "Poder Ejecutivo",
    publicada: "19 de abril de 2012",
    tema: "mineria",
    sector: "minem",
    estado: "Vigente (régimen reemplazado por la Ley MAPE)",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/778570-2",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto oficial",
    etiquetas: ["formalización minera", "minería informal", "minería ilegal", "pequeña minería", "minería artesanal", "IGAC", "REINFO"],
    sumilla: "Define la diferencia entre minería ilegal e informal y fija los pasos para que un minero informal se formalice. Es la base del proceso que luego se amplió con el REINFO.",
    aQuienAfecta: [
      { quien: "Mineros informales", como: "Personas, empresas o grupos que operan en zonas permitidas y quieren formalizarse." },
      { quien: "Titulares de concesiones", como: "Deben declarar si hay minería informal en su área y pueden firmar contratos con esos mineros." },
      { quien: "Gobiernos regionales", como: "Reciben los trámites y otorgan la autorización final." }
    ],
    queObliga: [
      "Minería ilegal: la que no cumple las normas o se hace en zonas prohibidas. Informal: la que se hace en zonas permitidas por quien inició la formalización (art. 2).",
      "Pasos: declaración de compromisos, titularidad o contrato de la concesión, uso del terreno, autorización de agua, instrumento de gestión ambiental correctivo (IGAC) y autorización de inicio de operaciones (art. 4).",
      "En áreas naturales protegidas se necesita la opinión del SERNANP (art. 11)."
    ],
    plazosSanciones: [
      "El proceso debía terminar en 24 meses, prorrogables (art. 3); se amplió muchas veces hasta el cierre del REINFO el 31-12-2026.",
      "Quien no se formaliza queda en la ilegalidad y expuesto a interdicción (D. Leg. 1100) y sanción penal."
    ],
    porQueImporta: "Para entender el debate sobre el REINFO hay que conocer esta norma: aquí nace la distinción entre ilegal e informal.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/778570-2" }],
    relacionadas: ["reinfo-ampliacion-2026", "ley-mape", "dleg-1100"],
    pendientes: ["Confirmar cómo queda este decreto con la Ley MAPE (qué artículos se derogan)."],
    revisada: false
  },
  {
    id: "ley-26834",
    titulo: "Ley 26834: Ley de Áreas Naturales Protegidas",
    tipo: "Ley",
    numero: "26834",
    emisor: "Congreso de la República",
    publicada: "4 de julio de 1997",
    tema: "anp",
    sector: "congreso",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/normas/ley-areas-naturales-protegidas",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto con modificaciones",
    etiquetas: ["áreas naturales protegidas", "ANP", "SERNANP", "SINANPE", "parques nacionales", "reservas", "zona de amortiguamiento", "áreas de conservación privada"],
    sumilla: "Regula los parques nacionales, reservas y demás áreas naturales protegidas del Perú. Son patrimonio de la Nación y se deben conservar a perpetuidad.",
    aQuienAfecta: [
      { quien: "Proyectos dentro o cerca de un ANP", como: "Solo se autorizan si son compatibles con la categoría y el Plan Maestro, con opinión previa del SERNANP." },
      { quien: "Poblaciones locales", como: "En las áreas de uso directo tienen prioridad para aprovechar los recursos." },
      { quien: "Propietarios privados", como: "Pueden pedir que su predio sea reconocido como Área de Conservación Privada." }
    ],
    queObliga: [
      "Las ANP son patrimonio de la Nación y de dominio público; solo una ley puede reducirlas (arts. 1, 2 y 3).",
      "Hay 9 categorías: parques nacionales, santuarios nacionales, santuarios históricos, reservas paisajísticas, refugios de vida silvestre, reservas nacionales, reservas comunales, bosques de protección y cotos de caza (art. 22).",
      "En parques y santuarios (uso indirecto) no se permite extraer recursos naturales (art. 21).",
      "Las zonas de amortiguamiento alrededor del ANP deben tener actividades que no pongan en riesgo el área (art. 25)."
    ],
    plazosSanciones: [
      "Quien tenía derechos antes de crearse el ANP debe ejercerlos en armonía con sus objetivos (art. 5).",
      "Las infracciones y sanciones están en su reglamento (D.S. 038-2001-AG) y en normas del SERNANP."
    ],
    porQueImporta: "Cerca del 17% del territorio está en áreas protegidas. Esta ley decide qué se puede hacer y qué no en ellas.",
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/ley-areas-naturales-protegidas" }],
    relacionadas: ["ley-29763", "ley-28611"],
    pendientes: ["Confirmar la numeración de artículos (amortiguamiento y derechos previos) con el texto oficial.", "Confirmar el porcentaje del territorio en ANP con cifras del SERNANP."],
    revisada: false
  },
  {
    id: "ley-30884",
    titulo: "Ley 30884: regula el plástico de un solo uso y el tecnopor",
    tipo: "Ley",
    numero: "30884",
    emisor: "Congreso de la República",
    publicada: "19 de diciembre de 2018",
    tema: "residuos",
    sector: "congreso",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/normaslegales/ley-que-regula-el-plastico-de-un-solo-uso-y-los-recipientes-ley-n-30884-1724734-1/",
    ultimaRevision: "19-dic-2026 · preparada con IA a partir del texto oficial",
    etiquetas: ["plástico", "bolsas", "sorbetes", "tecnopor", "ICBPER", "impuesto a las bolsas", "PET", "playas"],
    sumilla: "Reduce el uso de bolsas, sorbetes y envases de tecnopor: prohíbe varios de ellos, obliga a cobrar las bolsas y crea un impuesto por cada bolsa de plástico entregada.",
    aQuienAfecta: [
      { quien: "Supermercados, tiendas y comercios", como: "Deben cobrar cada bolsa y dejar de entregar las prohibidas." },
      { quien: "Fabricantes e importadores de plásticos", como: "Deben registrarse y cumplir los nuevos requisitos." },
      { quien: "Consumidores", como: "Pagan el impuesto por bolsa (ICBPER)." }
    ],
    queObliga: [
      "Prohíbe bolsas, sorbetes y tecnopor en áreas naturales protegidas, playas, museos y entidades públicas (art. 3.1).",
      "Prohíbe sorbetes de plástico, salvo uso médico, para personas con discapacidad, adultos mayores o cuando vienen con el producto (arts. 3.2 y 4.3).",
      "Prohíbe el tecnopor para alimentos y bebidas (art. 3.3).",
      "Las botellas PET deben tener al menos 15% de PET reciclado (art. 10)."
    ],
    plazosSanciones: [
      "Impuesto por bolsa: S/ 0.10 en 2019, subiendo S/ 0.10 por año hasta S/ 0.50 desde 2023 (art. 12).",
      "Las prohibiciones entraron por etapas: 120 días, 12 meses y 36 meses (art. 3).",
      "Fiscalizan el OEFA, PRODUCE, INDECOPI, SERNANP y los gobiernos regionales y locales; las sanciones siguen la Ley General del Ambiente (arts. 8 y 9)."
    ],
    porQueImporta: "Es una de las normas ambientales que más se notan en la vida diaria y un ejemplo de cómo un impuesto cambia hábitos.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/normaslegales/ley-que-regula-el-plastico-de-un-solo-uso-y-los-recipientes-ley-n-30884-1724734-1/" }],
    relacionadas: ["dleg-1278", "ds-014-2017-minam"],
    pendientes: [],
    revisada: false
  },
  {
    id: "ds-040-2014-em",
    titulo: "Reglamento de Protección y Gestión Ambiental para la explotación minera",
    tipo: "Decreto supremo",
    numero: "040-2014-EM",
    emisor: "Ministerio de Energía y Minas",
    publicada: "12 de noviembre de 2014",
    tema: "mineria",
    sector: "minem",
    estado: "Vigente (con modificaciones)",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/1163198-2",
    ultimaRevision: "19-dic-2026 · preparada con IA, falta revisar artículos",
    etiquetas: ["minería", "estudio de impacto ambiental", "explotación", "beneficio", "relaves", "MINEM", "SENACE", "OEFA"],
    sumilla: "Fija las reglas ambientales para la mediana y gran minería en explotación, beneficio, labor general, transporte y almacenamiento: qué estudio ambiental necesitan, cómo se modifica y qué deben cumplir durante la operación.",
    aQuienAfecta: [
      { quien: "Empresas mineras (mediana y gran minería)", como: "Deben tener su estudio ambiental aprobado y cumplir sus compromisos." },
      { quien: "Comunidades del entorno minero", como: "Participan en la evaluación de los estudios y pueden denunciar incumplimientos." }
    ],
    queObliga: [
      "Contar con certificación ambiental antes de iniciar o ampliar actividades mineras.",
      "Cumplir los compromisos del estudio ambiental, los límites de emisión y el monitoreo.",
      "Los cambios al proyecto se aprueban mediante modificación del estudio o informe técnico sustentatorio, según su impacto."
    ],
    plazosSanciones: [
      "El OEFA fiscaliza y sanciona a la mediana y gran minería.",
      "Última modificación registrada: D.S. 006-2025-EM (19-3-2025)."
    ],
    porQueImporta: "Es la norma ambiental central para la minería formal, la actividad con más conflictos socioambientales del país.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/1163198-2" }],
    relacionadas: ["ley-27446", "ley-29325", "ds-019-2009-minam"],
    pendientes: ["Agregar el número de artículo de cada obligación.", "Revisar las modificaciones (D.S. 005-2020-EM, D.S. 006-2025-EM)."],
    revisada: false
  }
];
