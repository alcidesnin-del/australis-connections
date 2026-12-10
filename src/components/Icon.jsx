const ICON_PATHS = {
  fox: (
    <>
      <path d="M4 8 L8 2 L9.5 8" />
      <path d="M20 8 L16 2 L14.5 8" />
      <path d="M4 8 C4 15 8 19 12 19 C16 19 20 15 20 8 C17 6.5 14 6 12 6 C10 6 7 6.5 4 8 Z" />
      <circle cx="9.3" cy="11.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="11.5" r="0.6" fill="currentColor" stroke="none" />
      <path d="M11 14 L13 14 L12 15.4 Z" fill="currentColor" stroke="none" />
    </>
  ),
  telescope: (
    <>
      <path d="M13.5 3 L15 6.4 L18.5 6.8 L16 9.1 L16.7 12.5 L13.5 10.7 L10.3 12.5 L11 9.1 L8.5 6.8 L12 6.4 Z" fill="currentColor" stroke="none" />
      <path d="M2 20 L8 11 L11 15 L14 9 L22 20 Z" />
    </>
  ),
  volcano: (
    <>
      <path d="M3 19 L8 9 L10 12 L13 6 L15 9 L13 12 L18 19 Z" />
      <circle cx="13" cy="3.4" r="1" />
    </>
  ),
  wave: (
    <>
      <path d="M2 9 C4 6 6 6 8 9 C10 12 12 12 14 9 C16 6 18 6 20 9 C21 10 22 10 22 10" />
      <path d="M2 15 C4 12 6 12 8 15 C10 18 12 18 14 15 C16 12 18 12 20 15" />
    </>
  ),
  leaf: (
    <>
      <path d="M4 20 C4 20 4 4 20 4 C20 4 20 20 4 20 Z" />
      <line x1="4" y1="20" x2="18" y2="6" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="5" r="1.5" />
      <line x1="12" y1="6.5" x2="7" y2="20" />
      <line x1="12" y1="6.5" x2="17" y2="20" />
      <line x1="9.2" y1="13" x2="14.8" y2="13" />
    </>
  ),
  cactus: (
    <>
      <path d="M12 21 L12 5 Q12 3 14 3 Q16 3 16 5 L16 9" />
      <path d="M12 13 Q8 13 8 10 L8 6" />
    </>
  ),
  star: (
    <path d="M12 3 L14.2 9.4 L21 9.9 L15.7 14.1 L17.6 21 L12 17 L6.4 21 L8.3 14.1 L3 9.9 L9.8 9.4 Z" />
  ),
  grapes: (
    <>
      <circle cx="9" cy="14" r="2" />
      <circle cx="13" cy="14" r="2" />
      <circle cx="11" cy="17.2" r="2" />
      <circle cx="9" cy="10" r="2" />
      <circle cx="13" cy="10" r="2" />
      <circle cx="11" cy="6.8" r="2" />
      <path d="M11 5 L11 2.5" />
      <path d="M11 2.5 Q13 1 15 2.5" />
    </>
  ),
  mountain: (
    <>
      <path d="M3 19 L9 8 L12 13 L15 6 L21 19 Z" />
      <path d="M7.5 11 L10.5 11" />
      <path d="M13.5 8.5 L16.5 8.5" />
    </>
  ),
  snowflake: (
    <>
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="4.5" y1="7.5" x2="19.5" y2="16.5" />
      <line x1="4.5" y1="16.5" x2="19.5" y2="7.5" />
      <line x1="12" y1="3" x2="10" y2="5.4" />
      <line x1="12" y1="3" x2="14" y2="5.4" />
      <line x1="12" y1="21" x2="10" y2="18.6" />
      <line x1="12" y1="21" x2="14" y2="18.6" />
    </>
  ),
  institution: (
    <>
      <path d="M3 9 L12 4 L21 9 Z" />
      <line x1="6" y1="11.5" x2="6" y2="17.5" />
      <line x1="12" y1="11.5" x2="12" y2="17.5" />
      <line x1="18" y1="11.5" x2="18" y2="17.5" />
      <line x1="3" y1="20" x2="21" y2="20" />
    </>
  ),
  microscope: (
    <>
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="21" x2="12" y2="17.5" />
      <line x1="7.5" y1="17.5" x2="16.5" y2="17.5" />
      <path d="M10.5 17.5 L10.5 11.5 Q10.5 9 13 9 L15 9" />
      <circle cx="15" cy="6.8" r="2.1" />
      <line x1="15" y1="8.9" x2="15" y2="10.6" />
    </>
  ),
};

export function Icon({ name, size = 24, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

