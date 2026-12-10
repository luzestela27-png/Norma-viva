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
    porQueImporta: "El REINFO se creó como un paso temporal hacia la formalización, pero se ha ampliado varias veces desde 2017. Organizaciones ambientales y gremios advierten que esa permanencia ha permitido que actividades ilegales operen bajo la apariencia de estar \"en proceso\". El 4 de diciembre de 2026 la Cámara de Diputados aprobó un dictamen que cierra el REINFO el 31-12-2026, sin más ampliaciones y con 6 meses de adecuación; ahora lo debe ver el Senado.",
    fechasClave: [
      { fecha: "2016", texto: "D. Leg. 1293: crea el REINFO." },
      { fecha: "2017-2025", texto: "Ampliaciones sucesivas del plazo." },
      { fecha: "Dic. 2025", texto: "Ley 32537: amplía el REINFO hasta el 31-12-2026." },
      { fecha: "04-12-2026", texto: "Diputados aprueban el cierre del REINFO; pasa al Senado." },
      { fecha: "31-12-2026", texto: "Vence el plazo.", destacar: true }
    ],
    fuentes: [
      { texto: "Texto oficial de la Ley 32537 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2471915-1" },
      { texto: "Andina: Diputados aprueban dictamen que propone cerrar el REINFO (4-12-2026)", url: "https://andina.pe/agencia/noticia-peru-chamber-of-deputies-approves-minority-report-proposing-to-end-reinfo-1102634.aspx" },
      { texto: "Actualidad Ambiental (SPDA): Congreso amplía nuevamente el Reinfo", url: "https://www.actualidadambiental.pe/congreso-amplia-nuevamente-el-reinfo-esta-vez-hasta-el-31-de-diciembre-del-2026/" }
    ],
    relacionadas: ["ley-mape", "dleg-1100"],
    pendientes: [
      "Fecha exacta de publicación en El Peruano.",
      "Si el Senado aprueba el cierre del REINFO, actualizar esta ficha."
    ],
    revisada: true
  },
  {
    id: "ley-mape",
    titulo: "Proyecto de Ley MAPE: pequeña minería y minería artesanal",
    tipo: "Proyecto de ley",
    numero: "Por confirmar",
    emisor: "Congreso de la República",
    publicada: "En debate",
    tema: "mineria",
    sector: "congreso",
    estado: "En debate",
    etiquetas: ["MAPE", "REINFO", "pequeña minería", "minería artesanal", "formalización"],
    sumilla: "Propone un nuevo régimen para la pequeña minería y la minería artesanal que reemplazaría al REINFO. Esta ficha sigue su debate en el Congreso.",
    aQuienAfecta: [
      { quien: "Mineros en formalización", como: "Pasarían al régimen que defina la nueva ley." },
      { quien: "Comunidades en zonas mineras", como: "Las reglas de la nueva ley definirán qué actividad se permite cerca de sus territorios." }
    ],
    porQueImporta: "Si no se aprueba antes de que venza el REINFO ni se amplía el plazo, los mineros que no completaron su formalización perderían la protección del registro.",
    fuentes: [{ texto: "Expediente en el Congreso", url: null }],
    relacionadas: ["reinfo-ampliacion-2026"],
    pendientes: ["Número del proyecto y estado actual del debate.", "Enlace al expediente en el Congreso."],
    revisada: false
  },
  {
    id: "dleg-1100",
    titulo: "D. Leg. 1100: interdicción de la minería ilegal",
    tipo: "Decreto legislativo",
    numero: "1100",
    emisor: "Poder Ejecutivo",
    publicada: "2012",
    tema: "mineria",
    sector: "minem",
    estado: "Vigente",
    etiquetas: ["minería ilegal", "interdicción", "zonas de exclusión", "Madre de Dios"],
    sumilla: "Regula la interdicción de la minería ilegal y fija zonas de exclusión minera, con un anexo para Madre de Dios.",
    aQuienAfecta: [
      { quien: "Mineros fuera de las zonas permitidas", como: "Sus operaciones pueden ser objeto de interdicción." },
      { quien: "Comunidades de Madre de Dios", como: "El anexo define dónde no se puede hacer minería en la región." }
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    relacionadas: ["reinfo-ampliacion-2026"],
    pendientes: ["Fecha exacta de publicación.", "Enlace al texto oficial."],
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
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    relacionadas: ["ley-28611"],
    pendientes: ["Enlace al texto oficial."],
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
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    pendientes: ["Enlace al texto oficial."],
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
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    relacionadas: ["ds-015-2013-de", "rd-rompientes"],
    pendientes: ["Enlace al texto oficial."],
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
    id: "rm-523-2026-minem",
    titulo: "Proyecto para cambiar el reglamento ambiental de la explotación minera (D.S. 040-2014-EM): abierto a comentarios",
    tipo: "Resolución ministerial (prepublicación de proyecto)",
    numero: "523-2026-MINEM/DM",
    emisor: "Ministerio de Energía y Minas",
    publicada: "9 de diciembre de 2026 (firmada el 7-12-2026)",
    tema: "eia",
    sector: "minem",
    estado: "Proyecto en consulta",
    plazo: "2026-12-24",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582386-1",
    ultimaRevision: "10-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["minería", "ITS", "Informe Técnico Sustentatorio", "instrumento de gestión ambiental", "D.S. 040-2014-EM", "prepublicación", "participación ciudadana"],
    sumilla: "El MINEM publica, para recibir comentarios, un proyecto de decreto supremo que modifica los artículos 31 y 132 del Reglamento de Protección y Gestión Ambiental para la explotación, beneficio, labor general, transporte y almacenamiento minero (D.S. 040-2014-EM). Busca simplificar la evaluación de los Informes Técnicos Sustentatorios (ITS) de proyectos que ya tienen un instrumento ambiental aprobado. Cualquier persona o entidad puede opinar durante 15 días calendario.",
    aQuienAfecta: [
      { quien: "Titulares mineros con instrumento ambiental aprobado", como: "Podrían tramitar cambios a sus proyectos por ITS con un procedimiento más simple." },
      { quien: "Ciudadanos, comunidades y organizaciones", como: "Pueden enviar comentarios al proyecto dentro del plazo." },
      { quien: "Dirección General de Asuntos Ambientales Mineros (DGAAM)", como: "Recibe, evalúa y sistematiza los comentarios." }
    ],
    queObliga: [
      "Publicar el proyecto de decreto supremo y su exposición de motivos en www.gob.pe/minem el mismo día de esta resolución, para recibir opiniones durante 15 días calendario (art. 1).",
      "Los comentarios se envían a la DGAAM: Av. Las Artes Sur 260, San Borja, Lima, o al correo NOTIFICACIONDGAAM@minem.gob.pe (art. 2).",
      "La DGAAM se encarga de recibir, evaluar y sistematizar los comentarios (art. 3).",
      "El proyecto modificaría el art. 31 (estudios e investigaciones para elaborar el estudio ambiental) y el art. 132 (ITS) del D.S. 040-2014-EM (considerandos)."
    ],
    plazosSanciones: [
      "15 días calendario para comentarios, contados desde el día siguiente de la publicación (art. 1). Si la publicación fue el 9-12-2026, el plazo iría del 10 al 24 de diciembre de 2026 (cálculo propio).",
      "La resolución no fija sanciones: es solo una prepublicación; el decreto supremo todavía no está aprobado."
    ],
    fuentes: [
      { texto: "Texto oficial de la R.M. 523-2026-MINEM/DM en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582386-1" }
    ],
    relacionadas: ["ley-27446"],
    pendientes: [
      "Leer el texto del proyecto de decreto supremo en www.gob.pe/minem: qué dice exactamente la nueva redacción de los arts. 31 y 132.",
      "Confirmar la fecha de cierre de comentarios (calculada: 24-12-2026).",
      "Cuando se apruebe el decreto supremo, actualizar esta ficha."
    ],
    revisada: false
  },
  {
    id: "rm-524-2026-minem",
    titulo: "Proyecto para ampliar las obras mineras que no necesitan nuevo trámite (Reglamento de Procedimientos Mineros): abierto a comentarios",
    tipo: "Resolución ministerial (prepublicación de proyecto)",
    numero: "524-2026-MINEM/DM",
    emisor: "Ministerio de Energía y Minas",
    publicada: "9 de diciembre de 2026 (firmada el 7-12-2026)",
    tema: "mineria",
    sector: "minem",
    estado: "Proyecto en consulta",
    plazo: "2026-12-24",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582387-1",
    ultimaRevision: "10-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["minería", "obras preliminares", "concesión de beneficio", "autorización de explotación", "Informe Técnico Minero", "D.S. 020-2020-EM", "prepublicación"],
    sumilla: "El MINEM publica, para recibir comentarios, un proyecto de resolución ministerial que amplía la lista de \"obras preliminares\" y agrega nuevos casos en los que un titular minero no tendría que pedir una modificación de su concesión de beneficio o de su autorización de explotación, ni la conformidad de un Informe Técnico Minero. Según la resolución, esto aplicaría a componentes ubicados dentro del área del instrumento ambiental vigente y que cuenten con su instrumento ambiental.",
    aQuienAfecta: [
      { quien: "Titulares de concesiones de beneficio y de autorizaciones de explotación", como: "Podrían hacer más obras o cambios sin iniciar un nuevo trámite ante el MINEM." },
      { quien: "Ciudadanos, comunidades y organizaciones", como: "Pueden enviar comentarios al proyecto dentro del plazo." },
      { quien: "Dirección General de Minería", como: "Recibe y analiza los comentarios." }
    ],
    queObliga: [
      "Publicar el proyecto, su exposición de motivos y sus anexos en www.gob.pe/minem el mismo día de esta resolución, para recibir comentarios durante 15 días calendario (art. 1).",
      "Los comentarios se envían a la Dirección General de Minería: Av. Las Artes Sur 260, San Borja, Lima, o al correo crobledo@minem.gob.pe (art. 2).",
      "La Dirección General de Minería recibe, sistematiza y analiza los comentarios (art. 3).",
      "El proyecto ampliaría el listado del numeral 83.6 del art. 83 (obras preliminares) y agregaría excepciones a los numerales 89.1 (Anexo IV, concesión de beneficio) y 105.1 (Anexo X, autorización de explotación) del D.S. 020-2020-EM (considerandos)."
    ],
    plazosSanciones: [
      "15 días calendario para comentarios, contados desde el día siguiente de la publicación (art. 1). Si la publicación fue el 9-12-2026, el plazo iría del 10 al 24 de diciembre de 2026 (cálculo propio).",
      "La resolución no fija sanciones: es solo una prepublicación."
    ],
    fuentes: [
      { texto: "Texto oficial de la R.M. 524-2026-MINEM/DM en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582387-1" }
    ],
    relacionadas: ["rm-523-2026-minem"],
    pendientes: [
      "Leer el proyecto y sus anexos en www.gob.pe/minem: qué obras y qué casos nuevos se agregan.",
      "Confirmar la fecha de cierre de comentarios (calculada: 24-12-2026)."
    ],
    revisada: false
  },
  {
    id: "rd-204-2026-minem-dgh",
    titulo: "Suspenden por hasta 30 días la mezcla obligatoria de biocombustibles y las existencias mínimas de combustibles",
    tipo: "Resolución directoral",
    numero: "204-2026-MINEM/DGH",
    emisor: "Dirección General de Hidrocarburos (MINEM)",
    publicada: "9 de diciembre de 2026 (firmada el 4-12-2026)",
    tema: "clima",
    sector: "minem",
    estado: "Vigente (temporal)",
    plazo: "2027-01-02",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582385-1",
    ultimaRevision: "10-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["hidrocarburos", "biocombustibles", "biodiésel", "etanol", "alcohol carburante", "Diésel B5", "gasoholes", "Fenómeno El Niño", "Osinergmin"],
    sumilla: "Por problemas de abastecimiento (puertos cerrados por oleajes del Fenómeno El Niño 2026-2027 y carreteras cortadas por lluvias), el MINEM exceptúa temporalmente, a nivel nacional, dos obligaciones: mantener existencias mínimas de gasolinas, gasoholes y Diésel B5, y mezclar alcohol carburante con gasolinas y biodiésel B100 con Diésel 2. Rige del 4 de diciembre de 2026 al 2 de enero de 2027 como máximo.",
    aQuienAfecta: [
      { quien: "Productores y distribuidores mayoristas de combustibles", como: "Quedan exceptuados de mantener las existencias mínimas mientras dure la medida." },
      { quien: "Agentes que mezclan biocombustibles", como: "Quedan exceptuados de la mezcla obligatoria de etanol y biodiésel." },
      { quien: "Osinergmin", como: "Debe considerar la medida en sus sistemas de control." },
      { quien: "Ciudadanos", como: "Parte del combustible vendido podría no llevar la mezcla con biocombustibles durante este periodo." }
    ],
    queObliga: [
      "Exceptúa a productores y distribuidores mayoristas del art. 43 del D.S. 045-2001-EM (existencias mínimas de gasolinas, gasoholes y Diésel B5) (art. 1).",
      "Exceptúa de los arts. 7 y 9, y del segundo párrafo de los arts. 12 y 13 del D.S. 021-2007-EM (mezcla de alcohol carburante con gasolinas y de biodiésel B100 con Diésel 2) (art. 2).",
      "Las medidas rigen a nivel nacional por hasta 30 días calendario, del 4-12-2026 al 2-01-2027, y pueden terminar antes si cesa la afectación del abastecimiento (art. 3).",
      "Se comunica a Osinergmin para que actúe en sus sistemas de control (art. 4)."
    ],
    plazosSanciones: [
      "Del 4-12-2026 al 2-01-2027, inclusive (art. 3).",
      "Al terminar la excepción, productores y distribuidores mayoristas tienen hasta 15 días calendario para volver a cumplir (Disposición Complementaria Final Única).",
      "La resolución no fija sanciones."
    ],
    fuentes: [
      { texto: "Texto oficial de la R.D. 204-2026-MINEM/DGH en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582385-1" }
    ],
    relacionadas: [],
    pendientes: [
      "La Disposición Complementaria Final menciona el \"plazo previsto en el artículo 2\", pero el plazo está en el artículo 3: confirmar si hay fe de erratas.",
      "Revisar si se publica una resolución que termine la medida antes del 2-01-2027.",
      "Confirmar si el tema \"Cambio climático\" es el más adecuado para esta ficha."
    ],
    revisada: false
  }
];
