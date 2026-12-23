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
  regional: "Gobiernos regionales",
  pcm: "Presidencia del Consejo de Ministros (PCM)"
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
    id: "ds-033-2026-em-derrames",
    titulo: "Reglamento del registro de personas afectadas por derrames de hidrocarburos (D.S. 033-2026-EM)",
    tipo: "Decreto supremo",
    numero: "033-2026-EM",
    emisor: "Ministerio de Energía y Minas (MINEM)",
    publicada: "22 de diciembre de 2026",
    tema: "general",
    sector: "minem",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585818-2",
    ultimaRevision: "23-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["derrames", "hidrocarburos", "petróleo", "gas natural", "compensación", "OEFA", "Ley 32190", "costa"],
    sumilla: "Reglamenta la Ley 32190. Define cómo se identifica a las personas perjudicadas económicamente por un derrame o fuga de hidrocarburos, cómo se inscriben en un registro único y en qué plazo la empresa debe proponerles una compensación. También abre la inscripción para afectados por ciertos derrames ocurridos en la costa desde 2022.",
    aQuienAfecta: [
      { quien: "Empresas de hidrocarburos", como: "Deben empadronar a los afectados y proponerles una compensación cuando un derrame de su operación cause un daño comprobable a personas." },
      { quien: "Personas afectadas por derrames", como: "Quienes pierden ingresos porque el derrame interrumpió su actividad pueden inscribirse en el registro y pedir que se revise." },
      { quien: "Municipalidades", como: "Reciben y revisan las solicitudes de quienes no fueron empadronados por la empresa." },
      { quien: "Afectados en la costa desde 2022", como: "Pueden pedir su inscripción si el derrame fue declarado en emergencia ambiental, salvo que ya tengan un acuerdo extrajudicial o hayan ido a juicio." }
    ],
    queObliga: [
      "El OEFA delimita el área de impacto ambiental negativo, que sirve de base para saber quiénes son los afectados (Disposición Transitoria Única, literal a).",
      "La empresa debe empadronar a las personas afectadas (Disposición Transitoria Única, literal d; Protocolo de inscripción, art. 6).",
      "Después de publicado el registro, la empresa debe presentar una propuesta de compensación (Protocolo de compensación, art. 4.1).",
      "El reglamento se aplica a derrames desde 1,6 m³ (10 barriles) de líquidos o 8 495,1 m³ (300 000 pies³) de gas natural. También a volúmenes menores si hay daño comprobable a personas (Reglamento, art. 5).",
      "Quedan fuera los derrames causados por terceros que no se puedan atribuir a la empresa (Reglamento, art. 3.2)."
    ],
    plazosSanciones: [
      "10 días hábiles desde el derrame: el OEFA delimita el área (Disposición Transitoria Única, literal a).",
      "15 días hábiles desde la comunicación del OEFA: la empresa empadrona a los afectados; el MINEM puede ampliar el plazo (Disposición Transitoria Única, literal d).",
      "10 días hábiles desde que vence el plazo de la empresa: quien no fue empadronado lo pide a su municipalidad (Disposición Transitoria Única, literal f).",
      "15 días hábiles desde la publicación del registro: cualquier persona con legítimo interés puede pedir su revisión (Disposición Transitoria Única, literal h).",
      "25 días hábiles desde la publicación del registro: la empresa propone la compensación (Protocolo de compensación, art. 4.1).",
      "12 meses desde la publicación: el MINEM pone en marcha la plataforma digital del registro, RUCPAD (Tercera Disposición Final).",
      "El reglamento no fija multas. La fiscalización está a cargo del OEFA según la Ley 29325 (Reglamento, art. 7.1)."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585818-2" }],
    relacionadas: ["ley-28611"],
    pendientes: [
      "Fecha de entrada en vigencia: el decreto no la indica de forma expresa.",
      "Plazo exacto para que los afectados en la costa desde 2022 pidan su inscripción (Segunda Disposición Final).",
      "Enlace al texto de la Ley 32190."
    ],
    revisada: false
  },
  {
    id: "ds-164-2026-pcm-cajamarca",
    titulo: "Prórroga de la emergencia por minería ilegal en distritos de Cajamarca (D.S. 164-2026-PCM)",
    tipo: "Decreto supremo",
    numero: "164-2026-PCM",
    emisor: "Presidencia del Consejo de Ministros (PCM)",
    publicada: "22 de diciembre de 2026",
    tema: "mineria",
    sector: "pcm",
    estado: "Vigente",
    plazo: "2027-02-24",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585817-3",
    ultimaRevision: "23-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["minería ilegal", "estado de emergencia", "Cajamarca", "Policía Nacional", "Fuerzas Armadas"],
    sumilla: "Prorroga por 60 días calendario, desde el 27 de diciembre de 2026, el estado de emergencia en diez distritos de Cajamarca por la persistencia de la minería ilegal y delitos conexos. Mientras dure, algunos derechos quedan restringidos.",
    aQuienAfecta: [
      { quien: "Población de diez distritos de Cajamarca", como: "Encañada, Cachachi, Sorochuco, Huasmín, Hualgayoc, Bambamarca, San Ignacio, San José de Lourdes, Namballe y Bellavista." },
      { quien: "Organizadores de eventos masivos", como: "Necesitan permiso previo para actividades religiosas, culturales y deportivas masivas." },
      { quien: "Policía y Fuerzas Armadas", como: "La Policía mantiene el control del orden interno con apoyo de las Fuerzas Armadas." }
    ],
    queObliga: [
      "La Policía mantiene el control del orden interno, con apoyo de las Fuerzas Armadas, y define las zonas de intervención (art. 1).",
      "Quedan restringidos la inviolabilidad del domicilio, la libertad de tránsito, la libertad de reunión, y la libertad y seguridad personales (art. 2.1).",
      "Los eventos religiosos, culturales y deportivos masivos necesitan permiso previo; los no masivos, no (art. 2.2).",
      "El comando a cargo debe presentar un informe al Ministerio del Interior al terminar la emergencia (art. 4)."
    ],
    plazosSanciones: [
      "60 días calendario desde el 27-12-2026 (art. 1). Según el cálculo, termina el 24-02-2027.",
      "5 días hábiles después del término: plazo para el informe (art. 4).",
      "El decreto no fija sanciones."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585817-3" }],
    relacionadas: ["dleg-1100"],
    pendientes: ["Fecha de término (24-02-2027): es un cálculo; el decreto solo indica los 60 días."],
    revisada: false
  },
  {
    id: "ds-016-2026-produce-emergencia",
    titulo: "Prórroga de la emergencia en pesca y acuicultura por El Niño (D.S. 016-2026-PRODUCE)",
    tipo: "Decreto supremo",
    numero: "016-2026-PRODUCE",
    emisor: "Ministerio de la Producción (PRODUCE)",
    publicada: "22 de diciembre de 2026",
    tema: "clima",
    sector: "produce",
    estado: "Vigente",
    plazo: "2027-05-20",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585816-11",
    ultimaRevision: "23-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["pesca", "acuicultura", "El Niño", "emergencia", "ENFEN"],
    sumilla: "Prorroga por 150 días calendario la emergencia de la pesca y la acuicultura por el Fenómeno El Niño 2026-2027. Permite seguir con medidas de respuesta y de reactivación económica para el sector.",
    aQuienAfecta: [
      { quien: "Pescadores y acuicultores", como: "Sus actividades siguen en emergencia; las medidas de apoyo están en el plan de emergencia de PRODUCE." },
      { quien: "Cadenas productivas de la pesca y la acuicultura", como: "Son parte del ámbito de las medidas de respuesta y reactivación." }
    ],
    queObliga: [
      "Prorroga la emergencia declarada por el D.S. 012-2026-PRODUCE, publicado el 23 de agosto de 2026 (art. 1).",
      "El decreto no detalla obligaciones nuevas: remite al Plan de Emergencia aprobado por la R.M. 00322-2026-PRODUCE.",
      "Debe publicarse en gob.pe y en la sede digital de PRODUCE (art. 2)."
    ],
    plazosSanciones: [
      "150 días calendario desde el 22-12-2026 (art. 1). Según el cálculo, termina el 20-05-2027.",
      "El decreto no fija sanciones."
    ],
    porQueImporta: "Según el propio decreto, entre enero y octubre de 2026 el desembarque pesquero fue 51,2 % menor y la producción pesquera, 38,0 % menor.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585816-11" }],
    relacionadas: ["ley-30754"],
    pendientes: [
      "Fecha de término (20-05-2027): es un cálculo; el decreto solo indica los 150 días.",
      "Medidas concretas del Plan de Emergencia (R.M. 00322-2026-PRODUCE)."
    ],
    revisada: false
  },
  {
    id: "rj-0305-2026-ana-titicaca",
    titulo: "Plan de gestión del agua de la cuenca Titicaca (R.J. 0305-2026-ANA)",
    tipo: "Resolución jefatural",
    numero: "0305-2026-ANA",
    emisor: "Autoridad Nacional del Agua (ANA)",
    publicada: "22 de diciembre de 2026",
    tema: "agua",
    sector: "midagri",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585514-1",
    ultimaRevision: "23-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["ANA", "agua", "Titicaca", "cuenca", "Puno", "seguridad hídrica", "consejo de cuenca"],
    sumilla: "Aprueba el Plan de Gestión de Recursos Hídricos de la Cuenca Titicaca, con una visión al año 2035. El plan orienta cómo se gestiona el agua en la cuenca: agua potable, uso productivo, ecosistemas, protección frente a eventos extremos y prevención de conflictos.",
    aQuienAfecta: [
      { quien: "Consejo de Recursos Hídricos de Cuenca Titicaca", como: "Dio su conformidad al plan y debe ser notificado de su aprobación." },
      { quien: "Usuarios del agua y comunidades de la cuenca", como: "El plan es el instrumento público que orienta la gestión del agua en su territorio." },
      { quien: "Entidades que gestionan el agua en la cuenca", como: "Según el Reglamento de la Ley de Recursos Hídricos, el plan es vinculante para la gestión del agua." }
    ],
    queObliga: [
      "Aprueba el plan, que va como anexo de la resolución (art. 1).",
      "La ANA debe notificar la resolución al Consejo de Recursos Hídricos de la cuenca y a su dirección de planificación (art. 2).",
      "La resolución y su anexo deben publicarse en El Peruano y en la web de la ANA (art. 3)."
    ],
    plazosSanciones: [
      "La resolución no fija plazos de cumplimiento. El plan tiene como horizonte el año 2035.",
      "La resolución no fija sanciones."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585514-1" }],
    relacionadas: ["ley-29338"],
    pendientes: ["Metas, proyectos e inversiones del plan: están en el anexo, que falta revisar."],
    revisada: false
  },
  {
    id: "or-011-2026-moquegua-educca",
    titulo: "Programa de educación ambiental de Moquegua (Ordenanza Regional 011-2026-CR/GRM)",
    tipo: "Ordenanza regional",
    numero: "011-2026-CR/GRM",
    emisor: "Gobierno Regional de Moquegua",
    publicada: "22 de diciembre de 2026",
    tema: "general",
    sector: "regional",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2583023-1",
    ultimaRevision: "23-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["educación ambiental", "EDUCCA", "Moquegua", "ciudadanía ambiental"],
    sumilla: "Aprueba el Programa Regional de Educación, Cultura y Ciudadanía Ambiental (EDUCCA) de Moquegua. El gobierno regional deberá preparar un plan de trabajo cada año e informar sus resultados al MINAM.",
    aQuienAfecta: [
      { quien: "Gobierno Regional de Moquegua", como: "Su gerencia de recursos naturales y medio ambiente dirige el programa y las demás áreas le dan apoyo." },
      { quien: "Población de Moquegua", como: "Es el ámbito del programa de educación y ciudadanía ambiental." }
    ],
    queObliga: [
      "La gerencia regional de recursos naturales y medio ambiente debe formular y aprobar un plan de trabajo anual (art. 2).",
      "Esa gerencia coordina, da seguimiento y evalúa el programa, y presenta un reporte anual a la Gerencia General Regional, a la Comisión Ambiental Regional y al MINAM (arts. 2 y 3).",
      "Las demás áreas del gobierno regional deben dar soporte técnico y operativo (art. 4).",
      "La gerencia de planeamiento y presupuesto debe evaluar e incluir los recursos, según la disponibilidad financiera (art. 5)."
    ],
    plazosSanciones: [
      "Primer trimestre de cada año: aprobación del plan de trabajo anual (art. 2).",
      "Rige desde el día siguiente de su publicación (art. 7).",
      "La ordenanza no fija sanciones."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2583023-1" }],
    relacionadas: ["ley-28611"],
    pendientes: ["Objetivos y actividades del programa: están en el anexo, publicado en el portal del gobierno regional."],
    revisada: false
  }
];
