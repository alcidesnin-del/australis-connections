import { useEffect } from "react";
import { AZUL, TERRACOTA, VERDE, CREMA, BLANCO, SANS, tagStyle, h2Style, pStyle } from "../theme.js";
import { Icon } from "../components/Icon.jsx";
import { Photo, goToSection } from "../components/Layout.jsx";
import { PROJECTS } from "../projects/index.js";
import { SITE_CREDITS } from "../credits.js";
import { navigate, setMeta } from "../lang.js";

const RESEARCHER_INTEREST = 6;

function SectionHead({ tag, title, subtitle, light }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <div style={tagStyle}>{tag}</div>
      <h2 style={{ ...h2Style, color: light ? BLANCO : AZUL }}>{title}</h2>
      {subtitle && <p style={{ color: light ? "rgba(255,255,255,0.75)" : "#666", maxWidth: 640, margin: "0 auto", fontFamily: SANS, lineHeight: 1.7 }}>{subtitle}</p>}
    </div>
  );
}

export default function Home({ t, lang, openContact }) {
  useEffect(() => {
    setMeta(
      lang === "es" ? "Australis Connections | Turismo científico y académico en Chile" : "Australis Connections | Scientific & Academic Travel Programs in Chile",
      t.hero.subheadline
    );
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
    }
  }, [lang]);

  const openProject = (slug) => navigate(`/projects/${slug}?lang=${lang}`);

  return (
    <>
      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", background: AZUL }}>
        <img src="/img/hero-paranal.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, rgba(13,43,69,0.92) 0%, rgba(13,43,69,0.65) 50%, rgba(13,43,69,0.25) 100%)` }} />
        <div style={{ maxWidth: 1200, width: "100%", margin: "0 auto", padding: "140px 24px 140px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 760 }}>
            <div style={{ display: "inline-block", background: "rgba(200,119,79,0.22)", border: "1px solid rgba(200,119,79,0.5)", color: "#F2B08F", padding: "6px 16px", borderRadius: 2, fontSize: 11, letterSpacing: 3, fontFamily: SANS, marginBottom: 28 }}>{t.hero.tag}</div>
            <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 700, color: BLANCO, lineHeight: 1.08, marginBottom: 24, letterSpacing: -1 }}>{t.hero.headline}</h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.85)", lineHeight: 1.7, maxWidth: 600, marginBottom: 44, fontFamily: SANS, fontWeight: 300 }}>{t.hero.subheadline}</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button onClick={() => openContact()} style={{ background: TERRACOTA, color: BLANCO, border: "none", cursor: "pointer", padding: "16px 34px", fontSize: 15, fontFamily: SANS, fontWeight: 600, borderRadius: 4, boxShadow: "0 8px 32px rgba(200,119,79,0.4)" }}>{t.hero.cta}</button>
              <button onClick={() => goToSection("projects", lang)} style={{ background: "transparent", color: BLANCO, border: "2px solid rgba(255,255,255,0.5)", cursor: "pointer", padding: "16px 34px", fontSize: 15, fontFamily: SANS, fontWeight: 600, borderRadius: 4 }}>{t.hero.ctaSecondary}</button>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(13,43,69,0.55)", backdropFilter: "blur(8px)", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "18px 24px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 16 }}>
            {t.stats.map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: TERRACOTA }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontFamily: SANS, letterSpacing: 1, textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <span style={{ position: "absolute", right: 10, top: 100, fontSize: 9, color: "rgba(255,255,255,0.55)", fontFamily: SANS, writingMode: "vertical-rl" }}>{SITE_CREDITS["/img/hero-paranal.jpg"]}</span>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-pad" style={{ padding: "100px 24px", background: BLANCO }}>
        <div className="grid-2" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 72, alignItems: "center" }}>
          <div>
            <div style={tagStyle}>{t.about.tag}</div>
            <h2 style={{ ...h2Style, marginBottom: 24 }}>{t.about.title}</h2>
            <p style={{ ...pStyle, marginBottom: 16 }}>{t.about.p1}</p>
            <p style={{ ...pStyle, marginBottom: 16 }}>{t.about.p2}</p>
            <p style={{ ...pStyle, marginBottom: 28 }}>{t.about.p3}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {t.about.features.map((f, i) => (
                <div key={i} style={{ background: CREMA, padding: "12px 16px", borderRadius: 8, borderLeft: `3px solid ${TERRACOTA}`, fontSize: 13, fontFamily: SANS, color: "#444", lineHeight: 1.5 }}>✓ {f}</div>
              ))}
            </div>
          </div>
          <Photo src="/img/fray-jorge.jpg" alt="Bosque Fray Jorge" credit={SITE_CREDITS["/img/fray-jorge.jpg"]} style={{ borderRadius: 14, height: 560, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }} />
        </div>
      </section>

      {/* FIELD PROJECTS */}
      <section id="projects" className="section-pad" style={{ padding: "100px 24px", background: CREMA }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHead tag={t.projectsSection.tag} title={t.projectsSection.title} subtitle={t.projectsSection.subtitle} />
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {PROJECTS.map((p) => {
              const pc = p[lang];
              return (
                <div key={p.slug} className="grid-2 card-hover" onClick={() => openProject(p.slug)} style={{ cursor: "pointer", background: BLANCO, borderRadius: 16, overflow: "hidden", display: "grid", gridTemplateColumns: "1.2fr 1fr", boxShadow: "0 6px 30px rgba(0,0,0,0.08)", gap: 0 }}>
                  <Photo className="img-zoom" src={p.cardImage} alt={pc.title} credit={p.credits[p.cardImage]} style={{ minHeight: 380 }} />
                  <div style={{ padding: "44px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <span style={{ alignSelf: "flex-start", background: `${VERDE}18`, color: VERDE, padding: "5px 12px", borderRadius: 4, fontSize: 12, fontFamily: SANS, fontWeight: 700, marginBottom: 18 }}>● {pc.status}</span>
                    <h3 style={{ fontSize: 32, color: AZUL, marginBottom: 4 }}>{pc.title}</h3>
                    {pc.scientificName && <div style={{ fontStyle: "italic", color: "#888", marginBottom: 16 }}>{pc.scientificName}</div>}
                    <p style={{ ...pStyle, marginBottom: 22 }}>{pc.tagline}</p>
                    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", fontFamily: SANS, fontSize: 13, color: "#555", marginBottom: 26 }}>
                      <span>📍 {pc.region}</span><span>🕑 {pc.duration}</span>
                    </div>
                    <span style={{ alignSelf: "flex-start", background: TERRACOTA, color: BLANCO, padding: "12px 26px", borderRadius: 4, fontFamily: SANS, fontWeight: 700, fontSize: 14 }}>{t.projectsSection.view} →</span>
                  </div>
                </div>
              );
            })}
          </div>
          <p style={{ textAlign: "center", marginTop: 32, color: "#777", fontFamily: SANS, fontSize: 14 }}>{t.projectsSection.soon}</p>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="section-pad" style={{ padding: "100px 24px", background: BLANCO }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHead tag={t.programs.tag} title={t.programs.title} subtitle={t.programs.subtitle} />
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {t.programs.items.map((p, i) => (
              <div key={i} className="card-hover" onClick={p.project ? () => openProject(p.project) : undefined} style={{ background: BLANCO, borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", cursor: p.project ? "pointer" : "default", display: "flex", flexDirection: "column" }}>
                <div className="img-zoom" style={{ position: "relative", height: 200, overflow: "hidden" }}>
                  <img src={p.image} alt={p.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <div style={{ position: "absolute", left: 16, bottom: -22, width: 48, height: 48, borderRadius: "50%", background: BLANCO, color: TERRACOTA, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(0,0,0,0.15)" }}><Icon name={p.icon} size={24} /></div>
                </div>
                <div style={{ padding: "34px 26px 26px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ fontSize: 11, color: TERRACOTA, fontFamily: SANS, letterSpacing: 2, fontWeight: 700, marginBottom: 8, textTransform: "uppercase" }}>{p.subtitle}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: AZUL, marginBottom: 12 }}>{p.title}</h3>
                  <p style={{ color: "#666", fontSize: 14, lineHeight: 1.7, fontFamily: SANS, marginBottom: 16, flex: 1 }}>{p.description}</p>
                  <div style={{ background: `${TERRACOTA}15`, color: TERRACOTA, padding: "6px 12px", borderRadius: 4, fontSize: 12, fontFamily: SANS, fontWeight: 600, alignSelf: "flex-start" }}>★ {p.highlight}</div>
                  {p.project && <div style={{ marginTop: 14, color: AZUL, fontFamily: SANS, fontWeight: 700, fontSize: 13 }}>{t.projectsSection.view} →</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR RESEARCHERS */}
      <section id="researchers" style={{ position: "relative", overflow: "hidden", background: AZUL }}>
        <img src="/img/rubin.jpg" alt="" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }} />
        <div className="section-pad grid-2" style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "100px 24px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={tagStyle}>{t.researchers.tag}</div>
            <h2 style={{ ...h2Style, color: BLANCO }}>{t.researchers.title}</h2>
            <p style={{ ...pStyle, color: "rgba(255,255,255,0.85)", marginBottom: 28 }}>{t.researchers.body}</p>
            <button onClick={() => openContact({ interestIndex: RESEARCHER_INTEREST, title: t.researchers.cta })} style={{ background: TERRACOTA, color: BLANCO, border: "none", cursor: "pointer", padding: "15px 30px", fontSize: 15, fontFamily: SANS, fontWeight: 700, borderRadius: 4 }}>{t.researchers.cta}</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {t.researchers.points.map((pt, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "16px 20px", color: BLANCO, fontFamily: SANS, fontSize: 15 }}>✓ {pt}</div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="section-pad" style={{ padding: "100px 24px", background: CREMA }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHead tag={t.destinations.tag} title={t.destinations.title} subtitle={t.destinations.subtitle} />
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {t.destinations.items.map((d, i) => (
              <div key={i} className="img-zoom" style={{ position: "relative", height: 300, borderRadius: 12, overflow: "hidden" }}>
                <img src={d.image} alt={d.name} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(10,31,53,0.88) 100%)" }} />
                <div style={{ position: "absolute", left: 24, right: 24, bottom: 22 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: BLANCO, marginBottom: 6 }}>{d.name}</h3>
                  <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 1.5, fontFamily: SANS }}>{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODEL */}
      <section className="section-pad" style={{ padding: "100px 24px", background: BLANCO }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHead tag={t.model.tag} title={t.model.title} />
          <div className="grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
            {t.model.steps.map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: `linear-gradient(135deg, ${TERRACOTA}, ${AZUL})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", color: BLANCO, fontSize: 18, fontWeight: 700, fontFamily: SANS }}>{s.n}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: AZUL, marginBottom: 12 }}>{s.title}</h3>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.7, fontFamily: SANS }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section id="partners" className="section-pad" style={{ padding: "100px 24px", background: CREMA }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHead tag={t.partners.tag} title={t.partners.title} subtitle={t.partners.subtitle} />
          <div className="grid-2-partners" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {t.partners.items.map((p, i) => (
              <div key={i} style={{ background: BLANCO, borderRadius: 12, padding: 32, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", display: "flex", gap: 24, alignItems: "flex-start", gridColumn: (t.partners.items.length % 2 === 1 && i === t.partners.items.length - 1) ? "1 / -1" : "auto" }}>
                <div style={{ width: 56, height: 56, borderRadius: 8, background: AZUL, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={p.icon} size={30} color={BLANCO} /></div>
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: AZUL, marginBottom: 8 }}>{p.name}</h3>
                  <p style={{ color: "#666", fontSize: 14, lineHeight: 1.6, fontFamily: SANS, marginBottom: 12 }}>{p.desc}</p>
                  <span style={{ background: `${VERDE}20`, color: VERDE, padding: "4px 12px", borderRadius: 4, fontSize: 12, fontFamily: SANS, fontWeight: 600 }}>● {p.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="section-pad" style={{ padding: "100px 24px", textAlign: "center", background: `linear-gradient(135deg, ${TERRACOTA} 0%, #a85a35 100%)` }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: BLANCO, marginBottom: 20, lineHeight: 1.2 }}>{t.cta.headline}</h2>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: 17, lineHeight: 1.7, marginBottom: 40, fontFamily: SANS }}>{t.cta.paragraph}</p>
          <button onClick={() => openContact()} style={{ background: BLANCO, color: TERRACOTA, border: "none", cursor: "pointer", padding: "18px 48px", fontSize: 16, fontFamily: SANS, fontWeight: 700, borderRadius: 4, marginBottom: 20, boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}>{t.cta.button}</button>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, fontFamily: SANS }}>✓ {t.cta.trust}</p>
        </div>
      </section>
    </>
  );
}
