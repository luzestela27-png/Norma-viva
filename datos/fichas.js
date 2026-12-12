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
  mincetur: "Comercio Exterior y Turismo (MINCETUR)",
  regional: "Gobiernos regionales",
  rree: "Relaciones Exteriores (RREE)"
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
    id: "ds-013-2026-mincetur",
    titulo: "D.S. 013-2026-MINCETUR: reglamento de la ley de pesca deportiva y eventos náuticos",
    tipo: "Decreto supremo",
    numero: "013-2026-MINCETUR",
    emisor: "Ministerio de Comercio Exterior y Turismo (MINCETUR), con refrendo de PRODUCE y MEF",
    publicada: "11 de diciembre de 2026 (dado el 10-12-2026)",
    tema: "agua",
    sector: "mincetur",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582737-3",
    ultimaRevision: "12-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["pesca deportiva", "captura y liberación", "eventos náuticos", "surf", "Ley 31815", "SERNANP", "IMARPE", "PRODUCE", "DICAPI", "especies exóticas"],
    sumilla: "Reglamenta la Ley 31815, que promueve la pesca deportiva y los eventos náuticos (regatas, remo, surf, pesca deportiva, exposiciones de embarcaciones). Busca impulsar el turismo sin afectar la conservación de los recursos hidrobiológicos: los torneos de pesca deportiva deben hacerse bajo captura y liberación, y en áreas naturales protegidas mandan las reglas del SERNANP.",
    aQuienAfecta: [
      { quien: "Pescadores deportivos y organizadores de torneos", como: "Deben aplicar captura y liberación según las normas de PRODUCE." },
      { quien: "Organizadores de eventos náuticos (regatas, remo, surf)", como: "Deben cumplir la normativa ambiental y sectorial y las medidas de prevención y mitigación." },
      { quien: "Turistas extranjeros con embarcaciones recreativas", como: "Tramitan permisos de navegación ante DICAPI y siguen reglas de aduanas y bioseguridad." },
      { quien: "PRODUCE, SERNANP, IMARPE, DICAPI y otras 5 entidades", como: "Implementan, fiscalizan y dictan normas complementarias." }
    ],
    queObliga: [
      "La pesca deportiva es solo recreativa, sin fines comerciales, y los eventos se realizan bajo la modalidad de captura y liberación (art. 5).",
      "Los eventos náuticos deben cumplir la normativa ambiental y sectorial, y las medidas de prevención y mitigación que dicten las autoridades (art. 6).",
      "Dentro de áreas naturales protegidas, las actividades deben cumplir la normativa del SERNANP y las medidas de PRODUCE y DICAPI (art. 8).",
      "Las autoridades deben prevenir el ingreso y la dispersión de especies exóticas que afecten ecosistemas acuáticos al entrar embarcaciones extranjeras (art. 9).",
      "Las naves recreativas extranjeras tramitan permisos de navegación según el D. Leg. 1147 y el D.S. 015-2014-DE (art. 11)."
    ],
    plazosSanciones: [
      "El reglamento no fija multas ni plazos propios.",
      "Sancionan, cada uno en su ámbito: DICAPI, PRODUCE, Cultura, SUNAT, Migraciones y SERNANP; en turismo, los gobiernos regionales (art. 12).",
      "PRODUCE aprobará por resolución ministerial los lineamientos de captura y liberación (4.ª disposición complementaria final), sin plazo fijado.",
      "IMARPE recomendará medidas de manejo, como límites de captura o restricciones temporales o espaciales (3.ª disposición complementaria final)."
    ],
    porQueImporta: "Abre la puerta a más torneos y eventos en el mar, ríos y lagos. Lo clave para el ambiente es que la pesca deportiva queda atada a la captura y liberación y a la ciencia del IMARPE, pero las reglas concretas (lineamientos de PRODUCE y del SERNANP) todavía no existen.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582737-3" }],
    relacionadas: [],
    pendientes: [
      "Confirmar el texto exacto de cada artículo contra el PDF oficial.",
      "Seguir la publicación de los lineamientos de captura y liberación de PRODUCE.",
      "Confirmar si el tema más adecuado es Agua u Olas y rompientes."
    ],
    revisada: false
  },
  {
    id: "or-061-2026-huanuco-totoral",
    titulo: "Ordenanza Regional 061-2026-GRH-CR: reduce el área del humedal El Totoral (Huánuco)",
    tipo: "Ordenanza regional",
    numero: "061-2026-GRH-CR",
    emisor: "Gobierno Regional Huánuco (Consejo Regional)",
    publicada: "11 de diciembre de 2026 (aprobada el 27-11-2026, promulgada el 8-12-2026)",
    tema: "agua",
    sector: "regional",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582624-1",
    ultimaRevision: "12-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["humedal", "El Totoral", "Huánuco", "Colpa Baja", "área de conservación", "faja marginal", "ANA", "Ordenanza 058-2016-GRHCO"],
    sumilla: "Modifica la ordenanza de 2016 que declaró de prioridad e interés regional la recuperación y conservación del humedal El Totoral (sector Huachog, Colpa Baja, Huánuco). El área pasa de unas 9.37 hectáreas a 0.88 hectáreas de humedal más 0.65 hectáreas de faja marginal, declaradas como \"área en estudio\".",
    aQuienAfecta: [
      { quien: "Vecinos del Centro Poblado de Colpa Baja (Huánuco)", como: "El humedal protegido junto a su comunidad se reduce." },
      { quien: "Gerencia Regional de Recursos Naturales y Gestión Ambiental", como: "Debe impulsar la recuperación, conservación y manejo sostenible del humedal." },
      { quien: "Proyectos de obra en la zona", como: "La ordenanza menciona al Programa Nacional de Saneamiento Urbano (Vivienda) entre las entidades involucradas." }
    ],
    queObliga: [
      "Fija la nueva extensión: 0.88 ha (8,800 m²) de ecosistema de humedal y 0.65 ha (6,500 m²) de faja marginal, como área en estudio (art. 1).",
      "Mantiene vigente todo lo demás de la Ordenanza 058-2016-GRHCO que no se oponga (art. 2).",
      "Encarga a la Gerencia de Recursos Naturales impulsar acciones de recuperación, conservación y manejo sostenible del humedal (art. 3).",
      "Rige desde el día siguiente de su publicación (art. 5)."
    ],
    plazosSanciones: [
      "La ordenanza no fija plazos ni sanciones.",
      "Antes (2016): 9 ha con 3,673 m² y 1,857.58 m de perímetro."
    ],
    porQueImporta: "Es una reducción de más del 80 % del área declarada en 2016. Los humedales andinos regulan agua y albergan aves; conviene entender por qué se redujo y si el MINAM y la ANA validaron el cambio.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582624-1" }],
    relacionadas: [],
    pendientes: [
      "Confirmar en el texto oficial el motivo de la reducción (considerandos) y el rol del PNSU.",
      "Confirmar si el MINAM y la ANA validaron la nueva delimitación.",
      "Revisar las cifras de área contra el PDF oficial."
    ],
    revisada: false
  },
  {
    id: "rpe-132-2026-sanipes",
    titulo: "SANIPES actualiza la lista de enfermedades de peces, moluscos y otros recursos hidrobiológicos",
    tipo: "Resolución de presidencia ejecutiva",
    numero: "000132-2026-SANIPES/PE",
    emisor: "Autoridad Nacional de Sanidad e Inocuidad en Pesca y Acuicultura (SANIPES)",
    publicada: "11 de diciembre de 2026 (emitida el 10-12-2026)",
    tema: "agua",
    sector: "produce",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582701-1",
    ultimaRevision: "12-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["acuicultura", "sanidad acuícola", "enfermedades", "especies susceptibles", "OMSA", "D.S. 027-2021-PRODUCE"],
    sumilla: "Actualiza la lista oficial de enfermedades infecciosas y especies susceptibles de los recursos hidrobiológicos, prevista en el Reglamento de Sanidad (D.S. 027-2021-PRODUCE). Reemplaza la lista de diciembre de 2025.",
    aQuienAfecta: [
      { quien: "Acuicultores (AREL, AMYPE, AMYGE)", como: "Deben observar la lista actualizada." },
      { quien: "Laboratorios de diagnóstico", como: "Deben tomarla como referencia." },
      { quien: "Operadores de poblamiento, repoblamiento y comercio (incluye peces ornamentales)", como: "Deben observar la lista." }
    ],
    queObliga: [
      "Aprueba la lista actualizada, que va como anexo (art. 1).",
      "Es de observancia para SANIPES, acuicultores, laboratorios y operadores vinculados a recursos hidrobiológicos (art. 2).",
      "Son especies susceptibles las afectadas por las enfermedades de la lista, las del Manual de la OMSA y las que se consideren por evidencia científica con enfoque precautorio (art. 3).",
      "Deja sin efecto la RPE 138-2025-SANIPES/PE (art. 5)."
    ],
    plazosSanciones: [
      "La resolución no fija plazos ni sanciones; las obligaciones de notificación están en el Reglamento de Sanidad (D.S. 027-2021-PRODUCE)."
    ],
    porQueImporta: "Detectar a tiempo enfermedades en la acuicultura evita brotes que pasen a poblaciones silvestres y ríos.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582701-1" },
      { texto: "Anexo publicado en el portal de SANIPES", url: "https://www.sanipes.gob.pe" }
    ],
    relacionadas: [],
    pendientes: [
      "Revisar el anexo (lista de enfermedades) en el portal de SANIPES.",
      "Confirmar las obligaciones de notificación en el D.S. 027-2021-PRODUCE."
    ],
    revisada: false
  },
  {
    id: "acuerdo-ceela-fase2",
    titulo: "Acuerdo Perú-Suiza CEELA Fase 2: eficiencia energética en edificios",
    tipo: "Tratado / acuerdo internacional",
    numero: "Ratificado por D.S. 046-2026-RE",
    emisor: "Ministerio de Relaciones Exteriores y Confederación Suiza (COSUDE)",
    publicada: "11 de diciembre de 2026 (texto y aviso de entrada en vigor)",
    tema: "clima",
    sector: "rree",
    estado: "Por entrar en vigor",
    plazo: "2026-12-23",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582526-1",
    ultimaRevision: "12-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["eficiencia energética", "edificios", "CO2", "COSUDE", "Suiza", "vivienda social", "confort térmico", "MINAM", "VIVIENDA", "MINEM"],
    sumilla: "Acuerdo de cooperación con Suiza para reducir emisiones de CO2 en la construcción y mejorar el confort de los edificios, sobre todo en zonas cálidas. Suiza aporta hasta 1,240,342 francos suizos para Perú; VIVIENDA, MINEM y MINAM aportan en especie. Entra en vigor el 23 de diciembre de 2026.",
    aQuienAfecta: [
      { quien: "VIVIENDA, MINEM y MINAM", como: "Son contrapartes técnicas: designan representantes y dan aportes en especie." },
      { quien: "APCI", como: "Vela por el cumplimiento del acuerdo." },
      { quien: "Sector construcción y vivienda social", como: "El proyecto busca mejorar normas e incentivos de eficiencia energética." }
    ],
    queObliga: [
      "Objetivos: diseño integrado (incluye adaptar la certificación Minergie Barrio), fortalecer capacidades con enfoque de género, y mejorar el marco regulatorio e incentivos, con énfasis en vivienda social.",
      "Suiza aporta CHF 5,060,000 para todo el proyecto regional (Colombia, Ecuador, México y Perú), de los cuales hasta CHF 1,240,342 son para Perú.",
      "Aportes en especie de Perú: VIVIENDA S/ 246,000.00; MINEM S/ 75,600.00; MINAM S/ 140,349.13.",
      "Lo ejecuta un consorcio (Ernst Basler und Partner, Colbun y Carbon Trust); APCI vela por su cumplimiento."
    ],
    plazosSanciones: [
      "Entrada en vigor: 23-12-2026 (aviso de entrada en vigor; ratificado por D.S. 046-2026-RE del 14-11-2026).",
      "No tiene plazo fijo: rige hasta que ambas partes cumplan sus obligaciones.",
      "Cualquier parte puede denunciarlo con 60 días de preaviso.",
      "No contiene sanciones."
    ],
    porQueImporta: "Los edificios consumen mucha energía. Este acuerdo puede traducirse en nuevas normas o incentivos de construcción sostenible en el Perú, sobre todo para vivienda social.",
    fuentes: [
      { texto: "Texto del acuerdo en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582526-1" },
      { texto: "Aviso de entrada en vigor en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582521-1" }
    ],
    relacionadas: [],
    pendientes: [
      "La cifra del MINAM aparece escrita de forma inconsistente en el texto (S/ 140,349.13 vs. \"130/100\" en letras): confirmar en el PDF.",
      "Confirmar la fecha de suscripción (14-08-2025) y los montos contra el PDF oficial."
    ],
    revisada: false
  }
];
