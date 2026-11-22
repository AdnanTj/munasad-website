/**
 * Division content. Stored in code (not the DB) so it is versioned and statically generated.
 * Only divisions with `enabled: true` appear in the nav, sitemap, forms and static params —
 * always go through `getEnabledDivisions()` / `getDivision()` rather than reading `divisions` directly.
 */

export type DivisionGroup = "trade" | "construction";

export interface Offering {
  title: string;
  description: string;
}

export interface Product {
  name: string;
  /** Manifest fields — shown as "ON REQUEST" when absent. */
  format?: string;
  origin?: string;
  /** Optional image path under /public. Cards fall back to a styled placeholder when absent. */
  image?: string;
}

/** Extra titled section, used where one page covers several service lines (e.g. Construction). */
export interface DivisionSection {
  title: string;
  description: string;
  items: string[];
}

/** One step of a division's process timeline. */
export interface ProcessStep {
  title: string;
  description: string;
}

export interface Division {
  slug: string;
  /** Manifest-style reference shown as a mono tag, e.g. "MC-IMP-001". */
  ref: string;
  /** Trade pages: the route label "ORIGIN: … → DEST: …". */
  route?: { origin: string; dest: string };
  /** Build pages: coordinates annotation beside the hero image. */
  coordinates?: string;
  /** Overrides the group's default process timeline. */
  process?: ProcessStep[];
  name: string;
  group: DivisionGroup;
  enabled: boolean;
  tagline: string;
  /** One-line description for cards and menus. */
  summary: string;
  heroImage: string;
  intro: string[];
  offerings: Offering[];
  products: Product[];
  /** Heading shown above the products gallery. */
  productsTitle?: string;
  sections?: DivisionSection[];
  whoWeServe: string[];
  seoDescription: string;
}

export const divisionGroups: Record<DivisionGroup, { label: string; tagline: string }> = {
  trade: {
    label: "Trade",
    tagline:
      "Building Bridges of Trade • Delivering Excellence Across Borders • Creating Lasting Value",
  },
  construction: {
    label: "Construction & Energy",
    tagline: "Building the Future • Engineering Excellence • Powering Progress",
  },
};

/** Default process timelines per group (Trade: dotted route; Build: numbered technical steps). */
export const defaultProcess: Record<DivisionGroup, ProcessStep[]> = {
  trade: [
    { title: "Source", description: "Vetted suppliers, negotiated terms, verified authenticity." },
    { title: "Ship", description: "Freight booked and insured, tracked door to port." },
    { title: "Clear", description: "Customs documentation, duty payment and clearance." },
    { title: "Store", description: "Received, inspected and held in our warehouses." },
    { title: "Deliver", description: "Scheduled delivery to your warehouse or shelf." },
  ],
  construction: [
    { title: "Survey", description: "Site investigation, topographic data and setting-out." },
    { title: "Design", description: "Coordinated drawings, specifications and method statements." },
    {
      title: "Build",
      description: "Supervised works with stage-by-stage quality and safety checks.",
    },
    { title: "Handover", description: "Testing, commissioning, documentation and after-care." },
  ],
};

export function getProcess(d: Division): ProcessStep[] {
  return d.process ?? defaultProcess[d.group];
}

const img = (slug: string, file: string) => `/images/divisions/${slug}/${file}`;

export const divisions: Division[] = [
  // ───────────────────────────── Trade ─────────────────────────────
  {
    slug: "import-export",
    ref: "MC-IMP-001",
    route: { origin: "Global", dest: "Nigeria" },
    name: "Import & Export",
    group: "trade",
    enabled: true,
    tagline: "Building Bridges of Trade",
    summary: "End-to-end importation and export of quality goods across borders.",
    heroImage: img("import-export", "hero.jpg"),
    intro: [
      "Importation is the cornerstone of our business. We manage the full chain — supplier due diligence, negotiation, order placement, freight and marine insurance, customs clearance, duty payment and inland delivery — so our customers receive authentic goods, fully documented, without the headaches.",
      "We also export Nigerian-origin and re-exported goods to regional and international buyers, handling export documentation and compliance from start to finish.",
    ],
    offerings: [
      {
        title: "Product Sourcing & Procurement",
        description:
          "Supplier due diligence, price negotiation and order placement with vetted manufacturers and distributors.",
      },
      {
        title: "Import Logistics & Clearing",
        description:
          "Freight booking, marine insurance, customs clearance, duty payment and inland delivery to your warehouse.",
      },
      {
        title: "Export Facilitation",
        description:
          "Export documentation, regulatory compliance and shipping for Nigerian-origin and re-exported goods.",
      },
      {
        title: "Market Intelligence & Product Advisory",
        description:
          "Guidance on product selection, pricing trends and demand in Nigerian and West African markets.",
      },
    ],
    productsTitle: "What we move",
    products: [
      { name: "Consumer goods", image: img("import-export", "consumer-goods.jpg") },
      { name: "Containerised freight", image: img("import-export", "containers.jpg") },
      { name: "Agricultural commodities", image: img("import-export", "commodities.jpg") },
      { name: "General merchandise", image: img("import-export", "merchandise.jpg") },
    ],
    whoWeServe: [
      "Wholesale distributors",
      "Retailers",
      "Institutional buyers",
      "International buyers",
    ],
    seoDescription:
      "Import and export services in Nigeria: product sourcing, freight, customs clearance, duty payment, inland delivery and export documentation.",
  },
  {
    slug: "wholesale-distribution",
    ref: "MC-WHL-002",
    route: { origin: "Warehouse", dest: "Your shelf" },
    name: "Wholesale & Distribution",
    group: "trade",
    enabled: true,
    tagline: "Supplying Quality, Delivering Reliability",
    summary: "Stocked inventory and flexible supply, from full containers to retail quantities.",
    heroImage: img("wholesale-distribution", "hero.jpg"),
    intro: [
      "We hold inventory so we can fulfil orders directly from stock. Supply is flexible — from full-container loads to smaller wholesale quantities — with scheduled deliveries for large accounts and smaller, frequent deliveries for retailers.",
      "For hotels, offices and schools we put together tailored product mixes, so one supplier covers everything from beverages to kitchenware.",
    ],
    offerings: [
      {
        title: "Fulfilment from Stock",
        description: "Inventory held locally for fast turnaround on popular lines.",
      },
      {
        title: "Flexible Order Sizes",
        description: "Full-container loads down to smaller wholesale quantities.",
      },
      {
        title: "Scheduled Deliveries",
        description: "Planned deliveries for large accounts and frequent top-ups for retailers.",
      },
      {
        title: "Tailored Supply Mixes",
        description: "Custom product bundles for hotels, offices and schools.",
      },
    ],
    productsTitle: "Products we supply",
    products: [
      {
        name: "Nescafé & cappuccino (sachets, jars, multipacks)",
        image: img("wholesale-distribution", "nescafe.jpg"),
      },
      { name: "Coffee mixes", image: img("wholesale-distribution", "coffee-mixes.jpg") },
      {
        name: "Tea — black, green & flavoured (e.g. Lipton)",
        image: img("wholesale-distribution", "tea.jpg"),
      },
      { name: "Instant milk powder", image: img("wholesale-distribution", "milk-powder.jpg") },
      {
        name: "Chocolates & confectionery",
        image: img("wholesale-distribution", "chocolates.jpg"),
      },
      { name: "Pasta", image: img("wholesale-distribution", "pasta.jpg") },
      {
        name: "Kitchenware — cookware sets, pots, utensils",
        image: img("wholesale-distribution", "kitchenware.jpg"),
      },
      { name: "Furniture", image: img("wholesale-distribution", "furniture.jpg") },
      { name: "Rugs & carpets", image: img("wholesale-distribution", "rugs.jpg") },
      {
        name: "General merchandise",
        image: img("wholesale-distribution", "general-merchandise.jpg"),
      },
    ],
    whoWeServe: [
      "Supermarkets & retailers",
      "Hotels & restaurants",
      "Offices & corporate canteens",
      "Schools & institutions",
      "Sub-distributors",
    ],
    seoDescription:
      "Wholesale and distribution in Nigeria: Nescafé, tea, milk powder, confectionery, pasta, kitchenware, furniture and rugs — from container loads to retail quantities.",
  },
  {
    slug: "agriculture",
    ref: "MC-AGR-003",
    route: { origin: "Nigeria", dest: "Global" },
    name: "Agriculture",
    group: "trade",
    enabled: true,
    tagline: "From Nigerian Soil to Global Markets",
    summary: "Sourcing and export of Nigerian agricultural commodities.",
    heroImage: img("agriculture", "hero.jpg"),
    // Source: company profile — §5.2 Exportation of Goods and the Products pages (labelled items).
    intro: [
      "Alongside importation, we export Nigerian-origin goods to buyers in regional and international markets. Our agricultural range includes gum arabic, cashew nut, shea nut, ginger, tiger nut, hibiscus flower, chilli pepper, rice and stone flower.",
      "We identify overseas buyers, prepare the export documentation and coordinate inland and international logistics — complying with both Nigerian export regulations and the import requirements of the destination country.",
    ],
    offerings: [
      {
        title: "Commodity Sourcing",
        description:
          "Quality Nigerian agricultural commodities sourced for specific regional and international demand.",
      },
      {
        title: "Buyer Identification",
        description: "Connecting Nigerian produce with overseas and regional buyers.",
      },
      {
        title: "Export Documentation & Compliance",
        description:
          "Export documents prepared, meeting Nigerian export regulations and the destination country's import requirements.",
      },
      {
        title: "Export Logistics",
        description: "Coordination of inland transport and international shipping to the buyer.",
      },
    ],
    productsTitle: "Commodities",
    products: [
      { name: "Gum Arabic", origin: "Nigeria", image: img("agriculture", "gum-arabic.jpg") },
      { name: "Cashew Nut", origin: "Nigeria", image: img("agriculture", "cashew.jpg") },
      { name: "Shea Nut", origin: "Nigeria", image: img("agriculture", "shea-nut.jpg") },
      { name: "Ginger", origin: "Nigeria", image: img("agriculture", "ginger.jpg") },
      { name: "Tiger Nut", origin: "Nigeria", image: img("agriculture", "tiger-nut.jpg") },
      { name: "Hibiscus Flower", origin: "Nigeria", image: img("agriculture", "hibiscus.jpg") },
      { name: "Chilli Pepper", origin: "Nigeria", image: img("agriculture", "chilli-pepper.jpg") },
      { name: "Rice", origin: "Nigeria", image: img("agriculture", "rice.jpg") },
      { name: "Stone Flower", origin: "Nigeria", image: img("agriculture", "stone-flower.jpg") },
      // Pictured on the profile's Products page but not labelled there — names identified from the photos.
      { name: "Sesame Seeds", origin: "Nigeria", image: img("agriculture", "sesame.jpg") },
      { name: "Groundnut", origin: "Nigeria", image: img("agriculture", "groundnut.jpg") },
      {
        name: "Black-Eyed Beans",
        origin: "Nigeria",
        image: img("agriculture", "black-eyed-beans.jpg"),
      },
      { name: "Soya Beans", origin: "Nigeria", image: img("agriculture", "soya-beans.jpg") },
    ],
    process: [
      {
        title: "Source",
        description: "Quality Nigerian commodities sourced to the buyer's requirements.",
      },
      {
        title: "Check",
        description: "Goods checked for condition, quantity and conformity with the order.",
      },
      {
        title: "Document",
        description: "Export documentation prepared to Nigerian and destination rules.",
      },
      { title: "Ship", description: "Inland transport and international shipping coordinated." },
      { title: "Deliver", description: "Delivered to the buyer, fully documented." },
    ],
    whoWeServe: [
      "International buyers",
      "Regional buyers across West Africa",
      "Wholesale distributors",
    ],
    seoDescription:
      "Export of Nigerian agricultural commodities: gum arabic, cashew nut, shea nut, ginger, tiger nut, hibiscus flower, chilli pepper, rice, stone flower, sesame, groundnut and more.",
  },
  {
    slug: "accessories",
    ref: "MC-ACC-004",
    route: { origin: "Global", dest: "Retail" },
    name: "Accessories",
    group: "trade",
    enabled: true,
    tagline: "Style & Tech That Lasts",
    summary: "Authentic phone accessories, watches, shoes and bags at fair prices.",
    heroImage: img("accessories", "hero.jpg"),
    intro: [
      "We import and supply phone accessories, watches, shoes and bags to retailers and wholesalers across Nigeria. Authenticity and functional reliability come before the lowest possible price — our customers' reputations depend on products that work and last.",
    ],
    offerings: [
      {
        title: "Phone Accessories",
        description:
          "Chargers, cables, protective cases, screen protectors, power banks and related gadgets such as earbuds and speakers.",
      },
      {
        title: "Watches",
        description:
          "Affordable fashion watches to mid-range models that balance design, function and price.",
      },
      {
        title: "Shoes",
        description:
          "Men's, women's and children's shoes across casual, formal and lifestyle styles.",
      },
      {
        title: "Bags",
        description: "Handbags, backpacks, messenger bags and travel bags.",
      },
    ],
    productsTitle: "Product range",
    products: [
      { name: "Chargers & cables", image: img("accessories", "chargers.jpg") },
      { name: "Cases & screen protectors", image: img("accessories", "cases.jpg") },
      { name: "Power banks", image: img("accessories", "power-banks.jpg") },
      { name: "Earbuds & headphones", image: img("accessories", "earbuds.jpg") },
      { name: "Bluetooth speakers", image: img("accessories", "speakers.jpg") },
      { name: "Watches", image: img("accessories", "watches.jpg") },
      { name: "Shoes", image: img("accessories", "shoes.jpg") },
      { name: "Bags", image: img("accessories", "bags.jpg") },
    ],
    whoWeServe: [
      "Phone & gadget retailers",
      "Fashion & footwear retailers",
      "Wholesale distributors",
    ],
    seoDescription:
      "Wholesale phone accessories, watches, shoes and bags in Nigeria — authentic products from a reliable supplier.",
  },

  // ─────────────────────── Construction & Energy ───────────────────────
  {
    slug: "construction",
    ref: "MC-CON-005",
    coordinates: "9.0579° N, 7.4951° E",
    name: "Construction",
    group: "construction",
    enabled: true,
    tagline: "Building the Future",
    summary: "Building construction, road construction, and design & survey.",
    heroImage: img("construction", "hero.jpg"),
    intro: [
      "We deliver building and road construction alongside the design and survey work that underpins every successful project — with professional project management, site supervision and quality control throughout.",
    ],
    offerings: [
      {
        title: "Building Construction",
        description: "Residential, commercial, institutional and industrial buildings.",
      },
      {
        title: "Road Construction",
        description: "Earthworks, pavements, drainage and road rehabilitation.",
      },
      {
        title: "Design & Survey",
        description:
          "Topographic, cadastral and engineering surveys, design coordination and drawings.",
      },
      {
        title: "Project Management",
        description:
          "Planning, site supervision and quality control from groundbreaking to handover.",
      },
    ],
    sections: [
      {
        title: "Building Construction",
        description: "From family homes to factories, built to specification and code.",
        items: [
          "Residential, commercial, institutional and industrial buildings — houses, offices, schools, clinics and factories",
          "Structural works, masonry, concrete and finishing",
          "Renovations, extensions and rehabilitation",
          "Project management, site supervision and quality control",
          "Coordination with consultants, statutory authorities and other stakeholders",
        ],
      },
      {
        title: "Road Construction",
        description:
          "Access roads, feeder roads and township roads — durable, safe and fit for purpose.",
        items: [
          "Earthworks, grading and compaction",
          "Flexible and rigid pavement",
          "Drainage systems and culverts",
          "Road rehabilitation and maintenance",
          "Associated civil engineering works",
        ],
      },
      {
        title: "Design & Survey",
        description:
          "Accurate data and coordinated design before the first shovel hits the ground.",
        items: [
          "Topographic and cadastral surveys",
          "Engineering surveys",
          "Site investigation support and setting-out",
          "Architectural and engineering design coordination",
          "Drawings and technical documentation",
        ],
      },
    ],
    // TODO: confirm roofing supply with client
    productsTitle: "Building materials",
    products: [
      { name: "Aluminium roofing sheets", image: img("construction", "roofing-aluminium.jpg") },
      {
        name: "Stone-coated roofing sheets",
        image: img("construction", "roofing-stone-coated.jpg"),
      },
      { name: "Long-span roofing sheets", image: img("construction", "roofing-long-span.jpg") },
    ],
    whoWeServe: ["Public agencies", "Private developers", "Institutions", "Individual clients"],
    seoDescription:
      "Building construction, road construction and design & survey services in Abuja, Kano, Kaduna and across Nigeria.",
  },
  {
    slug: "mining",
    ref: "MC-MIN-006",
    coordinates: "10.5105° N, 7.4165° E",
    name: "Mining",
    group: "construction",
    enabled: true,
    tagline: "Responsible Ground Work",
    summary: "Site preparation, civil works and survey support for mining operations.",
    heroImage: img("mining", "hero.jpg"),
    intro: [
      "We provide the civil and logistical groundwork that mining operations depend on — from access roads and site preparation to survey, camp facilities and regulatory coordination.",
      "Every job is planned with strong attention to safety and environmental responsibility, protecting workers, host communities and the land.",
    ],
    offerings: [
      {
        title: "Site Preparation & Access Roads",
        description: "Clearing, grading and access roads to open up mining locations.",
      },
      {
        title: "Earthworks & Civil Support",
        description: "Earthworks and civil works for mining infrastructure.",
      },
      {
        title: "Survey & Layout",
        description: "Survey and layout of mining areas and concessions.",
      },
      {
        title: "Camp & Facility Works",
        description: "Construction of mining camps, offices and support facilities.",
      },
      {
        title: "Operator & Regulatory Coordination",
        description:
          "Coordination with mine operators and compliance with mining and environmental regulations.",
      },
    ],
    productsTitle: "Our work in the field",
    products: [
      { name: "Access road construction", image: img("mining", "access-roads.jpg") },
      { name: "Earthworks", image: img("mining", "earthworks.jpg") },
      { name: "Site survey", image: img("mining", "survey.jpg") },
      { name: "Camp facilities", image: img("mining", "camp.jpg") },
    ],
    whoWeServe: ["Mining operators", "Government & regulators"],
    seoDescription:
      "Mining support services in Nigeria: site preparation, access roads, earthworks, survey and layout, and mining camp construction.",
  },
  {
    slug: "solar",
    ref: "MC-SOL-007",
    coordinates: "12.0022° N, 8.5920° E",
    name: "Solar & Energy",
    group: "construction",
    enabled: true,
    tagline: "Powering Progress",
    summary: "Solar supply, design and installation for homes, businesses and institutions.",
    heroImage: img("solar", "hero.jpg"),
    intro: [
      "Reliable power changes everything. We supply quality solar components and design, install and support complete systems — residential, commercial and institutional, hybrid or fully off-grid.",
    ],
    offerings: [
      {
        title: "Component Supply",
        description:
          "Solar panels, inverters, batteries, charge controllers and balance-of-system components.",
      },
      {
        title: "Design & Installation",
        description: "Correctly sized systems for homes, businesses and institutions.",
      },
      {
        title: "Hybrid & Off-Grid Solutions",
        description: "Systems that work with or without the grid and generators.",
      },
      {
        title: "Solar Street Lighting",
        description: "Standalone solar street lights for estates, roads and communities.",
      },
      {
        title: "Commissioning & After-Sales",
        description: "System commissioning, testing and after-sales support.",
      },
    ],
    productsTitle: "Products",
    products: [
      { name: "Solar panels", image: img("solar", "panels.jpg") },
      { name: "Inverters", image: img("solar", "inverters.jpg") },
      { name: "Batteries", image: img("solar", "batteries.jpg") },
      { name: "Charge controllers", image: img("solar", "charge-controllers.jpg") },
      { name: "Solar street lights", image: img("solar", "street-lights.jpg") },
    ],
    whoWeServe: [
      "Homeowners",
      "Businesses",
      "Schools & hospitals",
      "Estates & communities",
      "Government agencies",
    ],
    seoDescription:
      "Solar panels, inverters and batteries, plus design, installation and support of residential, commercial and off-grid solar systems in Nigeria.",
  },
  {
    slug: "real-estate",
    ref: "MC-RES-008",
    name: "Real Estate",
    group: "construction",
    enabled: false, // Content pending from client — keep disabled until supplied.
    tagline: "",
    summary: "",
    heroImage: img("real-estate", "hero.jpg"),
    intro: [],
    offerings: [],
    products: [],
    whoWeServe: [],
    seoDescription: "",
  },
];

export function getEnabledDivisions(): Division[] {
  return divisions.filter((d) => d.enabled);
}

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug && d.enabled);
}

export function getDivisionsByGroup(group: DivisionGroup): Division[] {
  return getEnabledDivisions().filter((d) => d.group === group);
}

/** Display name for a stored division slug (falls back to the slug for disabled/removed divisions). */
export function divisionName(slug: string): string {
  return divisions.find((d) => d.slug === slug)?.name ?? slug;
}
