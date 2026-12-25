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
  defensa: "Defensa (DICAPI)",
  produce: "Producción (PRODUCE)",
  vivienda: "Vivienda, Construcción y Saneamiento"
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
    id: "ds-019-2026-vivienda",
    titulo: "Cambian las reglas ambientales para proyectos de vivienda, agua y saneamiento (D.S. 019-2026-VIVIENDA)",
    tipo: "Decreto supremo",
    numero: "019-2026-VIVIENDA",
    emisor: "Ministerio de Vivienda, Construcción y Saneamiento",
    publicada: "24 de diciembre de 2026",
    tema: "eia",
    sector: "vivienda",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586748-4",
    ultimaRevision: "25-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["DIA", "saneamiento", "agua potable", "vivienda", "pozos", "aguas residuales", "vertimientos", "reúso", "ANA", "SERNANP", "D.S. 015-2012-VIVIENDA"],
    sumilla: "Modifica el Reglamento de Protección Ambiental del sector Vivienda (D.S. 015-2012-VIVIENDA) para que la evaluación ambiental de estos proyectos sea más rápida. Permite evaluar obras públicas por tramos, avisar algunos cambios sin evaluación previa y perforar pozos de inmediato en emergencias. También libera de algunos trámites a pozos y a descargas pequeñas de aguas residuales.",
    aQuienAfecta: [
      { quien: "Titulares de proyectos de vivienda, urbanismo, construcción y saneamiento", como: "Cambian los plazos y trámites para obtener o modificar su estudio ambiental." },
      { quien: "Empresas prestadoras de agua y saneamiento", como: "Pueden perforar pozos en emergencias y conservar pozos de reserva, con condiciones." },
      { quien: "Entidades públicas que ejecutan obras por etapas", como: "Pueden tramitar un instrumento ambiental por cada tramo." },
      { quien: "Comunidades vecinas a las obras", como: "Algunos cambios de un proyecto ya no pasarán por una evaluación previa; basta un aviso a la autoridad." }
    ],
    queObliga: [
      "Comunicar los cambios menores de la lista del Anexo V a la autoridad competente y a la entidad de fiscalización ambiental antes de hacerlos. Es una declaración jurada y no se evalúa previamente (art. 29).",
      "Esa vía no procede si el cambio se superpone, sin estar previsto en el estudio, con cuerpos de agua, áreas naturales protegidas, patrimonio arqueológico, ecosistemas frágiles o reservas indígenas, entre otros (art. 29.4).",
      "Las obras públicas por tramos pueden tener un instrumento ambiental para cada uno, tramitado antes de ejecutarlo. No aplica a proyectos que en conjunto requieran un estudio detallado, categoría III (art. 10-A).",
      "En una emergencia, los prestadores pueden perforar pozos sin los títulos previos de la ANA, pero deben avisar antes a la ANA y a la entidad de fiscalización (décima primera disposición complementaria final que se incorpora al reglamento).",
      "Los proyectos con DIA o Ficha Técnica Ambiental que descargan 10 litros por segundo o menos no necesitan autorización de reúso, si el agua se usa para los mismos fines de su licencia (novena disposición complementaria final que se incorpora al reglamento)."
    ],
    plazosSanciones: [
      "30 días hábiles como máximo para evaluar una DIA: hasta 20 de revisión y hasta 10 para resolver. Si la autoridad no responde, se aplica el silencio negativo (art. 11-B).",
      "10 días hábiles para levantar observaciones, prorrogables una sola vez por hasta 10 más (art. 11-B).",
      "1 año desde que termina la última etapa de una obra por tramos para presentar la actualización del instrumento ambiental de mayor categoría (art. 10-A).",
      "Pozos de emergencia: hasta 30 días hábiles para comunicar que terminó la perforación y, desde esa comunicación, 1 año improrrogable para iniciar el trámite de los títulos (décima primera disposición complementaria final que se incorpora).",
      "120 días hábiles, desde el día siguiente a la publicación, para que el ministerio actualice la Hoja de Ruta de Economía Circular en Agua Potable y Saneamiento al 2030 (segunda disposición complementaria final del decreto).",
      "El decreto no fija multas ni sanciones nuevas."
    ],
    porQueImporta: "Define cuánto control ambiental previo tienen obras como redes de agua, plantas de tratamiento, pozos y viviendas. También deroga el D.S. 016-2012-VIVIENDA, que tenía los criterios para evaluar proyectos de saneamiento.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586748-4" }
    ],
    relacionadas: ["ley-27446", "ley-29338"],
    pendientes: [
      "Fecha de entrada en vigencia: el texto revisado no la fija de forma expresa.",
      "Lista completa de actividades de los Anexos IV y V, y sus condiciones.",
      "Umbrales del listado de inclusión que definen qué proyectos necesitan certificación ambiental.",
      "Comparar cada plazo y número de artículo con el texto oficial."
    ],
    revisada: false
  },
  {
    id: "ds-014-2026-minam-metales",
    titulo: "Plan para personas expuestas a metales pesados se amplía hasta 2031 (D.S. 014-2026-MINAM)",
    tipo: "Decreto supremo",
    numero: "014-2026-MINAM",
    emisor: "Ministerio del Ambiente (MINAM)",
    publicada: "24 de diciembre de 2026",
    tema: "general",
    sector: "minam",
    estado: "Vigente",
    plazo: "2031-12-25",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586752-1",
    ultimaRevision: "25-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["metales pesados", "salud ambiental", "contaminación", "Plan Especial Multisectorial", "D.S. 037-2021-MINAM", "remediación"],
    sumilla: "Amplía por cinco años el Plan Especial Multisectorial para las personas expuestas a metales pesados y otras sustancias químicas tóxicas, aprobado en 2021. El plan seguirá del 25 de diciembre de 2026 al 25 de diciembre de 2031, con cronogramas e indicadores actualizados.",
    aQuienAfecta: [
      { quien: "Personas y comunidades expuestas a metales pesados y otros tóxicos", como: "Continúa el plan del Estado para atender su situación." },
      { quien: "Ministerios, gobiernos regionales y municipalidades", como: "Deben ejecutar las acciones que les tocan según el Anexo." }
    ],
    queObliga: [
      "El plan se amplía cinco años. Solo se ajustan el plazo y los instrumentos de seguimiento, según el Anexo (art. 1).",
      "Las entidades nacionales, regionales y locales deben ejecutar las acciones que correspondan a sus competencias (art. 2).",
      "La implementación es progresiva y se paga con el presupuesto de cada entidad y, si corresponde, con cooperación. No hay recursos adicionales del Tesoro Público (art. 3)."
    ],
    plazosSanciones: [
      "Del 25-12-2026 al 25-12-2031: nuevo periodo del plan (art. 1).",
      "El decreto no fija sanciones."
    ],
    porQueImporta: "Según el balance 2022-2025 que cita el propio decreto, cerca del 50 % de las 81 actividades del plan se ejecutó, el 37 % está en proceso y el 13 % sigue pendiente. La ampliación da más tiempo, pero no más presupuesto.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586752-1" },
      { texto: "Infobae: el Gobierno prorroga cinco años el plan de metales pesados (24-12-2026)", url: "https://infobae.com/peru/2026/12/24/el-gobierno-de-peru-prorroga-otros-cinco-anos-su-plan-de-atencion-a-poblaciones-expuestas-a-metales-pesados" }
    ],
    relacionadas: ["ley-28611"],
    pendientes: [
      "Contenido del Anexo: cronograma, indicadores y responsables. No se pudo revisar.",
      "Lista de zonas priorizadas por el plan.",
      "Comparar fechas y porcentajes con el texto oficial."
    ],
    revisada: false
  },
  {
    id: "rpcd-207-2026-oefa-ima",
    titulo: "OEFA habilita a un nuevo grupo de empresas para registrar en línea sus monitoreos ambientales (Módulo IMA, sexta fase)",
    tipo: "Resolución de Presidencia del Consejo Directivo",
    numero: "000207-2026-OEFA/PCD",
    emisor: "Organismo de Evaluación y Fiscalización Ambiental (OEFA)",
    publicada: "24 de diciembre de 2026",
    tema: "general",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586743-1",
    ultimaRevision: "25-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["OEFA", "monitoreo ambiental", "Módulo IMA", "fiscalización ambiental", "informes"],
    sumilla: "El Módulo IMA es el sistema en línea donde las empresas que fiscaliza el OEFA registran sus informes de monitoreo ambiental. Se habilita por fases. Esta resolución aprueba la lista de titulares de la sexta fase y ajusta las fechas de las dos siguientes.",
    aQuienAfecta: [
      { quien: "Empresas y titulares fiscalizados por el OEFA incluidos en la sexta fase", como: "Quedan habilitados para usar el Módulo IMA." },
      { quien: "Titulares de las fases séptima y octava", como: "Ya tienen un mes previsto para su habilitación." }
    ],
    queObliga: [
      "Ajusta el cronograma de habilitación de las fases que faltan (art. 1).",
      "Aprueba la lista de titulares habilitados en la sexta fase, que está en el Anexo (art. 2).",
      "La lista se publica en el portal institucional y en el portal de transparencia del OEFA (art. 3)."
    ],
    plazosSanciones: [
      "Diciembre de 2026: sexta fase (art. 1).",
      "Enero de 2027: séptima fase (art. 1).",
      "Junio de 2027: octava fase (art. 1).",
      "La resolución no fija sanciones ni nuevos plazos para entregar informes."
    ],
    porQueImporta: "Los informes de monitoreo muestran si una empresa cumple sus compromisos ambientales. Tenerlos en un solo sistema ayuda al OEFA a detectar problemas más rápido.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586743-1" },
      { texto: "IUS Latin: Resolución 00028-2021-OEFA/CD, que creó el Módulo IMA", url: "https://iuslatin.pe/oefa-aprueban-el-procedimiento-de-registro-de-informes-de-monitoreo-ambiental-resolucion-00028-2021-oefa-cd/" }
    ],
    relacionadas: ["ley-28611", "ley-27446"],
    pendientes: [
      "Lista de empresas de la sexta fase: está en el Anexo, en la web del OEFA.",
      "Desde cuándo es obligatorio el uso del módulo para cada fase y qué pasa si no se usa (Resolución 00028-2021-OEFA/CD)."
    ],
    revisada: false
  },
  {
    id: "rm-454-2026-produce-anguila",
    titulo: "Cuota de pesca de anguila 2027: 5 733 toneladas (R.M. 00454-2026-PRODUCE)",
    tipo: "Resolución ministerial",
    numero: "00454-2026-PRODUCE",
    emisor: "Ministerio de la Producción (PRODUCE)",
    publicada: "24 de diciembre de 2026",
    tema: "general",
    sector: "produce",
    estado: "Vigente",
    plazo: "2027-12-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586620-1",
    ultimaRevision: "25-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["pesca", "anguila", "cuota", "IMARPE", "talla mínima", "embarcaciones de menor escala"],
    sumilla: "Fija en 5 733 toneladas la cantidad máxima de anguila que se puede pescar en 2027. Solo pueden hacerlo embarcaciones de menor escala con permiso vigente. También pone reglas para proteger a los ejemplares pequeños.",
    aQuienAfecta: [
      { quien: "Armadores de embarcaciones de menor escala con permiso para anguila", como: "Pueden pescar hasta que se alcance la cuota y deben reportar a diario." },
      { quien: "Plantas que procesan anguila", como: "Solo pueden recibir pesca autorizada y que cumpla la talla." }
    ],
    queObliga: [
      "Pescar solo con permiso vigente, equipo satelital y descarga en puntos autorizados, y presentar una declaración jurada diaria (art. 2, literal A).",
      "Las plantas solo procesan anguilas de 42 cm o más, con una tolerancia de 20 % por debajo de esa talla, y declaran a diario lo que reciben (art. 2, literal B).",
      "Devolver al mar, durante la faena, los ejemplares menores a la talla mínima atrapados en las trampas (art. 3.1).",
      "Llevar a bordo a un técnico del IMARPE cuando este lo pida, y dar facilidades para el muestreo y la fiscalización (art. 4)."
    ],
    plazosSanciones: [
      "31-12-2027: fecha máxima de la pesca. Puede cerrar antes si se alcanza la cuota o si lo recomienda el IMARPE (art. 1).",
      "Suspensión de hasta 7 días en una zona si los ejemplares pequeños superan el 20 % durante 3 días seguidos o 5 días alternos en una semana. Si se repite, el plazo se duplica (art. 3.2).",
      "La resolución no fija montos de multa: remite a la Ley General de Pesca y al Reglamento de Fiscalización y Sanción, D.S. 017-2017-PRODUCE (art. 6)."
    ],
    porQueImporta: "Según el IMARPE, citado en la resolución, la anguila está en plena explotación y el 22,6 % de los ejemplares de 2026 estuvo por debajo de la talla mínima, más que el 20 % permitido.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586620-1" }
    ],
    relacionadas: [],
    pendientes: [
      "Fecha exacta de inicio de la temporada 2027.",
      "Lista de puntos de desembarque autorizados: se aprueba en otra resolución.",
      "Comparar cuota, tallas y tolerancias con el texto oficial."
    ],
    revisada: false
  },
  {
    id: "rm-451-2026-produce-bacalao",
    titulo: "Límite de pesca de bacalao de profundidad 2027: 170 toneladas (R.M. 00451-2026-PRODUCE)",
    tipo: "Resolución ministerial",
    numero: "00451-2026-PRODUCE",
    emisor: "Ministerio de la Producción (PRODUCE)",
    publicada: "24 de diciembre de 2026",
    tema: "general",
    sector: "produce",
    estado: "Vigente",
    plazo: "2027-12-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586407-1",
    ultimaRevision: "25-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["pesca", "bacalao de profundidad", "límite de captura", "IMARPE", "palangre", "bitácora de pesca"],
    sumilla: "Fija en 170 toneladas la cantidad máxima de bacalao de profundidad que se puede pescar en 2027. La temporada empieza el 1 de enero y cada embarcación debe entregar su registro de pesca al IMARPE.",
    aQuienAfecta: [
      { quien: "Armadores con permiso de pesca de bacalao de profundidad", como: "Pueden pescar hasta que se alcance el límite y deben entregar su bitácora." }
    ],
    queObliga: [
      "Respetar el límite de 170 toneladas para 2027, que se puede modificar si lo propone el IMARPE (art. 1).",
      "Llenar la bitácora de pesca con el formato oficial y enviarla al IMARPE por correo electrónico, con copia a la dirección de fiscalización de PRODUCE (art. 3).",
      "Cumplir el reglamento de esta pesquería, R.M. 236-2001-PE (art. 4).",
      "Embarcar observadores científicos o fiscalizadores cuando se les pida, con alojamiento, comida y seguridad (art. 7)."
    ],
    plazosSanciones: [
      "Del 1-1-2027 al 31-12-2027. Puede cerrar antes si se alcanza el límite o si lo recomienda el IMARPE (art. 2).",
      "72 horas desde la llegada a puerto para entregar la bitácora. Quien no la entregue no podrá participar en las investigaciones del IMARPE en 2027 (art. 3).",
      "La resolución no fija montos de multa: remite a la Ley General de Pesca y al Reglamento de Fiscalización y Sanción, D.S. 017-2017-PRODUCE (art. 8)."
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586407-1" }
    ],
    relacionadas: [],
    pendientes: [
      "Zonas y tallas mínimas: esta resolución no las menciona; revisar la R.M. 236-2001-PE.",
      "Comparar el límite y los plazos con el texto oficial."
    ],
    revisada: false
  }
];
