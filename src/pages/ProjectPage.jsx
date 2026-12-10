import { useEffect } from "react";
import { AZUL, TERRACOTA, VERDE, CREMA, BLANCO, SANS, tagStyle, h2Style, pStyle } from "../theme.js";
import { Photo } from "../components/Layout.jsx";
import { navigate, setMeta } from "../lang.js";

// Plantilla común para todas las páginas de proyecto. El contenido viene de src/projects/<slug>.js
const PROJECT_INTEREST = { fox: 1, telescope: 0, volcano: 2, wave: 3, leaf: 4 };

function List({ items, mark, color }) {
  return (
    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map((it, i) => (
        <li key={i} style={{ display: "flex", gap: 10, fontFamily: SANS, fontSize: 15, color: "#444", lineHeight: 1.55 }}>
          <span style={{ color, fontWeight: 700 }}>{mark}</span><span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectPage({ project, t, lang, openContact }) {
  const p = project[lang];
  useEffect(() => {
    setMeta(`${p.title} | Australis Connections`, p.tagline);
  }, [lang, project.slug]);

  const request = () => openContact({ interestIndex: PROJECT_INTEREST[project.icon] ?? 0, project: project.en.title, title: p.cta });

  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", minHeight: "88vh", display: "flex", alignItems: "flex-end", overflow: "hidden", background: AZUL }}>
        <img src={project.heroImage} alt={p.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,31,53,0.35) 0%, rgba(10,31,53,0.15) 40%, rgba(10,31,53,0.9) 100%)" }} />
        <div style={{ position: "relative", maxWidth: 1200, width: "100%", margin: "0 auto", padding: "160px 24px 64px" }}>
          <button onClick={() => navigate(`/?lang=${lang}#projects`)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.8)", fontFamily: SANS, fontSize: 13, cursor: "pointer", marginBottom: 20, padding: 0 }}>← {t.nav.projects}</button>
          <div><span style={{ display: "inline-block", background: "rgba(45,106,79,0.85)", color: BLANCO, padding: "6px 14px", borderRadius: 4, fontSize: 12, fontFamily: SANS, fontWeight: 700, marginBottom: 18 }}>● {p.status}</span></div>
          <h1 style={{ fontSize: "clamp(42px, 7vw, 84px)", color: BLANCO, lineHeight: 1.02, letterSpacing: -1 }}>{p.title}</h1>
          {p.scientificName && <div style={{ fontStyle: "italic", color: "rgba(255,255,255,0.8)", fontSize: 20, marginTop: 8 }}>{p.scientificName}</div>}
          <p style={{ color: "rgba(255,255,255,0.9)", fontFamily: SANS, fontSize: 19, lineHeight: 1.6, maxWidth: 680, marginTop: 20, marginBottom: 32 }}>{p.tagline}</p>
          <button onClick={request} style={{ background: TERRACOTA, color: BLANCO, border: "none", cursor: "pointer", padding: "16px 34px", fontSize: 15, fontFamily: SANS, fontWeight: 700, borderRadius: 4, boxShadow: "0 8px 32px rgba(200,119,79,0.45)" }}>{p.cta}</button>
        </div>
        {project.credits[project.heroImage] && <span style={{ position: "absolute", right: 10, bottom: 6, fontSize: 9, color: "rgba(255,255,255,0.6)", fontFamily: SANS }}>{project.credits[project.heroImage]}</span>}
      </section>

      {/* FACTS */}
      <section style={{ background: BLANCO, borderBottom: "1px solid #eee" }}>
        <div className="facts-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: `repeat(${Math.min(p.facts.length, 6)}, 1fr)`, gap: 20 }}>
          {p.facts.map((f, i) => (
            <div key={i}>
              <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: TERRACOTA, fontFamily: SANS, fontWeight: 700, marginBottom: 6 }}>{f.label}</div>
              <div style={{ color: AZUL, fontFamily: SANS, fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT THE RESEARCH + HOSTS */}
      <section className="section-pad" style={{ padding: "90px 24px", background: CREMA }}>
        <div className="grid-2" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 64 }}>
          <div>
            <div style={tagStyle}>{p.aboutTitle.toUpperCase()}</div>
            {p.about.map((para, i) => <p key={i} style={{ ...pStyle, fontSize: 16, marginBottom: 18 }}>{para}</p>)}
          </div>
          {p.hosts.length > 0 && (
            <div>
              <div style={tagStyle}>{p.hostsTitle.toUpperCase()}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {p.hosts.map((h, i) => (
                  <div key={i} style={{ background: BLANCO, borderRadius: 12, padding: 24, borderLeft: `4px solid ${VERDE}`, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                    <h3 style={{ color: AZUL, fontSize: 18, marginBottom: 8 }}>{h.name}</h3>
                    <p style={{ ...pStyle, fontSize: 14 }}>{h.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ITINERARY */}
      {p.itinerary.length > 0 && (
        <section className="section-pad" style={{ padding: "90px 24px", background: BLANCO }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ ...tagStyle, textAlign: "center" }}>{p.itineraryTitle.toUpperCase()}</div>
            <h2 style={{ ...h2Style, textAlign: "center", marginBottom: 48 }}>{p.duration}</h2>
            <div style={{ position: "relative", paddingLeft: 36 }}>
              <div style={{ position: "absolute", left: 11, top: 6, bottom: 6, width: 2, background: `${TERRACOTA}40` }} />
              {p.itinerary.map((d, i) => (
                <div key={i} style={{ position: "relative", marginBottom: 34 }}>
                  <div style={{ position: "absolute", left: -36, top: 2, width: 24, height: 24, borderRadius: "50%", background: TERRACOTA, border: `4px solid ${BLANCO}`, boxShadow: `0 0 0 2px ${TERRACOTA}` }} />
                  <div style={{ fontSize: 12, letterSpacing: 2, color: TERRACOTA, fontFamily: SANS, fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>{d.day}</div>
                  <h3 style={{ color: AZUL, fontSize: 21, marginBottom: 8 }}>{d.title}</h3>
                  <p style={{ ...pStyle }}>{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* INCLUDED */}
      <section className="section-pad" style={{ padding: "90px 24px", background: CREMA }}>
        <div className="grid-3" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {[
            [p.includedTitle, p.included, "✓", VERDE],
            [p.optionalTitle, p.optional, "+", TERRACOTA],
            [p.notIncludedTitle, p.notIncluded, "–", "#999"],
          ].filter(([, items]) => items && items.length).map(([title, items, mark, color], i) => (
            <div key={i} style={{ background: BLANCO, borderRadius: 12, padding: 30, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
              <h3 style={{ color: AZUL, fontSize: 20, marginBottom: 18 }}>{title}</h3>
              <List items={items} mark={mark} color={color} />
            </div>
          ))}
        </div>
        {p.note && <p style={{ maxWidth: 1200, margin: "24px auto 0", color: "#777", fontFamily: SANS, fontSize: 13, fontStyle: "italic" }}>{p.note}</p>}
      </section>

      {/* GALLERY */}
      {project.gallery.length > 0 && (
        <section className="section-pad" style={{ padding: "90px 24px", background: BLANCO }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {p.galleryTitle && <h2 style={{ ...h2Style, textAlign: "center", marginBottom: 40 }}>{p.galleryTitle}</h2>}
            <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: 240, gap: 12 }}>
              {project.gallery.map((src, i) => (
                <Photo key={i} className="img-zoom" src={src} alt="" credit={project.credits[src]} style={{ borderRadius: 10, gridRow: i === 0 && (project.gallery.length + 1) % 3 === 0 ? "span 2" : "auto" }} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-pad" style={{ padding: "90px 24px", textAlign: "center", background: `linear-gradient(135deg, ${TERRACOTA} 0%, #a85a35 100%)` }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", color: BLANCO, marginBottom: 16 }}>{p.title}</h2>
          <p style={{ color: "rgba(255,255,255,0.9)", fontFamily: SANS, fontSize: 17, lineHeight: 1.7, marginBottom: 32 }}>{p.ctaText}</p>
          <button onClick={request} style={{ background: BLANCO, color: TERRACOTA, border: "none", cursor: "pointer", padding: "18px 44px", fontSize: 16, fontFamily: SANS, fontWeight: 700, borderRadius: 4 }}>{p.cta}</button>
        </div>
      </section>
    </>
  );
}
