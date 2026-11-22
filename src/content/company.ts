/**
 * Single source of truth for company information.
 * Edit contacts, offices, values, leadership and taglines here — every page reads from this file.
 */
import {
  Award,
  Handshake,
  HardHat,
  Leaf,
  ShieldCheck,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface Office {
  label: string;
  city: string;
  address: string;
  /** Google Maps search link (no API key needed). */
  mapUrl: string;
  /** Embeddable map URL for an <iframe>. */
  embedUrl: string;
}

export interface Phone {
  display: string;
  /** E.164 format for tel: links. */
  tel: string;
}

export interface CoreValue {
  name: string;
  icon: LucideIcon;
  /** One-liner for the home page. */
  short: string;
  /** Short paragraph for the About page. */
  description: string;
}

export interface Leader {
  name: string;
  title: string;
  bio: string;
  /** Path under /public. Leave out to show an initials card until a real photo is supplied. */
  photo?: string;
}

const mapLinks = (address: string) => ({
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  embedUrl: `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`,
});

const offices: Office[] = [
  {
    label: "Main Branch",
    city: "Abuja",
    address: "No. 9 Edo House, CBD, FCT Abuja, Nigeria",
  },
  {
    label: "Kano Branch",
    city: "Kano",
    address: "No. 8, Gwarzo Road, Behind FCE, Kano State, Nigeria",
  },
  {
    label: "Kaduna Branch",
    city: "Kaduna",
    address: "No. 1/7 Halliru Dan Toro, Malali, Kaduna State, Nigeria",
  },
].map((o) => ({ ...o, ...mapLinks(o.address) }));

export const company = {
  name: "Munasad Crestpoint Limited",
  shortName: "Munasad Crestpoint",
  monogram: "MC",
  rcNumber: "RC 9611395",
  tagline: "Connecting Markets. Delivering Value. Building Trust.",
  description:
    "A CAC-registered Nigerian company delivering quality goods, infrastructure and energy solutions across Nigeria and West Africa.",
  taglines: {
    trade:
      "Building Bridges of Trade • Delivering Excellence Across Borders • Creating Lasting Value",
    construction: "Building the Future • Engineering Excellence • Powering Progress",
  },
  email: "munasadcrestpointlimited@gmail.com",
  phones: [
    { display: "0803 682 8656", tel: "+2348036828656" },
    { display: "0810 079 6514", tel: "+2348100796514" },
    { display: "0809 191 6354", tel: "+2348091916354" },
  ] satisfies Phone[],
  /** Digits only, international format, used for wa.me links. */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348036828656",
  offices,
} as const;

export const aboutText = {
  intro:
    "Munasad Crestpoint Limited is a dynamic, forward-looking Nigerian enterprise registered with the Corporate Affairs Commission. It was established to be a reliable, ethical and efficient bridge between quality international products and the Nigerian and West African markets, and also delivers building construction, road construction, design & survey, mining support and solar energy solutions.",
  name: "The name reflects the founders' ambition to reach the “crest” — the highest point of excellence and reliability — while staying grounded in practical, results-oriented work.",
  vision:
    "To become Nigeria's leading and most trusted indigenous company in the importation, exportation and supply of quality goods, and in construction, infrastructure and energy — recognised for quality, safety, authenticity, reliable delivery and unwavering integrity.",
  mission:
    "To source, import, export and distribute high-quality products, and to deliver quality building and road construction, precise design and survey, efficient mining support and dependable solar solutions — creating exceptional value for customers and stakeholders through efficient operations, strong partnerships and continuous improvement.",
  ceoStatement:
    "When we established this company, our founding conviction was straightforward yet powerful: Nigeria's consumers and businesses deserve reliable access to quality products and infrastructure, delivered by a partner that operates with integrity, professionalism and a genuine commitment to long-term relationships.",
  ceoAttribution: "The Chief Executive Officer",
};

export const pillars = [
  {
    title: "Quality First / Technical Excellence",
    description:
      "Authentic products from vetted suppliers and construction work delivered to specification, inspected at every stage.",
  },
  {
    title: "Operational Reliability",
    description:
      "Dependable sourcing, logistics and project delivery — on schedule, on budget and fully documented.",
  },
  {
    title: "Ethical Partnership",
    description:
      "Transparent dealings and long-term relationships with customers, suppliers, communities and regulators.",
  },
];

export const coreValues: CoreValue[] = [
  {
    name: "Integrity",
    icon: ShieldCheck,
    short: "Honest, transparent dealings in every transaction.",
    description:
      "We do what we say. Our pricing, documentation and communication are transparent, and we honour our commitments to customers, suppliers and regulators.",
  },
  {
    name: "Excellence",
    icon: Award,
    short: "High standards in every product and project.",
    description:
      "From the goods we import to the structures we build, we hold ourselves to high standards of quality, workmanship and professionalism.",
  },
  {
    name: "Reliability",
    icon: Truck,
    short: "Consistent supply and on-time delivery.",
    description:
      "Customers plan around us. We maintain stock, manage logistics carefully and deliver projects on schedule so our partners can depend on us.",
  },
  {
    name: "Safety",
    icon: HardHat,
    short: "People and sites protected, always.",
    description:
      "Method statements, risk assessments, PPE and site inductions are standard on every job. No deadline is worth compromising the safety of people or communities.",
  },
  {
    name: "Customer Focus",
    icon: Users,
    short: "Solutions shaped around your needs.",
    description:
      "We listen first, then tailor product mixes, delivery schedules and project solutions to what each customer actually needs.",
  },
  {
    name: "Innovation, Adaptability & Sustainability",
    icon: Leaf,
    short: "Smarter methods, cleaner energy.",
    description:
      "Markets and requirements change, so we stay curious and adaptable — exploring new products, suppliers and better processes — while embracing environmentally responsible methods, from efficient construction practices to solar energy.",
  },
  {
    name: "Partnership",
    icon: Handshake,
    short: "Long-term relationships that create shared value.",
    description:
      "We grow with our customers, suppliers and communities, building relationships that last well beyond a single order or project.",
  },
];

export const leadership: Leader[] = [
  {
    name: "Alhaji Abubakar Mijinyawa",
    title: "Chairman",
    bio: "Abubakar Mijinyawa is an expert and strategic leader with a proven track record of driving growth and innovation. With a solid educational foundation in Production Management and Business Administration, he brings vast experience in minerals mining.\n\nEducation:\n• Diploma in Production Management — Kaduna State Polytechnic\n• Bachelor's Degree in Business Administration — University of Lagos",
    photo: "/images/leadership/abubakar-mijinyawa.jpg",
  },
  {
    name: "Hajiya Samira Abubakar",
    title: "Vice Chairman",
    bio: "Samira provides strategic guidance and governance oversight at the highest level of the company. She plays a key role in shaping policy direction, upholding ethical standards, and ensuring that the organisation's growth remains aligned with its core values of integrity, excellence and partnership. Her leadership supports the board in guiding Munasad Crestpoint's long-term vision.",
    // No photo in either company profile yet — save it as /images/leadership/samira-abubakar.jpg and restore this line:
    // photo: "/images/leadership/samira-abubakar.jpg",
  },
  {
    name: "Sadiq Hamisu Shariff",
    title: "Director",
    bio: "Sadiq Hamisu Shariff brings a wealth of entrepreneurial expertise and a proven track record of operational success. A graduate with a B.Sc. in Business Administration, he combines academic grounding with years of hands-on experience to steer the company's strategic growth.\n\nA specialist in market strategy and local business development, his deep understanding of the Nigerian commercial landscape keeps the company competitive and agile, and he has been instrumental in building its reputation as a reliable player in the domestic market.\n\nExperience:\n• Procurement — strategic sourcing of goods and services for quality and cost-effectiveness\n• Mining & minerals — extraction and trade of mineral resources\n• Importation & trade — managing large-scale importation businesses and logistics chains",
    photo: "/images/leadership/sadiq-hamisu-shariff.jpg",
  },
  {
    name: "Nassir Mamman Nassir",
    title: "Director",
    bio: "Nassir Mamman Nassir holds a B.Sc. in Business Administration. He contributes to the strategic direction, operational oversight and overall growth of the company — supporting the delivery of reliable, high-quality products (beverages, confectionery, fashion accessories and general merchandise) to retailers, wholesalers and institutional buyers across Nigeria and the wider region, and the effective management of construction, infrastructure and energy projects.",
    photo: "/images/leadership/nassir-mamman-nassir.jpg",
  },
  {
    name: "Sadiq Mamman Nassir",
    title: "Director",
    bio: "Sadiq Mamman Nassir brings expertise in Information Technology. He oversees the technology and digital systems that support efficient operations — inventory management, project planning and documentation, logistics coordination, customer service and communication across the company — strengthening its ability to maintain reliable processes and deliver consistent value.",
    photo: "/images/leadership/sadiq-mamman-nassir.jpg",
  },
  {
    name: "Kabir Mamman Nassir",
    title: "Director",
    bio: "Kabir Mamman Nassir has a background in Business Administration. He focuses on commercial strategy, business development and market expansion — strengthening relationships with retailers, wholesalers, institutional buyers and project clients, identifying new distribution and project opportunities, and growing the company's presence across Nigeria and the wider West African region. His role centres on driving sales performance, negotiating strategic partnerships and ensuring the company's products and services reach the right markets efficiently and profitably.",
    photo: "/images/leadership/kabir-mamman-nassir.jpg",
  },
];

/**
 * Stats on the home page — every figure is taken from the company profiles. Edit values here.
 */
export const stats = [
  { value: 3, suffix: "", label: "Offices — Abuja, Kano, Kaduna" },
  { value: 7, suffix: "", label: "Divisions across Trade & Build" },
  { value: 6, suffix: "", label: "Board members & directors" },
  { value: 9, suffix: "+", label: "Agro commodities for export" },
];

export const trustPoints = [
  `CAC Registered (${company.rcNumber})`,
  "Offices in Abuja, Kano & Kaduna",
  "Tax Compliant",
  "Serving Nigeria & West Africa",
];

export const compliancePoints = [
  {
    title: "Product authenticity & documentation",
    description:
      "Goods are sourced from vetted suppliers with full commercial, origin and customs documentation.",
  },
  {
    title: "Systematic quality control",
    description:
      "Supplier vetting and inspection of goods on arrival; materials inspected, workmanship supervised and works checked against specifications before handover.",
  },
  {
    title: "Health & safety on every site",
    description: "Method statements, risk assessments, PPE and site inductions for every project.",
  },
  {
    title: "Regulatory compliance",
    description:
      "Compliance with Nigerian customs, building codes, environmental, mining and energy regulations.",
  },
];

export const certificates = [
  {
    name: "CAC Certificate of Incorporation",
    image: "/images/certificates/cac-certificate.jpg",
  },
  {
    name: "Tax Clearance Certificate (NRS)",
    image: "/images/certificates/firs-tax-clearance.jpg",
  },
];

/** Page-level photography. Placeholders until the client supplies real photos (see IMAGES_NEEDED.md). */
export const siteImages = {
  homeHero: {
    src: "/images/home/hero.jpg",
    alt: "Munasad Crestpoint trade and construction operations",
  },
  aboutHero: { src: "/images/about/hero.jpg", alt: "The Munasad Crestpoint team at work" },
  aboutStory: {
    src: "/images/about/story.jpg",
    alt: "Goods being received and inspected at our warehouse",
  },
  projectsHero: { src: "/images/projects/hero.jpg", alt: "A completed Munasad Crestpoint project" },
  contactHero: { src: "/images/contact/hero.jpg", alt: "Munasad Crestpoint head office in Abuja" },
} as const;

/** Builds a wa.me link with an optional pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${company.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
