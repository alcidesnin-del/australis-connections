import { useEffect } from "react";
import { AZUL, CREMA, SANS, h2Style } from "../theme.js";
import { SITE_CREDITS } from "../credits.js";
import { PROJECTS } from "../projects/index.js";
import { navigate, setMeta } from "../lang.js";

export default function Credits({ t, lang }) {
  useEffect(() => setMeta(`${t.credits.title} | Australis Connections`), [lang]);
  const all = { ...SITE_CREDITS };
  PROJECTS.forEach((p) => Object.assign(all, p.credits));
  return (
    <section style={{ background: CREMA, padding: "160px 24px 90px", minHeight: "80vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ ...h2Style }}>{t.credits.title}</h1>
        <ul style={{ listStyle: "none", marginTop: 24 }}>
          {Object.entries(all).filter(([, c]) => c).map(([src, c]) => (
            <li key={src} style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 12, fontFamily: SANS, fontSize: 14, color: "#444" }}>
              <img src={src} alt="" loading="lazy" style={{ width: 90, height: 60, objectFit: "cover", borderRadius: 6 }} />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <button onClick={() => navigate(`/?lang=${lang}`)} style={{ marginTop: 24, background: "none", border: "none", color: AZUL, fontFamily: SANS, fontWeight: 700, cursor: "pointer" }}>← {t.credits.back}</button>
      </div>
    </section>
  );
}
