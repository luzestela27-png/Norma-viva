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
    id: "ds-031-2026-em",
    titulo: "Reglamento de Generación Distribuida: usuarios pueden producir su propia energía renovable y vender excedentes",
    tipo: "Decreto Supremo",
    numero: "031-2026-EM",
    emisor: "Ministerio de Energía y Minas",
    publicada: "8 de diciembre de 2026",
    tema: "clima",
    sector: "minem",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582376-7",
    ultimaRevision: "8-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["generación distribuida", "energía solar", "energía renovable", "autoconsumo", "excedentes", "OSINERGMIN", "distribuidoras"],
    sumilla: "Aprueba las reglas para que hogares, comercios y empresas conectados a la red eléctrica instalen paneles solares u otras fuentes renovables (hidráulica, biomasa, eólica) o de cogeneración, consuman su propia energía e inyecten lo que les sobre a la red. Lo que inyectan se descuenta de su recibo.",
    aQuienAfecta: [
      { quien: "Usuarios regulados del servicio eléctrico", como: "Pueden instalar generación propia hasta 10 kW (monofásico), 50 kW (trifásico en baja tensión) o 200 kW (media tensión), siempre que no superen su potencia contratada." },
      { quien: "Empresas distribuidoras de electricidad", como: "Deben evaluar las solicitudes en plazo, publicar la capacidad de sus redes y descontar los excedentes del recibo." },
      { quien: "Usuarios que ya tienen paneles conectados", como: "Tienen un plazo para adecuar sus equipos y firmar el convenio con la distribuidora." },
      { quien: "OSINERGMIN", como: "Supervisa, fiscaliza y sanciona, y debe dictar las reglas de compensación." }
    ],
    queObliga: [
      "La potencia máxima es el menor valor entre la potencia contratada y 10 kW (monofásico en baja tensión), 50 kW (trifásico en baja tensión) o 200 kW (media tensión) (art. 7).",
      "El usuario debe tener medidor bidireccional con registros cada 15 minutos, protecciones anti-isla y factor de potencia entre 0,95 en adelanto y 0,95 en atraso (art. 11.1).",
      "La distribuidora debe responder la solicitud en 15 días hábiles y solo puede rechazarla con sustento técnico; la carga de la prueba es suya (arts. 10.2.2 y 8.1).",
      "La distribuidora debe publicar en su web la capacidad disponible de sus redes y los formatos de solicitud (arts. 8.2, 9.2 y 10.2.1).",
      "Los excedentes se valorizan solo con la componente de generación de la tarifa y se descuentan del recibo; si superan lo facturado, el saldo se acumula (art. 14.2)."
    ],
    plazosSanciones: [
      "15 días hábiles: la distribuidora evalúa y responde la solicitud (art. 10.2.2); 10 días hábiles para firmar el convenio de conexión (arts. 9.1 y 10.2.2).",
      "180 días calendario: la distribuidora determina valores técnicos (Segunda DCT) y OSINERGMIN emite disposiciones de compensación (Cuarta DCF).",
      "Hasta 360 días calendario: los usuarios con equipos ya conectados deben adecuarlos y firmar el convenio (Tercera DCT); si no lo hacen, se puede suspender la conexión o bloquear la inyección a su costo.",
      "Los saldos a favor pueden usarse o reclamarse en un plazo de diez años (Segunda DCF).",
      "OSINERGMIN supervisa, fiscaliza y sanciona (Primera DCF). La norma no fija montos de multas."
    ],
    porQueImporta: "Abre la puerta a que más usuarios generen energía limpia en sus techos y reciban un descuento por lo que aportan a la red, lo que ayuda a reducir emisiones del sector eléctrico.",
    fuentes: [{ texto: "Texto oficial del D.S. 031-2026-EM en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582376-7" }],
    relacionadas: [],
    pendientes: [
      "Fecha de entrada en vigencia: no aparece en el texto leído.",
      "Confirmar los plazos de las disposiciones transitorias contra el texto oficial (desde cuándo se cuentan).",
      "Verificar si el tema 'Cambio climático' es el más adecuado para esta norma de energía."
    ],
    revisada: false
  },
  {
    id: "ordenanza-401-2026-pucusana",
    titulo: "Pucusana regula la gestión de residuos sólidos: segregación, horarios y grandes generadores",
    tipo: "Ordenanza",
    numero: "401-2026/MDP",
    emisor: "Municipalidad Distrital de Pucusana",
    publicada: "8 de diciembre de 2026 (aprobada el 27 de octubre de 2026)",
    tema: "residuos",
    sector: "municipal",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582126-1",
    ultimaRevision: "8-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["residuos sólidos", "segregación", "reciclaje", "recicladores", "desmonte", "Pucusana", "Lima", "playas", "gobiernos locales"],
    sumilla: "Ordena cómo se manejan los residuos en Pucusana (Lima), desde que se generan hasta su disposición final. Obliga a separar la basura en orgánica e inorgánica, fija horarios para sacarla, prohíbe botar desmonte en calles, playas o litoral, y exige a los grandes generadores comerciales contratar su propio recojo.",
    aQuienAfecta: [
      { quien: "Vecinos y predios del distrito", como: "Deben separar sus residuos, sacarlos en el horario fijado y mantener limpias vías, techos y fachadas." },
      { quien: "Comercios que generan más de 145 kg diarios", como: "Salen del recojo municipal ordinario: presentan un plan de minimización anual y contratan una EO-RS." },
      { quien: "Laboratorios, lubricentros y veterinarias", como: "Deben separar los residuos peligrosos de los no peligrosos." },
      { quien: "Recicladores formalizados", como: "Tienen la exclusividad del recojo selectivo puerta a puerta en sus rutas y deben reportar toneladas cada mes." },
      { quien: "Organizadores de eventos privados", como: "Deben dejar limpio el espacio público antes, durante y después del evento." }
    ],
    queObliga: [
      "Segregar en la fuente y entregar los residuos solo al programa municipal o a una EO-RS autorizada (art. 11).",
      "Sacar los residuos domiciliarios solo entre las 05:00 y las 22:00 horas, de lunes a domingo (art. 12).",
      "No abandonar desmonte de obras menores (hasta 1 m³ por día) en vías, veredas, bermas, parques, playas o litoral; entregarlo al servicio municipal o a una EO-RS, con manifiesto (art. 30).",
      "Los grandes generadores comerciales (más de 145 kg diarios en promedio) presentan cada año un Plan de Minimización y contratan directamente una EO-RS (art. 31).",
      "Los recicladores formalizados usan uniforme, EPP y fotocheck, y entregan reportes mensuales en toneladas (arts. 36 y 37)."
    ],
    plazosSanciones: [
      "Plan de Minimización: se presenta una vez al año (art. 31).",
      "La ordenanza no fija montos de multa: remite al régimen de sanciones (RASA) y al cuadro de infracciones (CUISA) de la Ordenanza 299-2021/MDP y a los códigos de su Anexo 01 (arts. 46 a 49).",
      "Criterios para graduar la sanción: daño ambiental, riesgo sanitario, reincidencia, beneficio ilícito, intencionalidad y capacidad económica (art. 48)."
    ],
    porQueImporta: "Pucusana es un distrito costero con playas y caleta de pescadores: la prohibición de botar desmonte en playas y litoral y la separación de residuos protegen directamente el mar y la salud de los vecinos.",
    fuentes: [{ texto: "Texto oficial de la Ordenanza 401-2026/MDP en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582126-1" }],
    relacionadas: ["dleg-1278"],
    pendientes: [
      "Fecha de entrada en vigencia y disposiciones transitorias: no aparecen en el texto leído.",
      "Montos de multas: están en la Ordenanza 299-2021/MDP (CUISA), no revisada.",
      "El texto cita la NTP 900.058 con dos años distintos (2019 en el art. 21 y 2005 en el art. 23)."
    ],
    revisada: false
  },
  {
    id: "rm-00428-2026-produce",
    titulo: "Niño Costero: PRODUCE actualiza la lista de recursos pesqueros de oportunidad y exige respetar vedas y tallas mínimas",
    tipo: "Resolución Ministerial",
    numero: "00428-2026-PRODUCE",
    emisor: "Ministerio de la Producción",
    publicada: "8 de diciembre de 2026",
    tema: "agua",
    sector: "produce",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582163-1",
    ultimaRevision: "8-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["pesca", "Fenómeno El Niño", "Niño Costero", "recursos de oportunidad", "IMARPE", "vedas", "tallas mínimas", "pesca artesanal"],
    sumilla: "Modifica el régimen temporal que permite pescar especies que llegan a la costa por el Niño Costero (\"recursos de oportunidad\"). Actualiza la lista de especies y aclara que esa pesca debe cumplir las vedas, prohibiciones, zonas autorizadas y tallas mínimas vigentes.",
    aQuienAfecta: [
      { quien: "Pescadores artesanales y armadores", como: "Pueden aprovechar las especies de la lista, pero respetando vedas, zonas y tallas mínimas." },
      { quien: "PRODUCE e IMARPE", como: "Deben fijar medidas de ordenamiento para las especies de la lista que estén en veda o prohibidas." },
      { quien: "Gobiernos regionales y Capitanías (DICAPI)", como: "Mantienen sus acciones de control y vigilancia." }
    ],
    queObliga: [
      "Se modifica el \"Listado de recursos hidrobiológicos de oportunidad frente al Fenómeno El Niño Costero\" de la R.M. 00266-2026-PRODUCE, según el Anexo (art. 1).",
      "Las actividades extractivas deben cumplir las medidas sanitarias y de ordenamiento pesquero: vedas, prohibiciones, zonas autorizadas y tallas mínimas de captura (art. 2, agrega el literal j al art. 3 de la R.M. 00266-2026-PRODUCE).",
      "PRODUCE, con base científica del IMARPE, establecerá medidas de ordenamiento para los recursos de la lista sujetos a vedas o prohibiciones (art. 3).",
      "Las direcciones generales de PRODUCE se encargan de difundir y hacer cumplir la norma, sin perjuicio de los gobiernos regionales y la DICAPI (art. 4)."
    ],
    plazosSanciones: [
      "El régimen especial temporal de la R.M. 00266-2026-PRODUCE rige hasta el 30 de abril de 2027 (según los considerandos).",
      "La resolución no fija sanciones propias."
    ],
    porQueImporta: "El Niño cambia qué especies llegan a la costa. Este régimen busca que los pescadores puedan aprovecharlas sin dañar especies en veda o capturar ejemplares juveniles.",
    fuentes: [
      { texto: "Texto oficial de la R.M. 00428-2026-PRODUCE en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582163-1" },
      { texto: "Portal de PRODUCE (donde se publica el Anexo)", url: "https://www.gob.pe/produce" }
    ],
    relacionadas: [],
    pendientes: [
      "Revisar el Anexo con la lista de especies (publicado en gob.pe/produce, no leído).",
      "Confirmar el plazo del régimen temporal (30-04-2027) en la R.M. 00266-2026-PRODUCE.",
      "No hay tema 'Pesca y mar': se usó 'Agua'. Decidir si se crea un tema nuevo."
    ],
    revisada: false
  },
  {
    id: "rd-776-2026-dicapi",
    titulo: "Consulta pública: lineamientos para empresas que responden a derrames de hidrocarburos en el mar, ríos y lagos",
    tipo: "Resolución Directoral (proyecto en consulta)",
    numero: "776-2026 MGP/DICAPI",
    emisor: "Dirección General de Capitanías y Guardacostas (DICAPI)",
    publicada: "8 de diciembre de 2026 (firmada el 13 de noviembre de 2026)",
    tema: "agua",
    sector: "defensa",
    estado: "En consulta",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582157-1",
    ultimaRevision: "8-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["derrames", "hidrocarburos", "consulta pública", "medio acuático", "licencia de operación", "D. Leg. 1147", "contaminación marina"],
    sumilla: "La DICAPI publica, para comentarios, un proyecto de lineamientos sobre la memoria descriptiva que deben presentar las empresas que quieren licencia para atender derrames de sustancias contaminantes, hidrocarburos y derivados en el medio acuático. Cualquier persona u organización puede opinar.",
    aQuienAfecta: [
      { quien: "Empresas de respuesta ante derrames", como: "Tendrían que presentar su memoria descriptiva según estos lineamientos para obtener la licencia de operación." },
      { quien: "Ciudadanía, sociedad civil y comunidad acuática", como: "Pueden enviar comentarios al proyecto durante la consulta." },
      { quien: "Propietarios o armadores de naves que transportan hidrocarburos", como: "El mecanismo de respuesta ante derrames del art. 10-A del D. Leg. 1147 los involucra." }
    ],
    queObliga: [
      "Se publica el proyecto de lineamientos (Anexo A) por 15 días calendario para recibir opiniones de entidades públicas y privadas, sociedad civil, comunidad acuática y ciudadanía (art. 1).",
      "Los comentarios se envían a normascomplementarias@dicapi.mil.pe usando el formato del Anexo B; los recibe la Dirección de Administración Marítima (art. 2).",
      "Los anexos se publican en el portal de la DICAPI el mismo día de la publicación oficial (art. 3)."
    ],
    plazosSanciones: [
      "15 días calendario para enviar comentarios (art. 1). La norma no dice desde cuándo se cuentan.",
      "Es un proyecto: todavía no crea obligaciones ni sanciones."
    ],
    porQueImporta: "Los derrames de petróleo, como el de Repsol en Ventanilla (2022), muestran que la capacidad de respuesta es clave. Esta consulta es una oportunidad para que la sociedad civil opine sobre qué se exige a las empresas que atienden derrames.",
    fuentes: [
      { texto: "Texto oficial de la R.D. 776-2026 MGP/DICAPI en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582157-1" },
      { texto: "Portal de la DICAPI (anexos del proyecto)", url: "https://www.dicapi.mil.pe" }
    ],
    relacionadas: ["rd-797-2026-dicapi"],
    pendientes: [
      "Fecha exacta en que vence la consulta (15 días calendario: si se cuentan desde el 9-12-2026, vencería el 23-12-2026; confirmar).",
      "Leer el proyecto de lineamientos (Anexo A) en el portal de la DICAPI.",
      "Cuando se apruebe la versión final, actualizar esta ficha."
    ],
    revisada: false
  },
  {
    id: "rd-797-2026-dicapi",
    titulo: "Buques con sustancias nocivas líquidas: DICAPI actualiza las reglas para eximir el prelavado de tanques (MARPOL)",
    tipo: "Resolución Directoral",
    numero: "797-2026 MGP/DICAPI",
    emisor: "Dirección General de Capitanías y Guardacostas (DICAPI)",
    publicada: "8 de diciembre de 2026 (firmada el 19 de noviembre de 2026)",
    tema: "agua",
    sector: "defensa",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582322-1",
    ultimaRevision: "8-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["MARPOL", "sustancias nocivas líquidas", "buques", "prelavado de tanques", "contaminación marina", "puertos", "D. Leg. 1147"],
    sumilla: "Actualiza los lineamientos que usa la DICAPI para decidir si un buque que transportó sustancias nocivas líquidas a granel puede saltarse el prelavado de sus tanques en puerto, como permite el Convenio MARPOL. La exención solo se da si se verifica que el buque gestiona bien sus residuos de carga.",
    aQuienAfecta: [
      { quien: "Buques nacionales y extranjeros que transportan sustancias nocivas líquidas a granel", como: "Si piden la exención del prelavado, deben cumplir los nuevos lineamientos." },
      { quien: "Capitanes de puerto e inspectores", como: "Evalúan las solicitudes con estos criterios." }
    ],
    queObliga: [
      "Aprueba la actualización de los lineamientos para atender pedidos de exención del prelavado, según la Regla 13.4 del Anexo II del Convenio MARPOL 73/78 (art. 1).",
      "Deroga la Resolución Directoral 0321-2013-MGP/DCG (art. 2).",
      "Los lineamientos (anexo) se publican en www.dicapi.mil.pe (art. 3)."
    ],
    plazosSanciones: [
      "Rige desde el día siguiente de su publicación: 9 de diciembre de 2026 (art. 4).",
      "La resolución no fija sanciones. El Reglamento del D. Leg. 1147 prohíbe descargar sustancias nocivas líquidas a granel (art. 273.1) y permite medidas correctivas, detención o impedir el ingreso a puerto (arts. 666 y 667)."
    ],
    porQueImporta: "El prelavado evita que restos de químicos peligrosos terminen en el mar. Saber cuándo se puede omitir ayuda a vigilar la contaminación en puertos.",
    fuentes: [
      { texto: "Texto oficial de la R.D. 797-2026 MGP/DICAPI en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582322-1" },
      { texto: "Portal de la DICAPI (anexo con los lineamientos)", url: "https://www.dicapi.mil.pe" }
    ],
    relacionadas: ["rd-776-2026-dicapi"],
    pendientes: [
      "Requisitos, condiciones y documentos para la exención: están en el anexo (portal de la DICAPI), no leído.",
      "Confirmar los artículos del Reglamento del D. Leg. 1147 citados (273.1, 666 y 667)."
    ],
    revisada: false
  },
  {
    id: "rd-798-2026-dicapi",
    titulo: "Paracas: DICAPI deroga la norma de 2004 que declaraba la reserva no apta para desguazar naves",
    tipo: "Resolución Directoral",
    numero: "798-2026 MGP/DICAPI",
    emisor: "Dirección General de Capitanías y Guardacostas (DICAPI)",
    publicada: "8 de diciembre de 2026 (firmada el 19 de noviembre de 2026)",
    tema: "agua",
    sector: "defensa",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582325-1",
    ultimaRevision: "8-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["Reserva Nacional de Paracas", "áreas naturales protegidas", "desguace de naves", "Pisco", "Ica", "zona de amortiguamiento", "D. Leg. 1147"],
    sumilla: "Deroga la R.D. 117-2004/DCG, que declaraba no aptas para desguazar o desmantelar naves las áreas acuáticas y zonas ribereñas de la Reserva Nacional de Paracas y su zona de amortiguamiento. La DICAPI dice que esa protección ya está en el Reglamento del D. Leg. 1147 y en la R.D. 282-2021-MGP/DICAPI, y que mantenerla duplicaba normas.",
    aQuienAfecta: [
      { quien: "Empresas de desguace y desmantelamiento de naves", como: "Deben guiarse por el Reglamento del D. Leg. 1147 y la R.D. 282-2021-MGP/DICAPI." },
      { quien: "Reserva Nacional de Paracas y comunidades de Pisco", como: "La protección frente al desguace ya no está en una norma específica para Paracas, sino en normas generales." }
    ],
    queObliga: [
      "Deroga la Resolución Directoral 117-2004/DCG del 17 de marzo de 2004 (art. 1).",
      "Motivo: la norma de 2004 se basaba en la Ley 26620, derogada por el D. Leg. 1147; su contenido está incorporado en el Reglamento de ese decreto y en la R.D. 282-2021-MGP/DICAPI (considerandos)."
    ],
    plazosSanciones: [
      "Rige desde el día siguiente de su publicación: 9 de diciembre de 2026 (art. 3).",
      "La resolución no fija sanciones."
    ],
    porQueImporta: "Paracas es una de las reservas marinas más importantes del Perú. Conviene vigilar que la prohibición de desguazar naves en la reserva siga vigente en las normas que la reemplazan.",
    fuentes: [{ texto: "Texto oficial de la R.D. 798-2026 MGP/DICAPI en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582325-1" }],
    relacionadas: ["rd-797-2026-dicapi"],
    pendientes: [
      "Verificar que la R.D. 282-2021-MGP/DICAPI y el Reglamento del D. Leg. 1147 mantienen expresamente la prohibición de desguace en la Reserva de Paracas.",
      "Confirmar la fecha de entrada en vigencia en el texto oficial."
    ],
    revisada: false
  }
];
