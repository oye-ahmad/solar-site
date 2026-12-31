// ─────────────────────────────────────────────────────────────
// All business details live here. Replace the placeholders with
// the client's real information and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Skyhawk Vision",
  fullName: "The Skyhawk Vision",
  tagline: "IT & Solar Solutions Provider",
  description:
    "Solar systems, CCTV cameras, electric fencing, networking and PABX for homes, shops, farms and offices. Designed, installed and looked after by one team.",
  city: "Jhang Bahtar",
  serviceAreas: ["Jhang Bahtar", "Attock", "Fateh Jang", "Wah Cantt", "Taxila", "Rawalpindi", "Islamabad"],
  address:
    "Office #04, Opposite Bahtar Police Station & Allied Bank, Near Sadaqat Autos & Spare Parts, Main Bahtar Road, Jhang Bahtar",
  phone: "0318 5197996",
  phoneHref: "tel:+923185197996",
  phone2: "0301 9037301",
  phone2Href: "tel:+923019037301",
  // WhatsApp number in international format, digits only
  whatsapp: "923019037301",
  email: "theskyhawk814@gmail.com",
  hours: "Mon to Sat, 9:00 am to 7:00 pm",
  founded: 2016,
  founder: "Nouman Ahmed",
  founderRole: "CEO & Sales Manager",
  services: ["CCTV cameras", "Solar solutions", "Electric fencing", "Networking & IT products", "PABX & automation"],
  mapEmbed:
    "https://www.google.com/maps?q=Bahtar%20Police%20Station%2C%20Jhang%20Bahtar&output=embed",
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    tiktok: "https://www.tiktok.com/@theskyhawkvision",
  },
  stats: {
    solarKw: 4800,
    cameras: 9200,
    projects: 4000,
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
  { href: "/security", label: "CCTV, Fencing & IT" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export function waLink(message = "Assalam o Alaikum, I'd like a quote.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const img = (id: string, w = 1600, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;
