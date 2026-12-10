// Saari items S.R.T. Company profile PDF se li gayi hain.
// Images: ab har CATEGORY ki ek hi image hai (us me us category ke bahut saare items dikhte hain).
//   client/public/images/categories/<category-id>.webp      (1344x756, banner / detail page)
//   client/public/images/categories/<category-id>-sm.webp   (640x360, cards / sidebar thumbnails)
//   client/public/images/og/<category-id>.jpg               (1200x630, WhatsApp/Google share preview)
// Individual product ki alag image nahi rakhi jaati: item sirf naam + slug hai.

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const make = (catId, entries) =>
  entries.map((e) => {
    const n = typeof e === "string" ? e : e.name;
    return {
      id: `${catId}-${slug(n)}`,
      slug: slug(n),
      name: n,
    };
  });

export const categories = [
  {
    id: "switchgear",
    image: "/images/categories/switchgear.webp",
    thumb: "/images/categories/switchgear-sm.webp",
    og: "/images/og/switchgear.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Switchgear",
    tagline:
      "Breakers, isolators, starters and protection gear for solar and wind project sites",
    items: make("switchgear", [
      "MCB (Miniature Circuit Breakers)",
      "RCCB (Residual Current Circuit Breakers)",
      "Isolator Switches",
      "MCCB (Moulded Case Circuit Breakers)",
      "ACB (Air Circuit Breakers)",
      "VCB (Vacuum Circuit Breakers)",
      "HT Switchgear",
      "MPCB (Motor Protection Circuit Breakers)",
      "Motor Starters",
      "Changeover Switches",
      "SFU (Switch Fuse Units)",
      "Surge Protection Devices (SPD)",
      "Relays",
    ]),
  },
  {
    id: "wires-cables",
    image: "/images/categories/wires-cables.webp",
    thumb: "/images/categories/wires-cables-sm.webp",
    og: "/images/og/wires-cables.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Wires & Cables",
    tagline: "Power, control and flexible cables from leading makes for solar and wind plants",
    brands: [
      "Polycab",
      "KEI",
      "Finolex Cable Ltd.",
      "RR Cables",
      "Kalinga",
      "National Wires & Cables",
      "RPG",
      "Uniflex Cables Ltd.",
      "Talbro",
    ],
    items: make("wires-cables", [
      "Flexible Wires",
      "Power Cables",
      "Control Cables",
      "Armoured Cables",
      "Shielded / Instrumentation Cables",
      "Coaxial Cables",
      "Data Cables",
    ]),
  },
  {
    id: "measuring-testing",
    image: "/images/categories/measuring-testing.webp",
    thumb: "/images/categories/measuring-testing-sm.webp",
    og: "/images/og/measuring-testing.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Measuring & Testing Instruments",
    tagline: "Calibration-ready meters and gauges for commissioning and maintenance of renewable energy sites",
    items: make("measuring-testing", [
      "Multimeter",
      "Digital Multimeter",
      "Digital Density Meter",
      "Vernier Caliper",
      "Steel Scale",
      "Dial Gauge",
      "Pressure Gauge",
      "Micrometer",
      "Ammeter",
      "Voltmeter",
      "Clamp Meter",
      "Insulation Tester",
      "Sound Level Meter",
      "Tachometer",
      "Phase Sequence Meter",
      "Data Logger",
    ]),
  },
  {
    id: "tools-tackles",
    image: "/images/categories/tools-tackles.webp",
    thumb: "/images/categories/tools-tackles-sm.webp",
    og: "/images/og/tools-tackles.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Tools & Tackles",
    tagline:
      "Crimping, torque, lifting and hand tools for solar and wind installation crews",
    items: make("tools-tackles", [
      "MC4 Crimping Tool",
      "MC4 Spanner / Wrench",
      "Heavy-Duty Hydraulic Cable Crimper",
      "Solar Wire Stripper",
      "Cable Cutter",
      "Torque Wrench (Calibrated)",
      "Box Spanner Set",
      "Ring Spanner Set",
      "Ratchet Wrench",
      "Heavy Socket Set",
      "Allen Key Set (Heavy Duty)",
      "Insulated Screwdriver Set (1000V Rated)",
      "Insulated Combination Pliers",
      "Insulated Nose Pliers",
      "Cordless Impact Drill / Driver",
      "Angle Grinder (4-inch / 7-inch)",
      "Heat Gun",
      "Chain Pulley Block (2-5 Ton)",
      "Webbing Slings",
      "D-Shackles",
      "Full Body Safety Harness (Double Lanyard)",
      "Electrical Insulated Hand Gloves (11kV / 33kV)",
      "Heavy-Duty Tool Bag",
      "Waterproof Tool Box",
      "Spirit Level",
      "Measuring Tape (30m Fiberglass)",
    ]),
  },
  {
    id: "safety-products",
    image: "/images/categories/safety-products.webp",
    thumb: "/images/categories/safety-products-sm.webp",
    og: "/images/og/safety-products.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Safety Products",
    tagline: "PPE and site safety equipment for solar farms and wind project sites",
    items: make("safety-products", [
      "Protective Clothing (Long Sleeves)",
      "Safety Helmet / Hard Hat",
      "Safety Goggles",
      "Safety Gloves",
      "Hearing Protectors",
      "Safety Footwear",
      "Face Shield",
      "Safety Glasses",
      "Insulation Equipment",
      "Gas Detection Devices",
      "Non-Conduction Rods",
      "Safety Signs",
      "Respirators",
      "Fire Extinguishers",
    ]),
  },
  {
    id: "earthing-materials",
    image: "/images/categories/earthing-materials.webp",
    thumb: "/images/categories/earthing-materials-sm.webp",
    og: "/images/og/earthing-materials.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Earthing Materials",
    tagline: "Complete earthing and bonding materials for solar plants, wind turbines and substations",
    items: make("earthing-materials", [
      "Earth Strips / Bars (GI / Aluminium / Copper)",
      "Solid Earth Plate (GI / Aluminium / Copper)",
      "Solid Copper Lattice Mats",
      "Earth Electrodes",
      "Bus Bars",
      "Glands",
      "Flexible Copper Braid Bonds",
      "GI Pipe",
      "GI Earth Wire",
      "GI Earth Plate",
      "Insulators",
      "Isolators",
    ]),
  },
  {
    id: "lugs",
    image: "/images/categories/lugs.webp",
    thumb: "/images/categories/lugs-sm.webp",
    og: "/images/og/lugs.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Copper / Aluminium Lugs",
    tagline: "Cable termination lugs for power and renewable energy installations",
    items: make("lugs", ["Copper Lugs", "Aluminium Lugs"]),
  },
  {
    id: "lighting",
    image: "/images/categories/lighting.webp",
    thumb: "/images/categories/lighting-sm.webp",
    og: "/images/og/lighting.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Lighting",
    tagline:
      "LED and hazardous-area lighting for solar plants, wind sites and substations",
    items: make("lighting", [
      "LED High Bay Lights",
      "LED Low Bay Lights",
      "LED Flood Lights",
      "LED Street Lights",
      "Flameproof & Hazardous Area Lights",
      "LED Panel Lights",
      "LED Downlights",
      "LED Batten Lights",
      "LED Industrial Fittings",
      "Bulkhead Lights",
      "Canopy Lights",
      "Emergency Lights",
    ]),
  },
  {
    id: "hardware",
    image: "/images/categories/hardware.webp",
    thumb: "/images/categories/hardware-sm.webp",
    og: "/images/og/hardware.jpg", // social share preview (WhatsApp/Facebook), 1200x630
    name: "Hardware",
    tagline:
      "Plumbing, machinery, carpentry and electrical hardware for renewable energy project sites",
    items: make("hardware", [
      "PVC Pipes",
      "Taps",
      "Paints",
      "Hand Pump",
      "Nuts",
      "Bolts",
      "Washers",
      "Locks",
      "Bulbs",
      "Lights",
      "Drums",
      "Rope",
      "Thread",
      "Screws",
      "Hammer",
      "Hanger",
      "Bearings",
      "Seals",
      "Adhesives",
      "Tapes",
    ]),
  },
];

// Product detail page ka URL: /products/<category-id>/<item-slug>
export const productPath = (categoryId, item) =>
  `/products/${categoryId}/${item.slug}`;

export const findProduct = (categoryId, itemSlug) => {
  const category = categories.find((c) => c.id === categoryId);
  const item = category?.items.find((i) => i.slug === itemSlug);
  return category && item ? { category, item } : null;
};
