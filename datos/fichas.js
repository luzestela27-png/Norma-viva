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
  pcm: "Presidencia del Consejo de Ministros (PCM)",
  municipal: "Municipalidades"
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
    id: "ds-017-2026-midagri-retribucion-agua",
    titulo: "Cuánto se paga en 2027 por usar agua y por verter aguas residuales tratadas (D.S. 017-2026-MIDAGRI)",
    tipo: "Decreto supremo",
    numero: "017-2026-MIDAGRI",
    emisor: "Ministerio de Desarrollo Agrario y Riego (MIDAGRI)",
    publicada: "25 de diciembre de 2026",
    tema: "agua",
    sector: "midagri",
    estado: "Publicada; rige desde el 1-1-2027",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586951-1",
    ultimaRevision: "26-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["ANA", "retribución económica", "uso del agua", "vertimientos", "aguas residuales", "agua subterránea", "acuíferos", "minería", "tarifas 2027"],
    sumilla: "Fija cuánto pagarán en 2027 quienes usan agua de ríos, acuíferos o del mar, y quienes vierten aguas residuales tratadas. El monto cambia según el uso y según cuánta agua hay en la zona: donde el agua escasea o el acuífero está sobreexplotado, se paga más.",
    aQuienAfecta: [
      { quien: "Empresas mineras e industriales con derecho de uso de agua", como: "Pagan por metro cúbico, con valores más altos donde hay menos agua." },
      { quien: "Usuarios agrarios", como: "Pagan según los valores de los Anexos si usan agua superficial, o según el estado del acuífero si usan agua subterránea." },
      { quien: "Usuarios de agua para uso poblacional", como: "Tienen valores propios, más bajos que los industriales y mineros." },
      { quien: "Titulares de autorizaciones de vertimiento", como: "Pagan según el tipo de agua residual y la sensibilidad del lugar donde la vierten." },
      { quien: "Organizaciones comunales de saneamiento rural", como: "Tienen una tarifa plana si cuentan con autorización de vertimiento." }
    ],
    queObliga: [
      "Agua superficial para minería: S/ 0,1322 por m³ donde la disponibilidad es alta, S/ 0,2644 donde es media y S/ 0,3966 donde es baja. Uso industrial: S/ 0,1028, S/ 0,2056 y S/ 0,3084 (art. 2.1).",
      "Agua superficial para uso poblacional: S/ 0,0057, S/ 0,0228 y S/ 0,0399 por m³, con la misma escala de disponibilidad alta, media y baja (art. 2.1).",
      "Agua subterránea: el valor depende de si el acuífero está subexplotado, en equilibrio o sobreexplotado. En minería va de S/ 0,1322 a S/ 0,3966 por m³ y en uso agrario de S/ 0,0011 a S/ 0,0033 (art. 6.1).",
      "Agua de mar para actividades productivas: S/ 0,0025 por m³ (art. 7). El uso acuícola no paga en 2027 (art. 2.2).",
      "Vertimientos: quien vierte hasta 100 000 m³ al año paga como si vertiera 100 000 m³ (art. 9.2). Las organizaciones comunales de saneamiento rural con autorización pagan una tarifa plana de S/ 89 (art. 9.3)."
    ],
    plazosSanciones: [
      "1-1-2027: entra en vigencia (disposición complementaria final única). Los valores son para 2027.",
      "El texto revisado no fija fechas de pago, intereses ni sanciones."
    ],
    porQueImporta: "El Estado cobra más donde el agua escasea, como incentivo para cuidarla. Según los considerandos, el aumento busca cubrir la inflación (4,06 % entre agosto de 2025 y agosto de 2026) y no es un alza real.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586951-1" }
    ],
    relacionadas: ["ley-29338"],
    pendientes: [
      "Valores para uso agrario superficial: están en los Anexos, que no aparecen en la versión web.",
      "Tabla de valores por vertimiento (art. 9.1) y volúmenes límite de las tarifas planas (art. 8): solo están en el PDF oficial.",
      "Forma y fechas de pago: las regula otra norma de la ANA, por identificar.",
      "Comparar cada monto con el PDF oficial."
    ],
    revisada: false
  },
  {
    id: "du-026-2026-el-nino-agua",
    titulo: "Emergencia por El Niño: pozos con autorización automática y obras urgentes de drenaje (D.U. 026-2026)",
    tipo: "Decreto de urgencia",
    numero: "026-2026",
    emisor: "Poder Ejecutivo",
    publicada: "25 de diciembre de 2026",
    tema: "agua",
    sector: "pcm",
    estado: "Vigente",
    plazo: "2027-12-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586967-1",
    ultimaRevision: "26-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["Fenómeno El Niño", "emergencia", "ANA", "pozos", "agua subterránea", "EPS", "drenaje pluvial", "agua potable", "residuos"],
    sumilla: "Da medidas excepcionales para los distritos en emergencia por El Niño 2026-2027. La ANA autorizará de forma automática pozos de reemplazo o respaldo para las empresas de agua potable. También permite obras urgentes para evacuar el agua acumulada sin licencia municipal previa.",
    aQuienAfecta: [
      { quien: "Empresas prestadoras de agua y saneamiento (EPS)", como: "Pueden obtener de forma automática la autorización y la licencia de pozos de reemplazo o respaldo, con condiciones." },
      { quien: "Ministerio de Vivienda, gobiernos regionales y municipalidades", como: "Pueden hacer trabajos urgentes de drenaje y deben coordinar y reponer lo que rompan." },
      { quien: "Población de distritos en emergencia por El Niño", como: "Habrá obras de drenaje, pozos de respaldo y camiones cisterna con autorización sanitaria." }
    ],
    queObliga: [
      "Para la autorización automática de un pozo, la EPS presenta un informe técnico firmado que certifique que no aumenta el volumen ni cambia el uso autorizados, que el pozo está en el mismo acuífero y que es necesario para asegurar el agua potable (art. 10).",
      "La ANA mantiene la fiscalización posterior y puede tomar medidas si hay incumplimientos o daño al recurso hídrico (art. 10).",
      "Los trabajos urgentes para evacuar agua necesitan una Ficha de Actuación Inmediata con la ubicación, el peligro, los trabajos y el responsable técnico (art. 11.2). Pueden empezar sin permiso municipal si esperar impide contener el peligro (art. 11.3).",
      "La municipalidad sigue a cargo de la limpieza pública y la recolección de residuos en las zonas intervenidas (art. 4.10).",
      "Las entidades deben reponer la infraestructura pública afectada. Las zanjas o canales provisionales de drenaje pueden quedarse si se firma un acta con el gobierno local (segunda disposición complementaria final)."
    ],
    plazosSanciones: [
      "31-12-2027: termina la vigencia del decreto (sexta disposición complementaria final).",
      "24 horas desde el inicio de los trabajos, como máximo, para coordinar con las empresas de agua, electricidad, gas y telecomunicaciones (art. 11.3).",
      "5 días hábiles para resolver la autorización sanitaria de camiones cisterna. Si no hay respuesta, se entiende denegada (tercera disposición complementaria final).",
      "El texto revisado no fija multas."
    ],
    porQueImporta: "Agiliza el acceso al agua en la emergencia, pero pasa a una revisión posterior el control de pozos que normalmente se evalúan antes. El texto revisado no menciona la certificación ambiental.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586967-1" }
    ],
    relacionadas: ["ley-29338"],
    pendientes: [
      "Lista de distritos con declaratoria de emergencia vigente por El Niño 2026-2027.",
      "Confirmar si alguna de estas obras necesita certificación ambiental según otras normas.",
      "Comparar plazos y números de artículo con el texto oficial."
    ],
    revisada: false
  },
  {
    id: "rm-399-2026-minam-contingencias",
    titulo: "Guía para elaborar el Plan de Contingencias de los estudios ambientales (R.M. D000399-2026-MINAM)",
    tipo: "Resolución ministerial",
    numero: "D000399-2026-MINAM",
    emisor: "Ministerio del Ambiente (MINAM)",
    publicada: "25 de diciembre de 2026",
    tema: "eia",
    sector: "minam",
    estado: "Publicada",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586896-1",
    ultimaRevision: "26-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["SEIA", "Plan de Contingencias", "estudio ambiental", "DIA", "EIA", "emergencia ambiental", "guía"],
    sumilla: "Aprueba la Guía 001-2026-MINAM, que orienta cómo preparar el Plan de Contingencias: la parte del estudio ambiental que explica qué hará un proyecto ante accidentes y emergencias ambientales. Ese plan ya era obligatorio; la guía da criterios técnicos para hacerlo.",
    aQuienAfecta: [
      { quien: "Titulares de proyectos que necesitan certificación ambiental", como: "Tienen una guía para elaborar el Plan de Contingencias de su estudio." },
      { quien: "Consultoras ambientales", como: "Cuentan con criterios y métodos comunes para formular el plan." },
      { quien: "Comunidades cercanas a proyectos", como: "Pueden usar la guía como referencia para revisar cómo se prepara un proyecto ante una emergencia." }
    ],
    queObliga: [
      "Aprueba la guía como parte de la resolución (art. 1).",
      "La resolución y la guía se publican en la web del MINAM el mismo día que en El Peruano (art. 2).",
      "La obligación de incluir un Plan de Contingencias no nace de esta guía: viene del art. 28 del Reglamento de la Ley del SEIA (D.S. 019-2009-MINAM) y alcanza a los estudios de categorías I, II y III, según los considerandos."
    ],
    plazosSanciones: [
      "La resolución no fija plazos ni sanciones."
    ],
    porQueImporta: "Cumple un mandato del reglamento de la Ley 32106, de Declaratoria de Emergencia Ambiental (D.S. 009-2025-MINAM). Un buen Plan de Contingencias ayuda a responder rápido ante un derrame o un accidente.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586896-1" },
      { texto: "Proyecto de la guía publicado antes para comentarios, en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2531907-1" }
    ],
    relacionadas: ["ley-27446", "ley-28611"],
    pendientes: [
      "Contenido de la guía: está en la web del MINAM y no se pudo revisar.",
      "Si la guía es solo orientativa o si la autoridad la exigirá: la resolución no lo dice de forma expresa.",
      "Qué pasa con los estudios que ya están en evaluación."
    ],
    revisada: false
  },
  {
    id: "rm-400-2026-minam-creditos-biodiversidad",
    titulo: "Guía para proyectos de créditos de biodiversidad (R.M. D000400-2026-MINAM)",
    tipo: "Resolución ministerial",
    numero: "D000400-2026-MINAM",
    emisor: "Ministerio del Ambiente (MINAM)",
    publicada: "25 de diciembre de 2026",
    tema: "bosques",
    sector: "minam",
    estado: "Publicada",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586906-1",
    ultimaRevision: "26-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["biodiversidad", "créditos de biodiversidad", "conservación", "financiamiento", "Kunming-Montreal", "guía"],
    sumilla: "Aprueba la Guía 002-2026-MINAM, que orienta cómo diseñar y desarrollar proyectos de créditos de biodiversidad \"de tipo contributivo\". Los créditos de biodiversidad son un mecanismo para financiar la conservación y recuperación de la naturaleza.",
    aQuienAfecta: [
      { quien: "Quienes quieran desarrollar proyectos de créditos de biodiversidad", como: "Tienen una guía del MINAM para diseñarlos. La resolución no detalla quiénes pueden participar." }
    ],
    queObliga: [
      "Aprueba la guía como parte de la resolución (art. 1).",
      "La resolución y la guía se publican en la web del MINAM el mismo día que en El Peruano (art. 2).",
      "Según los considerandos, la guía busca que los resultados sean positivos, adicionales, duraderos, trazables y sin doble conteo, con integridad ambiental, social, cultural y financiera."
    ],
    plazosSanciones: [
      "La resolución no fija plazos ni sanciones."
    ],
    porQueImporta: "La meta 19 del Marco Mundial de Biodiversidad de Kunming-Montreal menciona estos créditos como forma de financiar la conservación, con salvaguardas ambientales y sociales. Contar con reglas claras ayuda a evitar proyectos sin resultados reales.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586906-1" }
    ],
    relacionadas: ["ley-28611", "ley-29763", "ley-30754"],
    pendientes: [
      "Contenido de la guía: está en la web del MINAM y no se pudo revisar.",
      "Definición oficial de crédito \"de tipo contributivo\": la resolución no la incluye.",
      "Qué salvaguardas prevé la guía para comunidades y pueblos indígenas."
    ],
    revisada: false
  },
  {
    id: "ord-237-mdmp-comision-ambiental",
    titulo: "Mi Perú (Callao) adecúa su Comisión Ambiental Municipal (Ordenanza 237-MDMP)",
    tipo: "Ordenanza municipal",
    numero: "237-MDMP",
    emisor: "Municipalidad Distrital de Mi Perú",
    publicada: "25 de diciembre de 2026",
    tema: "general",
    sector: "municipal",
    estado: "Publicada",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586622-1",
    ultimaRevision: "26-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["Mi Perú", "Callao", "Comisión Ambiental Municipal", "CAM", "participación ciudadana", "Ley 28245", "gestión ambiental local"],
    sumilla: "Actualiza la Comisión Ambiental Municipal del distrito de Mi Perú para que cumpla el nuevo reglamento nacional de gestión ambiental. En la comisión participan la municipalidad, vecinos, organizaciones e instituciones del distrito.",
    aQuienAfecta: [
      { quien: "Vecinos y organizaciones de Mi Perú", como: "Tienen representantes en la comisión que propone y acuerda las prioridades ambientales del distrito." },
      { quien: "Municipalidad Distrital de Mi Perú", como: "Preside la comisión y se encarga de su secretaría técnica." }
    ],
    queObliga: [
      "Adecúa la comisión al Reglamento de la Ley 28245, aprobado por el D.S. 014-2024-MINAM (art. 1).",
      "La integran 13 representantes. La preside el gerente municipal, y participan asentamientos humanos, un mercado, un comedor vecinal, una organización ambiental, la UGEL y la comisaría, entre otros (art. 2).",
      "La comisión aprueba la Matriz Local de Prioridades Ambientales y Climáticas, hace seguimiento a sus acciones y participa en los planes de cambio climático y de residuos sólidos (art. 3).",
      "Aprueba el Reglamento Interno de la comisión, que está en un anexo (art. 4)."
    ],
    plazosSanciones: [
      "La ordenanza no fija plazos propios ni sanciones."
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586622-1" }
    ],
    relacionadas: ["ley-28611"],
    pendientes: [
      "Reglamento Interno: está en un anexo que no se pudo revisar.",
      "Fecha de entrada en vigencia: el texto revisado no la indica.",
      "Lista completa de los 13 representantes."
    ],
    revisada: false
  }
];
