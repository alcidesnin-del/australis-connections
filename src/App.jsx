import { useEffect, useState } from "react";
import { CREMA, globalStyles } from "./theme.js";
import { content } from "./content.js";
import { useLang } from "./lang.js";
import { Nav, Footer, ContactModal } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import Credits from "./pages/Credits.jsx";
import { getProject } from "./projects/index.js";

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const fn = () => setPath(window.location.pathname);
    window.addEventListener("popstate", fn);
    return () => window.removeEventListener("popstate", fn);
  }, []);
  return path.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [lang, setLang] = useLang();
  const path = usePath();
  const [contact, setContact] = useState(null); // null = cerrado; {} = abierto
  const t = content[lang];
  const openContact = (preset = {}) => setContact(preset);

  let page;
  const m = path.match(/^\/projects\/([a-z0-9-]+)$/);
  const project = m && getProject(m[1]);
  if (project) page = <ProjectPage project={project} t={t} lang={lang} openContact={openContact} />;
  else if (path === "/credits") page = <Credits t={t} lang={lang} />;
  else page = <Home t={t} lang={lang} openContact={openContact} />;

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: CREMA, color: "#1A1A1A", minHeight: "100vh" }}>
      <style>{globalStyles}</style>
      <Nav t={t} lang={lang} setLang={setLang} />
      {page}
      <Footer t={t} lang={lang} />
      <ContactModal t={t} lang={lang} open={!!contact} preset={contact} onClose={() => setContact(null)} />
    </div>
  );
}
