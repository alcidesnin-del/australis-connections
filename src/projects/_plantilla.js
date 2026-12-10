// =====================================================================
// PLANTILLA DE PROYECTO — copia este archivo, cámbiale el nombre y completa.
// Todo lo que está entre comillas se puede editar. Cada texto va en inglés (en) y español (es).
// Si una sección no aplica, deja la lista vacía: [] y no se mostrará.
// =====================================================================

const nuevoProyecto = {
  slug: "nombre-del-proyecto",     // dirección web: /projects/nombre-del-proyecto (minúsculas, sin tildes, con guiones)
  published: false,                // cambiar a true cuando esté listo para publicarse
  icon: "leaf",                    // fox, telescope, volcano, wave, leaf, compass, mountain, star
  heroImage: "/projects/nombre-del-proyecto/portada.jpg",
  cardImage: "/projects/nombre-del-proyecto/portada.jpg",
  gallery: [
    // "/projects/nombre-del-proyecto/foto1.jpg",
  ],
  credits: {
    // "/projects/nombre-del-proyecto/portada.jpg": "Descripción. Autor, licencia",
  },

  en: {
    title: "",
    scientificName: "",            // opcional
    status: "",                    // ej. "Active collaboration"
    tagline: "",
    region: "",
    duration: "",
    facts: [
      { label: "Duration", value: "" },
      { label: "Where", value: "" },
      { label: "Group size", value: "" },
      { label: "Starts and ends", value: "" },
      { label: "Ideal for", value: "" },
      { label: "Price", value: "On request, by group size" },
    ],
    aboutTitle: "The research",
    about: [""],
    hostsTitle: "Where the program takes place",
    hosts: [{ name: "", desc: "" }],
    itineraryTitle: "Itinerary",
    itinerary: [{ day: "Day 1", title: "", text: "" }],
    includedTitle: "Included",
    included: [""],
    optionalTitle: "Optional",
    optional: [],
    notIncludedTitle: "Not included",
    notIncluded: ["International flights", "Travel insurance", "Personal expenses"],
    note: "",
    galleryTitle: "",
    cta: "Request this program",
    ctaText: "Tell us about your group and dates, and we will send you a detailed quote.",
  },

  es: {
    title: "",
    scientificName: "",
    status: "",
    tagline: "",
    region: "",
    duration: "",
    facts: [
      { label: "Duración", value: "" },
      { label: "Dónde", value: "" },
      { label: "Tamaño del grupo", value: "" },
      { label: "Inicio y término", value: "" },
      { label: "Ideal para", value: "" },
      { label: "Precio", value: "A consultar, según tamaño del grupo" },
    ],
    aboutTitle: "La investigación",
    about: [""],
    hostsTitle: "Dónde se realiza",
    hosts: [{ name: "", desc: "" }],
    itineraryTitle: "Itinerario",
    itinerary: [{ day: "Día 1", title: "", text: "" }],
    includedTitle: "Incluye",
    included: [""],
    optionalTitle: "Opcional",
    optional: [],
    notIncludedTitle: "No incluye",
    notIncluded: ["Vuelos internacionales", "Seguro de viaje", "Gastos personales"],
    note: "",
    galleryTitle: "",
    cta: "Solicitar este programa",
    ctaText: "Cuéntanos sobre tu grupo y tus fechas, y te enviamos una cotización detallada.",
  },
};

export default nuevoProyecto;
