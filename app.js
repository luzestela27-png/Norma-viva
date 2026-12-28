// Norma Viva: buscador, filtros y fichas. No necesita servidor ni instalación.
(function () {
  "use strict";

  var FICHAS = window.FICHAS || [];
  var TEMAS = window.TEMAS || {};
  var SECTORES = window.SECTORES || {};
  var GLOSARIO = window.GLOSARIO || [];
  var PREGUNTAS = window.PREGUNTAS || [];
  var SINONIMOS = window.SINONIMOS || {};
  var porId = {};
  FICHAS.forEach(function (f) { porId[f.id] = f; });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Quita tildes y mayúsculas para que "mineria" encuentre "Minería".
  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  // Deja solo letras y números, con un espacio delante de cada palabra: así se
  // busca por inicio de palabra ("ANA" no sale por "ciudadana").
  function enPalabras(s) {
    return " " + norm(s).replace(/[^a-z0-9]+/g, " ").trim() + " ";
  }
  function entidadDe(f) {
    var e = String(f.emisor || "");
    var regla = (window.ENTIDADES || []).filter(function (r) { return e.indexOf(r[0]) !== -1; })[0];
    return regla ? regla[1] : e;
  }
  function diasHasta(fechaISO) {
    var fin = new Date(fechaISO + "T23:59:59-05:00"); // hora de Lima
    return Math.ceil((fin - new Date()) / 86400000);
  }

  // ---------- Chips ----------
  function chipEstado(f) {
    var cls = f.estado === "Vigente" ? "chip vig" : "chip";
    return '<span class="' + cls + '">' + esc(f.estado) + "</span>";
  }
  function chipPlazo(f) {
    if (!f.plazo) return "";
    var d = diasHasta(f.plazo);
    if (d < 0) return '<span class="chip alert">Plazo vencido</span>';
    if (d <= 60) return '<span class="chip alert">Vence en ' + d + " días</span>";
    return "";
  }
  function chipRevision(f) {
    return f.revisada
      ? '<span class="chip vig">✓ Revisada</span>'
      : '<span class="chip">Generada con IA · pendiente de revisión</span>';
  }

  // ---------- Cuenta regresiva REINFO ----------
  (function () {
    var d = diasHasta("2026-12-31");
    var n = document.getElementById("dias");
    if (d >= 0) { n.textContent = d; }
    else {
      n.textContent = "!";
      document.getElementById("cuentaTxt").innerHTML =
        'El REINFO venció el 31 de diciembre de 2026. <a href="#ficha/reinfo-ampliacion-2026">Ver la ficha</a>';
    }
  })();

  // ---------- Buscador y filtros ----------
  var estado = { q: "", tema: "todos", sector: "todos", entidad: "todos", soloRev: false };
  var q = document.getElementById("q");
  var ul = document.getElementById("resultados");
  var conteo = document.getElementById("conteo");

  function crearFiltros(contenedorId, opciones, clave) {
    var cont = document.getElementById(contenedorId);
    var usados = {};
    FICHAS.forEach(function (f) { usados[f[clave]] = true; });
    var html = '<button type="button" data-v="todos" aria-pressed="true">Todos</button>';
    Object.keys(opciones).forEach(function (k) {
      if (usados[k]) html += '<button type="button" data-v="' + esc(k) + '" aria-pressed="false">' + esc(opciones[k]) + "</button>";
    });
    cont.insertAdjacentHTML("beforeend", html);
    cont.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      estado[clave] = b.dataset.v;
      cont.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      pintar();
    });
  }

  function textoBusqueda(f) {
    // También busca dentro del contenido de la ficha, para que "multa" o "comunidades" den resultados.
    var extra = (f.aQuienAfecta || []).map(function (x) { return x.quien + " " + x.como; })
      .concat(f.queObliga || [], f.plazosSanciones || [], f.queCambia || [], [f.porQueImporta || ""]);
    return enPalabras([f.titulo, f.tipo, f.numero, f.emisor, f.sumilla, TEMAS[f.tema], SECTORES[f.sector], (f.etiquetas || []).join(" "), extra.join(" ")].join(" "));
  }

  var textos = {};
  FICHAS.forEach(function (f) { textos[f.id] = textoBusqueda(f); });

  // Palabras que la gente escribe pero no ayudan a encontrar la norma ("qué dice la ley de...").
  var VACIAS = {};
  ("a al algo alguien como con cual cuales cuando cuanto cuanta de del desde dice dicen donde e el ella en es esta estan este hacer hago hay la las le les lo los me mi mis muy ni no nos o para pero por porque pasa puede pueden puedo que quien quienes se segun ser si sin sobre son su sus tengo tiene u un una unas uno unos y ya " +
    "ley leyes norma normas normativa regla reglas regulacion peru peruana peruano peruanas peruanos significa sirve existe protege protegen debo")
    .split(" ").forEach(function (p) { VACIAS[p] = true; });

  function palabrasUtiles(texto) {
    var todas = enPalabras(texto).trim().split(" ").filter(Boolean);
    var utiles = todas.filter(function (p) { return !VACIAS[p]; });
    return utiles.length ? utiles : todas;
  }
  // Quita el plural: "bosques" -> "bosque", "leyes" -> "ley". No toca palabras cortas ni siglas.
  function singular(p) {
    if (p.length < 5 || !/[aeiou]s$|[^aeiou]es$/.test(p) || /[iu]s$/.test(p)) return p;
    if (SINONIMOS[p.slice(0, -2)]) return p.slice(0, -2);
    return p.slice(0, -1);
  }
  // Cada palabra se vuelve un grupo: ella misma (peso 2) y sus sinónimos (peso 1).
  // Las siglas y palabras de hasta 3 letras (ANA, EIA, ECA) se buscan completas si alguna
  // ficha las tiene; las demás, por inicio de palabra ("miner" halla "minería").
  function grupos(texto) {
    return palabrasUtiles(texto).map(function (p) {
      var completa = " " + p + " ";
      var existe = p.length <= 3 && FICHAS.some(function (f) { return textos[f.id].indexOf(completa) !== -1; });
      var base = singular(p);
      // En palabras largas la última vocal no cuenta: "plasticas" halla "plástico".
      var raiz = base.length > 6 ? base.replace(/[ao]$/, "") : base;
      return { directa: existe ? completa : " " + raiz, sinonimos: (SINONIMOS[base] || []).map(function (x) { return " " + x; }) };
    });
  }
  function pesoEn(texto, g) {
    if (texto.indexOf(g.directa) !== -1) return 2;
    return g.sinonimos.some(function (x) { return texto.indexOf(x) !== -1; }) ? 1 : 0;
  }

  // Primero las fichas que coinciden en el título y luego en las etiquetas.
  var titulares = {}, titulos = {};
  FICHAS.forEach(function (f) {
    titulos[f.id] = enPalabras(f.titulo);
    titulares[f.id] = enPalabras(f.titulo + " " + f.numero + " " + (f.etiquetas || []).join(" "));
  });
  function puntaje(f, gs) {
    return gs.reduce(function (n, g) { return n + 2 * pesoEn(titulares[f.id], g) + (titulos[f.id].indexOf(g.directa) !== -1 ? 1 : 0); }, 0);
  }

  // ---------- Respuestas rápidas: preguntas y glosario ----------
  function sugerencias(texto) {
    var gs = grupos(texto);
    if (!gs.length || enPalabras(texto).trim().length < 3) return { preguntas: [], terminos: [] };
    function completo(t) { return gs.every(function (g) { return pesoEn(t, g) > 0; }); }
    function nota(t) { return gs.reduce(function (n, g) { return n + pesoEn(t, g); }, 0); }
    var preguntas = PREGUNTAS.map(function (p, i) {
      var titulo = enPalabras(p.pregunta + " " + (p.busca || []).join(" "));
      return { p: p, i: i, ok: completo(titulo), n: nota(enPalabras(p.pregunta)) * 2 + nota(titulo) };
    }).filter(function (x) { return x.ok; })
      .sort(function (a, b) { return b.n - a.n || a.i - b.i; }).slice(0, 2).map(function (x) { return x.p; });
    var terminos = GLOSARIO.filter(function (t) {
      var nombre = enPalabras(t.termino);
      return gs.every(function (g) { return nombre.indexOf(g.directa) !== -1; });
    }).slice(0, 2);
    return { preguntas: preguntas, terminos: terminos };
  }
  function enlacesFichas(ids) {
    return (ids || []).map(function (id) { return porId[id]; }).filter(Boolean).map(function (f) {
      return '<li><a href="#ficha/' + esc(f.id) + '">' + esc(f.titulo) + "</a></li>";
    }).join("");
  }
  function htmlRespuesta(p) {
    return "<p>" + esc(p.respuesta) + "</p>" +
      (p.enlace ? '<p><a href="' + esc(p.enlace.url) + '" target="_blank" rel="noopener">' + esc(p.enlace.texto) + " →</a></p>" : "") +
      '<p class="note">Normas para saber más:</p><ul>' + enlacesFichas(p.fichas) + "</ul>";
  }
  var respuestas = document.getElementById("respuestas");
  function pintarRespuestas() {
    var s = sugerencias(estado.q);
    respuestas.innerHTML = s.terminos.map(function (t) {
      return '<div class="resp"><b>' + esc(t.termino) + "</b>" + (t.nombre ? ' <span class="note">(' + esc(t.nombre) + ")</span>" : "") +
        "<p>" + esc(t.simple) + '</p><a class="note" href="#glosario-' + esc(t.id) + '">Ver en el glosario</a></div>';
    }).join("") + s.preguntas.map(function (p, i) {
      return '<details class="resp"' + (i === 0 && !s.terminos.length ? " open" : "") + "><summary>" + esc(p.pregunta) + "</summary>" + htmlRespuesta(p) + "</details>";
    }).join("");
    respuestas.hidden = !respuestas.innerHTML;
  }

  var limpiar = document.getElementById("limpiar");

  function pintar() {
    limpiar.hidden = !(estado.q || estado.tema !== "todos" || estado.sector !== "todos" || estado.entidad !== "todos" || estado.soloRev);
    var gs = grupos(estado.q), parecidas = false;
    var base = FICHAS.filter(function (f) {
      if (estado.tema !== "todos" && f.tema !== estado.tema) return false;
      if (estado.sector !== "todos" && f.sector !== estado.sector) return false;
      if (estado.entidad !== "todos" && entidadDe(f) !== estado.entidad) return false;
      if (estado.soloRev && !f.revisada) return false;
      return true;
    });
    // Las normas de la pregunta que mejor coincide salen primero, en su orden.
    var pregunta = sugerencias(estado.q).preguntas[0];
    var elegidas = pregunta ? pregunta.fichas : [];
    function lugar(f) { var i = elegidas.indexOf(f.id); return i === -1 ? 99 : i; }
    var lista = base.filter(function (f) {
      return lugar(f) < 99 || gs.every(function (g) { return pesoEn(textos[f.id], g) > 0; });
    });
    // Si ninguna ficha tiene todas las palabras, se muestran las que más se parecen.
    if (!lista.length && gs.length > 1) {
      lista = base.filter(function (f) { return puntaje(f, gs) > 0; });
      parecidas = lista.length > 0;
    }
    if (gs.length) {
      lista = lista.map(function (f, i) { return { f: f, p: puntaje(f, gs), i: i }; })
        .sort(function (a, b) { return lugar(a.f) - lugar(b.f) || b.p - a.p || a.i - b.i; })
        .map(function (x) { return x.f; });
    }
    if (parecidas) lista = lista.slice(0, 8);
    conteo.textContent = parecidas ? "No hay una norma con todas esas palabras. Estas son las más parecidas:"
      : lista.length === 1 ? "1 norma encontrada" : lista.length + " normas encontradas";
    pintarRespuestas();
    // Al buscar, las preguntas comunes se ocultan para que los resultados queden arriba.
    document.getElementById("preguntas").hidden = !!estado.q.trim();
    if (!lista.length) {
      if (estado.soloRev && !FICHAS.some(function (f) { return f.revisada; })) {
        ul.innerHTML = '<li><span class="sum">Todavía no hay fichas revisadas. Aparecerán aquí a medida que se revisen contra el texto oficial.</span></li>';
        return;
      }
      ul.innerHTML = '<li><span class="sum">No encontramos normas con esa búsqueda. Prueba con otra palabra, como "agua", "bosques" o "basura", o quita los filtros.</span></li>';
      return;
    }
    ul.innerHTML = lista.map(function (f) {
      return '<li>' +
        '<span class="mono" style="color:var(--muted)">' + esc(f.tipo) + " · " + esc(f.emisor) + " · " + esc(f.publicada) + "</span>" +
        '<a href="#ficha/' + esc(f.id) + '">' + esc(f.titulo) + "</a>" +
        '<span class="sum">' + esc(f.sumilla) + "</span>" +
        '<span class="meta">' + chipEstado(f) + chipPlazo(f) + '<span class="chip">' + esc(TEMAS[f.tema] || f.tema) + "</span>" + chipRevision(f) + "</span>" +
        "</li>";
    }).join("");
  }

  crearFiltros("filtroTema", TEMAS, "tema");
  crearFiltros("filtroSector", SECTORES, "sector");
  var selEntidad = document.getElementById("entidad");
  FICHAS.map(entidadDe).filter(function (e, i, a) { return e && a.indexOf(e) === i; })
    .sort(function (a, b) { return a.localeCompare(b, "es"); })
    .forEach(function (e) { selEntidad.add(new Option(e, e)); });
  selEntidad.addEventListener("change", function () { estado.entidad = selEntidad.value; pintar(); });
  document.getElementById("formBuscar").addEventListener("submit", function (e) { e.preventDefault(); estado.q = q.value; pintar(); });
  q.addEventListener("input", function () { estado.q = q.value; pintar(); });
  document.getElementById("soloRev").addEventListener("change", function (e) { estado.soloRev = e.target.checked; pintar(); });
  limpiar.addEventListener("click", function () {
    estado = { q: "", tema: "todos", sector: "todos", entidad: "todos", soloRev: false };
    q.value = "";
    selEntidad.value = "todos";
    document.getElementById("soloRev").checked = false;
    document.querySelectorAll("#filtroTema button, #filtroSector button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.v === "todos" ? "true" : "false");
    });
    pintar();
    q.focus();
  });
  pintar();

  // ---------- Preguntas comunes (portada) ----------
  document.getElementById("listaPreguntas").innerHTML = PREGUNTAS.slice(0, 8).map(function (p) {
    return "<details><summary>" + esc(p.pregunta) + "</summary>" + htmlRespuesta(p) + "</details>";
  }).join("");

  // ---------- Glosario ----------
  function htmlTermino(t) {
    return "<p>" + esc(t.simple) + '</p><p class="ejemplo"><b>Para que se entienda:</b> ' + esc(t.ejemplo) + "</p>";
  }
  (function () {
    var lista = document.getElementById("listaGlosario");
    var filtro = document.getElementById("qGlosario");
    var orden = GLOSARIO.slice().sort(function (a, b) { return a.termino.localeCompare(b.termino, "es"); });
    lista.innerHTML = orden.map(function (t) {
      var rel = enlacesFichas(t.fichas);
      return '<article class="termino" id="glosario-' + esc(t.id) + '"><h2>' + esc(t.termino) + "</h2>" +
        (t.nombre ? '<p class="note">' + esc(t.nombre) + "</p>" : "") + htmlTermino(t) +
        (rel ? "<details><summary>Normas para saber más</summary><ul>" + rel + "</ul></details>" : "") + "</article>";
    }).join("");
    var tarjetas = lista.querySelectorAll(".termino");
    function filtrar() {
      var ps = palabrasUtiles(filtro.value), n = 0;
      orden.forEach(function (t, i) {
        var texto = enPalabras([t.termino, t.nombre, t.simple, t.ejemplo].join(" "));
        var ver = ps.every(function (p) { return texto.indexOf(" " + singular(p)) !== -1; });
        tarjetas[i].hidden = !ver;
        if (ver) n++;
      });
      document.getElementById("conteoGlosario").textContent = n ? (n === 1 ? "1 palabra" : n + " palabras")
        : "Todavía no tenemos esa palabra.";
    }
    filtro.addEventListener("input", filtrar);
    filtrar();
    // Al llegar por un enlace a un término, el filtro se limpia para que se vea.
    window.addEventListener("hashchange", function () {
      if (location.hash.indexOf("#glosario-") === 0 && filtro.value) { filtro.value = ""; filtrar(); }
    });
  })();

  // Términos del glosario que aparecen en una ficha, en el orden en que salen.
  function terminosDe(f) {
    var crudo = JSON.stringify([f.titulo, f.sumilla, f.aQuienAfecta, f.queObliga, f.plazosSanciones, f.queCambia, f.porQueImporta]);
    var plano = enPalabras(crudo);
    return GLOSARIO.map(function (t) {
      var pos = -1;
      t.en.forEach(function (x) {
        var esSigla = x === x.toUpperCase();
        var hallado = esSigla ? crudo.search(new RegExp("(^|[^A-Za-zÁÉÍÓÚÑ0-9])" + x + "(?![A-Za-zÁÉÍÓÚÑ0-9])")) : plano.indexOf(enPalabras(x));
        if (hallado !== -1 && (pos === -1 || hallado < pos)) pos = hallado;
      });
      return { t: t, pos: pos };
    }).filter(function (x) { return x.pos !== -1; })
      .sort(function (a, b) { return a.pos - b.pos; })
      .map(function (x) { return x.t; });
  }

  // ---------- Ficha ----------
  function pintarFicha(f) {
    var h = '<a class="volver" href="#buscar">← Volver al buscador</a>';
    h += '<div class="ficha"><article class="min0">';
    h += '<div class="gazette"><span class="mono">' + esc(f.tipo) + " · " + esc(f.emisor) + " · N.º " + esc(f.numero) + '</span><span class="mono">Publicada: ' + esc(f.publicada) + "</span></div>";
    h += '<div class="chips">' + chipEstado(f) + chipPlazo(f) + chipRevision(f) + '<span class="chip">' + esc(TEMAS[f.tema] || f.tema) + "</span></div>";
    h += "<h1>" + esc(f.titulo) + "</h1>";
    h += '<p class="sumilla"><b>En pocas palabras.</b> ' + esc(f.sumilla) + "</p>";
    var terminos = terminosDe(f);
    if (terminos.length) {
      h += '<div class="palabras"><p><b>Palabras difíciles de esta ficha.</b> Toca una para ver qué significa.</p>' + terminos.map(function (t) {
        return "<details><summary>" + esc(t.termino) + "</summary>" + (t.nombre ? '<p class="note">' + esc(t.nombre) + "</p>" : "") + htmlTermino(t) + "</details>";
      }).join("") + "</div>";
    }
    if (!f.revisada) {
      h += '<p class="aviso">Esta ficha fue preparada con ayuda de inteligencia artificial y todavía no tiene revisión completa. Compárala con el texto oficial antes de usarla.</p>';
    }
    if (f.urlOficial) {
      h += '<p><a class="oficial" href="' + esc(f.urlOficial) + '" target="_blank" rel="noopener">Leer el texto oficial →</a></p>';
    }
    if (f.aQuienAfecta && f.aQuienAfecta.length) {
      h += '<div class="fsec"><h2>A quién afecta</h2><div class="impact">' + f.aQuienAfecta.map(function (x) {
        return "<div><b>" + esc(x.quien) + "</b><span>" + esc(x.como) + "</span></div>";
      }).join("") + "</div></div>";
    }
    if (f.queObliga && f.queObliga.length) {
      h += '<div class="fsec"><h2>Qué obliga</h2><ul>' + f.queObliga.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }
    if (f.plazosSanciones && f.plazosSanciones.length) {
      h += '<div class="fsec"><h2>Plazos y sanciones</h2><ul>' + f.plazosSanciones.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }
    if (f.queCambia && f.queCambia.length) {
      h += '<div class="fsec"><h2>Qué cambia</h2><ul>' + f.queCambia.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }
    if (f.porQueImporta) {
      h += '<div class="fsec"><h2>Por qué importa</h2><p>' + esc(f.porQueImporta) + "</p></div>";
    }
    if (f.fechasClave && f.fechasClave.length) {
      h += '<div class="fsec"><h2>Fechas clave</h2><ol class="tl">' + f.fechasClave.map(function (x) {
        return '<li' + (x.destacar ? ' class="now"' : "") + '><span class="d">' + esc(x.fecha) + "</span><span>" + (x.destacar ? "<b>" + esc(x.texto) + "</b>" : esc(x.texto)) + "</span></li>";
      }).join("") + "</ol></div>";
    }
    if (f.fuentes && f.fuentes.length) {
      h += '<div class="fsec"><h2>Fuentes</h2><ul>' + f.fuentes.map(function (x) {
        return x.url
          ? '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.texto) + "</a></li>"
          : "<li>" + esc(x.texto) + ' <span class="pend mono">[enlace oficial por agregar]</span></li>';
      }).join("") + "</ul></div>";
    }
    if (f.pendientes && f.pendientes.length) {
      h += '<div class="fsec"><h2>Por confirmar</h2><ul class="pend">' + f.pendientes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }
    h += '<div class="fsec"><p class="note">Información general, no asesoría legal. En caso de duda prevalece el texto publicado en El Peruano.</p><p class="note">¿Encontraste un error? <a href="https://docs.google.com/forms/d/e/1FAIpQLSetuXkjrkLoi1GrWGE3wPvB5lbzLFDDGQFlLD9nX3LlEOAIBw/viewform" target="_blank" rel="noopener">Repórtalo aquí</a>, sin dar tu nombre ni correo.</p></div>';
    h += "</article>";

    // Columna lateral
    h += '<aside class="side"><div class="card"><h3>Datos de la norma</h3><dl class="datos">' +
      "<dt>Tipo</dt><dd>" + esc(f.tipo) + "</dd>" +
      "<dt>Número</dt><dd>" + esc(f.numero) + "</dd>" +
      "<dt>Emisor</dt><dd>" + esc(f.emisor) + "</dd>" +
      "<dt>Sector</dt><dd>" + esc(SECTORES[f.sector] || f.sector) + "</dd>" +
      "<dt>Tema</dt><dd>" + esc(TEMAS[f.tema] || f.tema) + "</dd>" +
      "<dt>Estado</dt><dd>" + esc(f.estado) + "</dd>" +
      (f.ultimaRevision ? "<dt>Última revisión</dt><dd>" + esc(f.ultimaRevision) + "</dd>" : "") +
      "</dl></div>";
    var rel = (f.relacionadas || []).map(function (id) { return porId[id]; }).filter(Boolean);
    if (rel.length) {
      h += '<div class="card"><h3>Normas relacionadas</h3><ul class="rel">' + rel.map(function (r) {
        return '<li><a href="#ficha/' + esc(r.id) + '">' + esc(r.titulo) + "</a></li>";
      }).join("") + "</ul></div>";
    }
    h += "</aside></div>";
    return h;
  }

  // ---------- Mapa del Perú ----------
  (function () {
    var PERU = window.PERU;
    var svg = document.getElementById("pmap");
    var panel = document.getElementById("panelRegion");
    if (!PERU || !svg) return;
    // Para cambiar qué regiones se pintan en cada capa, edita estas listas.
    var MIN = ["Madre de Dios", "Puno", "La Libertad", "Arequipa"];
    var BOS = ["Loreto", "Ucayali", "Madre de Dios", "San Martín", "Amazonas", "Huánuco", "Junín", "Pasco", "Cusco", "Puno"];
    var EXTRA = { "Madre de Dios": "dleg-1100" }; // normas que solo rigen en zonas de esa región
    var OLA = [];
    PERU.b.forEach(function (w) { if (OLA.indexOf(w.dep) === -1) OLA.push(w.dep); });
    var capa = "todas", sel = "Madre de Dios", selOla = null, NS = "http://www.w3.org/2000/svg";

    svg.innerHTML = '<defs><pattern id="both" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--ok-soft)"/><rect width="3" height="6" fill="var(--ore-soft)"/></pattern></defs>';
    var gDep = document.createElementNS(NS, "g"), gOla = document.createElementNS(NS, "g"), lbl = document.createElementNS(NS, "text");
    Object.keys(PERU.r).forEach(function (n) {
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", PERU.r[n].d); p.setAttribute("class", "dep"); p.dataset.n = n;
      p.setAttribute("tabindex", "0"); p.setAttribute("role", "button"); p.setAttribute("aria-label", n);
      var t = document.createElementNS(NS, "title"); t.textContent = n; p.appendChild(t);
      gDep.appendChild(p);
    });
    PERU.b.forEach(function (w, i) {
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", w.x); c.setAttribute("cy", w.y); c.setAttribute("r", "5"); c.setAttribute("class", "wave"); c.dataset.i = i;
      c.setAttribute("tabindex", "0"); c.setAttribute("role", "button"); c.setAttribute("aria-label", "Rompiente " + w.n);
      var t = document.createElementNS(NS, "title"); t.textContent = "Rompiente protegida: " + w.n; c.appendChild(t);
      gOla.appendChild(c);
    });
    lbl.setAttribute("class", "lbl"); lbl.setAttribute("text-anchor", "middle");
    svg.appendChild(gDep); svg.appendChild(gOla); svg.appendChild(lbl);

    function item(id, porque) {
      var f = porId[id];
      if (!f) return "";
      return '<li><span class="mono" style="color:var(--muted)">' + esc(porque) + '</span><a href="#ficha/' + esc(f.id) + '">' + esc(f.titulo) + "</a><span>" + chipRevision(f) + "</span></li>";
    }
    function dibujar() {
      gDep.querySelectorAll(".dep").forEach(function (p) {
        var n = p.dataset.n;
        p.classList.toggle("min", (capa === "todas" || capa === "min") && MIN.indexOf(n) !== -1);
        p.classList.toggle("bos", (capa === "todas" || capa === "bos") && BOS.indexOf(n) !== -1);
        p.classList.toggle("sel", n === sel && selOla === null);
      });
      gOla.style.display = (capa === "todas" || capa === "ola") ? "" : "none";
      gOla.querySelectorAll(".wave").forEach(function (c) { c.classList.toggle("sel", +c.dataset.i === selOla); });
      var r = PERU.r[sel];
      lbl.textContent = sel; lbl.setAttribute("x", r.c[0]); lbl.setAttribute("y", r.c[1] + 4);

      if (selOla !== null) {
        var w = PERU.b[selOla];
        panel.innerHTML = '<p class="eyebrow">Rompiente protegida · ' + esc(w.dep) + '</p><h3 style="margin-top:4px">' + esc(w.n) + "</h3>" +
          '<p style="margin-top:10px;color:var(--muted)">Una ola inscrita en el Registro Nacional de Rompientes no puede ser alterada por obras como muelles, espigones o rellenos, salvo que el Ministerio de Defensa declare el interés nacional. Cada inscripción se aprueba con una resolución directoral publicada en El Peruano.</p>' +
          '<p class="eyebrow" style="margin-top:18px">Normas que la protegen</p><ul>' +
          item("ley-27280", "Ley · nacional") + item("ds-015-2013-de", "Reglamento · nacional") + item("rd-rompientes", "Resolución directoral · esta ola") +
          '</ul><p class="note" style="margin-top:12px">Falta enlazar la resolución exacta de esta ola.</p>';
        return;
      }
      var esM = MIN.indexOf(sel) !== -1, esB = BOS.indexOf(sel) !== -1, esO = OLA.indexOf(sel) !== -1, items = "";
      if (EXTRA[sel]) items += item(EXTRA[sel], "Rige en zonas de esta región");
      if (esM) items += item("reinfo-ampliacion-2026", "Nacional · muy relevante aquí") + item("ley-mape", "Nacional · muy relevante aquí");
      if (esB) items += item("ley-29763", "Nacional · muy relevante aquí");
      if (esO) items += item("ley-27280", "Nacional · rompientes de esta costa") + item("rd-rompientes", "Olas inscritas en esta región");
      items += item("ley-28611", "Nacional") + item("ley-27446", "Nacional");
      var nO = PERU.b.filter(function (w) { return w.dep === sel; }).length;
      var tags = (esM ? '<span class="chip alert">Minería en pequeña escala: alta actividad</span>' : "") +
        (esB ? '<span class="chip vig">Bosque amazónico</span>' : "") +
        (esO ? '<span class="chip">Rompientes protegidas: ' + nO + " en el mapa</span>" : "");
      panel.innerHTML = '<p class="eyebrow">Departamento</p><h3 style="margin-top:4px">' + esc(sel) + "</h3>" +
        '<div class="chips" style="margin-top:10px">' + (tags || '<span class="chip">Sin capas destacadas</span>') + "</div>" +
        '<p class="eyebrow" style="margin-top:18px">Normas que aplican aquí</p><ul>' + items + "</ul>" +
        '<p class="note" style="margin-top:12px">Además de las demás normas nacionales.</p>';
    }
    function elegir(e) {
      var w = e.target.closest(".wave"), p = e.target.closest(".dep");
      if (w) { selOla = +w.dataset.i; sel = PERU.b[selOla].dep; }
      else if (p) { selOla = null; sel = p.dataset.n; }
      else return;
      dibujar();
    }
    svg.addEventListener("click", elegir);
    svg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); elegir(e); } });
    document.getElementById("capas").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      capa = b.dataset.l;
      if (capa !== "todas" && capa !== "ola") selOla = null;
      document.querySelectorAll("#capas button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      dibujar();
    });
    dibujar();
  })();

  // ---------- Navegación ----------
  var vInicio = document.getElementById("v-inicio");
  var vFicha = document.getElementById("v-ficha");
  var vPaginas = document.getElementById("v-paginas");
  var PAGINAS = { "que-es": "Qué es Norma Viva", "glosario": "Glosario", "fuentes": "Fuentes", "aviso-legal": "Aviso legal" };
  var cont = document.getElementById("ficha");
  var tituloBase = document.title;

  function mostrar() {
    var hash = decodeURIComponent((location.hash || "").slice(1));
    if (hash.indexOf("ficha/") === 0) {
      var f = porId[hash.slice(6)];
      vInicio.hidden = true;
      vPaginas.hidden = true;
      vFicha.hidden = false;
      if (f) {
        cont.innerHTML = pintarFicha(f);
        document.title = f.titulo + " · Norma Viva";
      } else {
        cont.innerHTML = '<a class="volver" href="#buscar">← Volver al buscador</a><h1>No encontramos esa ficha</h1><p class="note" style="margin-top:12px">Puede que el enlace esté mal escrito. Búscala en el buscador.</p>';
        document.title = tituloBase;
      }
      window.scrollTo(0, 0);
      return;
    }
    vFicha.hidden = true;
    var ancla = hash.indexOf("glosario-") === 0 ? hash : "";
    if (ancla) hash = "glosario";
    if (PAGINAS[hash]) {
      vInicio.hidden = true;
      vPaginas.hidden = false;
      vPaginas.querySelectorAll(".pagina").forEach(function (s) { s.hidden = s.id !== hash; });
      document.title = PAGINAS[hash] + " · Norma Viva";
      var termino = ancla && document.getElementById(ancla);
      if (termino) termino.scrollIntoView({ block: "start" });
      else window.scrollTo(0, 0);
      return;
    }
    vPaginas.hidden = true;
    vInicio.hidden = false;
    document.title = tituloBase;
    var destino = hash && document.getElementById(hash);
    if (destino) destino.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
