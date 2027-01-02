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
  pesca: "Pesca y acuicultura",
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
  defensa: "Defensa (DICAPI)",
  produce: "Producción (PRODUCE)",
  vivienda: "Vivienda, Construcción y Saneamiento",
  mtc: "Transportes y Comunicaciones (MTC)",
  mincetur: "Comercio Exterior y Turismo (MINCETUR)",
  rree: "Relaciones Exteriores (RREE)",
  pcm: "Presidencia del Consejo de Ministros (PCM)",
  sernanp: "Áreas Naturales Protegidas (SERNANP)",
  osinfor: "Supervisión Forestal (OSINFOR)",
  sunass: "Servicios de Saneamiento (SUNASS)",
  regional: "Gobiernos regionales",
  municipal: "Municipalidades"
};

// Entidades del filtro "Entidad". Cada línea dice: si el "emisor" de la ficha
// contiene este texto, va en esta entidad. Gana la primera que coincide, por eso
// las entidades más específicas van antes que los ministerios. Si ninguna
// coincide, el filtro muestra el emisor tal como está escrito en la ficha.
window.ENTIDADES = [
  ["Poder Ejecutivo", "Poder Ejecutivo"],
  ["Congreso de la República", "Congreso de la República"],
  ["Gobierno Regional", "Gobiernos regionales"],
  ["Municipalidad", "Municipalidades"],
  ["DICAPI", "DICAPI"],
  ["OEFA", "OEFA"],
  ["(ANA)", "ANA"],
  ["SERNANP", "SERNANP"],
  ["OSINFOR", "OSINFOR"],
  ["SERFOR", "SERFOR"],
  ["SENACE", "SENACE"],
  ["SUNASS", "SUNASS"],
  ["SANIPES", "SANIPES"],
  ["MINCETUR", "MINCETUR"],
  ["Ministerio del Ambiente", "MINAM"],
  ["Ministerio de Energía y Minas", "MINEM"],
  ["(MINEM)", "MINEM"],
  ["Ministerio de la Producción", "PRODUCE"],
  ["Ministerio de Desarrollo Agrario", "MIDAGRI"],
  ["Ministerio de Vivienda", "Ministerio de Vivienda"],
  ["Ministerio de Transportes", "MTC"],
  ["Ministerio de Defensa", "Ministerio de Defensa"],
  ["Relaciones Exteriores", "Relaciones Exteriores"],
  ["Presidencia del Consejo de Ministros", "PCM"]
];

window.FICHAS = [
  {
    id: "reinfo-ampliacion-2026",
    titulo: "Ley 32537: amplía el REINFO hasta el 31 de diciembre de 2026",
    tipo: "Ley",
    numero: "32537",
    emisor: "Congreso de la República",
    publicada: "26 de diciembre de 2025 (promulgada el 25-12-2025)",
    tema: "mineria",
    sector: "congreso",
    estado: "Prórroga declarada inconstitucional por el TC",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2471915-1",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial y el fallo del TC, falta validación legal",
    etiquetas: ["REINFO", "Tribunal Constitucional", "Sentencia 256/2026", "formalización", "pequeña minería", "minería artesanal", "Ley MAPE", "Madre de Dios", "D. Leg. 1293", "D. Leg. 1107"],
    sumilla: "El Tribunal Constitucional declaró inconstitucional esta prórroga del REINFO en diciembre de 2026 (Sentencia 256/2026). También anuló la regla que evitaba sancionar penalmente a quienes estaban en formalización. La ley modificó el D. Leg. 1293 para extender el proceso de formalización de la pequeña minería y la minería artesanal hasta el 31 de diciembre de 2026, o hasta que entre en vigencia la Ley MAPE, lo que ocurriera primero. Además exige actualizar la ubicación de las operaciones y endurece los controles a quienes compran minerales.",
    aQuienAfecta: [
      { quien: "Mineros inscritos en el REINFO", como: "La prórroga que los amparaba fue declarada inconstitucional. Estar inscritos no los exime de responsabilidad penal, civil ni administrativa." },
      { quien: "Compradores de oro y otros minerales", como: "Deben verificar el origen del mineral y los datos de quien les vende." },
      { quien: "Gobiernos regionales", como: "La obligación de entregar al MINEM el archivo de la formalización también fue anulada." },
      { quien: "Comunidades en zonas mineras", como: "Especialmente en Madre de Dios, Puno, La Libertad y Arequipa, donde se concentra esta actividad." }
    ],
    queObliga: [
      "Anulado por el TC: la ampliación del proceso de formalización hasta el 31-12-2026 (artículo único).",
      "Los inscritos en el REINFO deben corregir la ubicación real de su operación, solo a través de la Ventanilla Única de Formalización Minera del MINEM (Segunda Disposición Final, no figura entre lo anulado).",
      "Quien compra minerales debe verificar su origen: identidad y datos tributarios del vendedor, código de concesión vigente y autorización de explotación (art. 11 del D. Leg. 1107). El TC anuló las partes de ese artículo referidas al REINFO.",
      "Anulado por el TC: la entrega al MINEM del archivo documentario de la formalización (Cuarta Disposición Final).",
      "El INEI, con el MINEM y el INGEMMET, hará un censo nacional de pequeña minería y minería artesanal."
    ],
    plazosSanciones: [
      "31-12-2026: la Ley MAPE (Ley 32757) también cierra en esta fecha el proceso de formalización.",
      "120 días calendario: para que los inscritos corrijan la ubicación de sus operaciones.",
      "Anulados por el TC: los 60 días para adecuar el reglamento del REINFO y para entregar el archivo al MINEM.",
      "60 días: SUNAFIL dicta reglas para verificar que los inscritos tengan a sus trabajadores en planilla; el Ejecutivo presenta un proyecto de régimen tributario para la MAPE.",
      "Censo: debe empezar en 6 meses y terminar en 12 meses.",
      "La ley no fija multas nuevas. La responsabilidad funcional por no entregar el archivo estaba en la disposición que anuló el TC."
    ],
    porQueImporta: "El REINFO se creó como un paso temporal hacia la formalización, pero se ha ampliado varias veces desde 2017. Organizaciones ambientales y gremios advierten que esa permanencia ha permitido que actividades ilegales operen bajo la apariencia de estar \"en proceso\". La nueva Ley MAPE (Ley 32757, publicada el 18-12-2026) cierra el REINFO el 31-12-2026 sin más prórrogas. Solo quienes tengan inscripción vigente a esa fecha pasan a un periodo de adecuación de un año, del 1-1-2027 al 31-12-2027, improrrogable.",
    fechasClave: [
      { fecha: "2016", texto: "D. Leg. 1293: crea el REINFO." },
      { fecha: "2017-2025", texto: "Ampliaciones sucesivas del plazo." },
      { fecha: "Dic. 2025", texto: "Ley 32537: amplía el REINFO hasta el 31-12-2026." },
      { fecha: "04-12-2026", texto: "Diputados aprueban el cierre del REINFO; pasa al Senado." },
      { fecha: "12-12-2026", texto: "El Senado aprueba la Ley MAPE (40 votos a favor)." },
      { fecha: "15-12-2026", texto: "El Tribunal Constitucional declara inconstitucional la prórroga (Sentencia 256/2026).", destacar: true },
      { fecha: "18-12-2026", texto: "Se publica la Ley MAPE (Ley 32757)." },
      { fecha: "31-12-2026", texto: "Cierra el REINFO, sin prórroga.", destacar: true },
      { fecha: "2027", texto: "Año de adecuación, solo para inscritos vigentes." }
    ],
    fuentes: [
      { texto: "Tribunal Constitucional: Sentencia 256/2026 (Exp. 00009-2026-PI/TC)", url: "https://www.tc.gob.pe/jurisprudencia/2026/00009-2026-AI.pdf" },
      { texto: "Tribunal Constitucional: nota de prensa sobre el fallo", url: "https://www.tc.gob.pe/institucional/notas-de-prensa/declaran-inconstitucional-prorroga-del-reinfo/" },
      { texto: "Texto oficial de la Ley 32757 (Ley MAPE) en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/EX/2585383-1" },
      { texto: "El Peruano: se promulga la Ley MAPE (18-12-2026)", url: "https://elperuano.pe/noticia/311418-presidenta-fujimori-promulga-autografa-de-ley-de-la-pequena-mineria-y-mineria-artesanal" },
      { texto: "Texto oficial de la Ley 32537 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2471915-1" },
      { texto: "Andina: Diputados aprueban dictamen que propone cerrar el REINFO (4-12-2026)", url: "https://andina.pe/agencia/noticia-peru-chamber-of-deputies-approves-minority-report-proposing-to-end-reinfo-1102634.aspx" },
      { texto: "Actualidad Ambiental (SPDA): Congreso amplía nuevamente el Reinfo", url: "https://www.actualidadambiental.pe/congreso-amplia-nuevamente-el-reinfo-esta-vez-hasta-el-31-de-diciembre-del-2026/" }
    ],
    relacionadas: ["ley-mape", "dleg-1100"],
    pendientes: ["Fecha en que la sentencia se publicó en El Peruano, que define desde cuándo rige.",
      "Cómo afecta la sentencia a los inscritos que pasarían al periodo de adecuación de 2027."],
    revisada: false
  },
  {
    id: "ley-mape",
    titulo: "Ley 32757 (Ley MAPE): nuevo régimen de la pequeña minería y la minería artesanal",
    tipo: "Ley",
    numero: "32757",
    emisor: "Congreso de la República",
    publicada: "18 de diciembre de 2026 (edición extraordinaria)",
    tema: "mineria",
    sector: "congreso",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/EX/2585383-1",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial y el fallo del TC, falta validación legal",
    etiquetas: ["MAPE", "REINFO", "pequeña minería", "minería artesanal", "formalización", "mercurio", "minería ilegal"],
    sumilla: "Crea un régimen único y permanente para la pequeña minería y la minería artesanal y cierra el REINFO el 31-12-2026, sin prórroga. Durante 2027 hay un año de adecuación, solo para quienes tengan inscripción vigente en el REINFO a fin de 2026.",
    aQuienAfecta: [
      { quien: "Mineros con REINFO vigente", como: "Pueden seguir operando en sus coordenadas declaradas durante 2027, mientras completan sus requisitos, previa validación del MINEM." },
      { quien: "Mineros con REINFO suspendido o excluidos", como: "No pasan al periodo de adecuación. Los excluidos no se reincorporan, salvo resolución administrativa o judicial firme." },
      { quien: "Titulares de concesiones mineras", como: "Si no tienen contrato con quien opera, no responden por el daño ambiental, salvo que se pruebe que participaron o que compren o comercialicen ese mineral. En ese caso responden de forma solidaria (art. 17.6)." },
      { quien: "Comunidades en zonas mineras", como: "Las nuevas reglas definen quién puede operar y con qué controles cerca de sus territorios." }
    ],
    queObliga: [
      "Contar con autorización previa para iniciar o reiniciar operaciones dentro del régimen único (arts. 5.1 y 12).",
      "Cumplir requisitos de información, trazabilidad del mineral, supervisión y fiscalización.",
      "Eliminar el uso de mercurio a más tardar el 31-12-2030; desde el 1-1-2031 queda prohibido (Quinta Disposición Final).",
      "El MINEM sanciona las infracciones. En plantas de beneficio de más de 25 toneladas por día, durante cinco años sancionan OEFA, OSINERGMIN y SUNAFIL, según la materia (Séptima Disposición Transitoria). El MINEM tendrá una Ventanilla Única para las autorizaciones."
    ],
    plazosSanciones: [
      "31-12-2026: termina el proceso de formalización y el REINFO, sin prórroga.",
      "1-1-2027 al 31-12-2027: periodo de adecuación, temporal, improrrogable y de acceso cerrado.",
      "Multas de 1 a 200 UIT, según la categoría del productor (arts. 21 y 22; lo detalla el reglamento).",
      "Otras sanciones: amonestación escrita, suspensión de actividades hasta por 180 días, cierre definitivo, comiso y exclusión de los registros.",
      "Penal: minería ilegal, de 5 a 8 años de prisión (art. 307-A del Código Penal); tráfico de minerales ilegales, de 6 a 9 años (art. 307-F).",
      "Estar en el periodo de adecuación no exime de responsabilidad penal, civil ni administrativa (Segunda Disposición Final)."
    ],
    porQueImporta: "Después de varias prórrogas del REINFO desde 2017, esta ley fija un cierre definitivo. En diciembre de 2026 el Tribunal Constitucional anuló la última prórroga del REINFO (Sentencia 256/2026). Su efecto real dependerá del reglamento y de que el Estado controle quién sigue operando en 2027.",
    fuentes: [
      { texto: "Tribunal Constitucional: Sentencia 256/2026 (Exp. 00009-2026-PI/TC)", url: "https://www.tc.gob.pe/jurisprudencia/2026/00009-2026-AI.pdf" },
      { texto: "Tribunal Constitucional: nota de prensa sobre el fallo", url: "https://www.tc.gob.pe/institucional/notas-de-prensa/declaran-inconstitucional-prorroga-del-reinfo/" },
      { texto: "El Peruano: se promulga la Ley MAPE (18-12-2026)", url: "https://elperuano.pe/noticia/311418-presidenta-fujimori-promulga-autografa-de-ley-de-la-pequena-mineria-y-mineria-artesanal" },
      { texto: "Andina: oficializan la Ley de la Pequeña Minería y Minería Artesanal", url: "https://andina.pe/agencia/noticia-normas-legales-oficializan-ley-de-pequena-mineria-y-mineria-artesanal-1104331.aspx" },
      { texto: "Texto oficial de la Ley 32757 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/EX/2585383-1" }
    ],
    relacionadas: ["reinfo-ampliacion-2026", "dleg-1105", "dleg-1100"],
    pendientes: ["Fecha de entrada en vigencia: el texto revisado no la precisa.",
      "Seguir la publicación del reglamento.",
      "Cómo afecta la Sentencia 256/2026 del TC a los inscritos que pasarían a la adecuación."],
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["minería ilegal", "interdicción", "zonas de exclusión", "Madre de Dios", "dragas", "decomiso"],
    sumilla: "Declara de interés nacional la interdicción de la minería ilegal: permite decomisar o destruir maquinaria usada en minería ilegal, prohíbe dragas en ríos y define, en un anexo, las únicas zonas de Madre de Dios donde se puede hacer pequeña minería.",
    aQuienAfecta: [
      { quien: "Mineros fuera de las zonas permitidas", como: "Sus operaciones pueden ser objeto de interdicción." },
      { quien: "Comunidades de Madre de Dios", como: "El Anexo 1 define las únicas zonas donde se puede hacer pequeña minería y minería artesanal; en el resto de la región no se permite." }
    ],
    queObliga: [
      "Para operar se necesita autorización de inicio o reinicio de operaciones; tener solo la concesión o el petitorio no basta (art. 3).",
      "Prohíbe el uso de dragas y artefactos similares en ríos, lagos y otros cursos de agua (art. 5).",
      "En Madre de Dios solo se permite la pequeña minería en las zonas del Anexo 1; fuera de ellas no se otorgan concesiones (Tercera Disposición).",
      "La interdicción la ejecutan el Ministerio Público, la Policía Nacional y la DICAPI, con apoyo de las Fuerzas Armadas (art. 7 y Segunda Disposición Complementaria)."
    ],
    plazosSanciones: [
      "Decomiso de maquinaria, equipos e insumos usados en minería ilegal; si no es viable, su destrucción o demolición (art. 7).",
      "Las sanciones penales vienen del Código Penal (delitos ambientales); la interdicción no excluye las responsabilidades administrativas, civiles o penales (art. 4)."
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["SERFOR", "bosques", "tala", "concesiones", "fauna silvestre", "deforestación"],
    sumilla: "Fija las reglas para el uso de los bosques, las concesiones forestales y la protección de la fauna silvestre. La autoridad nacional es el SERFOR. En enero de 2024 la Ley 31973 cambió sus reglas de zonificación, y en 2025 el Tribunal Constitucional anuló dos disposiciones transitorias de esa ley.",
    aQuienAfecta: [
      { quien: "Concesionarios y madereros", como: "Necesitan títulos habilitantes y planes de manejo para aprovechar el bosque." },
      { quien: "Comunidades nativas y campesinas", como: "Tienen reglas propias para el manejo forestal en sus territorios." }
    ],
    urlOficial: "https://sinia.minam.gob.pe/normas/ley-forestal-fauna-silvestre-1",
    queObliga: [
      "La zonificación forestal la aprueba el MIDAGRI por resolución ministerial, a propuesta del SERFOR y con opinión previa del MINAM (art. 33, modificado por la Ley 31973).",
      "Los bosques de producción permanente los establece el MIDAGRI, a propuesta del SERFOR, con evaluación ambiental y consulta a la población afectada (art. 29, modificado por la Ley 31973).",
      "La Ley 31973 exceptúa de algunas exigencias a predios privados sin bosque y con actividad agropecuaria anterior a la ley, pero mantiene la reserva mínima del 30 % de masa boscosa."
    ],
    fechasClave: [
      { fecha: "2011", texto: "Se publica la Ley 29763." },
      { fecha: "11-01-2024", texto: "Ley 31973: modifica los arts. 29 y 33 y agrega disposiciones para predios agropecuarios." },
      { fecha: "2025", texto: "El Tribunal Constitucional declara inconstitucionales la primera y la segunda disposiciones transitorias de la Ley 31973." }
    ],
    fuentes: [{ texto: "Ley 31973 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2251964-1" }, { texto: "Tribunal Constitucional: sentencia sobre la Ley 31973 (2025)", url: "https://www.tc.gob.pe/jurisprudencia/2025/00002-2024-AI.pdf" }, { texto: "Texto oficial (SINIA, MINAM)", url: "https://sinia.minam.gob.pe/normas/ley-forestal-fauna-silvestre-1" }],
    relacionadas: ["ley-28611", "ley-26834", "codigo-penal-delitos-ambientales"],
    pendientes: ["Completar las demás obligaciones y las sanciones.",
      "Validar con un especialista el alcance de la sentencia del Tribunal Constitucional."],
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "Para verter agua residual tratada en ríos, lagos o el mar se necesita autorización de la ANA, que evalúa el cumplimiento de los ECA para Agua y de los límites máximos permisibles (art. 79, modificado por el D. Leg. 1285), y un instrumento ambiental aprobado (art. 80).",
      "Los titulares pagan, según el caso, retribución por uso de agua, retribución por vertimiento y tarifas de distribución, de infraestructura hidráulica y de monitoreo de aguas subterráneas (art. 90)."
    ],
    plazosSanciones: [
      "Son infracciones, entre otras, usar agua sin derecho, verter sin autorización y contaminar el agua por encima de los parámetros de calidad (art. 120).",
      "Las infracciones se califican como leves, graves o muy graves (art. 121).",
      "Sanción: trabajo comunitario en la cuenca o multa de 0,5 a 10,000 UIT (art. 122). La escala exacta está en el Reglamento."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano (versión original de 2009)", url: "https://busquedas.elperuano.pe/dispositivo/NL/330691-1" }, { texto: "D. Leg. 1285, que modificó el art. 79 (2016)", url: "https://www.leyes.congreso.gob.pe/Documentos/DecretosLegislativos/01285.pdf" }],
    relacionadas: ["ley-28611"],
    pendientes: ["Escala de multas del Reglamento de la ley."],
    revisada: false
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["residuos", "basura", "municipios", "reciclaje", "SIGERSOL", "residuos peligrosos", "economía circular", "Ley 32212"],
    sumilla: "Establece las obligaciones de hogares, empresas y municipios para separar, almacenar, valorizar y disponer los residuos. Fue modificada, entre otras normas, por el D. Leg. 1501 (mayo de 2020) y la Ley 32212 (diciembre de 2024).",
    aQuienAfecta: [
      { quien: "Empresas e instituciones (generadores no municipales)", como: "Deben segregar, almacenar, valorizar, declarar y disponer bien sus residuos." },
      { quien: "Hogares y comercios", como: "Deben entregar sus residuos separados según lo que indique su municipalidad." },
      { quien: "Municipalidades", como: "Prestan el servicio de limpieza pública y fiscalizan a los generadores de su zona." }
    ],
    queObliga: [
      "Hogares y generadores municipales: entregar sus residuos segregados al servicio de limpieza pública o a un operador autorizado, según los criterios de su municipalidad (art. 34, modificado por el D. Leg. 1501).",
      "Empresas: segregar y caracterizar sus residuos, almacenarlos en áreas y contenedores adecuados y priorizar su valorización (art. 55).",
      "Empresas: asegurar el tratamiento y la disposición final adecuada de sus residuos (art. 55).",
      "Empresas: llevar un registro interno y reportar la Declaración Anual de Manejo de Residuos en el SIGERSOL (art. 55), en los primeros 15 días hábiles de abril (Reglamento, art. 13.4).",
      "Empresas: presentar los manifiestos de residuos peligrosos (art. 55)."
    ],
    plazosSanciones: [
      "Es infracción no cumplir las obligaciones del decreto o de su reglamento (art. 81).",
      "Las sanciones son las del art. 136 de la Ley General del Ambiente: multas de hasta 30,000 UIT, paralización o clausura, entre otras (art. 82).",
      "Sancionan el OEFA (disposición final), las autoridades sectoriales (residuos de empresas) y las municipalidades (generadores de su jurisdicción)."
    ],
    fechasClave: [
      { fecha: "23-12-2016", texto: "Se publica el D. Leg. 1278." },
      { fecha: "Mayo de 2020", texto: "D. Leg. 1501: modifica 14 artículos, entre ellos el 34 (segregación en la fuente)." },
      { fecha: "21-12-2024", texto: "Ley 32212: la modifica (limpieza pública como servicio esencial, economía circular, cobro de arbitrios en recibos de servicios)." }
    ],
    fuentes: [
      { texto: "D. Leg. 1501, que modifica el D. Leg. 1278", url: "https://busquedas.elperuano.pe/dispositivo/NL/1866220-2" },
      { texto: "D.S. 001-2022-MINAM, que modifica el Reglamento", url: "https://busquedas.elperuano.pe/dispositivo/NL/2028907-1" },
      { texto: "Texto oficial en El Peruano (versión original 2016)", url: "https://busquedas.elperuano.pe/normaslegales/decreto-legislativo-que-aprueba-la-ley-de-gestion-integral-d-decreto-legislativo-n-1278-1466666-4/" },
      { texto: "Ley 32212 que modifica el D. Leg. 1278 (texto del Congreso)", url: "https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/32212-TXM.pdf" }
    ],
    relacionadas: ["ley-28611"],
    pendientes: [],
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
    titulo: "Ley 27280: Ley de Preservación de las Rompientes Apropiadas para la Práctica Deportiva",
    tipo: "Ley",
    numero: "27280",
    emisor: "Congreso de la República",
    publicada: "2000",
    tema: "olas",
    sector: "congreso",
    estado: "Vigente",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["olas", "rompientes", "surf", "costa", "Registro Nacional de Rompientes"],
    sumilla: "Protege las olas aptas para la práctica deportiva. Una vez inscrita en el Registro Nacional de Rompientes, no se pueden hacer obras que alteren la ola, como muelles, espigones o rellenos, salvo que el Ministerio de Defensa declare el interés nacional por resolución ministerial (art. 6).",
    aQuienAfecta: [
      { quien: "Surfistas y escuelas de surf", como: "La inscripción la pide la federación nacional de tabla (FENTA), en coordinación con el IPD." },
      { quien: "Proyectos en la costa", como: "No pueden alterar una rompiente inscrita, salvo interés nacional declarado. Necesitan un estudio de impacto ambiental si están en la rompiente o en su zona adyacente (Reglamento, art. 13)." }
    ],
    urlOficial: "https://leyes.congreso.gob.pe/Documentos/Leyes/27280.pdf",
    fuentes: [{ texto: "Texto de la ley en el archivo del Congreso (escaneo)", url: "https://leyes.congreso.gob.pe/Documentos/Leyes/27280.pdf" }],
    relacionadas: ["ds-015-2013-de", "rd-rompientes"],
    pendientes: [],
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "No fija multas. Superar un ECA no genera una sanción automática: la autoridad debe demostrar que la actividad de esa empresa lo causó (Ley 28611, art. 31.4). La Ley de Recursos Hídricos sí considera infracción contaminar el agua por encima de los parámetros de calidad (Ley 29338, art. 120).",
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "No fija multas. Superar un ECA no genera una sanción automática: la autoridad debe demostrar que la actividad de esa empresa lo causó (Ley 28611, art. 31.4). También se sanciona incumplir el estudio ambiental o los límites de emisión.",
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
    urlOficial: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-suelo-0",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
    fuentes: [{ texto: "Texto en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/normas/aprueban-estandares-calidad-ambiental-eca-suelo-0" }],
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "La participación ciudadana es parte de la evaluación, con mecanismos como talleres, buzones y audiencias públicas, según el plan de participación (arts. 68 a 70).",
      "El titular debe cumplir los compromisos de su estudio y actualizarlo cuando cambie el proyecto."
    ],
    plazosSanciones: [
      "La certificación pierde vigencia si el proyecto no empieza en el plazo legal. La Ley 27446 fija 5 años (art. 12.2, modificado en 2018). El reglamento todavía dice 3 años, ampliables por 2 (art. 57), pero la ley tiene mayor rango.",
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
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/1599663-10",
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
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/1599663-10" }],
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "El órgano técnico es el Viceministerio de Interculturalidad del Ministerio de Cultura (Primera Disposición Final); sus funciones están en el art. 19."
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
    estado: "Vigente (por revisar con la Ley 32757)",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/778570-2",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "El proceso debía terminar en 24 meses, prorrogables (art. 3); se amplió muchas veces hasta el cierre del REINFO el 31-12-2026. La última prórroga fue declarada inconstitucional en diciembre de 2026 (Sentencia 256/2026 del TC).",
      "Quien no se formaliza queda en la ilegalidad y expuesto a interdicción (D. Leg. 1100) y sanción penal."
    ],
    porQueImporta: "Para entender el debate sobre el REINFO hay que conocer esta norma: aquí nace la distinción entre ilegal e informal.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/778570-2" }],
    relacionadas: ["reinfo-ampliacion-2026", "ley-mape", "dleg-1100"],
    pendientes: ["La Ley 32757 no lo deroga de forma expresa: confirmar con un especialista qué partes siguen aplicándose."],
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["áreas naturales protegidas", "ANP", "SERNANP", "SINANPE", "parques nacionales", "reservas", "zona de amortiguamiento", "áreas de conservación privada"],
    sumilla: "Regula los parques nacionales, reservas y demás áreas naturales protegidas del Perú. Son patrimonio de la Nación y se deben conservar a perpetuidad.",
    aQuienAfecta: [
      { quien: "Proyectos dentro o cerca de un ANP", como: "Solo se autorizan si son compatibles con la categoría y el Plan Maestro, con opinión previa del SERNANP." },
      { quien: "Poblaciones locales", como: "En las áreas de uso directo tienen prioridad para aprovechar los recursos." },
      { quien: "Propietarios privados", como: "Pueden pedir que su predio sea reconocido como Área de Conservación Privada." }
    ],
    queObliga: [
      "Las ANP son patrimonio de la Nación y de dominio público; solo una ley puede reducirlas (arts. 1, 3 y 4).",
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
    pendientes: ["Confirmar el porcentaje del territorio en ANP con cifras del SERNANP."],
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["generación distribuida", "energía solar", "energía renovable", "autoconsumo", "excedentes", "OSINERGMIN", "distribuidoras"],
    sumilla: "Aprueba las reglas para que hogares, comercios y empresas conectados a la red eléctrica instalen paneles solares u otras fuentes renovables (hidráulica, biomasa, eólica) o de cogeneración, consuman su propia energía e inyecten lo que les sobre a la red. Lo que inyectan se descuenta de su recibo. La aplicación será gradual: primero las distribuidoras deben fijar parámetros técnicos.",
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
      "Las solicitudes se evalúan en una primera etapa que empieza 15 días calendario después de los 180 días que tienen las distribuidoras para fijar sus parámetros técnicos (art. 8 y Segunda DCT).",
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
    tema: "pesca",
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
      "Confirmar el plazo del régimen temporal (30-04-2027) en la R.M. 00266-2026-PRODUCE."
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
    estado: "Consulta cerrada",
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "La resolución no dice de forma expresa que la prohibición en Paracas continúe. Verificar que la R.D. 282-2021-MGP/DICAPI y el Reglamento del D. Leg. 1147 mantienen expresamente la prohibición de desguace en la Reserva de Paracas.",
      "Confirmar la fecha de entrada en vigencia en el texto oficial."
    ],
    revisada: false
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
    estado: "Consulta cerrada",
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
    estado: "Consulta cerrada",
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
    estado: "Vigente hasta el 2-1-2027",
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
  },
  {
    id: "ds-013-2026-mincetur",
    titulo: "D.S. 013-2026-MINCETUR: reglamento de la ley de pesca deportiva y eventos náuticos",
    tipo: "Decreto supremo",
    numero: "013-2026-MINCETUR",
    emisor: "Ministerio de Comercio Exterior y Turismo (MINCETUR), con refrendo de PRODUCE y MEF",
    publicada: "11 de diciembre de 2026 (dado el 10-12-2026)",
    tema: "pesca",
    sector: "mincetur",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582737-3",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["pesca deportiva", "captura y liberación", "eventos náuticos", "surf", "Ley 31815", "SERNANP", "IMARPE", "PRODUCE", "DICAPI", "especies exóticas"],
    sumilla: "Reglamenta la Ley 31815, que promueve la pesca deportiva y los eventos náuticos (regatas, remo, surf, pesca deportiva, exposiciones de embarcaciones). Busca impulsar el turismo sin afectar la conservación de los recursos hidrobiológicos: los torneos de pesca deportiva se hacen bajo captura y liberación \"según corresponda\", con lineamientos que PRODUCE aún debe aprobar, y en áreas naturales protegidas mandan las reglas del SERNANP.",
    aQuienAfecta: [
      { quien: "Pescadores deportivos y organizadores de torneos", como: "Aplicarán captura y liberación cuando corresponda, según las normas de PRODUCE." },
      { quien: "Organizadores de eventos náuticos (regatas, remo, surf)", como: "Deben cumplir la normativa ambiental y sectorial y las medidas de prevención y mitigación." },
      { quien: "Turistas extranjeros con embarcaciones recreativas", como: "Tramitan permisos de navegación ante DICAPI y siguen reglas de aduanas y bioseguridad." },
      { quien: "PRODUCE, SERNANP, IMARPE, DICAPI y otras 5 entidades", como: "Implementan, fiscalizan y dictan normas complementarias." }
    ],
    queObliga: [
      "La pesca deportiva es solo recreativa, sin fines comerciales, y los eventos se realizan bajo captura y liberación \"según corresponda\" (art. 5).",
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
    porQueImporta: "Abre la puerta a más torneos y eventos en el mar, ríos y lagos. Lo clave para el ambiente es que el reglamento promueve la captura y liberación y toma en cuenta la ciencia del IMARPE, pero las reglas concretas (lineamientos de PRODUCE y del SERNANP) todavía no existen.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582737-3" }],
    relacionadas: ["dl-25977-ley-pesca"],
    pendientes: [
      "Confirmar el texto exacto de cada artículo contra el PDF oficial.",
      "Seguir la publicación de los lineamientos de captura y liberación de PRODUCE."
    ],
    revisada: false
  },
  {
    id: "or-061-2026-huanuco-totoral",
    titulo: "Ordenanza Regional 061-2026-GRH-CR: corrige el área del humedal El Totoral (Huánuco)",
    tipo: "Ordenanza regional",
    numero: "061-2026-GRH-CR",
    emisor: "Gobierno Regional Huánuco (Consejo Regional)",
    publicada: "11 de diciembre de 2026 (aprobada el 27-11-2026, promulgada el 8-12-2026)",
    tema: "agua",
    sector: "regional",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582624-1",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["humedal", "El Totoral", "Huánuco", "Colpa Baja", "área de conservación", "faja marginal", "ANA", "Ordenanza 058-2016-GRHCO"],
    sumilla: "Modifica la ordenanza de 2016 que declaró de prioridad e interés regional la recuperación y conservación del humedal El Totoral (sector Huachog, Colpa Baja, Huánuco). El área pasa de unas 9.37 hectáreas a 0.88 hectáreas de humedal más 0.65 hectáreas de faja marginal, declaradas como \"área en estudio\". Según la ordenanza, estudios de 2026 concluyeron que la extensión de 2016 estaba mal determinada.",
    aQuienAfecta: [
      { quien: "Vecinos del Centro Poblado de Colpa Baja (Huánuco)", como: "Cambia el área reconocida del humedal junto a su comunidad." },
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
    porQueImporta: "El área declarada baja más de 80 % frente a 2016. La ordenanza lo explica como una corrección: estudios del Programa Nacional de Saneamiento Urbano, que dice fueron validados por el MINAM, hallaron que la extensión anterior era errónea. Los humedales regulan el agua y albergan aves, por eso conviene revisar esos estudios.",
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2582624-1" }],
    relacionadas: [],
    pendientes: [
      "Conseguir los estudios y la validación del MINAM que cita la ordenanza.",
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
    tema: "pesca",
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
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2582526-1",
    ultimaRevision: "12-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["eficiencia energética", "edificios", "CO2", "COSUDE", "Suiza", "vivienda social", "confort térmico", "MINAM", "VIVIENDA", "MINEM"],
    sumilla: "Acuerdo de cooperación con Suiza para reducir emisiones de CO2 en la construcción y mejorar el confort de los edificios, sobre todo en zonas cálidas. Suiza aporta hasta 1,240,342 francos suizos para Perú; VIVIENDA, MINEM y MINAM aportan en especie. Está en vigor desde el 23 de diciembre de 2026.",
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
  },
  {
    id: "rd-0232-2026-minem-dgaah",
    titulo: "RD 0232-2026-MINEM/DGAAH: metodología para liberar la garantía de los planes de abandono en hidrocarburos",
    tipo: "Resolución Directoral",
    numero: "0232-2026-MINEM/DGAAH",
    emisor: "Dirección General de Asuntos Ambientales de Hidrocarburos (MINEM)",
    publicada: "12 de diciembre de 2026 (emitida el 3 de diciembre de 2026)",
    tema: "eia",
    sector: "minem",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2583115-1",
    ultimaRevision: "13-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["hidrocarburos", "plan de abandono", "garantía", "carta fianza", "DGAAH", "OEFA", "D.S. 039-2014-EM"],
    sumilla: "Cuando una empresa petrolera o gasífera cierra sus instalaciones, debe ejecutar un plan de abandono y dejar una garantía (por ejemplo, una carta fianza) para asegurar que lo cumpla. Esta resolución aprueba la metodología con la que el MINEM calculará qué porcentaje de esa garantía puede devolver, según lo que la fiscalización ambiental compruebe que se hizo.",
    aQuienAfecta: [
      { quien: "Empresas de hidrocarburos con planes de abandono", como: "Su garantía se liberará según el porcentaje que resulte de esta metodología, incluidas las solicitudes que ya estaban en trámite." },
      { quien: "MINEM (DGAAH)", como: "Es la autoridad que aplica la metodología y decide la liberación." },
      { quien: "OEFA", como: "Su informe de fiscalización es la base para aplicar la metodología." },
      { quien: "Comunidades cerca de pozos, ductos o plantas en cierre", como: "La garantía es lo que respalda que el sitio quede limpio; liberarla antes de tiempo reduciría ese respaldo." }
    ],
    queObliga: [
      "Aprueba la metodología para determinar el porcentaje de liberación de la Garantía de Seriedad de Cumplimiento de los Planes de Abandono; va como anexo de la resolución (art. 1).",
      "La DGAAH, como Autoridad Ambiental Competente, aplica la metodología según el numeral 100.5 del art. 100 del D.S. 039-2014-EM, previo informe de la autoridad de fiscalización ambiental (art. 2).",
      "Las solicitudes de liberación que estaban en trámite se resolverán con esta metodología, sobre la base del informe de fiscalización (art. 3).",
      "La resolución, su anexo y el informe que la sustenta se publican en El Peruano y en www.gob.pe/minem (art. 4)."
    ],
    plazosSanciones: [
      "La resolución no fija sanciones.",
      "No fija plazos para las empresas. Según el informe citado en sus considerandos, la metodología no crea ni modifica obligaciones ni procedimientos para los administrados."
    ],
    porQueImporta: "El abandono de lotes y ductos de hidrocarburos deja pasivos ambientales si no se hace bien. La forma de calcular cuánto de la garantía se devuelve define cuánto respaldo económico queda mientras el sitio no esté remediado.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2583115-1" },
      { texto: "Resoluciones de la DGAAH en gob.pe (para el anexo y el informe)", url: "https://www.gob.pe/institucion/minem/colecciones/34410-resoluciones-de-la-dgaah" }
    ],
    relacionadas: ["ley-28611"],
    pendientes: [
      "Revisar el anexo con la metodología (criterios y porcentajes): no se pudo leer en esta revisión.",
      "Confirmar la fecha de entrada en vigencia: el texto leído no la indica expresamente.",
      "El texto se leyó mediante un resumen automático; comparar la redacción de cada artículo con el original."
    ],
    revisada: false
  },
  {
    id: "rj-0299-2026-ana",
    titulo: "RJ 0299-2026-ANA: la ANA pide comentarios a su nuevo reglamento de trámites para derechos de uso de agua y autorizaciones de obras",
    tipo: "Resolución Jefatural",
    numero: "0299-2026-ANA",
    emisor: "Autoridad Nacional del Agua (ANA)",
    publicada: "13 de diciembre de 2026 (firmada el 11 de diciembre de 2026)",
    tema: "agua",
    sector: "midagri",
    estado: "En consulta hasta el 28-12-2026",
    plazo: "2026-12-28",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2583208-1",
    ultimaRevision: "14-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["ANA", "derechos de uso de agua", "licencia de agua", "autorización de obras", "infraestructura hidráulica", "consulta pública", "Ley 29338", "D.S. 001-2010-AG"],
    sumilla: "La Autoridad Nacional del Agua publicó un proyecto de reglamento que ordena los trámites para obtener derechos de uso de agua y permisos para construir obras en ríos, lagunas y otros bienes asociados al agua, o en la infraestructura hidráulica pública. Todavía no está vigente: cualquier persona puede enviar comentarios durante 15 días calendario.",
    aQuienAfecta: [
      { quien: "Quienes usan agua o piden una licencia", como: "Empresas, agricultores, juntas de usuarios, EPS y otros usuarios tramitarían sus derechos de uso de agua con las nuevas reglas." },
      { quien: "Quienes construyen obras en cauces o en infraestructura hidráulica", como: "Las autorizaciones de ejecución de obras en bienes asociados al agua seguirían este procedimiento." },
      { quien: "Ciudadanía, comunidades y organizaciones", como: "Pueden enviar observaciones al proyecto hasta que venza el plazo." },
      { quien: "ANA (Dirección de Administración de Recursos Hídricos)", como: "Recibe y sistematiza los aportes antes de aprobar la versión final." }
    ],
    queObliga: [
      "Ordena publicar en el portal de la ANA (www.gob.pe/ana), el mismo día, el proyecto de resolución que aprobaría el reglamento, con su fórmula normativa y anexos (art. 1).",
      "Abre un plazo de 15 días calendario, desde el día siguiente a la publicación, para enviar observaciones, comentarios o aportes por correo electrónico o por mesa de partes de la sede central de la ANA (Calle Diecisiete 355, Urb. El Palomar, San Isidro, Lima), con el formato de aportes adjunto (art. 2).",
      "Encarga a la Dirección de Administración de Recursos Hídricos recibir, procesar y sistematizar los aportes (art. 3).",
      "Según los considerandos, el proyecto busca estandarizar el trámite digital, precisar la evaluación de fondo, simplificar la publicidad y la verificación de campo, y complementar el Reglamento de la Ley de Recursos Hídricos (D.S. 001-2010-AG)."
    ],
    plazosSanciones: [
      "Comentarios: 15 días calendario contados desde el 14-12-2026; vencería el 28-12-2026 (cálculo propio, confirmar).",
      "La resolución no fija sanciones: solo abre la consulta pública. Las obligaciones nuevas recién existirían cuando la ANA apruebe el reglamento final."
    ],
    porQueImporta: "Las licencias de agua y los permisos de obras en ríos definen quién puede usar el agua y cómo se intervienen los cauces. Es una oportunidad concreta para que usuarios, comunidades y organizaciones opinen antes de que las reglas queden fijas.",
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2583208-1" },
      { texto: "Portal de la ANA (proyecto de reglamento y formato de aportes)", url: "https://www.gob.pe/ana" }
    ],
    relacionadas: ["ley-29338"],
    pendientes: [
      "Confirmar el correo para enviar comentarios en el texto oficial (la lectura automática dio una dirección con \"ñ\", poco común en correos).",
      "Leer el proyecto de reglamento en el portal de la ANA: no se revisó su contenido (plazos de los trámites, requisitos, si deroga normas vigentes).",
      "Confirmar la fecha exacta en que vence la consulta (cálculo propio: 28-12-2026).",
      "El texto se leyó mediante un resumen automático; comparar la redacción de cada artículo con el original."
    ],
    revisada: false
  },
  {
    id: "rgr-221-2026-grll-gremh",
    titulo: "La Libertad publica 11 nuevas concesiones mineras (julio a setiembre de 2026)",
    tipo: "Resolución gerencial regional",
    numero: "000221-2026-GRLL-GGR-GREMH",
    emisor: "Gobierno Regional La Libertad · Gerencia Regional de Energía, Minas e Hidrocarburos",
    publicada: "14 de diciembre de 2026 (firmada el 4-11-2026)",
    tema: "mineria",
    sector: "regional",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2583029-1",
    ultimaRevision: "15-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["concesiones mineras", "La Libertad", "gobierno regional", "títulos mineros", "pequeña minería", "transparencia"],
    sumilla: "El Gobierno Regional La Libertad hace pública la lista de 11 concesiones mineras cuyos títulos aprobó entre julio y setiembre de 2026. Para cada una indica el nombre, el código, el titular, la resolución que la otorgó y las coordenadas de sus vértices. Sirve para saber dónde se otorgaron nuevos derechos mineros en la región.",
    aQuienAfecta: [
      { quien: "Titulares de las 11 concesiones", como: "Su título queda publicado oficialmente en El Peruano." },
      { quien: "Comunidades y propietarios en La Libertad", como: "Pueden revisar las coordenadas para saber si una concesión nueva se superpone con sus tierras o fuentes de agua." },
      { quien: "Autoridades y fiscalizadores ambientales", como: "Tienen la ubicación oficial de los nuevos derechos mineros de la región." }
    ],
    queObliga: [
      "Ordena publicar en El Peruano la relación de concesiones mineras con títulos aprobados en julio, agosto y setiembre de 2026, según el anexo (artículo único).",
      "La publicación cumple el art. 124 del TUO de la Ley General de Minería (D.S. 014-92-EM), que exige publicar cada mes los títulos aprobados el mes anterior, y el art. 38 del Reglamento de Procedimientos Mineros (D.S. 020-2020-EM).",
      "El anexo lista 2 concesiones de julio, 1 de agosto y 8 de setiembre, con coordenadas UTM (zonas 17 y 18).",
      "Ojo: una concesión minera no autoriza por sí sola a explotar; antes se necesitan, entre otros, el instrumento de gestión ambiental aprobado y la autorización de inicio de actividades."
    ],
    plazosSanciones: [
      "La resolución no fija plazos ni sanciones.",
      "La publicación llega en diciembre por títulos de julio a setiembre, aunque el art. 124 del TUO pide publicar cada mes."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2583029-1" }],
    relacionadas: [],
    pendientes: [
      "Confirmar en qué provincias y distritos están las 11 concesiones (la norma solo da coordenadas).",
      "Confirmar si la publicación abre algún plazo para que terceros cuestionen los títulos (la norma no lo menciona).",
      "La frase 'una concesión no autoriza por sí sola a explotar' viene de la Ley General de Minería, no de esta resolución: verificar el artículo exacto."
    ],
    revisada: false
  },
  {
    id: "dleg-1758",
    titulo: "D. Leg. 1758: agua potable y saneamiento para viviendas sociales de familias afectadas por El Niño",
    tipo: "Decreto Legislativo",
    numero: "1758",
    emisor: "Poder Ejecutivo (Ministerio de Vivienda, Construcción y Saneamiento)",
    publicada: "15 de diciembre de 2026",
    tema: "agua",
    sector: "vivienda",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2583679-4",
    ultimaRevision: "16-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["agua potable", "saneamiento", "D. Leg. 1280", "Fenómeno El Niño", "vivienda de interés social", "PRAS", "gobiernos regionales"],
    sumilla: "Modifica la Ley del Servicio Universal de Agua Potable y Saneamiento (D. Leg. 1280) para que los proyectos de vivienda social destinados a familias afectadas por El Niño puedan conseguir agua y desagüe aunque la red todavía no alcance: permite soluciones alternativas, temporales o definitivas, y pide a los gobiernos regionales priorizar esos terrenos en sus planes de saneamiento.",
    aQuienAfecta: [
      { quien: "Promotores de proyectos de vivienda de interés social (VIS)", como: "Pueden proponer y construir soluciones alternativas de agua y saneamiento cuando su factibilidad está condicionada." },
      { quien: "Empresas prestadoras de agua y saneamiento", como: "Evalúan y autorizan esas soluciones alternativas." },
      { quien: "Gobiernos regionales", como: "Deben priorizar los terrenos VIS en sus Planes Regionales de Agua Potable y Saneamiento (PRAS)." },
      { quien: "Familias directamente afectadas por El Niño", como: "Son las únicas beneficiarias de estas medidas." }
    ],
    queObliga: [
      "Los gobiernos regionales deben incorporar y priorizar en sus PRAS los terrenos de vivienda de interés social para la población afectada por El Niño; esto no aprueba la habilitación urbana ni asigna financiamiento automático (art. 3, modifica el párrafo 4.3 del art. 4 del D. Leg. 1280).",
      "Quien tenga un certificado de factibilidad condicionado puede proponer e implementar soluciones alternativas con infraestructura temporal y definitiva (art. 4, incorpora el párrafo 21.6 al art. 21 del D. Leg. 1280).",
      "El prestador del servicio evalúa y autoriza la solución alternativa, que se incorpora al certificado de factibilidad (art. 4, párrafo 21.6, numerales 1 y 2).",
      "Las soluciones alternativas no eximen de autorizaciones ni de cumplir los requisitos de calidad, continuidad, seguridad sanitaria, protección ambiental y sostenibilidad (art. 4, párrafo 21.6, numeral 3).",
      "Vivienda debe adecuar el reglamento del D. Leg. 1280 (DS 009-2024-VIVIENDA) y el Reglamento Nacional de Edificaciones (Disposición Complementaria Final Única)."
    ],
    plazosSanciones: [
      "30 días calendario para adecuar el reglamento del D. Leg. 1280, y 90 días calendario para adecuar el Reglamento Nacional de Edificaciones, contados desde la entrada en vigor (Disposición Complementaria Final Única).",
      "La norma no establece sanciones propias."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2583679-4" }],
    relacionadas: ["ley-29338"],
    pendientes: [
      "Fecha de entrada en vigor: el texto revisado no la indica (si rige desde el 16-12-2026, los plazos vencerían en enero y marzo de 2027).",
      "Qué parte exacta del párrafo 4.3 del D. Leg. 1280 es nueva (el texto reproduce también el numeral 1).",
      "Confirmar si conviene incluirla: es más de vivienda y saneamiento que de protección ambiental."
    ],
    revisada: false
  },
  {
    id: "rm-390-2026-minam",
    titulo: "R. M. D000390-2026-MINAM: crea la iniciativa \"Naturaleza, Clima y Empresa\"",
    tipo: "Resolución Ministerial",
    numero: "D000390-2026-MINAM",
    emisor: "Ministerio del Ambiente (MINAM)",
    publicada: "15 de diciembre de 2026 (edición extraordinaria)",
    tema: "clima",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/EX/2583816-1",
    ultimaRevision: "17-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["Naturaleza, Clima y Empresa", "sector privado", "biodiversidad", "acción climática", "restauración", "inversión sostenible", "financiamiento ambiental", "DGEFA"],
    sumilla: "El MINAM crea \"Naturaleza, Clima y Empresa\", un espacio para trabajar con las empresas en biodiversidad, acción climática, restauración de la naturaleza e inversión sostenible. Busca que las empresas usen la información y herramientas del sector ambiental para manejar sus riesgos de clima y naturaleza. La participación de las empresas es voluntaria y no reemplaza ninguna obligación ambiental.",
    aQuienAfecta: [
      { quien: "Empresas privadas", como: "Pueden participar de forma voluntaria; participar no les da derechos, beneficios ni reconocimiento de cumplimiento ambiental." },
      { quien: "Dirección General de Economía y Financiamiento Ambiental (DGEFA) del MINAM", como: "Implementa la iniciativa a través de su Dirección de Financiamiento Ambiental y aprueba los planes de trabajo anuales." },
      { quien: "Otras unidades del MINAM y organismos adscritos", como: "Coordinan y dan conformidad a los planes anuales cuando participan." }
    ],
    queObliga: [
      "Crea la iniciativa con cuatro objetivos: identificar oportunidades de colaboración público-privada, conectar las necesidades de información de las empresas con los datos del sector ambiental, hacer útiles las herramientas del sector para la gestión de riesgos de clima y naturaleza, e identificar incentivos y barreras para la participación privada (art. 1).",
      "La Dirección de Financiamiento Ambiental de la DGEFA elabora planes de trabajo anuales, en coordinación con las unidades del MINAM y, si corresponde, sus organismos adscritos (art. 2.1).",
      "Cada plan anual lo aprueba la DGEFA, con la conformidad de las unidades participantes (art. 2.2).",
      "La participación privada es voluntaria y colaborativa; no reemplaza las obligaciones ambientales o sectoriales vigentes ni otorga por sí misma derechos, beneficios o reconocimiento de cumplimiento ambiental (art. 2.3).",
      "Se financia con el presupuesto de las unidades participantes del MINAM, sin demandar recursos adicionales al Tesoro Público (art. 3)."
    ],
    plazosSanciones: [
      "No fija plazos concretos; solo pide planes de trabajo anuales (art. 2.1).",
      "La norma no establece sanciones: la participación de las empresas es voluntaria (art. 2.3)."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano (edición extraordinaria)", url: "https://busquedas.elperuano.pe/dispositivo/EX/2583816-1" }],
    relacionadas: [],
    pendientes: [
      "Fecha de entrada en vigor: el texto revisado no la indica (se asume desde su publicación, 15-12-2026).",
      "No se encontraron anexos ni el primer plan de trabajo anual; revisar si el MINAM los publica en gob.pe/minam.",
      "Confirmar si conviene incluirla: no crea obligaciones nuevas para las empresas."
    ],
    revisada: false
  },
  {
    id: "rm-392-2026-minam",
    titulo: "Proyecto del MINAM: cambia qué proyectos de residuos sólidos necesitan certificación ambiental (SEIA)",
    tipo: "Resolución ministerial (prepublicación de proyecto)",
    numero: "D000392-2026-MINAM",
    emisor: "Ministerio del Ambiente (MINAM)",
    publicada: "17-12-2026",
    tema: "residuos",
    sector: "minam",
    estado: "En consulta pública",
    plazo: "2027-01-01",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2584468-1",
    ultimaRevision: "18-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["SEIA", "listado de inclusión", "residuos sólidos", "certificación ambiental", "consulta pública", "RM 157-2011-MINAM"],
    sumilla: "El MINAM publica, para recibir comentarios, un proyecto que modifica la lista oficial de proyectos de inversión que deben pasar por el Sistema Nacional de Evaluación del Impacto Ambiental (SEIA), en la parte de proyectos de residuos sólidos del sector Ambiente. Todavía no es obligatorio: es un borrador abierto a opiniones durante 15 días calendario.",
    aQuienAfecta: [
      { quien: "Empresas y municipios con proyectos de residuos sólidos", como: "El cambio puede definir si sus rellenos sanitarios, plantas u otras infraestructuras de residuos necesitan certificación ambiental antes de construirse." },
      { quien: "Consultoras ambientales", como: "Preparan los estudios ambientales que exigiría el nuevo listado." },
      { quien: "Ciudadanía y organizaciones", como: "Pueden enviar comentarios al MINAM mientras dure la consulta." }
    ],
    queObliga: [
      "Dispone publicar el proyecto que modifica la Primera Actualización del Listado de Inclusión de los Proyectos de Inversión sujetos al SEIA (aprobada por RM 157-2011-MINAM), en lo referido a proyectos de residuos sólidos del sector Ambiente (artículo por confirmar).",
      "Abre un plazo de 15 días calendario, desde el día siguiente a la publicación, para enviar comentarios, aportes u opiniones (artículo por confirmar).",
      "Los comentarios se envían por escrito a la sede del MINAM (Av. Antonio Miroquesada 425, primer piso, Magdalena del Mar, Lima) o al correo seia@minam.gob.pe (artículo por confirmar).",
      "La Dirección General de Políticas e Instrumentos de Gestión Ambiental recibe, sistematiza y analiza los comentarios (artículo por confirmar)."
    ],
    plazosSanciones: [
      "15 días calendario para comentarios, contados desde el día siguiente a la publicación (17-12-2026): vencería el 01-01-2027 (cálculo propio, confirmar).",
      "La norma no fija sanciones: es la prepublicación de un proyecto."
    ],
    porQueImporta: "El listado de inclusión decide qué proyectos necesitan un estudio de impacto ambiental antes de ejecutarse. Si un tipo de proyecto de residuos sale o entra de la lista, cambia el nivel de control ambiental sobre rellenos sanitarios y plantas de tratamiento cercanos a las comunidades.",
    fuentes: [
      { texto: "Texto oficial en El Peruano (RM D000392-2026-MINAM)", url: "https://busquedas.elperuano.pe/dispositivo/NL/2584468-1" },
      { texto: "El Peruano: Minam recibe comentarios sobre proyecto que modifica reglas de evaluación ambiental para residuos sólidos", url: "https://elperuano.pe/noticia/311332-minam-recibe-comentarios-sobre-proyecto-que-modifica-reglas-de-evaluacion-ambiental-para-residuos-solidos" },
      { texto: "Andina: normas legales más importantes del 17-12-2026", url: "https://andina.pe/agencia/noticia-estas-son-las-normas-legales-mas-importantes-del-jueves-17-diciembre-2026-1104089.aspx" }
    ],
    relacionadas: ["ley-27446", "dleg-1278"],
    pendientes: [
      "El 1-1-2027 es feriado: confirmar si la consulta se extiende al lunes 4-1-2027.",
      "No se pudo abrir el texto oficial (El Peruano pidió un CAPTCHA): confirmar números de artículo.",
      "Qué proyectos de residuos sólidos entran, salen o cambian en el listado (detalle del anexo).",
      "Fecha exacta de cierre de la consulta (cálculo: 01-01-2027).",
      "Si los comentarios también pueden enviarse por la sede digital del MINAM (lo menciona Andina)."
    ],
    revisada: false
  },
  {
    id: "rpe-213-2026-sernanp",
    titulo: "Proyecto del SERNANP: nuevas reglas para los contratos de administración de áreas naturales protegidas",
    tipo: "Resolución de presidencia ejecutiva (prepublicación de proyecto)",
    numero: "000213-2026-SERNANP/PE",
    emisor: "Servicio Nacional de Áreas Naturales Protegidas (SERNANP)",
    publicada: "17-12-2026",
    tema: "anp",
    sector: "sernanp",
    estado: "En consulta pública",
    plazo: "2027-01-01",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2583798-1",
    ultimaRevision: "27-dic-2026 · corregida con IA, falta comparar con el texto oficial",
    etiquetas: ["áreas naturales protegidas", "ANP", "SINANPE", "contratos de administración", "consulta pública", "SERNANP"],
    sumilla: "El SERNANP publica, para recibir comentarios, el proyecto de \"Disposiciones Complementarias en materia de Contratos de Administración en Áreas Naturales Protegidas del SINANPE\". Estos contratos permiten que un tercero, por ejemplo una organización sin fines de lucro, asuma parte de la gestión de un área protegida. Todavía es un borrador abierto a opiniones durante 15 días calendario.",
    aQuienAfecta: [
      { quien: "Organizaciones que administran o quieren administrar un área protegida", como: "Las nuevas disposiciones fijarían las reglas de sus contratos con el SERNANP." },
      { quien: "Comunidades y poblaciones dentro o cerca de áreas protegidas", como: "La forma de gestionar el área influye en sus actividades y en su participación." },
      { quien: "Entidades públicas, privadas y ciudadanía", como: "Pueden enviar comentarios al SERNANP mientras dure la consulta." }
    ],
    queObliga: [
      "Dispone publicar el proyecto de Disposiciones Complementarias en materia de Contratos de Administración en ANP del SINANPE en la sede digital del SERNANP (www.gob.pe/sernanp) (artículo por confirmar).",
      "Abre un plazo de 15 días calendario para comentarios de entidades públicas, privadas y ciudadanía (artículo por confirmar).",
      "Los comentarios se envían por escrito a la sede del SERNANP (Calle Diecisiete 355, Urb. El Palomar, San Isidro, Lima) o al correo gobernanza@sernanp.gob.pe (artículo por confirmar).",
      "La Dirección de Gestión Territorial de Áreas Naturales Protegidas recibe y analiza los comentarios (artículo por confirmar)."
    ],
    plazosSanciones: [
      "15 días calendario para comentarios. Si se cuentan desde el día siguiente a la publicación (17-12-2026), vencería el 01-01-2027 (cálculo propio, confirmar).",
      "La norma no fija sanciones: es la prepublicación de un proyecto."
    ],
    porQueImporta: "Los contratos de administración son una de las principales formas en que la sociedad civil participa en la gestión de las áreas protegidas del Perú. Cambiar sus reglas puede afectar cómo se cuidan y financian estas áreas.",
    fuentes: [
      { texto: "Texto oficial en El Peruano (RPE 000213-2026-SERNANP/PE)", url: "https://busquedas.elperuano.pe/dispositivo/NL/2583798-1" },
      { texto: "El Peruano: Áreas naturales protegidas, conoce las nuevas reglas propuestas para sus contratos de administración", url: "https://elperuano.pe/noticia/311331-areas-naturales-protegidas-conoce-las-nuevas-reglas-propuestas-para-sus-contratos-de-administracion" }
    ],
    relacionadas: [],
    pendientes: [
      "El 1-1-2027 es feriado: confirmar si la consulta se extiende al lunes 4-1-2027.",
      "Quiénes pueden firmar estos contratos: revisar el Reglamento de la Ley 26834 (D.S. 038-2001-AG).",
      "No se pudo abrir el texto oficial (El Peruano pidió un CAPTCHA): confirmar números de artículo.",
      "Contenido del proyecto (requisitos, duración de los contratos, obligaciones, supervisión) y qué norma reemplaza o modifica.",
      "Desde cuándo se cuentan los 15 días y fecha exacta de cierre (cálculo: 01-01-2027)."
    ],
    revisada: false
  },
  {
    id: "sunass-052-2026-el-nino",
    titulo: "SUNASS 052-2026: reglas extraordinarias de tarifas de agua y saneamiento por El Niño",
    tipo: "Resolución de Consejo Directivo",
    numero: "052-2026-SUNASS-CD",
    emisor: "Superintendencia Nacional de Servicios de Saneamiento (SUNASS)",
    publicada: "18 de diciembre de 2026",
    tema: "agua",
    sector: "sunass",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2584863-1",
    ultimaRevision: "19-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["agua potable", "saneamiento", "tarifas", "El Niño", "emergencia", "SUNASS", "Tumbes"],
    sumilla: "Por la emergencia del Fenómeno El Niño 2026-2027, la SUNASS da más tiempo y flexibilidad a las empresas de agua y saneamiento afectadas: pueden pedir más tarde la revisión de sus tarifas, suspender alzas de tarifa pendientes durante la emergencia y pedir que se cambien sus metas e inversiones.",
    aQuienAfecta: [
      { quien: "Empresas prestadoras de agua potable y saneamiento (incluida la Unidad Ejecutora 002 Servicios de Saneamiento de Tumbes)", como: "Solo las que tienen localidades o infraestructura dentro de las zonas declaradas en emergencia por El Niño 2026-2027." },
      { quien: "Usuarios del servicio de agua en esas zonas", como: "Pueden ver suspendidas alzas de tarifa pendientes; la empresa debe avisarles." }
    ],
    queObliga: [
      "Las empresas en periodo de transición, o cuyo periodo regulatorio termine hasta el 31-12-2027, pueden presentar su solicitud de revisión periódica de tarifas hasta 120 días hábiles después del plazo normal (Anexo, art. 4).",
      "Durante la emergencia y hasta 30 días hábiles después, la empresa puede suspender, total o parcialmente, los incrementos de tarifa pendientes; si lo hace, debe comunicarlo a la Dirección de Regulación Económica y a los usuarios. Lo suspendido no se recupera después; el reajuste por IPM sigue (Anexo, art. 5).",
      "Dentro de los 30 días hábiles siguientes al fin de la emergencia, la empresa puede pedir modificar sus metas de gestión, su Programa de Inversiones o el porcentaje que deposita en el Fondo de Inversiones y Reservas (Anexo, art. 6).",
      "Modifica las disposiciones de fiscalización de la RCD 048-2026-SUNASS-CD para aplicar estas reglas también a años regulatorios ya terminados en los que hubo emergencia (art. 2)."
    ],
    plazosSanciones: [
      "Rige desde el día siguiente de su publicación en El Peruano (art. 3).",
      "120 días hábiles extra para pedir la revisión periódica de tarifas (Anexo, art. 4).",
      "Revisión excepcional: la SUNASS puede observar la solicitud una vez en 10 días hábiles; la empresa tiene 10 días hábiles para corregirla o se tiene por no presentada; la SUNASS emite su informe en hasta 30 días hábiles (Anexo, art. 6).",
      "La norma no fija sanciones ni multas: son reglas de flexibilización."
    ],
    fuentes: [
      { texto: "Texto oficial de la RCD 052-2026-SUNASS-CD en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2584863-1" }
    ],
    relacionadas: [],
    pendientes: [
      "Confirmar en el texto oficial los plazos (120, 30 y 10 días hábiles) y el ámbito (empresas en zonas de emergencia por DS 140-2026-PCM y DS 149-2026-PCM).",
      "Confirmar el texto exacto del título oficial (la ficha usa un título propio).",
      "Lista de empresas prestadoras comprendidas: no está en la norma."
    ],
    revisada: false
  },
  {
    id: "ds-032-2026-em-lote-207",
    titulo: "DS 032-2026-EM: aprueba el contrato para explotar hidrocarburos en el Lote 207 (Piura)",
    tipo: "Decreto supremo",
    numero: "032-2026-EM",
    emisor: "Ministerio de Energía y Minas (MINEM)",
    publicada: "18 de diciembre de 2026",
    tema: "general",
    sector: "minem",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585000-5",
    ultimaRevision: "19-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["hidrocarburos", "petróleo", "Lote 207", "Paita", "Piura", "PERUPETRO", "contrato de licencia"],
    sumilla: "El Gobierno crea el Lote 207, en la provincia de Paita (Piura), y aprueba el contrato de licencia para que la empresa Latin America Energy and Technology Corporation S.A.C. explote hidrocarburos ahí, firmado con PERUPETRO.",
    aQuienAfecta: [
      { quien: "Latin America Energy and Technology Corporation S.A.C. (subsidiaria de SPT Energy Group Inc.)", como: "Queda como contratista que explotará hidrocarburos en el Lote 207." },
      { quien: "PERUPETRO S.A.", como: "Recibe el área del lote y queda autorizada a firmar el contrato." },
      { quien: "Población y ecosistemas de la provincia de Paita (Piura)", como: "El lote está en su territorio; antes de operar, la empresa necesita su estudio ambiental aprobado (el decreto no lo menciona)." }
    ],
    queObliga: [
      "Aprueba la conformación, extensión, delimitación y nombre del área inicial del Lote 207, la adjudica a PERUPETRO y la declara materia de un contrato de licencia; el mapa y la memoria descriptiva forman parte del decreto (art. 1).",
      "Aprueba el contrato de licencia de explotación, con intervención del Banco Central de Reserva para garantizar al contratista lo previsto en los arts. 63 y 66 de la Ley Orgánica de Hidrocarburos (art. 2).",
      "Autoriza a PERUPETRO a firmar el contrato con la empresa (art. 3)."
    ],
    plazosSanciones: [
      "El decreto no fija plazos ni sanciones; el plazo del contrato y las obligaciones de la empresa están en el contrato (25 cláusulas y 11 anexos), que no se publica completo en esta norma.",
      "El decreto no menciona estudios ambientales, áreas naturales protegidas ni consulta previa."
    ],
    fuentes: [
      { texto: "Texto oficial del DS 032-2026-EM en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585000-5" }
    ],
    relacionadas: [],
    pendientes: [
      "Confirmar si el Lote 207 está en tierra o en el mar (zócalo) y su extensión en hectáreas.",
      "Plazo del contrato y compromisos de inversión (en el contrato, no en el decreto).",
      "Si ya existe estudio ambiental (EIA) aprobado o en trámite para el lote.",
      "Si el área se superpone con áreas naturales protegidas o territorios de comunidades."
    ],
    revisada: false
  },
  {
    id: "rm-394-2026-minam-estocolmo",
    titulo: "MINAM publica para comentarios el Plan Nacional del Convenio de Estocolmo 2026-2030 (contaminantes orgánicos persistentes)",
    tipo: "Resolución ministerial",
    numero: "D000394-2026-MINAM",
    emisor: "Ministerio del Ambiente (MINAM)",
    publicada: "19 de diciembre de 2026",
    tema: "residuos",
    sector: "minam",
    estado: "Proyecto en consulta",
    plazo: "2027-01-03",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585059-1",
    ultimaRevision: "20-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["Convenio de Estocolmo", "COP", "contaminantes orgánicos persistentes", "sustancias químicas", "consulta pública", "calidad ambiental", "DS 010-2021-MINAM"],
    sumilla: "El MINAM pone a consulta el proyecto de decreto supremo que aprobaría el nuevo Plan Nacional para aplicar el Convenio de Estocolmo entre 2026 y 2030. Este convenio busca eliminar o reducir los contaminantes orgánicos persistentes (COP): sustancias tóxicas que duran mucho en el ambiente y se acumulan en los seres vivos. El plan anterior (DS 010-2021-MINAM) rigió hasta 2025. Cualquier persona puede enviar comentarios durante 15 días calendario.",
    aQuienAfecta: [
      { quien: "Ciudadanos, organizaciones y empresas interesadas", como: "Pueden opinar sobre el proyecto de plan antes de que se apruebe." },
      { quien: "Empresas que usan, importan o desechan sustancias químicas", como: "El plan final podría fijarles medidas; por ahora es solo un proyecto." },
      { quien: "Dirección General de Calidad Ambiental del MINAM", como: "Recibe, ordena y analiza los comentarios." }
    ],
    queObliga: [
      "Publica en la sede digital del MINAM el proyecto de decreto supremo, el proyecto del Plan Nacional 2026-2030 y su exposición de motivos (art. 1).",
      "Abre un plazo de 15 días calendario, contados desde el día siguiente a la publicación, para enviar opiniones o sugerencias (art. 1).",
      "Los comentarios se envían por escrito a la sede del MINAM (Av. Antonio Miroquesada 425, primer piso, Magdalena del Mar, Lima) o al correo normasdgca@minam.gob.pe (art. 2).",
      "La Dirección General de Calidad Ambiental recibe, sistematiza y analiza los comentarios (art. 2)."
    ],
    plazosSanciones: [
      "15 días calendario desde el 20-12-2026 para enviar comentarios (art. 1); por cálculo, el plazo vence el 3-1-2027.",
      "La resolución no fija sanciones: solo abre la consulta pública."
    ],
    fuentes: [
      { texto: "Texto oficial de la R.M. D000394-2026-MINAM en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585059-1" }
    ],
    pendientes: [
      "El 3-1-2027 es domingo: confirmar si la consulta se extiende al lunes 4-1-2027.",
      "Confirmar la fecha de vencimiento del plazo de comentarios (3-1-2027 es un cálculo propio).",
      "Agregar el enlace a la sede digital del MINAM donde está el proyecto del plan.",
      "Revisar el contenido del proyecto de plan (metas, sustancias, plazos) y si conviene un tema \"Calidad ambiental\" en lugar de \"Residuos\".",
      "Cuando se apruebe el decreto supremo, crear su ficha."
    ],
    revisada: false
  },
  {
    id: "rm-449-2026-produce-bonito",
    titulo: "PRODUCE autoriza al IMARPE la pesca exploratoria de bonito durante El Niño 2026-2027",
    tipo: "Resolución ministerial",
    numero: "00449-2026-PRODUCE",
    emisor: "Ministerio de la Producción (PRODUCE)",
    publicada: "19 de diciembre de 2026",
    tema: "pesca",
    sector: "produce",
    estado: "Vigente hasta el 31-12-2026",
    plazo: "2026-12-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585360-1",
    ultimaRevision: "20-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["pesca", "bonito", "IMARPE", "El Niño", "pesca artesanal", "pesca exploratoria", "límite de captura", "SISESAT"],
    sumilla: "Autoriza al IMARPE a hacer una pesca exploratoria de bonito en el mar peruano hasta el 31 de diciembre de 2026, para estudiar cómo afecta El Niño a su reproducción, distribución y tallas. Fija un límite total de 5 000 toneladas repartido por tipo de embarcación, y amplía la pesca exploratoria anterior (R.M. 00419-2026-PRODUCE, del 1 al 15 de diciembre), cuyas capturas cuentan dentro del mismo límite.",
    aQuienAfecta: [
      { quien: "Armadores de embarcaciones de hasta 32,6 m³ de bodega", como: "Pueden participar si cumplen las condiciones del art. 2 (permiso, habilitación sanitaria, listado de la R.M. 00169-2026-PRODUCE)." },
      { quien: "Pescadores artesanales con cortina y otras artes pasivas", como: "Tienen un límite propio de 500 t y topes por faena." },
      { quien: "IMARPE", como: "Monitorea la pesca, embarca observadores y entrega un informe final." },
      { quien: "PRODUCE, gobiernos regionales y DICAPI", como: "Controlan las descargas y vigilan el cumplimiento." }
    ],
    queObliga: [
      "Límite total de 5 000 t: 500 t para cortina y artes pasivas, 1 800 t para cerco menor a 10 m³, 600 t para cerco de 10 a 20 m³ y 2 100 t para cerco de más de 20 a 32,6 m³ (art. 1).",
      "Cada faena de cerco puede llenar como máximo el 60 % de la bodega (con tolerancias de 0,7 t a 2 t según tamaño); cerco artesanal de hasta 6,48 de arqueo bruto, máximo 5,5 t; artes pasivas, 0,5 t (faena de hasta 24 h) o 2,5 t (faena de 2 a 5 días) (art. 2).",
      "Las embarcaciones de cerco de más de 20 m³ deben tener SISESAT operativo o, si no, usar el precinto de la DGSFS-PA; sin SISESAT deben avisar al Ministerio antes de zarpar (art. 2).",
      "Usar un solo arte de pesca, desembarcar hasta 72 horas después del cierre en puntos autorizados, conservar el pescado con hielo en proporción 2:1, entregar la bitácora de pesca y aceptar observadores del IMARPE (art. 2).",
      "El IMARPE entrega su informe final como máximo 7 días calendario después de terminar la pesca (art. 3)."
    ],
    plazosSanciones: [
      "Vigencia: desde el día siguiente a la publicación hasta el 31-12-2026 (art. 1).",
      "La DGSFS-PA suspende o termina la pesca si se alcanza el límite, si el IMARPE lo recomienda por razones ambientales o biológicas, o si los zarpes no respetan la fecha de término (art. 1).",
      "Quien incumpla queda excluido de la actividad, sin perjuicio de los procedimientos sancionadores de la Ley General de Pesca, su reglamento y el DS 017-2017-PRODUCE (art. 5). La resolución no fija multas propias."
    ],
    fuentes: [
      { texto: "Texto oficial de la R.M. 00449-2026-PRODUCE en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585360-1" }
    ],
    pendientes: [
      "Verificar las cifras de toneladas y tolerancias con el texto oficial (vienen de una lectura automática).",
      "Agregar el enlace oficial de la R.M. 00419-2026-PRODUCE (pesca exploratoria anterior) y de la R.M. 00169-2026-PRODUCE (cuota de bonito 2026).",
      "Cuando el IMARPE publique su informe, actualizar la ficha."
    ],
    revisada: false
  },
  {
    id: "ord-646-msi-cambio-climatico",
    titulo: "Ordenanza 646-MSI: San Isidro aprueba su Plan Local de Cambio Climático",
    tipo: "Ordenanza municipal",
    numero: "646-MSI",
    emisor: "Municipalidad Distrital de San Isidro (Lima)",
    publicada: "20-12-2026",
    tema: "clima",
    sector: "municipal",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585278-1",
    ultimaRevision: "21-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["cambio climático", "plan local", "San Isidro", "Lima", "mitigación", "adaptación", "gases de efecto invernadero", "municipalidad"],
    sumilla: "San Isidro aprueba su Plan Local de Cambio Climático y declara de interés del distrito ponerlo en marcha. El plan trae un diagnóstico del distrito, un inventario de sus emisiones de gases de efecto invernadero (año base 2022), un análisis de riesgos y 22 medidas (11 para reducir emisiones y 11 para adaptarse), con metas al 2030 y 2050.",
    aQuienAfecta: [
      { quien: "Gerencias y oficinas de la Municipalidad de San Isidro", como: "Deben incluir las medidas del plan en sus planes, presupuestos y proyectos." },
      { quien: "Gerencia de Desarrollo Ambiental Sostenible", como: "Monitorea el plan e informa al Concejo cada seis meses." },
      { quien: "Vecinos y empresas de San Isidro", como: "La ordenanza no les impone obligaciones directas, pero el plan orienta lo que hará el municipio en movilidad, energía, áreas verdes y riesgos climáticos." }
    ],
    queObliga: [
      "Aprueba el Plan Local de Cambio Climático como anexo de la ordenanza y declara de interés distrital su adopción e implementación (art. 1).",
      "La Gerencia Municipal supervisa que todas las unidades involucradas apliquen el plan (art. 2).",
      "Los órganos responsables deben incorporar las medidas en el Plan de Desarrollo Local Concertado, el PEI, el POI, programas presupuestales y proyectos de inversión, según el presupuesto disponible (art. 3).",
      "La Subgerencia de Gestión Ambiental monitorea y evalúa el plan y reporta al Concejo Municipal (art. 4).",
      "El municipio remite la ordenanza y el plan al MINAM y a Foro Ciudades para la Vida, en el marco del Pacto Global de Alcaldes por el Clima y la Energía (art. 5)."
    ],
    plazosSanciones: [
      "Reporte semestral (cada 6 meses) al Concejo Municipal sobre el avance del plan (art. 4).",
      "Metas del plan al 2030 y al 2050 (según los considerandos; el detalle está en el anexo).",
      "El texto íntegro y el anexo se publican en el portal municipal el mismo día que en El Peruano (art. 6).",
      "La ordenanza no fija sanciones."
    ],
    porQueImporta: "Los planes locales de cambio climático son la forma en que los municipios aterrizan la Ley Marco sobre Cambio Climático. Este plan permite seguir si San Isidro cumple sus metas de reducción de emisiones y adaptación, porque obliga a informar cada seis meses.",
    fuentes: [
      { texto: "Texto oficial de la Ordenanza 646-MSI en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585278-1" },
      { texto: "Portal de la Municipalidad de San Isidro (anexo con el plan)", url: "https://www.munisanisidro.gob.pe" }
    ],
    relacionadas: [],
    pendientes: [
      "Revisar el anexo (el plan) en el portal municipal: las 22 medidas, sus indicadores y las metas al 2030 y 2050.",
      "Confirmar la fecha de entrada en vigencia (el texto no trae cláusula expresa; se asume desde el día siguiente a su publicación).",
      "Enlace directo al anexo del plan."
    ],
    revisada: false
  },
  {
    id: "mml-proyecto-areas-verdes-arbolado",
    titulo: "Lima Metropolitana publica su proyecto de ordenanza de áreas verdes y arbolado urbano para comentarios",
    tipo: "Resolución de alcaldía (proyecto de ordenanza en consulta)",
    numero: "542",
    emisor: "Municipalidad Metropolitana de Lima",
    publicada: "20-12-2026 (resolución fechada el 17-12-2026)",
    tema: "general",
    sector: "municipal",
    estado: "En consulta",
    plazo: "2027-01-04",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585075-1",
    ultimaRevision: "21-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["áreas verdes", "arbolado urbano", "árboles", "Lima", "consulta pública", "proyecto de ordenanza", "Ordenanza 1852", "municipalidad"],
    sumilla: "La Municipalidad de Lima publica un proyecto de ordenanza para regular la gestión, conservación y sostenibilidad de las áreas verdes y los árboles de la ciudad, que actualizaría la Ordenanza 1852 de 2014. Cualquier persona puede enviar comentarios durante 15 días calendario.",
    aQuienAfecta: [
      { quien: "Vecinos, colectivos y organizaciones de Lima", como: "Pueden enviar comentarios y aportes al proyecto dentro del plazo." },
      { quien: "Municipalidades distritales de Lima", como: "La futura ordenanza fijaría reglas provinciales sobre áreas verdes y arbolado." },
      { quien: "Subgerencia de Gestión Ambiental de la MML", como: "Recibe los comentarios." }
    ],
    queObliga: [
      "Dispone publicar el proyecto de ordenanza y su exposición de motivos en el portal de la Municipalidad (munlima.gob.pe) y en gob.pe (arts. 1 y 4).",
      "Abre un plazo de 15 días calendario, desde el día siguiente a la publicación, para recibir comentarios (art. 1).",
      "Los comentarios se envían por la Mesa de Partes Virtual, en físico en la sede municipal o por el correo que indica la resolución, dirigidos a la Subgerencia de Gestión Ambiental (art. 2).",
      "La Oficina de Atención al Ciudadano y Gestión Documentaria, con la Oficina de Gobierno Digital, procesa y sistematiza los aportes (art. 3)."
    ],
    plazosSanciones: [
      "15 días calendario para comentarios desde el día siguiente a la publicación (art. 1). Si se cuenta desde el 21-12-2026, vence el 04-01-2027.",
      "Esta resolución no fija sanciones. Las sanciones que traiga la futura ordenanza aún no se conocen."
    ],
    porQueImporta: "Lima tiene muy pocas áreas verdes por habitante. Esta es una oportunidad abierta para que la ciudadanía opine sobre cómo se protegerán los parques y árboles de la ciudad antes de que la ordenanza se apruebe.",
    fuentes: [
      { texto: "Texto oficial de la Resolución de Alcaldía 542 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585075-1" },
      { texto: "Portal de la Municipalidad Metropolitana de Lima", url: "https://www.munlima.gob.pe" }
    ],
    relacionadas: ["ord-1852-mml-arboles"],
    pendientes: [
      "Leer el proyecto de ordenanza completo (no está en El Peruano) y resumir sus obligaciones, prohibiciones y sanciones.",
      "Confirmar la fecha límite para comentarios (calculada: 04-01-2027).",
      "Enlace directo al proyecto en munlima.gob.pe o gob.pe.",
      "Cuando se apruebe la ordenanza final, crear su ficha y actualizar esta."
    ],
    revisada: false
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["derrames", "hidrocarburos", "petróleo", "gas natural", "compensación", "OEFA", "Ley 32190", "costa"],
    sumilla: "Reglamenta la Ley 32190. Define cómo se identifica a las personas perjudicadas económicamente por un derrame o fuga de hidrocarburos, cómo se inscriben en un registro único y en qué plazo la empresa debe proponerles una compensación. Solo cubre pérdidas económicas: los daños a la salud y al ambiente se atienden con otras normas. También abre la inscripción para afectados por ciertos derrames ocurridos en la costa desde 2022.",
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
      "Quedan fuera los derrames causados por terceros que no se puedan atribuir a la empresa (Reglamento, art. 3.2), y los daños a la salud, al ambiente o a los ecosistemas (art. 3.4)."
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
    tema: "pesca",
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
  },
  {
    id: "rm-741-2026-mtc-pama",
    titulo: "R.M. 741-2026-MTC/01.02: en consulta la guía para adecuar proyectos de transporte sin permiso ambiental (PAMA)",
    tipo: "Resolución ministerial (proyecto en consulta)",
    numero: "741-2026-MTC/01.02",
    emisor: "Ministerio de Transportes y Comunicaciones",
    publicada: "23 de diciembre de 2026",
    tema: "eia",
    sector: "mtc",
    estado: "En consulta pública",
    plazo: "2027-01-07",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586158-1",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["PAMA", "transportes", "carreteras", "adecuación ambiental", "consulta pública", "DGAAM", "D.S. 006-2026-MTC"],
    sumilla: "El MTC publica para comentarios el proyecto de términos de referencia del Programa de Adecuación y Manejo Ambiental (PAMA). Es la guía que deberán seguir los titulares de transporte que hicieron obras o actividades sin tener aprobado su instrumento ambiental, o sin haberlo modificado. Todavía es un proyecto: cuando se apruebe la versión final empezarán a correr los plazos para presentar el PAMA.",
    aQuienAfecta: [
      { quien: "Titulares de actividades de transporte sin instrumento ambiental", como: "Los que ejecutaron actividades antes de que rigiera el D.S. 006-2026-MTC deberán preparar su PAMA con estos términos de referencia." },
      { quien: "Titulares que ampliaron o cambiaron su proyecto sin modificar su instrumento", como: "También están dentro del régimen de adecuación." },
      { quien: "Ciudadanos y organizaciones", como: "Pueden enviar comentarios al proyecto." }
    ],
    queObliga: [
      "El MTC publica el proyecto en su sede digital (www.gob.pe/mtc) el mismo día en que la resolución sale en El Peruano (art. 1).",
      "Los comentarios se envían por escrito al MTC (Jr. Zorritos 1203, Cercado de Lima, a la Dirección General de Asuntos Ambientales) o al correo consultasdgaam@mtc.gob.pe (art. 2).",
      "Los titulares que se acojan deben presentar un PAMA (D.S. 006-2026-MTC, tercera disposición complementaria final).",
      "Presentar el PAMA no libra de la fiscalización ni de las responsabilidades, y no se aplica a proyectos nuevos (D.S. 006-2026-MTC, tercera disposición complementaria final)."
    ],
    plazosSanciones: [
      "Comentarios: 15 días calendario desde el día siguiente a la publicación. Según nuestro cálculo, hasta el 7-1-2027.",
      "Presentación del PAMA, contada desde que se publique la resolución que apruebe los términos de referencia: 2 años para el sector privado y entidades nacionales, 3 años para gobiernos regionales y 4 años para gobiernos locales (D.S. 006-2026-MTC, tercera disposición complementaria final, 3.2).",
      "El plazo para comunicar la intención de acogerse era de 120 días hábiles desde la vigencia del D.S. 006-2026-MTC (3.1). Quien no avisó a tiempo igual debe presentar el PAMA, sin librarse de las sanciones que correspondan (octava disposición complementaria final, 8.2).",
      "Esta resolución no fija sanciones. El D.S. 006-2026-MTC encarga al MTC definir las infracciones por incumplir estas obligaciones (octava disposición complementaria final)."
    ],
    fuentes: [
      { texto: "Texto oficial de la R.M. 741-2026-MTC/01.02 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586158-1" },
      { texto: "Texto oficial del D.S. 006-2026-MTC en El Peruano (11-2-2026)", url: "https://busquedas.elperuano.pe/dispositivo/NL/2485818-1" },
      { texto: "LP Derecho: alcances del nuevo régimen de adecuación ambiental en transportes", url: "https://lpderecho.pe/alcances-sobre-nuevo-regimen-adecuacion-ambiental-sector-transportes/" }
    ],
    relacionadas: ["ley-27446", "ley-28611"],
    pendientes: [
      "Contenido del proyecto de términos de referencia (está en la web del MTC, no se revisó).",
      "Fecha límite de comentarios: el 7-1-2027 es un cálculo, la norma solo da el número de días.",
      "Fecha en que venció el plazo para acogerse: LP Derecho indica el 12-8-2026; falta confirmarla con una fuente oficial."
    ],
    revisada: false
  },
  {
    id: "rpe-215-2026-sernanp-mejia",
    titulo: "R.P.E. 215-2026-SERNANP: nuevo Plan Maestro del Santuario Nacional Lagunas de Mejía",
    tipo: "Resolución de presidencia ejecutiva",
    numero: "000215-2026-SERNANP/PE",
    emisor: "Servicio Nacional de Áreas Naturales Protegidas por el Estado (SERNANP)",
    publicada: "23 de diciembre de 2026",
    tema: "anp",
    sector: "sernanp",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586121-1",
    ultimaRevision: "24-12-2026 · borrador automático, falta verificar",
    etiquetas: ["SERNANP", "áreas naturales protegidas", "Lagunas de Mejía", "humedales", "aves", "Arequipa", "Islay", "zona de amortiguamiento"],
    sumilla: "Aprueba el Plan Maestro 2026-2031 del Santuario Nacional Lagunas de Mejía, en Islay (Arequipa), un área de 690,60 hectáreas que protege humedales costeros y sus aves. También cambia la zonificación del santuario y su zona de amortiguamiento, es decir, el área vecina con cuidados especiales.",
    aQuienAfecta: [
      { quien: "Quienes realizan actividades dentro del santuario", como: "Deben respetar el plan maestro y la nueva zonificación." },
      { quien: "Vecinos y actividades en la zona de amortiguamiento", como: "Deben revisar si los nuevos límites los incluyen." },
      { quien: "Jefatura del santuario", como: "Está a cargo de que el plan se cumpla." }
    ],
    queObliga: [
      "El Plan Maestro 2026-2031 es el documento de planificación de más alto nivel del santuario (art. 1).",
      "Se modifican la zonificación y la zona de amortiguamiento que venían de la R.P. 238-2015-SERNANP, ratificadas por la R.P. 144-2020-SERNANP (art. 2).",
      "La Jefatura del Santuario debe velar por la implementación del plan (art. 3).",
      "El SERNANP debe publicar en su sede digital la resolución y el texto completo del plan (art. 4)."
    ],
    plazosSanciones: [
      "El plan corresponde al periodo 2026-2031.",
      "Los planes maestros se revisan cada cinco años, según la Ley 26834, citada en la resolución.",
      "La resolución no fija multas ni sanciones."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586121-1" }],
    relacionadas: ["ley-28611"],
    pendientes: [
      "Límites de la nueva zonificación y de la zona de amortiguamiento (están en el anexo, no se revisó).",
      "Actividades permitidas y restringidas en cada zona (están en el anexo).",
      "Enlace al Plan Maestro completo en la web del SERNANP."
    ],
    revisada: false
  },
  {
    id: "rj-095-2026-osinfor-pau",
    titulo: "R.J. 095-2026-OSINFOR: en consulta el nuevo reglamento de su procedimiento administrativo",
    tipo: "Resolución de jefatura (proyecto en consulta)",
    numero: "000095-2026-OSINFOR/JE",
    emisor: "Organismo de Supervisión de los Recursos Forestales y de Fauna Silvestre (OSINFOR)",
    publicada: "23 de diciembre de 2026",
    tema: "bosques",
    sector: "osinfor",
    estado: "En consulta pública",
    plazo: "2027-01-07",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2585429-1",
    ultimaRevision: "24-12-2026 · borrador automático, falta verificar",
    etiquetas: ["OSINFOR", "bosques", "fauna silvestre", "procedimiento sancionador", "PAU", "consulta pública"],
    sumilla: "El OSINFOR, que supervisa el aprovechamiento de los bosques y la fauna silvestre, publica para comentarios el proyecto de su nuevo Reglamento de Procedimiento Administrativo Único (PAU). Ese reglamento define cómo se investiga y se sanciona: plazos, autoridades, instancias y audiencias. Todavía es un proyecto y no cambia las reglas actuales.",
    aQuienAfecta: [
      { quien: "Personas, empresas y comunidades supervisadas por el OSINFOR", como: "El reglamento definiría sus derechos y obligaciones cuando se les abra un procedimiento." },
      { quien: "Ciudadanos y organizaciones", como: "Pueden enviar comentarios al proyecto." }
    ],
    queObliga: [
      "El proyecto se publica en El Peruano, en el Portal de Transparencia y en www.gob.pe/osinfor (art. 1).",
      "Los comentarios se presentan con el formato anexo a la resolución, en la sede central, en las oficinas desconcentradas o en el correo propuestanormativa@osinfor.gob.pe (art. 2).",
      "La Dirección del Procedimiento Administrativo Sancionador Forestal y de Fauna Silvestre debe recibir y procesar los comentarios (art. 3)."
    ],
    plazosSanciones: [
      "Comentarios: máximo 15 días calendario desde el día siguiente a la publicación (art. 2). Según nuestro cálculo, hasta el 7-1-2027.",
      "La resolución no fija multas ni sanciones."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2585429-1" }],
    relacionadas: ["ley-29763"],
    pendientes: [
      "Qué cambia frente al reglamento actual (el proyecto está en un anexo que no se revisó).",
      "Qué reglamento reemplazaría: la resolución no lo dice de forma expresa.",
      "Fecha límite de comentarios: el 7-1-2027 es un cálculo, la norma solo da el número de días."
    ],
    revisada: false
  },
  {
    id: "da-006-2026-bellavista-recicla",
    titulo: "D.A. 006-2026-MDB: programa Recicla Bellavista 2026-2030",
    tipo: "Decreto de alcaldía",
    numero: "006-2026-MDB",
    emisor: "Municipalidad Distrital de Bellavista",
    publicada: "23 de diciembre de 2026",
    tema: "residuos",
    sector: "municipal",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2573854-1",
    ultimaRevision: "24-12-2026 · borrador automático, falta verificar",
    etiquetas: ["Bellavista", "Callao", "reciclaje", "segregación en la fuente", "recolección selectiva", "residuos"],
    sumilla: "Aprueba el programa de Bellavista para separar los residuos en casa o en el local y recoger por separado los reciclables, de 2026 a 2030. Se aplicará de forma progresiva en el distrito.",
    aQuienAfecta: [
      { quien: "Vecinos y comercios de Bellavista", como: "El programa busca que separen sus residuos; el detalle está en el anexo." },
      { quien: "Municipalidad de Bellavista", como: "Debe ejecutar el programa, medir sus resultados e informar los avances." }
    ],
    queObliga: [
      "Implementar el programa de forma progresiva, según las metas, el cronograma y los indicadores del anexo (art. 2).",
      "La Gerencia de Medio Ambiente y Servicios a la Ciudad, con la Subgerencia de Limpieza Pública, conduce, ejecuta y supervisa el programa (art. 3).",
      "Esa gerencia debe evaluar los indicadores y reportar los avances a la Gerencia Municipal (art. 5).",
      "El decreto y su anexo completo deben publicarse en el portal de la municipalidad (art. 7)."
    ],
    plazosSanciones: [
      "Periodo del programa: 2026-2030 (art. 1).",
      "Presupuesto estimado: S/ 831 768,00 para todo el periodo. Es referencial y depende de que haya fondos disponibles (art. 4).",
      "El decreto no fija multas ni sanciones."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2573854-1" }],
    relacionadas: ["dleg-1278"],
    pendientes: [
      "Confirmar que es Bellavista, Callao: el texto revisado no indica la provincia.",
      "Metas, cronograma, incentivos y obligaciones de los vecinos (están en el anexo, no se revisó)."
    ],
    revisada: false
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
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
    etiquetas: ["DIA", "saneamiento", "agua potable", "vivienda", "pozos", "aguas residuales", "vertimientos", "reúso", "ANA", "SERNANP", "D.S. 015-2012-VIVIENDA"],
    sumilla: "Modifica el Reglamento de Protección Ambiental del sector Vivienda (D.S. 015-2012-VIVIENDA) para que la evaluación ambiental de estos proyectos sea más rápida. Permite evaluar obras públicas por tramos, avisar algunos cambios sin evaluación previa y perforar pozos de inmediato en emergencias. También vuelve automáticas las autorizaciones de vertimiento que da la ANA y libera de algunos trámites a pozos y a descargas pequeñas de aguas residuales.",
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
      "Los proyectos con DIA o Ficha Técnica Ambiental que descargan 10 litros por segundo o menos no necesitan autorización de reúso, si el agua se usa para los mismos fines de su licencia (novena disposición complementaria final que se incorpora al reglamento).",
      "Las autorizaciones de vertimiento, y las de reúso para otros fines, pasan a ser de aprobación automática. Las otorga la ANA, que conserva la supervisión posterior (misma novena disposición)."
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
      "Comparar fechas y porcentajes con el texto oficial: en la revisión del 27-12-2026 solo se pudo contrastar con prensa."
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
    tema: "pesca",
    sector: "produce",
    estado: "Vigente",
    plazo: "2027-12-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586620-1",
    ultimaRevision: "27-dic-2026 · corregida con IA según el texto oficial, falta validación legal",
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
      "Suspensión de hasta 7 días en una zona si los ejemplares pequeños superan el 20 % durante 3 días seguidos o 5 días alternos en una semana. Si se repite, el plazo se duplica; si continúa, la suspensión es indefinida hasta que el IMARPE recomiende levantarla (art. 3).",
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
    tema: "pesca",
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
  },
  {
    id: "or-011-2026-ayacucho-mineria",
    titulo: "Ayacucho cambia sus reglas de fiscalización y sanción en seguridad minera (Ordenanza 011-2026-GRA/CR)",
    tipo: "Ordenanza regional",
    numero: "011-2026-GRA/CR",
    emisor: "Gobierno Regional de Ayacucho (Consejo Regional)",
    publicada: "26 de diciembre de 2026 (promulgada el 23-12-2026)",
    tema: "mineria",
    sector: "regional",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586844-1",
    ultimaRevision: "27-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["Ayacucho", "pequeña minería", "minería artesanal", "minería informal", "minería ilegal", "seguridad y salud ocupacional", "fiscalización", "sanciones"],
    sumilla: "Aprueba un nuevo reglamento regional para fiscalizar y sancionar las faltas de seguridad y salud en el trabajo minero. Abarca a la pequeña minería, la minería artesanal y las actividades mineras informales e ilegales de Ayacucho, y reemplaza las reglas de 2016. El reglamento completo no aparece en la publicación de El Peruano: la ordenanza dice que se publicará en la web del Gobierno Regional.",
    aQuienAfecta: [
      { quien: "Pequeños productores mineros y mineros artesanales de Ayacucho", como: "Serán fiscalizados y sancionados con el nuevo reglamento de seguridad y salud en el trabajo." },
      { quien: "Quienes realizan minería informal o ilegal en la región", como: "También están dentro del alcance del reglamento." },
      { quien: "Dirección Regional de Energía y Minas e Hidrocarburos de Ayacucho", como: "Es la autoridad regional del sector y se encarga de publicar la norma." }
    ],
    queObliga: [
      "Aprueba el nuevo Reglamento de Fiscalización, Aplicación de Infracciones y Sanciones en Seguridad y Salud Ocupacional en Minería, con 81 artículos, 9 disposiciones complementarias y finales, y 10 anexos (art. primero).",
      "Deroga por completo la Ordenanza Regional 024-2016-GRA/CR, que regulaba antes esta fiscalización (art. segundo).",
      "Encarga a la Dirección Regional de Energía y Minas publicar la norma en El Peruano y en el portal del Gobierno Regional (art. tercero)."
    ],
    plazosSanciones: [
      "La ordenanza publicada no detalla multas, infracciones ni plazos para defenderse o apelar. Eso debe consultarse en el reglamento adjunto.",
      "Vigencia: la ordenanza cita la regla general de que las normas regionales rigen desde el día siguiente de su publicación, salvo que fijen otro plazo (art. 42 de la Ley 27867)."
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586844-1" },
      { texto: "Ordenanza 024-2016-GRA/CR, derogada (El Peruano)", url: "https://busquedas.elperuano.pe/dispositivo/NL/1604965-1" }
    ],
    relacionadas: ["reinfo-ampliacion-2026"],
    pendientes: [
      "Conseguir el reglamento completo en la web del Gobierno Regional de Ayacucho y agregar obligaciones, infracciones, multas y plazos.",
      "Confirmar si el reglamento fija una fecha de vigencia propia.",
      "Fecha de aprobación por el Consejo Regional: el texto menciona tanto el 3 como el 10 de diciembre de 2026.",
      "Confirmar si el reglamento incluye obligaciones ambientales o solo de seguridad y salud en el trabajo."
    ],
    revisada: false
  },
  {
    id: "or-015-2026-san-martin-territorio",
    titulo: "San Martín crea su Comisión Regional de Ordenamiento Territorial (Ordenanza 015-2026-GRSM/CR)",
    tipo: "Ordenanza regional",
    numero: "015-2026-GRSM/CR",
    emisor: "Gobierno Regional de San Martín (Consejo Regional)",
    publicada: "26 de diciembre de 2026 (aprobada el 10-12-2026, firmada el 16-12-2026)",
    tema: "general",
    sector: "regional",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2586850-1",
    ultimaRevision: "27-dic-2026 · borrador automático, falta verificar",
    etiquetas: ["San Martín", "ordenamiento territorial", "Autoridad Regional Ambiental", "pueblos indígenas", "SERNANP", "SERFOR", "Ley 32279"],
    sumilla: "Crea una comisión permanente que acompañará la elaboración del Plan de Ordenamiento Territorial de San Martín, es decir, cómo se organiza el uso del territorio de la región. Reúne a 33 integrantes, entre ellos autoridades ambientales, alcaldes provinciales y representantes de pueblos indígenas. Su opinión debe pedirse, pero no es obligatorio seguirla.",
    aQuienAfecta: [
      { quien: "Gobierno Regional de San Martín", como: "Debe consultar a la Comisión antes de proponer políticas, planes u ordenanzas que incidan en el territorio." },
      { quien: "Municipalidades provinciales", como: "Los alcaldes de 10 provincias integran la Comisión, que puede opinar sobre planes municipales." },
      { quien: "Pueblos indígenas", como: "Tienen representación en la Comisión." },
      { quien: "SERNANP, SERFOR y la autoridad del agua", como: "Participan con representantes." }
    ],
    queObliga: [
      "Crea la Comisión Regional de Ordenamiento Territorial, permanente, para proponer acciones, recomendar y hacer seguimiento (art. 3).",
      "La Comisión acompaña la elaboración del Plan de Ordenamiento Territorial regional, promueve la participación ciudadana e informa al Consejo Regional (art. 5).",
      "Los órganos del Gobierno Regional deben pedir su opinión antes de proponer políticas, planes u ordenanzas con incidencia territorial. La opinión no es vinculante, pero apartarse de ella exige explicar los motivos (art. 6).",
      "La Autoridad Regional Ambiental ejerce la Secretaría Técnica, a través de su Dirección de Gestión Territorial (art. 8).",
      "Deroga la Ordenanza Regional 008-2009-GRSM/CR, que creó la comisión anterior (art. 1)."
    ],
    plazosSanciones: [
      "7 días hábiles desde la publicación: se designa a los representantes alternos (art. 9).",
      "10 días hábiles como máximo desde la publicación: se instala la Comisión (art. 11).",
      "20 días hábiles como máximo desde la instalación: se aprueba el reglamento interno (art. 12).",
      "15 días hábiles: los órganos regionales que no implementen un acuerdo deben sustentar por qué (art. 6).",
      "La ordenanza no fija multas. El incumplimiento injustificado de funcionarios se remite al órgano competente para ver responsabilidades disciplinarias (art. 6)."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2586850-1" }],
    relacionadas: ["ley-28611"],
    pendientes: [
      "Comparar cada artículo y plazo con el texto oficial.",
      "Confirmar la lista completa de los 33 integrantes (art. 4).",
      "Seguir la aprobación del reglamento interno."
    ],
    revisada: false
  },
  {
    id: "ds-085-2003-pcm-ruido",
    titulo: "Estándares de Calidad Ambiental (ECA) para Ruido",
    tipo: "Decreto supremo",
    numero: "085-2003-PCM",
    emisor: "Presidencia del Consejo de Ministros (PCM)",
    publicada: "30 de octubre de 2003",
    tema: "calidad",
    sector: "pcm",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/sites/default/files/sinia/archivos/public/docs/ds.085.2003.pcm_.pdf",
    ultimaRevision: "28-dic-2026 · preparada y contrastada con IA según las fuentes citadas, falta validación legal",
    etiquetas: ["ruido", "ruidos molestos", "contaminación sonora", "decibeles", "vecinos", "bocinas", "ECA", "municipalidad"],
    sumilla: "Dice cuánto ruido puede haber en la calle según la zona y la hora. En una zona residencial, el tope es 60 decibeles de día y 50 de noche. Las municipalidades usan estos valores para controlar el ruido y aprobar sus propias reglas y multas.",
    aQuienAfecta: [
      { quien: "Vecinos", como: "Pueden pedir a su municipalidad que mida y controle un ruido que les molesta." },
      { quien: "Bares, talleres, tiendas y otros negocios", como: "Deben cumplir los límites de ruido y las ordenanzas de su zona." },
      { quien: "Municipalidades provinciales", como: "Regulan y controlan el ruido en la provincia (Ley 27972, art. 80, numeral 1.2)." },
      { quien: "Municipalidades distritales", como: "Fiscalizan y controlan el ruido en su distrito (Ley 27972, art. 80, numeral 3.4)." }
    ],
    queObliga: [
      "Zona de protección especial (hospitales, colegios, asilos y orfanatos): hasta 50 decibeles de día y 40 de noche (Anexo 1).",
      "Zona residencial: hasta 60 de día y 50 de noche (Anexo 1).",
      "Zona comercial: hasta 70 de día y 60 de noche (Anexo 1).",
      "Zona industrial: hasta 80 de día y 70 de noche (Anexo 1).",
      "El día va de 07:01 a 22:00 y la noche, de 22:01 a 07:00.",
      "Los gobiernos locales regulan y controlan el ruido de casas, comercios y vehículos, con base en estos estándares (Ley 28611, art. 115.2)."
    ],
    plazosSanciones: [
      "Esta norma no fija el monto de las multas. Lo hacen las ordenanzas, así que cambia según el lugar.",
      "En Lima Metropolitana rige la Ordenanza 2419-2021, que reemplazó a la Ordenanza 1965. Permite medir de día o de noche, con o sin aviso, y también dentro del predio afectado.",
      "Molestar a los vecinos con ruidos es una falta en el Código Penal: de 20 a 40 jornadas de servicio comunitario o de 60 a 90 días-multa (art. 452, numeral 6).",
      "Si el ruido incumple las normas y causa o puede causar un daño grave al ambiente, puede ser delito de contaminación (Código Penal, art. 304)."
    ],
    porQueImporta: "El ruido constante también es contaminación. En 2025 el Tribunal Constitucional anuló infracciones sobre ruido de algunas ordenanzas distritales de Lima, porque regular el ruido le toca a la municipalidad provincial (Sentencia 119/2025). Los distritos conservan la tarea de fiscalizar.",
    fechasClave: [
      { fecha: "30-10-2003", texto: "Se publica el reglamento." },
      { fecha: "24-12-2021", texto: "Lima Metropolitana publica su Ordenanza 2419-2021 contra el ruido." },
      { fecha: "28-04-2025", texto: "El Tribunal Constitucional precisa quién puede regular el ruido (Sentencia 119/2025)." }
    ],
    fuentes: [
      { texto: "Texto del D.S. 085-2003-PCM en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/sites/default/files/sinia/archivos/public/docs/ds.085.2003.pcm_.pdf" },
      { texto: "Ordenanza 2419-2021 de Lima Metropolitana en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2024461-2" },
      { texto: "Tribunal Constitucional: Sentencia 119/2025 (Exp. 00002-2023-PI/TC)", url: "https://www.tc.gob.pe/jurisprudencia/2025/00002-2023-AI.pdf" },
      { texto: "Ley Orgánica de Municipalidades (Ley 27972) en El Peruano", url: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=28" },
      { texto: "Artículo 452 del Código Penal (LP Derecho)", url: "https://lpderecho.pe/articulo-452-codigo-penal-faltas-tranquilidad-publica/" }
    ],
    relacionadas: ["ds-003-2017-minam", "ley-28611", "codigo-penal-delitos-ambientales"],
    pendientes: [
      "Montos de las multas por ruido en Lima (están en un anexo que no pudimos leer).",
      "Validar con un especialista el alcance de la Sentencia 119/2025 en otros distritos."
    ],
    revisada: false
  },
  {
    id: "codigo-penal-delitos-ambientales",
    titulo: "Delitos ambientales en el Código Penal (arts. 304 a 314-D)",
    tipo: "Decreto legislativo",
    numero: "635",
    emisor: "Poder Ejecutivo",
    publicada: "8 de abril de 1991",
    tema: "general",
    sector: "pcm",
    estado: "Vigente",
    ultimaRevision: "28-dic-2026 · preparada y contrastada con IA según las fuentes citadas, falta validación legal",
    etiquetas: ["delitos ambientales", "cárcel", "Código Penal", "contaminación", "tala ilegal", "minería ilegal", "fauna silvestre", "tráfico de animales", "botadero", "fiscalía"],
    sumilla: "Son los daños al ambiente que pueden llevar a la cárcel: contaminar gravemente, talar bosques sin permiso, hacer minería ilegal, traficar animales silvestres o pescar en veda, entre otros. Varias penas subieron en 2026.",
    aQuienAfecta: [
      { quien: "Cualquier persona", como: "Puede ser investigada si comete uno de estos delitos y puede denunciarlos ante la Fiscalía." },
      { quien: "Representantes de empresas", como: "Pueden responder penalmente por delitos cometidos a través de la empresa (art. 314-A)." },
      { quien: "Funcionarios públicos", como: "Responden si dan permisos de manera ilegal (art. 314)." }
    ],
    queObliga: [
      "No contaminar el aire, el suelo o el agua incumpliendo las normas, si causa o puede causar un daño grave. Incluye el ruido (art. 304).",
      "No abrir un botadero de basura sin autorización que pueda perjudicar gravemente el ambiente o la salud (art. 306).",
      "No hacer minería sin autorización que dañe o pueda dañar el ambiente. Desde diciembre de 2026 también responde el titular de una concesión que cobra por permitirla a sabiendas (art. 307-A, modificado por la Ley 32757).",
      "No comprar, vender ni transportar animales o plantas silvestres sin permiso (art. 308). Tampoco cazarlos, capturarlos o tenerlos sin autorización (art. 308-C).",
      "No pescar especies en veda, por debajo de la talla mínima, en zonas prohibidas o sin permiso (art. 308-B).",
      "No talar, quemar ni dañar bosques sin permiso, sean naturales o plantados (art. 310)."
    ],
    plazosSanciones: [
      "Contaminar: de 4 a 6 años de cárcel. Si fue por descuido, hasta 3 años o servicio comunitario (art. 304).",
      "Botadero ilegal: hasta 4 años (art. 306).",
      "Minería ilegal: de 5 a 8 años (art. 307-A); con agravantes, como hacerla en áreas protegidas o con dragas, de 8 a 10 (art. 307-B).",
      "Comerciar minerales de minería ilegal: de 6 a 9 años (art. 307-F).",
      "Traficar o cazar fauna silvestre, o pescar ilegalmente: de 3 a 5 años (arts. 308, 308-B y 308-C).",
      "Con agravantes, como hacerlo en áreas protegidas: de 5 a 8 años; en una organización criminal, de 11 a 20 (art. 309, modificado por la Ley 32615).",
      "Talar o quemar bosques: de 4 a 6 años y servicio comunitario (art. 310). Comerciar madera de origen ilegal: de 4 a 7 años (art. 310-A).",
      "Alterar el paisaje o la flora con obras o tala, contra lo que dispuso la autoridad: hasta 4 años (art. 313).",
      "Varios de estos delitos también llevan días-multa, un pago que fija el juez."
    ],
    porQueImporta: "No toda infracción ambiental es delito. Muchas se quedan en una multa de la municipalidad, el OEFA u otra entidad. El delito se reserva para los casos más graves, y lo investigan las fiscalías especializadas en materia ambiental.",
    fechasClave: [
      { fecha: "02-10-2008", texto: "Ley 29263: renueva el capítulo de delitos ambientales." },
      { fecha: "16-11-2022", texto: "Ley 31622: cambia los delitos de pesca ilegal y recursos genéticos, y las agravantes." },
      { fecha: "20-01-2026", texto: "D. Leg. 1695: sube las penas por minería ilegal." },
      { fecha: "28-05-2026", texto: "Ley 32615: sube la pena de las agravantes en delitos contra la fauna y la flora." },
      { fecha: "18-12-2026", texto: "Ley 32757 (Ley MAPE): vuelve a cambiar los arts. 307-A y 307-F.", destacar: true }
    ],
    fuentes: [
      { texto: "Título XIII del Código Penal (MINAM, versión de 2017: no incluye los cambios posteriores)", url: "https://www.minam.gob.pe/wp-content/uploads/2017/09/T%C3%ADtulo-XIII-del-C%C3%B3digo-Penal_-Delitos-Ambientales.pdf" },
      { texto: "Ley 32757 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/EX/2585383-1" },
      { texto: "Ley 32615 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2519873-1" },
      { texto: "D. Leg. 1695 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2478557-2" },
      { texto: "Ley 31622 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2125549-1" },
      { texto: "Código Penal actualizado a diciembre de 2026 (LP Derecho)", url: "https://lpderecho.pe/codigo-penal-peruano-actualizado/" }
    ],
    relacionadas: ["ley-mape", "ley-29763", "dl-25977-ley-pesca", "ley-29325", "ds-085-2003-pcm-ruido"],
    pendientes: [
      "Validar con un abogado penalista el resumen de cada delito.",
      "Resumir los demás artículos: 305, 307, 307-C a 307-E, 308-A, 308-D, 310-B, 310-C, 311, 312 y 314-B a 314-D."
    ],
    revisada: false
  },
  {
    id: "dl-25977-ley-pesca",
    titulo: "Ley General de Pesca (Decreto Ley 25977)",
    tipo: "Decreto ley",
    numero: "25977",
    emisor: "Poder Ejecutivo",
    publicada: "diciembre de 1992",
    tema: "pesca",
    sector: "produce",
    estado: "Vigente",
    urlOficial: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=51",
    ultimaRevision: "28-dic-2026 · preparada y contrastada con IA según las fuentes citadas, falta validación legal",
    etiquetas: ["ley de pesca", "pesca artesanal", "veda", "talla mínima", "cinco millas", "permiso de pesca", "Ley 31749", "PRODUCE", "IMARPE"],
    sumilla: "Es la ley principal de la pesca en el Perú. Los peces y mariscos son de la Nación, y el Estado decide cómo, cuándo y cuánto se puede pescar. Las primeras cinco millas de mar están reservadas para la pesca artesanal y de menor escala.",
    aQuienAfecta: [
      { quien: "Quien pesca para comer con su familia", como: "No necesita permiso de pesca (Reglamento, art. 29)." },
      { quien: "Quien pesca por deporte", como: "No necesita ese permiso si lo hace sin embarcación (Reglamento, art. 29)." },
      { quien: "Pescadores artesanales y de menor escala", como: "Necesitan permiso para pescar con fines comerciales. Tienen reservadas las primeras cinco millas." },
      { quien: "Empresas pesqueras", como: "Necesitan permisos y licencias, y no pueden hacer pesca de mayor escala dentro de las cinco millas." },
      { quien: "Restaurantes y vendedores de pescado", como: "No pueden vender especies en veda ni por debajo de la talla mínima." }
    ],
    queObliga: [
      "No pescar, procesar ni vender especies en veda o más pequeñas que la talla permitida (art. 76, numeral 3).",
      "No pescar sin permiso cuando la ley lo pide (art. 76, numeral 1).",
      "No usar explosivos ni sustancias tóxicas, ni llevarlos a bordo (art. 76, numeral 5).",
      "No botar basura ni tóxicos al agua o a la playa, ni dañar manglares y estuarios (art. 76, numerales 6 y 7).",
      "No hacer pesca de mayor escala en las primeras cinco millas, ni usar cerco mecanizado en las primeras tres (art. 33, modificado por la Ley 31749)."
    ],
    plazosSanciones: [
      "Sanciones: multa, decomiso, y suspensión o cancelación del permiso (art. 78).",
      "Pescar en veda, en zonas protegidas o ejemplares de talla menor: suspensión de los derechos por 180 días (art. 83).",
      "Las multas se calculan en UIT con una fórmula que considera la ganancia ilegal. Suben si se pesca sin permiso o se repite la falta (D.S. 006-2025-PRODUCE).",
      "Los descuentos por pagar la multa no pueden pasar del 40 % (Ley 31749).",
      "La pesca ilegal también puede ser delito, con 3 a 5 años de cárcel (Código Penal, art. 308-B)."
    ],
    porQueImporta: "Las vedas y las tallas mínimas dan tiempo a que los peces se reproduzcan. Si no se respetan, la especie se agota y pierden primero quienes viven de la pesca. Cada veda sale en una norma aparte del PRODUCE, por eso conviene revisar la fecha vigente de cada especie.",
    fechasClave: [
      { fecha: "1992", texto: "Se aprueba la Ley General de Pesca." },
      { fecha: "20-05-2023", texto: "Ley 31749: reconoce la pesca ancestral y artesanal y refuerza la protección de las cinco millas." },
      { fecha: "27-02-2025", texto: "D.S. 002-2025-PRODUCE: adapta el reglamento a las cinco millas y a los tipos de pesca." },
      { fecha: "13-04-2025", texto: "D.S. 006-2025-PRODUCE: cambia las infracciones y el cálculo de multas." }
    ],
    fuentes: [
      { texto: "Ley General de Pesca y su reglamento en El Peruano (actualizados al 29-04-2026)", url: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=51" },
      { texto: "Ley 31749 en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2179664-1" },
      { texto: "D.S. 002-2025-PRODUCE en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2375307-1" },
      { texto: "D.S. 006-2025-PRODUCE en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2390264-2" }
    ],
    relacionadas: ["ds-013-2026-mincetur", "rm-00428-2026-produce", "codigo-penal-delitos-ambientales"],
    pendientes: [
      "Día exacto de publicación en diciembre de 1992.",
      "Confirmar si hubo cambios a la ley después del 29-04-2026.",
      "Reglas para la pesca en ríos y lagos de la Amazonía."
    ],
    revisada: false
  },
  {
    id: "ord-1852-mml-arboles",
    titulo: "Árboles y áreas verdes en Lima (Ordenanza 1852) y qué pasa con el árbol de tu casa",
    tipo: "Ordenanza",
    numero: "1852",
    emisor: "Municipalidad Metropolitana de Lima",
    publicada: "28 de diciembre de 2014",
    tema: "general",
    sector: "municipal",
    estado: "Vigente",
    urlOficial: "https://sinia.minam.gob.pe/sites/default/files/sinia/archivos/public/docs/ordenanza_1852.pdf",
    ultimaRevision: "28-dic-2026 · preparada y contrastada con IA según las fuentes citadas, falta validación legal",
    etiquetas: ["árboles", "cortar un árbol", "tala", "poda", "jardín", "vecinos", "áreas verdes", "arbolado urbano", "Lima", "municipalidad"],
    sumilla: "Prohíbe talar los árboles de calles y parques de Lima, salvo casos excepcionales y con autorización. Para el árbol que está dentro de tu casa no hay una sola respuesta: depende de tu distrito, y algunos prohíben la tala sin decir que los jardines privados estén libres. Pregunta en tu municipalidad antes de cortar.",
    aQuienAfecta: [
      { quien: "Quien tiene un árbol en su casa", como: "Debe cumplir lo que le sea aplicable de la ordenanza (art. 33) y las reglas de su distrito." },
      { quien: "Quien quiere cortar un árbol de la calle o del parque", como: "No puede hacerlo por su cuenta, aunque esté frente a su casa." },
      { quien: "Vecinos con ramas que invaden su terreno", como: "Pueden cortar las ramas y raíces que entran a su predio (Código Civil, art. 967)." },
      { quien: "Municipalidades distritales de Lima", como: "Cuidan los parques y áreas verdes de su distrito y aprueban sus propias ordenanzas." }
    ],
    queObliga: [
      "En calles y parques, la tala y la poda severa están prohibidas. Solo se permiten si el árbol está muerto o muriendo, o si hay un riesgo muy alto de que caiga (art. 25).",
      "La Municipalidad de Lima autoriza la tala, la poda severa y el traslado de árboles (art. 22). La ordenanza no aclara si esto incluye los árboles dentro de una casa.",
      "San Isidro y La Molina: el dueño debe mantener sus árboles sanos y sin peligro para otros. El permiso previo se pide para los árboles de áreas públicas (Ordenanza 478-MSI, arts. 6 y 11; ordenanza de La Molina, arts. 7 y 13).",
      "Chorrillos: prohíbe la tala y la poda severa, salvo árbol muerto o riesgo inminente. La ordenanza se aplica a todas las personas del distrito y no excluye los predios privados (Ordenanza 501-MDCH, arts. 2 y 18).",
      "Lurigancho: tampoco permite la tala, salvo excepciones parecidas, y no distingue entre árboles públicos y privados (Ordenanza 325-MDL, art. 15).",
      "En el campo es distinto: para aprovechar con fines comerciales un bosque natural dentro de tu predio necesitas permiso forestal (Ley 29763, art. 69). Una plantación propia no requiere autorización, pero debe inscribirse en un registro (D.S. 020-2015-MINAGRI, art. 16)."
    ],
    plazosSanciones: [
      "Lima sanciona con multa por árbol la tala, la poda severa y el traslado sin autorización.",
      "Además de la multa, hay que compensar el daño, con dinero o de forma física (art. 28).",
      "San Isidro: multa de 50 % a 200 % de una UIT por talar árboles públicos sin permiso, y reponer 10 árboles por cada uno.",
      "Fuera de Lima, cada municipalidad tiene su propia ordenanza."
    ],
    porQueImporta: "Los árboles dan sombra, refrescan la ciudad y limpian el aire, y tardan décadas en crecer. Lima tiene en consulta un proyecto para actualizar esta ordenanza, así que las reglas pueden cambiar en 2027.",
    fechasClave: [
      { fecha: "28-12-2014", texto: "Se publica la Ordenanza 1852." },
      { fecha: "20-12-2026", texto: "Lima publica para comentarios un proyecto que la actualizaría.", destacar: true }
    ],
    fuentes: [
      { texto: "Texto de la Ordenanza 1852 en el SINIA (MINAM)", url: "https://sinia.minam.gob.pe/sites/default/files/sinia/archivos/public/docs/ordenanza_1852.pdf" },
      { texto: "San Isidro: Ordenanza 478-MSI en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/1642505-2" },
      { texto: "La Molina: ordenanza de áreas verdes en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2029566-1" },
      { texto: "Chorrillos: Ordenanza 501-MDCH en El Peruano", url: "https://busquedas.elperuano.pe/api/visor_html/2349600-1" },
      { texto: "Lurigancho: Ordenanza 325-MDL en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2134871-1" },
      { texto: "D.S. 020-2015-MINAGRI: reglamento de plantaciones forestales", url: "https://sinia.minam.gob.pe/sites/default/files/sinia/archivos/public/docs/ds_020-2015-minagri.pdf" },
      { texto: "Artículo 967 del Código Civil, comentado (LP Derecho)", url: "https://lpderecho.pe/derechos-propietario-codigo-civil" }
    ],
    relacionadas: ["mml-proyecto-areas-verdes-arbolado", "ley-29763", "codigo-penal-delitos-ambientales"],
    pendientes: [
      "Confirmar con la Municipalidad de Lima si la autorización del art. 22 incluye árboles dentro de una casa.",
      "Revisar las ordenanzas de más distritos y de otras provincias.",
      "Actualizar cuando se apruebe la nueva ordenanza de Lima."
    ],
    revisada: false
  },
  {
    id: "rm-557-2026-minem-participacion-exploracion",
    titulo: "Nueva guía de participación ciudadana para la exploración minera (R.M. 000557-2026/MINEM-DM)",
    tipo: "Resolución ministerial",
    numero: "000557-2026/MINEM-DM",
    emisor: "Ministerio de Energía y Minas (MINEM)",
    publicada: "1 de enero de 2027 (firmada el 31-12-2026)",
    tema: "mineria",
    sector: "minem",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2588581-1",
    ultimaRevision: "2-ene-2027 · borrador automático, falta verificar",
    etiquetas: ["exploración minera", "participación ciudadana", "talleres", "EIA-sd", "DIA", "Ficha Técnica Ambiental", "comunidades", "DGAAM"],
    sumilla: "Aprueba una guía que explica cómo informar y escuchar a la población antes y durante la evaluación ambiental de un proyecto de exploración minera. Describe los talleres, la entrega de copias del estudio, los avisos en medios y la forma de presentar aportes. También trae modelos de invitación, acta y lista de asistencia.",
    aQuienAfecta: [
      { quien: "Comunidades y vecinos de un proyecto de exploración", como: "La guía les indica cómo recibir información, participar en los talleres y presentar aportes." },
      { quien: "Empresas mineras y consultoras", como: "Les orienta sobre los mecanismos de participación para sus estudios ambientales y las modificaciones de estos." },
      { quien: "MINEM y gobiernos regionales", como: "Sirve de orientación a los funcionarios que evalúan los estudios." }
    ],
    queObliga: [
      "Aprueba la guía como anexo de la resolución (art. 1). Cubre la Ficha Técnica Ambiental, la Declaración de Impacto Ambiental y el Estudio de Impacto Ambiental Semidetallado.",
      "Los mecanismos principales son los talleres, la entrega de copias del estudio a municipalidades, gobierno regional y comunidades, los avisos en medios escritos y radiales, y los aportes ante la DGAAM (guía, anexo de la resolución).",
      "Los talleres se filman completos y deben tener acta y lista de asistencia (guía, anexo de la resolución).",
      "Los estudios que ya estaban en elaboración o presentados siguen con las reglas con las que empezaron (disposición complementaria transitoria única)."
    ],
    plazosSanciones: [
      "Al menos 7 días calendario antes: invitación a los talleres (guía).",
      "25 días desde la publicación del aviso: para presentar aportes a un EIA semidetallado, según el modelo de aviso (anexo 8 de la guía).",
      "El texto revisado no fija multas ni sanciones."
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2588581-1" },
      { texto: "Nota de El Peruano sobre la guía", url: "https://www.elperuano.pe/noticia/312421-nueva-guia-del-minem-orienta-la-participacion-ciudadana-en-la-evaluacion-ambiental-minera" }
    ],
    relacionadas: ["ley-27446", "ley-29785"],
    pendientes: [
      "Leer en el PDF las secciones 7.2, 7.3 y 7.4 (mecanismos según el tipo de estudio) y el anexo 1: no salen en la versión web.",
      "Confirmar qué partes son obligatorias y cuáles solo orientan: la nota de El Peruano la presenta como una herramienta de orientación.",
      "Confirmar la fecha de vigencia: la resolución no la indica en el texto revisado.",
      "Agregar los números de sección de la guía para los plazos de 7 y 25 días."
    ],
    revisada: false
  },
  {
    id: "ds-172-2026-pcm-emergencia-lluvias",
    titulo: "Emergencia por peligro de lluvias de El Niño en 22 departamentos y el Callao (D.S. 172-2026-PCM)",
    tipo: "Decreto supremo",
    numero: "172-2026-PCM",
    emisor: "Presidencia del Consejo de Ministros (PCM)",
    publicada: "1 de enero de 2027",
    tema: "clima",
    sector: "pcm",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2588650-1",
    ultimaRevision: "2-ene-2027 · borrador automático hecho con notas de prensa, falta verificar",
    etiquetas: ["El Niño", "lluvias", "estado de emergencia", "inundaciones", "INDECI", "gobiernos regionales", "municipalidades", "Callao"],
    sumilla: "Declara en emergencia, por 60 días calendario, distritos de 22 departamentos y del Callao ante el peligro inminente de lluvias intensas por El Niño 2026-2027. Permite tomar medidas inmediatas para reducir el riesgo, responder y rehabilitar. La lista de distritos está en el anexo del decreto.",
    aQuienAfecta: [
      { quien: "Población de los distritos del anexo", como: "Amazonas, Áncash, Apurímac, Arequipa, Ayacucho, Cajamarca, Cusco, Huancavelica, Huánuco, Ica, Junín, La Libertad, Lambayeque, Lima, Loreto, Madre de Dios, Moquegua, Pasco, Puno, San Martín, Tacna, Ucayali y el Callao. No incluye todos los distritos de cada departamento." },
      { quien: "Gobiernos regionales y municipalidades", como: "Ejecutan las medidas en los distritos comprendidos." },
      { quien: "INDECI y ministerios", como: "El INDECI coordina y hace seguimiento. Participan, entre otros, Salud, Vivienda, Transportes, y Energía y Minas." }
    ],
    queObliga: [
      "Los gobiernos regionales y locales ejecutan acciones inmediatas y necesarias para reducir el riesgo, responder y rehabilitar (artículo por confirmar).",
      "El INDECI da coordinación técnica y seguimiento (artículo por confirmar).",
      "Las acciones se pagan con el presupuesto de cada entidad, sin dinero adicional del Tesoro Público (artículo por confirmar).",
      "Se aplican los anexos I y II de la Ley 30498 para atender a la población con bienes donados y servicios gratuitos (artículo por confirmar)."
    ],
    plazosSanciones: [
      "60 días calendario (artículo por confirmar).",
      "Las notas revisadas no mencionan sanciones."
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano (aún no leído)", url: "https://busquedas.elperuano.pe/dispositivo/NL/2588650-1" },
      { texto: "Andina: emergencia en más distritos por El Niño", url: "https://andina.pe/agencia/noticia-declaran-estado-emergencia-mas-distritos-del-pais-peligro-asociado-al-fen-1105824.aspx" },
      { texto: "Canal N: emergencia de nivel 4 por lluvias", url: "http://canaln.pe/actualidad/declaran-emergencia-nivel-4-lluvias-22-departamentos-n497179" }
    ],
    relacionadas: ["ds-034-2026-em-emergencia-electrica", "du-026-2026-el-nino-agua"],
    pendientes: [
      "Comparar todo con el texto oficial: El Peruano pidió un CAPTCHA y este borrador se hizo con notas de Andina y Canal N.",
      "Agregar los números de artículo.",
      "Confirmar desde qué día se cuentan los 60 días y calcular la fecha final.",
      "Confirmar la lista y el número de distritos en el anexo: la prensa habla de más de 1200."
    ],
    revisada: false
  },
  {
    id: "rm-553-2026-minem-hidrogeno-verde",
    titulo: "En consulta: reglamento de la Ley de Fomento del Hidrógeno Verde (R.M. 000553-2026/MINEM-DM)",
    tipo: "Resolución ministerial (proyecto en consulta)",
    numero: "000553-2026/MINEM-DM",
    emisor: "Ministerio de Energía y Minas (MINEM)",
    publicada: "1 de enero de 2027",
    tema: "clima",
    sector: "minem",
    estado: "En consulta pública",
    plazo: "2027-01-16",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2588538-1",
    ultimaRevision: "2-ene-2027 · borrador automático hecho con una nota de prensa, falta verificar",
    etiquetas: ["hidrógeno verde", "energía", "Ley 31992", "consulta pública", "proyecto de reglamento", "prepublicación"],
    sumilla: "El MINEM publica un proyecto de reglamento para la Ley de Fomento del Hidrógeno Verde y recibe comentarios de cualquier persona durante 15 días calendario. Todavía no es una norma obligatoria: es una propuesta que puede cambiar.",
    aQuienAfecta: [
      { quien: "Ciudadanía, organizaciones y entidades públicas", como: "Pueden leer el proyecto y enviar comentarios." },
      { quien: "Empresas con proyectos de hidrógeno verde", como: "Tendrían que cumplir el reglamento si se aprueba." }
    ],
    queObliga: [
      "Dispone publicar el proyecto de reglamento de la Ley 31992 y su exposición de motivos en gob.pe/minem (artículo por confirmar).",
      "Abre un plazo para recibir comentarios de entidades y ciudadanía (artículo por confirmar).",
      "No crea obligaciones para empresas ni ciudadanos mientras sea un proyecto."
    ],
    plazosSanciones: [
      "15 días calendario desde el día siguiente de la publicación, para enviar comentarios (artículo por confirmar). Según el cálculo, vence el 16-1-2027.",
      "No fija sanciones por ser un proyecto en consulta."
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano (aún no leído)", url: "https://busquedas.elperuano.pe/dispositivo/NL/2588538-1" },
      { texto: "Andina: normas más importantes del 1 de enero de 2027", url: "https://andina.pe/agencia/noticia-estas-son-las-normas-legales-mas-importantes-del-viernes-1-enero-2027-1105825.aspx" }
    ],
    relacionadas: [],
    pendientes: [
      "Comparar todo con el texto oficial: El Peruano pidió un CAPTCHA y este borrador se hizo con una nota de Andina.",
      "Fecha límite (16-1-2027): es un cálculo a partir de los 15 días calendario.",
      "Agregar el correo o formulario para enviar comentarios.",
      "Leer el proyecto y explicar qué cambia frente al que se consultó en octubre de 2025 (R.M. 314-2025-MINEM/DM)."
    ],
    revisada: false
  },
  {
    id: "rd-247-2026-minem-dgh-prorroga-combustibles",
    titulo: "Amplían las medidas de excepción por falta de combustibles (R.D. 247-2026-MINEM/DGH)",
    tipo: "Resolución directoral",
    numero: "247-2026-MINEM/DGH",
    emisor: "Dirección General de Hidrocarburos (MINEM)",
    publicada: "1 de enero de 2027",
    tema: "clima",
    sector: "minem",
    estado: "Vigente hasta el 22-1-2027 (según la prensa)",
    plazo: "2027-01-22",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2588498-1",
    ultimaRevision: "2-ene-2027 · borrador automático hecho con una nota de prensa, falta verificar",
    etiquetas: ["hidrocarburos", "combustibles", "existencias mínimas", "biocombustibles", "gasoholes", "Diésel B5", "El Niño"],
    sumilla: "Amplía el plazo de las medidas temporales que dio el MINEM en diciembre (R.D. 204-2026-MINEM/DGH) para evitar que falten combustibles. Según la prensa, ahora rigen hasta el 22 de enero de 2027. Las razones son el cierre de carreteras y de puertos, en parte por los oleajes de El Niño.",
    aQuienAfecta: [
      { quien: "Productores y distribuidores mayoristas de combustibles", como: "Siguen exceptuados por más tiempo de mantener las reservas mínimas." },
      { quien: "Ciudadanos", como: "La medida busca que no falten gasolinas, gasoholes ni Diésel B5." }
    ],
    queObliga: [
      "Amplía el plazo de las medidas temporales de la R.D. 204-2026-MINEM/DGH (artículo por confirmar).",
      "Según Gestión, sigue flexibilizada la obligación de mantener reservas mínimas de gasolinas, gasoholes y Diésel B5 (artículo por confirmar).",
      "Rige a nivel nacional (artículo por confirmar)."
    ],
    plazosSanciones: [
      "Hasta el 22-1-2027, según Gestión (artículo por confirmar).",
      "La nota revisada no menciona sanciones."
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano (aún no leído)", url: "https://busquedas.elperuano.pe/dispositivo/NL/2588498-1" },
      { texto: "Gestión: Minem amplía medidas excepcionales", url: "https://gestion.pe/economia/minem-amplia-medidas-excepcionales-para-evitar-desabastecimiento-de-combustibles-noticia/" }
    ],
    relacionadas: ["rd-204-2026-minem-dgh"],
    pendientes: [
      "Comparar todo con el texto oficial: El Peruano pidió un CAPTCHA y este borrador se hizo con una nota de Gestión.",
      "Confirmar la fecha final (22-1-2027).",
      "Confirmar si también se amplía la excepción a la mezcla con biocombustibles (etanol y biodiésel): la nota solo habla de las reservas mínimas.",
      "Actualizar la ficha de la R.D. 204-2026-MINEM/DGH, que todavía dice que la medida termina el 2-1-2027."
    ],
    revisada: false
  },
  {
    id: "rm-479-2026-vivienda-agua-gratuita",
    titulo: "Reglas para repartir agua potable gratis en camiones cisterna durante 2027 (R.M. 479-2026-VIVIENDA)",
    tipo: "Resolución ministerial",
    numero: "479-2026-VIVIENDA",
    emisor: "Ministerio de Vivienda, Construcción y Saneamiento",
    publicada: "1 de enero de 2027 (edición extraordinaria; firmada el 31-12-2026)",
    tema: "agua",
    sector: "vivienda",
    estado: "Vigente hasta el 31-12-2027",
    plazo: "2027-12-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/EX/2588670-1",
    ultimaRevision: "2-ene-2027 · borrador automático, falta verificar",
    etiquetas: ["agua potable", "camiones cisterna", "agua gratis", "EPS", "pobreza", "derecho al agua", "saneamiento"],
    sumilla: "Define qué hogares sin acceso al agua tienen prioridad para recibir agua potable gratis en 2027, en camiones cisterna u otras alternativas. También fija cómo las empresas de agua deben registrar a los hogares, medir el agua y comprobar que la entregaron.",
    aQuienAfecta: [
      { quien: "Hogares sin acceso al agua", como: "Tienen prioridad los hogares pobres o pobres extremos de las manzanas focalizadas. También pueden entrar otros casos, como hogares vulnerables o atendidos en 2026 (art. 5.1)." },
      { quien: "Empresas prestadoras (EPS) y otros prestadores regulados", como: "Presentan el expediente, registran hogares y reparten el agua." },
      { quien: "Programas del Ministerio de Vivienda", como: "Evalúan los pedidos y deciden los montos (art. 9)." }
    ],
    queObliga: [
      "Las EPS deben registrar a los hogares beneficiarios de 2027 (art. 6).",
      "Los camiones cisterna deben tener GPS, y se necesitan autorizaciones sanitarias antes de repartir (art. 8.1).",
      "Las EPS deben acreditar las entregas, verificar a los beneficiarios y medir el volumen de agua (art. 10).",
      "Las EPS deben reportar cada mes el volumen entregado (art. 12.2).",
      "Los datos personales de los hogares deben protegerse (art. 6.8)."
    ],
    plazosSanciones: [
      "5 días hábiles desde la vigencia: para que las EPS presenten su expediente anual, con una prórroga de hasta 5 días (art. 8.1).",
      "De enero a abril de 2027: registro de hogares (art. 6.2).",
      "Hasta fines de marzo de 2027: expediente para otras alternativas distintas a la cisterna (art. 8.3).",
      "31-12-2027: termina la vigencia (art. 14).",
      "No fija multas propias. Prevé excluir beneficiarios en ciertos casos (art. 6.7), la responsabilidad del gerente general si no informa (art. 12.5) y avisar a la Contraloría si hay uso indebido (art. 13)."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/EX/2588670-1" }],
    relacionadas: ["du-026-2026-el-nino-agua", "sunass-052-2026-el-nino"],
    pendientes: [
      "Revisar en el PDF el anexo con los estratos beneficiarios de cada EPS: no sale en la versión web.",
      "Explicar cómo puede un hogar pedir su registro o su clasificación socioeconómica (RIS), que tiene un plazo de 4 meses (art. 5.5).",
      "Comparar los plazos y los números de artículo con el texto oficial."
    ],
    revisada: false
  },
  {
    id: "or-014-2026-ucayali-seguridad-minera",
    titulo: "Ucayali aprueba reglas para fiscalizar la seguridad en la pequeña minería (Ordenanza 014-2026-GRU-CR)",
    tipo: "Ordenanza regional",
    numero: "014-2026-GRU-CR",
    emisor: "Gobierno Regional de Ucayali (Consejo Regional)",
    publicada: "1 de enero de 2027 (aprobada el 7-10-2026 y promulgada el 3-11-2026)",
    tema: "mineria",
    sector: "regional",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/NL/2572002-1",
    ultimaRevision: "2-ene-2027 · borrador automático, falta verificar",
    etiquetas: ["Ucayali", "pequeña minería", "minería artesanal", "seguridad y salud ocupacional", "fiscalización", "sanciones", "DREM"],
    sumilla: "Aprueba el reglamento de Ucayali para fiscalizar y sancionar las faltas de seguridad y salud en el trabajo de la pequeña minería y la minería artesanal. La Dirección Regional de Energía y Minas debe aprobar un plan de fiscalización cada año. El reglamento completo no aparece en la versión web de El Peruano.",
    aQuienAfecta: [
      { quien: "Pequeños mineros y mineros artesanales de Ucayali", como: "Serán fiscalizados con este reglamento." },
      { quien: "Dirección Regional de Energía y Minas (DREM) de Ucayali", como: "Aplica el reglamento, designa a los fiscalizadores y lo difunde." }
    ],
    queObliga: [
      "La DREM implementa, conduce y evalúa el reglamento (art. 4).",
      "La DREM aprueba cada año un plan de fiscalización en seguridad y salud ocupacional, llamado PLANFISSO (art. 5).",
      "La autoridad que investiga una falta debe ser distinta de la que sanciona (art. 6).",
      "La DREM difunde el reglamento y capacita a su personal (art. 8)."
    ],
    plazosSanciones: [
      "Rige desde el día siguiente de su publicación (art. 10), es decir, desde el 2-1-2027.",
      "La ordenanza publicada no detalla infracciones ni multas. Eso debe consultarse en el reglamento, de 40 artículos y 3 anexos."
    ],
    fuentes: [{ texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/NL/2572002-1" }],
    relacionadas: ["or-011-2026-ayacucho-mineria", "ley-mape"],
    pendientes: [
      "Conseguir el reglamento completo en la web del Gobierno Regional de Ucayali y agregar obligaciones, infracciones y multas.",
      "Confirmar si incluye obligaciones ambientales o solo de seguridad y salud en el trabajo.",
      "Confirmar si alcanza a la minería informal o ilegal."
    ],
    revisada: false
  },
  {
    id: "ds-034-2026-em-emergencia-electrica",
    titulo: "Emergencia del sistema eléctrico por El Niño, de enero a mayo de 2027 (D.S. 034-2026-EM)",
    tipo: "Decreto supremo",
    numero: "034-2026-EM",
    emisor: "Ministerio de Energía y Minas (MINEM)",
    publicada: "27 de diciembre de 2026 (edición extraordinaria)",
    tema: "clima",
    sector: "minem",
    estado: "Publicada; rige desde el 1-1-2027",
    plazo: "2027-05-31",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/EX/2587017-1",
    ultimaRevision: "28-dic-2026 · borrador con IA, falta verificar",
    etiquetas: ["Fenómeno El Niño", "emergencia", "electricidad", "energía", "luz", "cortes de luz", "eficiencia energética", "ahorro de energía", "altas temperaturas", "OSINERGMIN", "COES", "SENAMHI"],
    sumilla: "Declara en emergencia el sistema eléctrico del país del 1 de enero al 31 de mayo de 2027, porque el calor de El Niño aumenta el consumo de luz y sobrecarga las redes. Permite medidas temporales para evitar cortes, flexibiliza algunas reglas de calidad del servicio en las zonas más calurosas y ordena a las entidades del Estado ahorrar energía. A los hogares solo les hace recomendaciones.",
    aQuienAfecta: [
      { quien: "Usuarios de electricidad", como: "En las zonas con más calor, el voltaje puede bajar más de lo habitual entre las 11:00 y las 17:00. Tampoco se aplican las compensaciones por cortes no programados causados por altas temperaturas." },
      { quien: "Empresas distribuidoras de electricidad", como: "Pueden pedir al MINEM medidas temporales si sus equipos están sobrecargados o en riesgo de estarlo." },
      { quien: "Entidades y empresas del Estado", como: "Deben aplicar medidas de ahorro de energía en sus locales." },
      { quien: "OSINERGMIN y COES", como: "Deben aprobar las reglas para aplicar el decreto." }
    ],
    queObliga: [
      "Las entidades y empresas del Estado deben usar la energía de forma eficiente: apagar equipos y luces que no se necesiten, aprovechar la luz natural y desconectar equipos no esenciales al terminar la jornada (art. 7.2).",
      "Ese ahorro no puede afectar la salud, la cadena de frío, el abastecimiento de agua, la seguridad ni los servicios esenciales (art. 7.3).",
      "El MINEM debe difundir el uso eficiente de la energía y coordinar con las distribuidoras para avisar los horarios de mayor exigencia. Cambiar el horario de consumo es voluntario para los usuarios (art. 7.1).",
      "La distribuidora que quiera medidas temporales debe presentar al MINEM una solicitud con sustento técnico (art. 5, primera disposición que agrega al D.S. 044-2014-EM).",
      "La distribuidora debe reportar cada mes a OSINERGMIN. Los costos reconocidos se cubren con un cargo de confiabilidad que se aplica a toda la demanda del sistema (art. 5, segunda disposición que agrega al D.S. 044-2014-EM)."
    ],
    plazosSanciones: [
      "Del 1-1-2027 al 31-5-2027: dura la emergencia (art. 3).",
      "7 días hábiles, como máximo: el MINEM evalúa la solicitud de la distribuidora (art. 5).",
      "15 días calendario desde que el decreto entra en vigencia: OSINERGMIN y el COES aprueban las reglas para aplicar el art. 4 (segunda disposición complementaria final).",
      "15 días calendario: OSINERGMIN aprueba el procedimiento del cargo de confiabilidad (tercera disposición complementaria final).",
      "El texto revisado no crea multas. Suspende sanciones y compensaciones por cortes no programados debidos a altas temperaturas, y sanciones por fallas en la atención comercial. Solo vale donde el SENAMHI registre más de 2 °C de aumento en la temperatura máxima frente al mismo mes de 2026 (art. 4, literales b y c)."
    ],
    porQueImporta: "Muestra cómo El Niño afecta un servicio básico y promueve el ahorro de energía. El decreto permite contratar generación adicional y equipos de emergencia, pero en el texto revisado no encontramos reglas sobre sus emisiones, su ruido o su certificación ambiental.",
    fechasClave: [
      { fecha: "27-12-2026", texto: "Se publica el decreto en edición extraordinaria." },
      { fecha: "1-1-2027", texto: "Entra en vigencia y empieza la emergencia." },
      { fecha: "31-5-2027", texto: "Termina la emergencia.", destacar: true }
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/EX/2587017-1" },
      { texto: "Recomendaciones del anexo, según La República", url: "https://larepublica.pe/economia/2026/12/27/gobierno-declara-en-emergencia-el-sistema-electrico-hasta-mayo-de-2027-que-medidas-deberan-aplicar-los-usuarios-731970" }
    ],
    relacionadas: ["du-026-2026-el-nino-agua", "sunass-052-2026-el-nino", "ds-016-2026-produce-emergencia"],
    pendientes: [
      "Leer el anexo oficial con las recomendaciones de ahorro: solo está en la versión PDF. La prensa dice que sugiere usar el aire acondicionado entre 23 °C y 25 °C y mover consumos fuera de las 11:00 a 17:00.",
      "Confirmar si la generación adicional o de emergencia necesita certificación ambiental según otras normas.",
      "Revisar el texto completo del art. 6.1, que no se ve en la versión web.",
      "Comparar plazos y números de artículo con el texto oficial."
    ],
    revisada: false
  },
  {
    id: "rm-385-2026-minam-chorrillos",
    titulo: "Emergencia por la basura en Chorrillos (R.M. D000385-2026-MINAM)",
    tipo: "Resolución ministerial",
    numero: "D000385-2026-MINAM",
    emisor: "Ministerio del Ambiente (MINAM)",
    publicada: "2 de diciembre de 2026 (edición extraordinaria)",
    tema: "residuos",
    sector: "minam",
    estado: "Vigente",
    urlOficial: "https://busquedas.elperuano.pe/dispositivo/EX/2580542-1",
    ultimaRevision: "28-dic-2026 · borrador con IA, falta verificar",
    etiquetas: ["Chorrillos", "basura", "residuos sólidos", "emergencia", "recojo de basura", "limpieza pública", "Lima", "puntos críticos", "OEFA"],
    sumilla: "Declara en emergencia, por 60 días calendario, el manejo de la basura en Chorrillos (Lima). El recojo se interrumpió en parte después de que una empresa terminara su contrato con la municipalidad por una deuda. La municipalidad debe presentar un plan, recuperar el servicio y limpiar los puntos con basura acumulada.",
    aQuienAfecta: [
      { quien: "Municipalidad de Chorrillos", como: "Sigue a cargo del recojo. Debe presentar un plan, informar cada semana y asegurar el dinero y los camiones." },
      { quien: "Vecinos de Chorrillos", como: "La resolución no les pone obligaciones nuevas. Una ordenanza de 2025 permite sacar la basura de 8 a 11 de la noche." },
      { quien: "Ministerio del Ambiente", como: "Da asistencia técnica y hace seguimiento al plan." }
    ],
    queObliga: [
      "La municipalidad debe presentar al MINAM un plan de acción con plazos y responsables para mantener el servicio y eliminar los puntos críticos (art. 2.1).",
      "Debe enviar reportes semanales y un informe final cuando termine la emergencia (art. 2.2).",
      "Debe coordinar con la Municipalidad de Lima, los distritos vecinos y otras entidades (art. 3).",
      "Debe prever los recursos para dar el servicio durante la emergencia y después (art. 4.2)."
    ],
    plazosSanciones: [
      "60 días calendario: dura la emergencia (art. 1). El reglamento permite prorrogarla hasta 45 días más (D.S. 014-2017-MINAM, art. 126).",
      "7 días hábiles desde el día siguiente a la publicación: para presentar el plan de acción (art. 2.1).",
      "La resolución no crea multas. Tampoco libra a nadie de responsabilidad administrativa, civil o penal, ni autoriza contrataciones directas (art. 4.1)."
    ],
    porQueImporta: "La basura acumulada trae malos olores e insectos y es un riesgo para la salud. El 15 de diciembre el OEFA todavía encontró 60 puntos con basura en Chorrillos, y luego pidió a la Fiscalía que intervenga de forma preventiva en ese distrito y en otros tres.",
    fechasClave: [
      { fecha: "18-11-2026", texto: "La empresa termina el contrato por una deuda impaga." },
      { fecha: "2-12-2026", texto: "Se publica la emergencia." },
      { fecha: "15-12-2026", texto: "El OEFA cuenta 60 puntos con basura acumulada." },
      { fecha: "Fines de enero de 2027", texto: "Terminan los 60 días, si no hay prórroga.", destacar: true }
    ],
    fuentes: [
      { texto: "Texto oficial en El Peruano", url: "https://busquedas.elperuano.pe/dispositivo/EX/2580542-1" },
      { texto: "Horario para sacar la basura: Ordenanza 511-2025-MDCH", url: "https://busquedas.elperuano.pe/dispositivo/NL/2386202-1" },
      { texto: "El Peruano: OEFA pide intervención de la Fiscalía en 4 distritos", url: "https://elperuano.pe/noticia/311664-oefa-solicita-intervencion-de-la-fiscalia-ante-acumulacion-de-basura-en-4-distritos-de-lima" },
      { texto: "Exitosa: 60 puntos críticos de basura, según el OEFA", url: "https://www.exitosanoticias.pe/actualidad/chorrillos-registra-60-puntos-criticos-basura-oefa-detecto-19-nuevas-zonas-acumulacion-n190533" }
    ],
    relacionadas: ["dleg-1278", "ds-014-2017-minam", "codigo-penal-delitos-ambientales"],
    pendientes: [
      "Día exacto en que terminan los 60 días: la resolución no dice desde cuándo se cuentan.",
      "Confirmar que el horario de 8 a 11 de la noche siga vigente.",
      "Actualizar el estado a fines de enero de 2027 (fin o prórroga)."
    ],
    revisada: false
  }
];
