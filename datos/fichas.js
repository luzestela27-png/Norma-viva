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
    titulo: "Amplían la vigencia del REINFO hasta el 31 de diciembre de 2026",
    tipo: "Ley",
    numero: "Por confirmar",
    emisor: "Congreso de la República",
    publicada: "Diciembre de 2025",
    tema: "mineria",
    sector: "congreso",
    estado: "Vigente",
    plazo: "2026-12-31",
    etiquetas: ["REINFO", "formalización", "pequeña minería", "minería artesanal", "Ley MAPE", "Madre de Dios"],
    sumilla: "El Congreso extendió por un año más el Registro Integral de Formalización Minera (REINFO). Los pequeños mineros y mineros artesanales con inscripción vigente pueden seguir operando mientras completan su formalización, a la espera de una nueva ley que regule la pequeña minería y la minería artesanal (Ley MAPE).",
    queCambia: [
      "La fecha límite del REINFO pasa al 31 de diciembre de 2026.",
      "Mientras el registro esté vigente, los inscritos mantienen la protección que les da estar en proceso de formalización."
    ],
    aQuienAfecta: [
      { quien: "Mineros en el REINFO", como: "Pueden seguir trabajando, pero el plazo para formalizarse tiene una nueva fecha de fin." },
      { quien: "Comunidades en zonas mineras", como: "Especialmente en Madre de Dios, Puno, La Libertad y Arequipa, donde se concentra esta actividad." },
      { quien: "Gobiernos regionales", como: "Son los que conducen la formalización de la pequeña minería y la minería artesanal." },
      { quien: "Compradores de oro y fiscalizadores", como: "La vigencia del registro define con quién se puede comerciar legalmente." }
    ],
    porQueImporta: "El REINFO se creó como un paso temporal hacia la formalización, pero se ha ampliado varias veces desde 2017. Organizaciones ambientales y gremios advierten que esa permanencia ha permitido que actividades ilegales operen bajo la apariencia de estar \"en proceso\". Detrás hay temas de fondo: deforestación en la Amazonía, contaminación por mercurio en ríos y peces, salud de pueblos indígenas y el sustento de miles de familias mineras que sí buscan formalizarse.",
    fechasClave: [
      { fecha: "2002", texto: "Ley 27651: régimen de pequeña producción minera y minería artesanal." },
      { fecha: "2012", texto: "D. Leg. 1105: proceso de formalización minera integral." },
      { fecha: "2016", texto: "D. Leg. 1293: crea el REINFO." },
      { fecha: "2017-2025", texto: "Ampliaciones sucesivas del plazo." },
      { fecha: "Dic. 2025", texto: "Esta ley amplía el REINFO hasta el 31-12-2026." },
      { fecha: "31-12-2026", texto: "Vence el plazo.", destacar: true }
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: null },
      { texto: "Actualidad Ambiental (SPDA): Congreso amplía nuevamente el Reinfo", url: "https://www.actualidadambiental.pe/congreso-amplia-nuevamente-el-reinfo-esta-vez-hasta-el-31-de-diciembre-del-2026/" },
      { texto: "Infobae: Gobierno oficializa la ampliación del Reinfo", url: "https://www.infobae.com/peru/2025/12/26/gobierno-oficializa-la-ampliacion-del-reinfo-hasta-el-31-de-diciembre-del-2026/" }
    ],
    relacionadas: ["ley-mape", "dleg-1100"],
    pendientes: [
      "Número de la ley y fecha exacta de publicación.",
      "Condiciones adicionales que la ampliación impone a los inscritos.",
      "Lista de las ampliaciones anteriores (2017-2025).",
      "Enlace al texto oficial en El Peruano."
    ],
    revisada: false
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
    publicada: "2009",
    tema: "agua",
    sector: "midagri",
    estado: "Vigente",
    etiquetas: ["ANA", "agua", "licencias de uso", "calidad del agua", "vertimientos"],
    sumilla: "Define quién puede usar el agua, cómo se otorgan las licencias y cómo se protege su calidad. La autoridad es la Autoridad Nacional del Agua (ANA).",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    pendientes: ["Enlace al texto oficial."],
    revisada: false
  },
  {
    id: "dleg-1278",
    titulo: "Ley de Gestión Integral de Residuos Sólidos (D. Leg. 1278)",
    tipo: "Decreto legislativo",
    numero: "1278",
    emisor: "Poder Ejecutivo",
    publicada: "2016",
    tema: "residuos",
    sector: "minam",
    estado: "Vigente",
    etiquetas: ["residuos", "basura", "municipios", "reciclaje"],
    sumilla: "Establece las obligaciones de municipios, empresas y ciudadanos sobre la generación, el manejo y la disposición de los residuos.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    pendientes: ["Enlace al texto oficial."],
    revisada: false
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
    publicada: "2001",
    tema: "eia",
    sector: "minam",
    estado: "Vigente",
    etiquetas: ["SEIA", "SENACE", "estudio de impacto ambiental", "certificación ambiental", "EIA"],
    sumilla: "Indica cuándo un proyecto necesita certificación ambiental antes de empezar y qué tipo de estudio debe presentar.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    pendientes: ["Enlace al texto oficial."],
    revisada: false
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
    publicada: "2005",
    tema: "general",
    sector: "minam",
    estado: "Vigente",
    etiquetas: ["ambiente", "principios", "derechos ambientales", "norma base"],
    sumilla: "Reúne los principios, derechos y deberes ambientales que rigen en todo el país. Es la norma base del derecho ambiental peruano.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: null }],
    pendientes: ["Enlace al texto oficial."],
    revisada: false
  }
];
