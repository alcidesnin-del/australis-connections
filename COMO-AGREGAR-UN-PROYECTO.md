# Cómo agregar un proyecto nuevo al sitio

Cada proyecto tiene su propia página en inglés y español, en `australisconnections.com/projects/<slug>`.

1. Copia `src/projects/_plantilla.js` con el nombre del proyecto, por ejemplo `src/projects/ballenas-chanaral.js`.
2. Completa los textos en `en` (inglés) y `es` (español): título, resumen, datos clave, la investigación, dónde se realiza, itinerario día a día, qué incluye y qué no.
3. Sube las fotos a `public/projects/<slug>/` (JPG de unos 1600 px de ancho) y anota el crédito de cada una en `credits`.
4. En `src/projects/index.js` importa el archivo y agrégalo a la lista `PROJECTS`.
5. Cambia `published: true` cuando esté listo, y agrega la dirección a `public/sitemap.xml`.

El proyecto aparece solo en la sección "Proyectos" de la portada y en su propia página.
