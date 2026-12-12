// Company content: edit here
export const company = {
  name: "S.R.T. Company",
  shortName: "S.R.T.",
  legalName: "S.R.T. Company",
  url: "https://srtcompany.in", // sitemap, canonical aur Open Graph links isi se bante hain
  ogImage: "/images/og/og-default.jpg", // social share preview (1200x630)
  tagline: "Solar, Wind & Renewable Energy Supply Partner",
  description:
    "S.R.T. Company is a PAN-India supply and procurement partner for Solar, Wind and Renewable Energy projects. We source and supply switchgear, cables, tools and tackles, instruments, lighting, safety products, earthing materials and hardware to renewable energy project sites across India.",
  address: "101, GF, Rani Jhansi Road, Model Basti, New Delhi-110005",
  phone: "+91 9311764338",
  // WhatsApp number: include the country code, with no "+" or spaces. Currently the same as the company phone.
  whatsapp: "919311764338",
  // emails[0] = main enquiry/RFQ address: "Request Quote" buttons ka draft isi par khulta hai.
  emails: ["inquiries@srtcompany.in"],
  // About section me "States supplied" ka number. Sahi (asli) number yahan daalein.
  statesServed: 20,
};

// Contact section me dikhne wale contact persons (naam + phone).
// Naya person add karne ke liye bas ek line aur jodein.
export const contacts = [
  {
    name: "Ms. Kavita Mahapatra",
    phone: "+91 9311764338",
    email: "sales1@srtcompany.in",
  },
  {
    name: "Ms. Priyanka Tatawath",
    phone: "+91 9818872619",
    email: "sales2@srtcompany.in",
  },
];

// Website par dikhne wali saari email addresses (naam ke saath). Footer, Contact aur Credentials page yahi list use karte hain.
export const emailList = [
  { email: company.emails[0], label: "Quotations & enquiries" },
  ...contacts.filter((c) => c.email).map((c) => ({ email: c.email, label: c.name })),
];

export const team = [
  {
    name: "Mr. Sukhmeet",
    role: "Director / Company Head",
    photo: "/images/team/sukhmeet.jpg", // file: client/public/images/team/sukhmeet.jpg
  },
  {
    name: "Ms. Kavita Mahapatra",
    role: "Sourcing Department",
    phone: "+91 9311764338",
    email: "sales1@srtcompany.in",
    photo: "/images/team/kavita.jpg", // file: client/public/images/team/kavita.jpg
  },
  {
    name: "Ms. Priyanka Tatawath",
    role: "Sourcing Department",
    phone: "+91 9818872619",
    email: "sales2@srtcompany.in",
    photo: "/images/team/priyanka.jpg", // file: client/public/images/team/priyanka.jpg
  },
  {
    name: "Ms. Supriya Prajapati",
    role: "Purchase Department",
    phone: "+91 9315799710",
    photo: "/images/team/supriya.jpg", // file: client/public/images/team/supriya.jpg
  },
  {
    name: "Ms. Anil Kumar",
    role: "Purchase Department",
    phone: "+91 9818349759",
    photo: "/images/team/anil.jpg", // file: client/public/images/team/anil.jpg
  },
];

// Client list: ONLY the clients below are shown anywhere on the site (marquee, stats counts).
// `logo` is set only where a verified file exists in client/public/images/clients/.
// Clients without `logo` are rendered as a clean text badge by ClientsMarquee (no broken images).
// Ab sabhi clients ke logo lage hain (client/public/images/clients/).
// To add a logo later: drop the file in /public/images/clients/ and add a `logo` line here.
export const clientLogos = [
  { name: "Aditya Birla", logo: "/images/clients/aditya-birla.png" },
  { name: "Amplus Solar", logo: "/images/clients/amplus-solar.webp" },
  { name: "Avaada", logo: "/images/clients/avaada.webp" },
  {
    name: "CG Power & Industrial Solutions (CG Global)",
    logo: "/images/clients/crompton-greaves.png",
  },
  { name: "Detect Technologies", logo: "/images/clients/detect-technologies.webp" },
  { name: "Engie", logo: "/images/clients/engie.png" },
  { name: "Gentari", logo: "/images/clients/gentari.png" },
  { name: "Hero Future", logo: "/images/clients/hero-future.webp" },
  { name: "Hyosung T&D India Ltd.", logo: "/images/clients/hyosung-td-india.webp" },
  { name: "Innomotics India Private Limited", logo: "/images/clients/innomotics.webp" },
  { name: "Juniper Green Energy", logo: "/images/clients/juniper-green-energy.webp" },
  { name: "Jyoti Solar", logo: "/images/clients/jyoti-solar.webp" },
  { name: "Kalpataru", logo: "/images/clients/kalpa-taru.png" },
  { name: "Kirloskar Ferrous", logo: "/images/clients/kirloskar-ferrous.webp" },
  { name: "Mahindra", logo: "/images/clients/mahindra.png" },
  { name: "Onward Solar", logo: "/images/clients/onward-solar.webp" },
  { name: "Schneider Electric", logo: "/images/clients/schneider-electric.png" },
  { name: "Sekura Energy", logo: "/images/clients/sekura.png" },
  { name: "Siemens Limited", logo: "/images/clients/siemens.png" },
  { name: "SolarWorld", logo: "/images/clients/solarworld.png" },
  { name: "Sun Pharmaceutical Industries Ltd", logo: "/images/clients/sun-pharma.webp" },
  { name: "VSL Renewables", logo: "/images/clients/vsl-renewables.webp" },
  { name: "ABB", logo: "/images/clients/abb.webp" },
  { name: "GE Power", logo: "/images/clients/ge-power.webp" },
  { name: "BHEL", logo: "/images/clients/bhel.png" },
  { name: "Areva", logo: "/images/clients/areva.webp" },
  { name: "Alstom", logo: "/images/clients/alstom.webp" },
];

// Plain list of client names (used for counts such as "Trusted clients")
export const clients = clientLogos.map((c) => c.name);

// Search engine / social share text. Keep titles around 60 characters and descriptions around 155.
export const seo = {
  home: {
    title: "S.R.T. Company | Solar, Wind & Renewable Energy Supply Partner",
    description:
      "New Delhi-based PAN-India supply and procurement partner for Solar, Wind and Renewable Energy projects: switchgear, cables, tools and tackles, instruments, lighting, safety and earthing materials for renewable energy sites.",
  },
  products: {
    title: "Electrical, Cable, Safety & Earthing Products | S.R.T. Company",
  },
};

// ===== CREDENTIALS =====
// Only list details that are accurate and documented.
// facts: small label/value cards. certificates: name, issuer, cover image and page images.
export const credentials = {
  facts: [
    { label: "GST Number", value: "07AAEPT6321M1ZD" },
    { label: "Legal Name", value: "SUKHMEET SINGH TALWAR" },
  ],

  certificates: [
    {
      name: "GST Registration Certificate",
      issuer: "Government of India, GST Department",
      image: "/images/certificates/gst-certificate-1.jpg",
      pages: [
        "/images/certificates/gst-certificate-1.jpg",
        "/images/certificates/gst-certificate-2.jpg",
        "/images/certificates/gst-certificate-3.jpg",
      ],
    },
  ],

};
