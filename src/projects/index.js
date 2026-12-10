// Lista de proyectos del sitio. Para agregar uno nuevo:
// 1) Copia _plantilla.js con el nombre del proyecto (ej. ballenas-chanaral.js) y complétalo en inglés y español.
// 2) Sube sus fotos a /public/projects/<slug>/
// 3) Impórtalo aquí abajo y agrégalo a la lista PROJECTS (el orden de la lista es el orden en el sitio).
import zorroChilote from "./zorro-chilote.js";

export const PROJECTS = [zorroChilote].filter((p) => p.published);

export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
