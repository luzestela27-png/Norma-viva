// Norma Viva: buscador, filtros y fichas. No necesita servidor ni instalación.
(function () {
  "use strict";

  var FICHAS = window.FICHAS || [];
  var TEMAS = window.TEMAS || {};
  var SECTORES = window.SECTORES || {};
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
  var estado = { q: "", tema: "todos", sector: "todos" };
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
    return norm([f.titulo, f.tipo, f.numero, f.emisor, f.sumilla, TEMAS[f.tema], SECTORES[f.sector], (f.etiquetas || []).join(" ")].join(" "));
  }

  function pintar() {
    var palabras = norm(estado.q).split(/\s+/).filter(Boolean);
    var lista = FICHAS.filter(function (f) {
      if (estado.tema !== "todos" && f.tema !== estado.tema) return false;
      if (estado.sector !== "todos" && f.sector !== estado.sector) return false;
      var t = textoBusqueda(f);
      return palabras.every(function (p) { return t.indexOf(p) !== -1; });
    });
    conteo.textContent = lista.length === 1 ? "1 norma encontrada" : lista.length + " normas encontradas";
    if (!lista.length) {
      ul.innerHTML = '<li><span class="sum">No encontramos normas con esa búsqueda. Prueba con otra palabra, como "REINFO", "bosques" u "olas", o quita los filtros.</span></li>';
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
  document.getElementById("formBuscar").addEventListener("submit", function (e) { e.preventDefault(); estado.q = q.value; pintar(); });
  q.addEventListener("input", function () { estado.q = q.value; pintar(); });
  pintar();

  // ---------- Ficha ----------
  function pintarFicha(f) {
    var h = '<a class="volver" href="#buscar">← Volver al buscador</a>';
    h += '<div class="ficha"><article class="min0">';
    h += '<div class="gazette"><span class="mono">' + esc(f.tipo) + " · " + esc(f.emisor) + " · N.º " + esc(f.numero) + '</span><span class="mono">Publicada: ' + esc(f.publicada) + "</span></div>";
    h += '<div class="chips">' + chipEstado(f) + chipPlazo(f) + chipRevision(f) + '<span class="chip">' + esc(TEMAS[f.tema] || f.tema) + "</span></div>";
    h += "<h1>" + esc(f.titulo) + "</h1>";
    h += '<p class="sumilla"><b>En pocas palabras.</b> ' + esc(f.sumilla) + "</p>";
    if (!f.revisada) {
      h += '<p class="aviso">Esta ficha fue preparada con ayuda de inteligencia artificial y todavía no tiene revisión completa. Compárala con el texto oficial antes de usarla.</p>';
    }
    if (f.queCambia && f.queCambia.length) {
      h += '<div class="fsec"><h2>Qué cambia</h2><ul>' + f.queCambia.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }
    if (f.aQuienAfecta && f.aQuienAfecta.length) {
      h += '<div class="fsec"><h2>A quién afecta</h2><div class="impact">' + f.aQuienAfecta.map(function (x) {
        return "<div><b>" + esc(x.quien) + "</b><span>" + esc(x.como) + "</span></div>";
      }).join("") + "</div></div>";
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
    h += '<div class="fsec"><p class="note">Información general, no asesoría legal. En caso de duda prevalece el texto publicado en El Peruano.</p></div>';
    h += "</article>";

    // Columna lateral
    h += '<aside class="side"><div class="card"><h3>Datos de la norma</h3><dl class="datos">' +
      "<dt>Tipo</dt><dd>" + esc(f.tipo) + "</dd>" +
      "<dt>Número</dt><dd>" + esc(f.numero) + "</dd>" +
      "<dt>Emisor</dt><dd>" + esc(f.emisor) + "</dd>" +
      "<dt>Sector</dt><dd>" + esc(SECTORES[f.sector] || f.sector) + "</dd>" +
      "<dt>Tema</dt><dd>" + esc(TEMAS[f.tema] || f.tema) + "</dd>" +
      "<dt>Estado</dt><dd>" + esc(f.estado) + "</dd>" +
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

  // ---------- Navegación ----------
  var vInicio = document.getElementById("v-inicio");
  var vFicha = document.getElementById("v-ficha");
  var cont = document.getElementById("ficha");
  var tituloBase = document.title;

  function mostrar() {
    var hash = decodeURIComponent((location.hash || "").slice(1));
    if (hash.indexOf("ficha/") === 0) {
      var f = porId[hash.slice(6)];
      vInicio.hidden = true;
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
    vInicio.hidden = false;
    document.title = tituloBase;
    var destino = hash && document.getElementById(hash);
    if (destino) destino.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
