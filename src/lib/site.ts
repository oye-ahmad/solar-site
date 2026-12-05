// ─────────────────────────────────────────────────────────────
// All business details live here. Replace the placeholders with
// the client's real information and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Suncrest",
  fullName: "Suncrest Energy & Security",
  tagline: "Solar power by day. Security by night.",
  description:
    "Solar systems, CCTV and networking for homes, shops and offices. Designed, installed and looked after by one team.",
  city: "Wah Cantt",
  serviceAreas: ["Wah Cantt", "Islamabad", "Rawalpindi", "Attock", "Taxila", "Hasan Abdal"],
  address: "New City, Wah Cantt",
  phone: "+92 301 9037301",
  phoneHref: "tel:+923019037301",
  // WhatsApp number in international format, digits only
  whatsapp: "923019037301",
  email: "info@suncrest.pk",
  hours: "Mon to Sat, 9:00 am to 7:00 pm",
  founded: 2016,
  founder: "Nouman",
  mapEmbed:
    "https://www.google.com/maps?q=New%20City%20Wah%20Cantt&output=embed",
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
  },
  stats: {
    solarKw: 4800,
    cameras: 9200,
    projects: 1350,
  },
};

// Rough numbers used by the solar calculator. Update with the
// client's current prices before going live.
export const solarPricing = {
  tariffPerUnit: 62, // PKR per kWh, typical residential slab
  unitsPerKwPerDay: 4.1, // average generation around Islamabad and Attock
  panelWatts: 585,
  panelAreaSqft: 28,
  costPerKw: {
    ongrid: 95000,
    hybrid: 118000,
    offgrid: 135000,
  },
  batteryCost: 380000, // ~5 kWh lithium pack
};

// Shown in the footer credit
export const developer = {
  name: "Ahmad",
  phone: "0315 5415447",
  phoneHref: "tel:+923155415447",
  github: "https://github.com/oye-ahmad",
};

export const nav = [
  { href: "/solar", label: "Solar" },
  { href: "/security", label: "CCTV & Networking" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export function waLink(message = "Assalam o Alaikum, I'd like a quote.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const img = (id: string, w = 1600, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;
