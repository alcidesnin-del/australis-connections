import { useEffect, useState } from "react";

// Idioma: ?lang=es / ?lang=en en la URL, si no, el último elegido, si no, el del navegador.
function initialLang() {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "es" || q === "en") return q;
  const saved = window.localStorage.getItem("ac-lang");
  if (saved === "es" || saved === "en") return saved;
  return (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
}

export function useLang() {
  const [lang, setLang] = useState(initialLang);
  useEffect(() => {
    window.localStorage.setItem("ac-lang", lang);
    document.documentElement.lang = lang;
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url.toString());
  }, [lang]);
  return [lang, setLang];
}

export function navigate(path) {
  window.history.pushState(null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}

export function setMeta(title, description) {
  document.title = title;
  let m = document.querySelector('meta[name="description"]');
  if (m && description) m.setAttribute("content", description);
}
