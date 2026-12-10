export const AZUL = "#0D2B45";
export const TERRACOTA = "#C8774F";
export const VERDE = "#2D6A4F";
export const CREMA = "#F7F5F0";
export const BLANCO = "#FFFFFF";
export const SANS = "'Arial', sans-serif";

export const globalStyles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  img { max-width: 100%; }
  .card-hover { transition: transform 0.25s ease, box-shadow 0.25s ease; }
  .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(0,0,0,0.12) !important; }
  .img-zoom img { transition: transform 0.6s ease; }
  .img-zoom:hover img { transform: scale(1.04); }
  .burger { display: none !important; }
  @media (max-width: 900px) {
    .nav-links { display: none !important; }
    .burger { display: flex !important; }
  }
  @media (max-width: 768px) {
    .grid-2 { grid-template-columns: 1fr !important; gap: 40px !important; }
    .grid-3 { grid-template-columns: 1fr !important; }
    .grid-4 { grid-template-columns: 1fr 1fr !important; }
    .grid-2-partners { grid-template-columns: 1fr !important; }
    .grid-footer { grid-template-columns: 1fr !important; gap: 32px !important; }
    .facts-grid { grid-template-columns: 1fr 1fr !important; }
    .gallery-grid { grid-template-columns: 1fr 1fr !important; }
    .section-pad { padding: 64px 18px !important; }
    .form-2 { grid-template-columns: 1fr !important; }
    .modal-pad { padding: 28px 20px !important; }
  }
  @media (max-width: 1024px) and (min-width: 769px) {
    .grid-3 { grid-template-columns: 1fr 1fr !important; }
    .grid-4 { grid-template-columns: 1fr 1fr !important; }
    .grid-footer { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
  }
`;

export const tagStyle = { color: TERRACOTA, fontSize: 11, fontFamily: SANS, letterSpacing: 3, fontWeight: 700, marginBottom: 16 };
export const h2Style = { fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 700, color: AZUL, lineHeight: 1.2, marginBottom: 16 };
export const pStyle = { color: "#555", lineHeight: 1.8, fontFamily: SANS, fontSize: 15 };
