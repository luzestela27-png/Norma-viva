# Norma Viva

**Las normas ambientales del Perú, explicadas en lenguaje claro.**

Norma Viva es un observatorio gratuito y sin fines de lucro. Ayuda a comunidades, periodistas, estudiantes, ONG, consultores y pequeñas empresas a encontrar rápido la norma ambiental que buscan, entenderla en dos minutos y llegar a la fuente oficial.

## Qué tiene esta versión (v1 beta)

1. **Buscador por palabra.** Escribes "REINFO", "tala" u "olas" y aparecen las normas relacionadas. No importa si escribes con o sin tildes.
2. **Fichas claras por norma.** Cada ficha tiene una sumilla en lenguaje simple, a quién afecta, fechas clave, fuentes y los datos que aún faltan confirmar (en naranja).
3. **Filtros por tema, sector y entidad.** Temas como minería, bosques u olas y rompientes, sectores del Estado como MINAM, MINEM o MIDAGRI, y la entidad que emitió la norma, como OEFA o ANA. También puedes ver solo las fichas ya revisadas.
4. **Mapa del Perú por departamento.** Capas de minería en pequeña escala, bosque amazónico y rompientes protegidas. Al tocar una región o una ola aparecen las normas que más pesan ahí.

5. **Glosario y preguntas comunes.** Las siglas y palabras difíciles explicadas sin tecnicismos, también dentro de cada ficha. El buscador entiende frases como "ley de bosques" o "botar basura".

La web **no guarda datos personales**: no tiene cuentas, boletín de correos ni cookies de seguimiento. El formulario para reportar errores es de Google, es opcional y no pide nombre ni correo.

Las fichas se preparan con ayuda de inteligencia artificial y se revisan a mano. Son información general, no asesoría legal. En caso de duda prevalece el texto publicado en El Peruano.

## Cómo está hecha

Es una web estática: solo archivos HTML, CSS y JavaScript, sin instalar nada. Vercel la publica tal cual, sin configuración.

| Archivo | Qué hace |
|---|---|
| `index.html` | La página: portada, buscador, mapa y sección "Acerca". |
| `datos/fichas.js` | **Todo el contenido.** Aquí se agregan y corrigen las fichas. |
| `datos/glosario.js` | Glosario, preguntas comunes y sinónimos del buscador. |
| `datos/mapa-peru.js` | Siluetas de los departamentos y ubicación de las rompientes del mapa. |
| `app.js` | Hace funcionar el buscador, los filtros, el mapa y las fichas. |
| `estilos.css` | Colores, letras y diseño. Tiene modo oscuro automático. |
| `favicon.svg` | El ícono de la pestaña del navegador. |

## Cómo agregar o corregir una ficha

1. En GitHub, abre `datos/fichas.js` y pulsa el ícono del lápiz (✏️) para editar.
2. Copia una ficha completa, desde `{` hasta `},`, y pégala al final de la lista, antes de `];`.
3. Cambia los textos. El `id` debe ser una palabra corta, sin espacios ni tildes y distinta a las demás.
4. Pulsa **Commit changes**. Vercel publica el cambio solo, en uno o dos minutos.

Cuando confirmes un dato pendiente, bórralo de la lista `pendientes` de esa ficha. Cuando una ficha esté revisada contra el texto oficial, cambia `revisada: false` por `revisada: true`.

Cada ficha tiene su propio enlace para compartir, por ejemplo: `norma-viva.vercel.app/#ficha/reinfo-ampliacion-2026`.

## Verla en tu computadora

Descarga el repositorio y abre `index.html` con doble clic. Funciona sin internet, salvo los tipos de letra.

## Lo que viene después (no entra en la v1)

- Mapa con datos oficiales (mineros del REINFO por región, todas las rompientes inscritas).
- Consulta con IA dentro de la web y conector para Claude.
- Recolector automático diario de El Peruano y portales del sector.
- Nuevos temas y fichas validadas por una institución aliada.
- Boletín de correos y dominio propio (.pe).
