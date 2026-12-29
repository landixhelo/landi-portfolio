export const HOME_INTRO = {
  eyebrow: "Web studio · Tirana, Albania · CET timezone",
  headline:
    "Websites and web apps that help hospitality, rental and retail get more customers.",
  lead:
    "DevByLand designs and builds clear, fast sites and booking systems for European businesses. Fixed-price quotes within 24 hours.",
} as const;

export const SERVICES_SECTION = {
  label: "Services",
  title: "What we build for your business",
  text: "One partner for design, development and technical SEO — from first brief to launch.",
} as const;

export const PROJECTS_SECTION = {
  label: "Case studies",
  title: "Work that solves a real business problem",
  text: "Three products for e-commerce, hospitality and car rental — each built around a clear goal.",
} as const;

export type CaseStudy = {
  slug: string;
  className: string;
  img: string;
  alt: string;
  client: string;
  industry: string;
  tag: string;
  title: string;
  problem: string;
  built: string;
  results: string[];
  meta: string[];
  delay: string;
  liveUrl: string | null;
};

/** Set to true only after real, approved testimonials are added. */
export const SHOW_TESTIMONIALS = false;

/** Existing figures only — do not invent new stats. */
export const STATS = {
  PROJECTS: {
    value: "30+",
    en: "projects delivered",
    sq: "projekte të dorëzuara",
  },
  RESPONSE_TIME: {
    value: "24h",
    en: "average response time",
    sq: "kohë mesatare përgjigjeje",
  },
  BUSINESSES: {
    value: "20+",
    en: "businesses supported",
    sq: "biznese të mbështetura",
  },
  YEARS: {
    value: "4+",
    en: "years of experience",
    sq: "vite përvojë",
  },
} as const;

/** Badge copy and live URL for each case study. One place to edit. */
export const CASE_META = {
  AruLand: {
    liveUrl: "https://aruland.netlify.app/" as string | null,
    img: "/img/projects/aruland.webp" as string | null,
    badge: { en: "Live project", sq: "Projekt live" },
  },
  "Auto Rental": {
    liveUrl: "https://www.rentalcaral.com/" as string | null,
    img: "/img/projects/auto-rental.webp" as string | null,
    badge: { en: "Live project", sq: "Projekt live" },
  },
  EstateHub: {
    liveUrl: null as string | null,
    img: "/img/projects/estatehub.webp" as string | null,
    badge: { en: "Demo product", sq: "Produkt demo" },
  },
} as const;

export const PROJECTS: CaseStudy[] = [
  {
    slug: "aruland",
    className: "project-card--featured project-card--aruland",
    img: "/img/projects/aruland.webp",
    alt: "AruLand Toy Store home page",
    client: "AruLand",
    industry: "Retail / toys",
    tag: "E-commerce",
    title: "AruLand — online toy store with cash on delivery",
    problem:
      "A toy store needs one clear place where parents can browse, compare prices and order.",
    built:
      "An online store in Albanian and English with categories, search, wishlist, cart and order tracking.",
    results: [
      "Every product has its own page with a price",
      "Customers can order and pay cash on delivery",
      "Delivery terms for Albania and Kosovo are visible up front",
    ],
    meta: ["E-commerce", "SQ / EN", "Cash on delivery"],
    delay: "",
    liveUrl: "https://aruland.netlify.app/",
  },
  {
    slug: "auto-rental",
    className: "project-card--autorent",
    img: "/img/projects/auto-rental.webp",
    alt: "Auto Rental website: hero, date search and car list with daily prices",
    client: "Auto Rental",
    industry: "Car rental",
    tag: "Rental",
    title: "Auto Rental — fleet search and online booking",
    problem:
      "Availability and bookings were handled by phone and spreadsheets.",
    built:
      "Rental platform with fleet filters, online booking and an admin panel for reservations.",
    results: [
      "Customers can book without calling first",
      "Staff see availability in one system",
      "Higher-quality enquiries",
    ],
    meta: ["React", "Node.js", "PostgreSQL"],
    delay: " reveal-delay-1",
    liveUrl: "https://www.rentalcaral.com/",
  },
  {
    slug: "estatehub",
    className: "project-card--estatehub",
    img: "/img/projects/estatehub.webp",
    alt: "EstateHub real estate website: hero, property search and featured listings",
    client: "EstateHub",
    industry: "Real estate",
    tag: "Real estate",
    title: "EstateHub — a ready-to-brand website for real estate agencies",
    problem:
      "Agencies need one place where buyers and tenants can find the right property and contact an advisor.",
    built:
      "A demo website with sale, rent and commercial listings, search by city, type and price, and advisor profiles.",
    results: [
      "Visitors can filter listings instead of scrolling through posts",
      "Every advisor has a profile clients can contact",
      "Can be adapted to an agency's own brand and listings",
    ],
    meta: ["Next.js", "Property search", "White-label"],
    delay: " reveal-delay-2",
    liveUrl: null,
  },
];

export const PACKAGES = [
  {
    name: "Starter website",
    price: "From €150",
    priceValue: "150",
    timeline: "Typical timeline: 1–2 weeks",
    desc: "A professional site that explains what you do and turns visits into enquiries.",
    features: [
      "Professional landing page, mobile-first design",
      "Contact form and WhatsApp CTA",
      "Essential technical SEO",
      "Fast delivery",
    ],
    affects: "Extra pages, languages or content migration change the price.",
    featured: false,
  },
  {
    name: "Web + features",
    price: "From €350",
    priceValue: "350",
    timeline: "Typical timeline: 2–4 weeks",
    desc: "For brands that need more than a static brochure site.",
    features: [
      "Up to 6 pages",
      "Custom UI design",
      "Integrations (maps, payments, email)",
      "Performance optimisation",
    ],
    affects: "Extra pages, integrations or advanced features affect the quote.",
    featured: true,
  },
  {
    name: "Full platform",
    price: "From €550",
    priceValue: "550",
    timeline: "Typical timeline: 4–8 weeks",
    desc: "E-commerce, rental, booking or a dedicated system.",
    features: [
      "E-commerce, rental or booking",
      "Admin panel and database",
      "User accounts and auth",
      "Deployment, training and support",
    ],
    affects: "Scope, integrations and user roles drive the final fixed price.",
    featured: false,
  },
] as const;

export const FAQS = [
  {
    q: "How long does a project take?",
    a: "A landing page usually takes 1–2 weeks, a website with features 2–4 weeks and a full platform 4–8 weeks. Timing is confirmed in your quote.",
  },
  {
    q: "Do you work with clients outside Albania?",
    a: "Yes. We work remotely in English, on CET hours, with clients across Europe.",
  },
  {
    q: "Does the price include hosting and domain?",
    a: "We help you choose and set them up. Third-party costs are paid directly by you, with no markup from us.",
  },
  {
    q: "Who owns the code?",
    a: "You do. After final payment you receive full ownership of the code and project materials.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every project includes an initial support window. Monthly care plans are available afterwards.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Yes. We are happy to sign one before discussing your project.",
  },
] as const;

export const TESTIMONIALS: {
  quote: string;
  name: string;
  role: string;
  company: string;
}[] = [];

export const CTA = {
  mid: {
    title: "Need a site that brings enquiries?",
    text: "Share a short brief. You get a fixed-price quote within 24 hours.",
    cta: "Get a quote",
  },
  final: {
    title: "Ready to start?",
    text: "Tell us about your business. We reply within one business day on CET hours.",
    cta: "Get a quote",
  },
} as const;

export const PROJECT_TYPES = [
  "Business website",
  "E-commerce store",
  "Booking / rental system",
  "Admin / POS panel",
  "Web app",
  "SEO / redesign",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "€150 – €350",
  "€350 – €550",
  "€550 – €1,000",
  "€1,000 – €2,500",
  "€2,500+",
  "Not sure yet",
] as const;
