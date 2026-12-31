// Placeholder content. Swap in the client's real projects,
// reviews and photos once they are available.

export const photos = {
  solarInstall: "photo-1624397640148-949b1732bb0a",
  solarMetalRoof: "photo-1780445392628-d6f5b9e5609b",
  solarTileRoof: "photo-1780445392692-a26e723dcf89",
  solarRoofer: "photo-1660330589257-813305a4a383",
  solarSunset: "photo-1508514177221-188b1cf16e9d",
  solarWiring: "photo-1613665813446-82a78c468a1d",
  solarCloseup: "photo-1668097613572-40b7c11c8727",
  solarTeam: "photo-1763665814538-8ba04597286c",
  solarAerial: "photo-1497435334941-8c899ee9e8e9",
  solarField: "photo-1558449028-b53a39d100fc",
  solarFarmSky: "photo-1509391366360-2e959784a276",
  inverters: "photo-1780445392417-68b9dccc45f2",
  electrician: "photo-1621905251189-08b45d6a269e",
  controlRoom: "photo-1708807472445-d33589e6b090",
  camSky: "photo-1589935447067-5531094415d1",
  camPtz: "photo-1528312635006-8ea0bc49ec63",
  camWall: "photo-1643123182527-3bd30840e7ed",
  camDome: "photo-1549109926-58f039549485",
  camBullet: "photo-1585206031650-9e9a7c87dcfe",
  rack: "photo-1594915440248-1e419eba6611",
  rackGreen: "photo-1702478475268-aa8ef54c084e",
  fiber: "photo-1597733336794-12d05021d510",
  smartHome: "photo-1558002038-1055907df827",
  router: "photo-1606904825846-647eb07f5be2",
  houseDusk: "photo-1531971589569-0d9370cbe1e5",
  houseModern: "photo-1686164748261-33e13eef70b6",
  houseModern2: "photo-1686164748327-f659bf9cdba0",
};

export type Project = {
  title: string;
  place: string;
  kind: "Solar" | "CCTV" | "Networking";
  spec: string;
  photo: string;
  year: number;
  latest?: boolean;
};

export const projects: Project[] = [
  { title: "Nova City School cameras", place: "Basti, Wah Cantt", kind: "CCTV", spec: "Classrooms, corridors and gates · IP night-vision cameras · NVR with phone viewing", photo: photos.camDome, year: 2026, latest: true },
  { title: "10 kW hybrid home system", place: "New City, Wah Cantt", kind: "Solar", spec: "18 panels · 10 kW hybrid inverter · 10 kWh battery", photo: photos.solarMetalRoof, year: 2026 },
  { title: "Family home, 8 cameras", place: "Bahria Town, Rawalpindi", kind: "CCTV", spec: "4 MP colour night vision · NVR · phone viewing", photo: photos.houseModern, year: 2026 },
  { title: "Factory rooftop", place: "Hattar Industrial Estate", kind: "Solar", spec: "120 kW on-grid · 206 panels", photo: photos.solarAerial, year: 2025 },
  { title: "Office fibre and Wi‑Fi", place: "Blue Area, Islamabad", kind: "Networking", spec: "Fibre backbone · 14 access points · rack setup", photo: photos.rack, year: 2025 },
  { title: "Shops on GT Road", place: "Taxila", kind: "CCTV", spec: "22 cameras · central monitoring screen", photo: photos.controlRoom, year: 2025 },
  { title: "Farmhouse off-grid system", place: "Attock", kind: "Solar", spec: "15 kW off-grid · 20 kWh battery bank", photo: photos.solarField, year: 2025 },
  { title: "College gate security", place: "Hasan Abdal", kind: "CCTV", spec: "PTZ at the main gate · 30-day recording", photo: photos.camPtz, year: 2024 },
  { title: "Clinic network refit", place: "Saddar, Rawalpindi", kind: "Networking", spec: "Structured cabling · firewall · guest Wi‑Fi", photo: photos.rackGreen, year: 2024 },
  { title: "Bungalow 6 kW system", place: "DHA Phase 2, Islamabad", kind: "Solar", spec: "11 panels · hybrid inverter · net billing", photo: photos.solarTileRoof, year: 2024 },
  { title: "Warehouse perimeter", place: "Wah Cantt", kind: "CCTV", spec: "Bullet cameras · 120 m perimeter · alarm", photo: photos.camBullet, year: 2024 },
  { title: "Smart home package", place: "Gulberg Greens, Islamabad", kind: "Networking", spec: "Mesh Wi‑Fi · video door phone · smart locks", photo: photos.smartHome, year: 2023 },
];

// Silent clips of the client's own jobs, from their TikTok account.
// Each one needs public/videos/<file>.mp4 and a <file>.jpg poster.
export type WorkVideo = { file: string; title: string };
export const workVideos: WorkVideo[] = [
  { file: "school-rooftop-solar", title: "Rooftop solar at Nova City School" },
  { file: "inverter-install", title: "Fitting and wiring solar inverters" },
  { file: "school-cctv", title: "64 cameras for Nova City School" },
  { file: "night-vision-camera", title: "Wi‑Fi camera with colour night vision" },
];

export const testimonials = [
  {
    quote:
      "Our bill went from 48,000 to under 9,000 in the first summer. They handled the paperwork with IESCO too, we didn't have to run around.",
    name: "Ahmed R.",
    place: "New City, Wah Cantt",
    service: "10 kW hybrid solar",
  },
  {
    quote:
      "I check the cameras from Dubai every night. The picture at night is clearer than I expected, and they came back the same day when one cable got cut.",
    name: "Sana K.",
    place: "Bahria Town, Rawalpindi",
    service: "8-camera system",
  },
  {
    quote:
      "They did solar and the CCTV in one visit, so the cameras keep recording during loadshedding. One team, one invoice.",
    name: "Bilal M.",
    place: "Attock",
    service: "Solar + CCTV",
  },
];

export const faqs = [
  {
    q: "Net metering has ended. Is solar still worth it?",
    a: "Yes. Under the new net billing rules the grid pays less for the power you export, so the savings now come from using your own solar power directly. That is why we size most homes with a hybrid inverter and a battery: you use your sunshine during the day, store the surplus, and buy far less from the grid at night.",
  },
  {
    q: "How long does an installation take?",
    a: "A typical home system is installed in one to two days after the site survey. Larger commercial systems take one to three weeks. CCTV for a home is usually done in a single day.",
  },
  {
    q: "Will my cameras work during loadshedding?",
    a: "If you have solar with a battery, or a small UPS for the recorder, yes. We plan power for the recorder and cameras as part of every security job so recording never stops.",
  },
  {
    q: "Which brands do you install?",
    a: "Tier‑1 panels, well-known inverters and lithium batteries for solar, and trusted IP camera and networking brands for security. We recommend specific models after the survey based on your budget.",
  },
  {
    q: "What warranty do I get?",
    a: "Panels usually carry a 25-year performance warranty and inverters 5 to 10 years from the manufacturer. On top of that we give a workmanship warranty and free check-ups in the first year.",
  },
  {
    q: "Do you offer installments?",
    a: "We work with partner banks that offer solar financing. Ask us during the survey and we will help you with the application.",
  },
];

export const brands = {
  solar: ["Longi", "Jinko", "Canadian Solar", "Huawei", "Growatt", "Inverex", "Knox", "Pylontech"],
  security: ["Hikvision", "Dahua", "Uniview", "TP‑Link", "Ubiquiti", "MikroTik", "Ezviz", "Cisco"],
};

// Bilingual cards shown on the home page
export const urduCards = [
  { ur: "بجلی کا بل کم کریں", en: "Cut your electricity bill", body: "Hybrid solar sized to your home, so you use your own sunshine first." },
  { ur: "لوڈشیڈنگ سے نجات", en: "No more loadshedding worries", body: "Batteries keep fans, lights and Wi‑Fi running when the grid goes off." },
  { ur: "گھر کی حفاظت، ہر وقت", en: "Your home, watched day and night", body: "Colour night-vision cameras you can check from your phone anywhere." },
  { ur: "مفت سروے، صاف قیمت", en: "Free survey, honest price", body: "An engineer visits, plans the job and gives one written price." },
];
