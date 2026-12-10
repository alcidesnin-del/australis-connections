import { useEffect, useState } from "react";
import { AZUL, TERRACOTA, VERDE, BLANCO, SANS } from "../theme.js";
import { navigate } from "../lang.js";

const NAV_KEYS = ["about", "projects", "programs", "researchers", "destinations", "contact"];

export function goToSection(id, lang) {
  if (window.location.pathname === "/") {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = `/?lang=${lang}#${id}`;
  }
}

export function Nav({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const solid = scrolled || open;
  const linkColor = solid ? "#333" : "rgba(255,255,255,0.92)";

  const LangSwitch = (
    <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
      {["en", "es"].map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-label={l === "es" ? "Español" : "English"} style={{
          background: lang === l ? TERRACOTA : "transparent",
          color: lang === l ? BLANCO : (solid ? "#555" : "rgba(255,255,255,0.75)"),
          border: lang === l ? "1px solid transparent" : `1px solid ${solid ? "#ccc" : "rgba(255,255,255,0.4)"}`,
          cursor: "pointer", padding: "5px 12px", borderRadius: 4, fontSize: 12, fontWeight: 700, fontFamily: SANS, minWidth: 36,
        }}>{l.toUpperCase()}</button>
      ))}
    </div>
  );

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: solid ? "rgba(255,255,255,0.97)" : "linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0))",
      backdropFilter: solid ? "blur(10px)" : "none",
      boxShadow: solid ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
      transition: "all 0.3s ease", padding: scrolled ? "8px 0" : "16px 0",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <a href={`/?lang=${lang}`} onClick={(e) => { e.preventDefault(); if (window.location.pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" }); else navigate(`/?lang=${lang}`); }}>
          <img src={solid ? "/logo-nav.png" : "/logo-nav-light.png"} alt="Australis Connections"
            style={{ height: scrolled ? 60 : 84, width: "auto", display: "block", transition: "height 0.3s ease" }} />
        </a>
        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {NAV_KEYS.map((k) => (
            <button key={k} onClick={() => goToSection(k, lang)} style={{
              background: "none", border: "none", cursor: "pointer", fontSize: 12, fontFamily: SANS,
              color: linkColor, letterSpacing: 1, fontWeight: 600, textTransform: "uppercase", padding: 0,
            }}>{t.nav[k]}</button>
          ))}
          <div style={{ borderLeft: "1px solid rgba(128,128,128,0.3)", paddingLeft: 14 }}>{LangSwitch}</div>
        </div>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" style={{
          background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: 5, padding: 8,
        }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ display: "block", width: 24, height: 2, background: solid ? AZUL : BLANCO }} />)}
        </button>
      </div>
      {open && (
        <div style={{ padding: "8px 24px 20px", display: "flex", flexDirection: "column", gap: 14, background: BLANCO }}>
          {NAV_KEYS.map((k) => (
            <button key={k} onClick={() => { setOpen(false); goToSection(k, lang); }} style={{
              background: "none", border: "none", textAlign: "left", cursor: "pointer", fontSize: 15, fontFamily: SANS, color: AZUL, fontWeight: 600, padding: 0,
            }}>{t.nav[k]}</button>
          ))}
          {LangSwitch}
        </div>
      )}
    </nav>
  );
}

export function Footer({ t, lang }) {
  return (
    <footer style={{ background: "#0a1f35", padding: "60px 24px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="grid-footer" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <img src="/logo-nav-light.png" alt="Australis Connections" style={{ height: 72, width: "auto", marginBottom: 12 }} />
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.7, fontFamily: SANS, maxWidth: 340 }}>{t.footer.desc}</p>
          </div>
          <div>
            <h4 style={{ color: BLANCO, fontSize: 14, fontWeight: 700, marginBottom: 16, fontFamily: SANS }}>{lang === "es" ? "Contacto" : "Contact"}</h4>
            <a href={`mailto:${t.footer.email}`} style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: SANS, marginBottom: 10, textDecoration: "none" }}>✉ {t.footer.email}</a>
            <a href="https://wa.me/56991630884" target="_blank" rel="noopener" style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: SANS, marginBottom: 10, textDecoration: "none" }}>📞 {t.footer.phone} (WhatsApp)</a>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: SANS, marginBottom: 10 }}>📍 {t.footer.address}</div>
            <a href="https://www.linkedin.com/company/135907749" target="_blank" rel="noopener" style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: SANS, marginBottom: 10, textDecoration: "none" }}>in LinkedIn</a>
            <a href="https://www.instagram.com/australisconnections/" target="_blank" rel="noopener" style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: SANS, textDecoration: "none" }}>◎ Instagram</a>
          </div>
          <div>
            <h4 style={{ color: BLANCO, fontSize: 14, fontWeight: 700, marginBottom: 16, fontFamily: SANS }}>{lang === "es" ? "Enlaces" : "Links"}</h4>
            {NAV_KEYS.map((k) => (
              <button key={k} onClick={() => goToSection(k, lang)} style={{
                display: "block", background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.6)",
                fontSize: 13, fontFamily: SANS, marginBottom: 8, padding: 0,
              }}>{t.nav[k]}</button>
            ))}
            <a href={`/credits?lang=${lang}`} onClick={(e) => { e.preventDefault(); navigate(`/credits?lang=${lang}`); }} style={{ display: "block", color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: SANS, textDecoration: "none" }}>{t.credits.link}</a>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, textAlign: "center" }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, fontFamily: SANS }}>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}

const inputStyle = { width: "100%", padding: "10px 14px", border: "1px solid #ddd", borderRadius: 6, fontSize: 14, fontFamily: SANS, boxSizing: "border-box", background: BLANCO };
const labelStyle = { fontSize: 12, color: "#555", fontFamily: SANS, fontWeight: 600, display: "block", marginBottom: 6 };

export function ContactModal({ t, lang, open, onClose, preset }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  if (!open) return null;
  const c = t.contact;
  const interestIndex = preset?.interestIndex ?? 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const senderEmail = data.get("email");
    if (senderEmail) data.append("_cc", senderEmail);
    setSending(true);
    setSendError(false);
    try {
      const response = await fetch("https://formspree.io/f/xaqrkvnz", { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (response.ok) {
        setSent(true);
        form.reset();
        setTimeout(() => { onClose(); setSent(false); }, 3000);
      } else setSendError(true);
    } catch (err) {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div className="modal-pad" style={{ background: BLANCO, borderRadius: 16, padding: 44, maxWidth: 540, width: "100%", maxHeight: "92vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, gap: 12 }}>
          <div>
            <h3 style={{ fontSize: 24, fontWeight: 700, color: AZUL, marginBottom: 4 }}>{preset?.title || c.title}</h3>
            <p style={{ color: "#888", fontSize: 14, fontFamily: SANS }}>{c.subtitle}</p>
          </div>
          <button onClick={onClose} aria-label="Close" style={{ background: "none", border: "none", cursor: "pointer", fontSize: 26, color: "#aaa", lineHeight: 1 }}>×</button>
        </div>
        {sent ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: VERDE, fontSize: 18, fontWeight: 600 }}>✓ {c.thanks}</div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <input type="hidden" name="_subject" value={`Nueva consulta - Australis Connections (${lang})${preset?.project ? " - " + preset.project : ""}`} />
            {preset?.project && <input type="hidden" name="project" value={preset.project} />}
            <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
            <div className="form-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label style={labelStyle}>{c.name} *</label><input required name="firstName" style={inputStyle} /></div>
              <div><label style={labelStyle}>{c.lastname} *</label><input required name="lastName" style={inputStyle} /></div>
            </div>
            <div><label style={labelStyle}>{c.email} *</label><input required name="email" type="email" style={inputStyle} /></div>
            <div><label style={labelStyle}>{c.institution} *</label><input required name="institution" style={inputStyle} /></div>
            <div>
              <label style={labelStyle}>{c.interest} *</label>
              <select required name="interest" defaultValue={c.interests[interestIndex]} style={inputStyle}>
                {c.interests.map((opt, i) => <option key={i}>{opt}</option>)}
              </select>
            </div>
            <div><label style={labelStyle}>{c.message} *</label><textarea required rows={4} name="message" style={{ ...inputStyle, resize: "vertical" }} /></div>
            <p style={{ fontSize: 12, color: "#999", fontFamily: SANS, margin: 0 }}>{c.requiredNote} {c.privacy}</p>
            {sendError && <div style={{ background: "#FCEBEB", color: "#A32D2D", padding: "10px 14px", borderRadius: 6, fontSize: 13, fontFamily: SANS }}>{c.error}</div>}
            <button type="submit" disabled={sending} style={{
              background: TERRACOTA, color: BLANCO, border: "none", cursor: sending ? "default" : "pointer", padding: 14, fontSize: 15,
              fontFamily: SANS, fontWeight: 700, borderRadius: 6, marginTop: 8, opacity: sending ? 0.7 : 1,
            }}>{sending ? c.sending : c.send}</button>
          </form>
        )}
      </div>
    </div>
  );
}

export function Photo({ src, alt, credit, style, imgStyle, className }) {
  return (
    <figure className={className} style={{ position: "relative", overflow: "hidden", margin: 0, ...style }}>
      <img src={src} alt={alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", ...imgStyle }} />
      {credit && (
        <figcaption style={{ position: "absolute", right: 6, bottom: 4, fontSize: 9, color: "rgba(255,255,255,0.75)", fontFamily: SANS, textShadow: "0 1px 2px rgba(0,0,0,0.8)", maxWidth: "90%", textAlign: "right" }}>
          {credit}
        </figcaption>
      )}
    </figure>
  );
}
