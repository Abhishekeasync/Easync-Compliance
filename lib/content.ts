export { industries, needs } from "@easync/shared";

export const navLinks = [
  { href: "#how", label: "How it works" },
  { href: "#structures", label: "Structures" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Team" },
  { href: "#faq", label: "FAQ" },
] as const;

export const marqueeItems = [
  "Company incorporation",
  "FDI structuring",
  "RBI & FEMA reporting",
  "GST registration",
  "ROC compliance",
  "Transfer pricing",
  "Trademark filing",
  "Accounting & audit",
  "Shareholder agreements",
] as const;

export const timelines = ["Within 1 month", "1–3 months", "3–6 months", "Just exploring"] as const;

export const proof = [
  "Led by CAs, Lawyers and Professionals",
  "FEMA & RBI-compliant setup",
  "Expert Team for Setup and Compliance",
] as const;

export const stats = [
  {
    prefix: "$",
    value: 81,
    suffix: "B",
    title: "Record FDI in FY 2024–25",
    body: "Foreign direct investment into India reached $81.04 billion, up 14% on the previous year.",
    delay: 1,
  },
  {
    prefix: "#",
    value: 3,
    suffix: "",
    title: "The US is a top-3 investor",
    body: "The United States is India's third-largest source of FDI, contributing 11% of inflows.",
    delay: 2,
  },
  {
    prefix: "",
    value: 100,
    suffix: "%",
    title: "Foreign ownership allowed",
    body: "Most sectors are open to 100% foreign ownership through the automatic route, with no prior government approval.",
    delay: 3,
  },
  {
    prefix: "",
    value: 112,
    suffix: "",
    title: "Countries investing in India",
    body: "Up from 89 a decade ago. Companies worldwide are building their next team, plant or market in India.",
    delay: 4,
  },
] as const;

export const points = [
  {
    icon: "compass",
    title: "The right structure from the start",
    body: "Subsidiary, LLP or branch office? We look at your plans, sector rules and tax position before anything is filed.",
    delay: 2,
  },
  {
    icon: "shield",
    title: "Compliant with Indian foreign-investment rules",
    body: "Incorporation, RBI reporting and FEMA filings are handled together, so nothing is missed between advisors.",
    delay: 3,
  },
  {
    icon: "chat",
    title: "Plain-English updates",
    body: "You always know what's done, what's next and what we need from you, without decoding Indian regulatory jargon.",
    delay: 4,
  },
] as const;

export const audiences = [
  {
    n: "01",
    image: "/images/who-01.jpg",
    alt: "Engineers working together in an office",
    title: "US startups building a team in India",
    body: "Set up a subsidiary to hire engineers, support or operations staff in India, properly and on your own payroll.",
    delay: 1,
  },
  {
    n: "02",
    image: "/images/who-02.jpg",
    alt: "Founder working on a laptop",
    title: "NRI and Indian-American founders",
    body: "Start an Indian arm of your US business, or launch a new venture in India, with a team you can call directly.",
    delay: 2,
  },
  {
    n: "03",
    image: "/images/who-03.jpg",
    alt: "Shipping containers at a port",
    title: "Companies sourcing or manufacturing",
    body: "Establish a local entity for sourcing, quality control or production, with IEC and trade registrations in place.",
    delay: 3,
  },
  {
    n: "04",
    image: "/images/who-04.jpg",
    alt: "Modern city office buildings",
    title: "Global brands entering the Indian market",
    body: "Sell to Indian customers with the right entity, GST registration and contracts set up from day one.",
    delay: 4,
  },
] as const;

export const steps = [
  {
    n: "1",
    title: "Legal Structure",
    body: "We understand your plans and recommend the right entity type, ownership and sector approach for India.",
    note: "Step 01",
    color: "coral" as const,
    items: [
      "Right entity type for your plans",
      "Ownership structure for India",
      "Sector approach recommendation",
    ],
    delay: 1,
  },
  {
    n: "2",
    title: "Documentation / Strategic Discussions",
    body: "We align on structure and timing with your team, then guide you through checklists, notarisation and apostille for US documents.",
    note: "Step 02",
    color: "main" as const,
    items: [
      "Structure and timing alignment",
      "Document checklists for your team",
      "Notarisation and apostille guidance for US documents",
    ],
    delay: 2,
  },
  {
    n: "3",
    title: "Incorporation",
    body: "We reserve your company name, obtain digital signatures and file with the Ministry of Corporate Affairs to register your Indian entity.",
    note: "Step 03",
    color: "sage" as const,
    items: [
      "Company name reservation",
      "Digital signature certificates",
      "MCA filing to register your Indian entity",
    ],
    delay: 3,
  },
  {
    n: "4",
    title: "Supporting Registrations",
    body: "PAN, TAN, GST and any licences your business needs to operate.",
    note: "Step 04",
    color: "sky" as const,
    items: [
      "PAN and TAN registrations",
      "GST registration",
      "Operating licences your business needs",
    ],
    delay: 4,
  },
  {
    n: "5",
    title: "FDI Reporting and Beyond",
    body: "RBI reporting on your investment, then annual filings, tax and accounting.",
    note: "Step 05",
    color: "steel" as const,
    items: [
      "RBI reporting on your investment",
      "Annual filings",
      "Tax and accounting support",
    ],
    delay: 5,
  },
] as const;

export const entities = [
  {
    tag: "MOST CHOSEN",
    title: "Company / WOS",
    body: "An Indian Private Limited company owned by your parent company. Can hire, invoice and operate fully.",
    best: "Building a team or running full operations in India",
    featured: true,
    delay: 1,
    accent: "#9dbad2",
    points: [
      "Separate legal entity under Indian law",
      "Foreign ownership in most permitted sectors",
      "Full hiring, contracting and invoicing",
      "Long-term operational footprint",
    ],
  },
  {
    tag: "FLEXIBLE",
    title: "Joint venture",
    body: "An Indian company co-owned with a local partner, backed by a clear shareholder agreement.",
    best: "Entering with an Indian partner's network or licences",
    featured: false,
    delay: 2,
    accent: "#b8e986",
    points: [
      "Shared ownership with an Indian partner",
      "Shareholder agreement governs control",
      "Access to local licences and networks",
      "Shared risk on market entry",
    ],
  },
  {
    tag: "LEAN",
    title: "Limited Liability Partnership",
    body: "A simpler partnership structure, available for foreign investment in eligible sectors.",
    best: "Service businesses wanting lighter compliance",
    featured: false,
    delay: 3,
    accent: "#e6d5bd",
    points: [
      "Flexible partnership-style structure",
      "Lighter compliance than a company",
      "FDI allowed in eligible service sectors",
      "Suited to professional services",
    ],
  },
  {
    tag: "EXTENSION",
    title: "Branch office",
    body: "An extension of your foreign company for permitted activities, set up with RBI approval.",
    best: "Export, consulting or technical support activities",
    featured: false,
    delay: 4,
    accent: "#c5cfd8",
    points: [
      "Not a separate legal entity",
      "RBI approval required",
      "Limited to permitted activities",
      "Revenue must be repatriated abroad",
    ],
  },
  {
    tag: "REPRESENTATIVE",
    title: "Liaison or project office",
    body: "A presence for networking and market research, or for executing a specific project.",
    best: "Testing the market or delivering one contract",
    featured: false,
    delay: 5,
    accent: "#f2c4a5",
    points: [
      "No commercial revenue activity",
      "Liaison for market research only",
      "Project office tied to one contract",
      "Lower cost market entry test",
    ],
  },
] as const;

export type ServiceGroup = { title: string; items: string[] };

export type ServiceTab = {
  id: string;
  num: string;
  title: string;
  heading?: string;
  blurb: string;
  focus?: string;
  description: string;
  image: string;
  alt: string;
  groups: ServiceGroup[];
};

export const services: ServiceTab[] = [
  {
    id: "p1",
    num: "01",
    title: "India Entry Services",
    blurb: "Setup, compliance, legal and FDI",
    focus: "CORE SERVICE",
    description:
      "From choosing the structure through incorporation, registrations and foreign-investment reporting, so your India entity is formed and compliant from day one.",
    image: "/images/svc-1.jpg",
    alt: "Business documents and planning",
    groups: [
      {
        title: "Business Setup",
        items: [
          "Private Limited Company, LLP & OPC incorporation",
          "Partnership firm & sole proprietorship setup",
          "DSC, PAN, TAN & GST registrations",
          "Startup India, MSME, IEC & sector licences",
        ],
      },
      {
        title: "Cross-Border Compliance",
        items: [
          "RBI reporting & annual FLA returns",
          "FEMA compliance reviews & filings",
          "External Commercial Borrowing (ECB) compliance",
        ],
      },
      {
        title: "Legal Services",
        items: [
          "Investment agreements (SHA, SSA, SPA)",
          "Founder, employment & vendor contracts",
          "Trademark filing & IP portfolio support",
        ],
      },
      {
        title: "FDI and ODI",
        items: [
          "FDI structuring & inbound compliance",
          "FC-GPR, FC-TRS & FIRMS portal reporting",
          "ODI advisory & outbound filings",
        ],
      },
    ],
  },
  {
    id: "p2",
    num: "02",
    title: "Corporate Governance",
    blurb: "ROC filings, boards, records",
    description:
      "Keep your Indian company in good standing with the Registrar of Companies, with board records and secretarial filings handled year-round.",
    image: "/images/svc-3.jpg",
    alt: "Professionals reviewing documents",
    groups: [
      {
        title: "Annual ROC & MCA filings",
        items: [
          "Annual ROC filings (AOC-4, MGT-7/7A)",
          "Director KYC (DIR-3 KYC)",
          "DPT-3, ADT-1 & MSME-1 returns",
          "Filing special resolutions with ROC",
        ],
      },
      {
        title: "Secretarial & board records",
        items: [
          "Board meeting & AGM support",
          "Dematerialisation of shares",
          "Statutory registers & secretarial records",
          "Secretarial audits",
        ],
      },
      {
        title: "Corporate lifecycle changes",
        items: [
          "Director appointment & resignation",
          "Capital alteration & share transfers",
          "Registered office change",
          "Company strike-off & closure",
        ],
      },
    ],
  },
  {
    id: "p3",
    num: "03",
    title: "Corporate, Commercial & Transaction Advisory",
    blurb: "M&A, restructuring, commercial deals",
    description:
      "Advisory for growth-stage deals, entity changes and commercial arrangements as your India business scales.",
    image: "/images/svc-2.jpg",
    alt: "Business meeting",
    groups: [
      {
        title: "M&A and corporate deals",
        items: [
          "Mergers, acquisitions & takeover advisory",
          "Quality of earnings reports",
          "Deal structuring & tax optimization",
          "Post-transaction integration",
        ],
      },
      {
        title: "Restructuring & conversions",
        items: [
          "Company & LLP conversions",
          "Partnership to LLP / Private Limited",
          "Capital & shareholding reorganisation",
          "NCLT approval assistance",
        ],
      },
      {
        title: "Commercial & shareholder agreements",
        items: [
          "Shareholder & subscription agreements",
          "Commercial, vendor & service contracts",
          "Valuation certificates (DCF / NAV)",
        ],
      },
    ],
  },
  {
    id: "p4",
    num: "04",
    title: "Tax, Accounting & Assurance",
    blurb: "Tax, GST, books, audits",
    description:
      "Direct tax, GST, bookkeeping and audits for your Indian entity, including transfer pricing for transactions with your US parent.",
    image: "/images/svc-4.jpg",
    alt: "Accounting and financial planning",
    groups: [
      {
        title: "Direct tax & transfer pricing",
        items: [
          "Income tax returns, TDS & TCS filings",
          "Corporate tax planning & advance tax",
          "Tax audit & assessments",
          "Transfer pricing study & documentation",
        ],
      },
      {
        title: "Indirect tax (GST)",
        items: [
          "GST registration & regular monthly filings",
          "GST annual return & reconciliation",
          "Input tax credit optimization",
          "Export refunds & LUT filing",
        ],
      },
      {
        title: "Accounting & assurance",
        items: [
          "Bookkeeping & financial statements",
          "Statutory audit coordination",
          "Internal, stock & management reviews",
          "US parent reporting packages",
        ],
      },
    ],
  },
  {
    id: "p5",
    num: "05",
    title: "Due Diligence",
    blurb: "Legal, secretarial, tax and financial reviews",
    description:
      "Structured diligence for investments, acquisitions and lender requests, across legal, secretarial, tax and financial workstreams.",
    image: "/images/svc-5.jpg",
    alt: "Handshake after a business deal",
    groups: [
      {
        title: "Legal Due Diligence",
        items: [
          "Material contracts & commercial terms",
          "Litigation, disputes & regulatory notices",
          "Corporate authorisations & licences",
          "IP ownership, encumbrances & filings",
        ],
      },
      {
        title: "Corporate Secretarial Due Diligence",
        items: [
          "ROC & MCA filing history",
          "Statutory registers & board records",
          "Shareholding, cap table & transfer trail",
          "Secretarial compliance & pending actions",
        ],
      },
      {
        title: "Tax Due Diligence",
        items: [
          "Income tax, TDS & GST return review",
          "Transfer pricing & related-party transactions",
          "Open assessments, notices & disputes",
        ],
      },
      {
        title: "Financial Due Diligence",
        items: [
          "Historical financials & management accounts",
          "Quality of earnings & normalisation",
          "Working capital & debt-like items",
          "Investor-ready financial models",
        ],
      },
    ],
  },
];

export const serviceSlugs = [
  { slug: "india-entry-services", id: "p1" },
  { slug: "corporate-governance", id: "p2" },
  { slug: "transaction-advisory", id: "p3" },
  { slug: "tax-accounting-assurance", id: "p4" },
  { slug: "due-diligence", id: "p5" },
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number]["slug"];

export function getServiceBySlug(slug: string): ServiceTab | undefined {
  const entry = serviceSlugs.find((s) => s.slug === slug);
  if (!entry) return undefined;
  return services.find((s) => s.id === entry.id);
}

export function getServicePathById(id: string): string | undefined {
  const entry = serviceSlugs.find((s) => s.id === id);
  return entry ? `/services/${entry.slug}` : undefined;
}

export const reasons = [
  {
    icon: "building",
    title: "Led by Chartered Accountants",
    body: "Your setup is planned and reviewed by qualified CAs with hands-on experience in tax, FEMA and company law.",
    delay: 1,
  },
  {
    icon: "person",
    title: "One team, start to finish",
    body: "Incorporation, registrations, RBI reporting, tax and annual filings stay with the same team, so nothing falls between advisors.",
    delay: 2,
  },
  {
    icon: "doc",
    title: "Fixed fees, written scope",
    body: "You get a clear quote and scope before work begins. No surprise invoices halfway through.",
    delay: 3,
  },
  {
    icon: "clock",
    title: "Calls in your time zone",
    body: "We schedule consultations and check-ins during US business hours, from California to Florida.",
    delay: 1,
  },
  {
    icon: "eye",
    title: "Full visibility",
    body: "Regular updates on what's filed, what's pending and what's due next, written in plain English.",
    delay: 2,
  },
  {
    icon: "trend",
    title: "Support as you grow",
    body: "From your first hire to fundraising, restructuring or a second entity, the same advisors already know your business.",
    delay: 3,
  },
] as const;

export const credentials = [
  "Chartered Accountant (ICAI)",
  "International taxation",
  "Transfer pricing",
  "Valuation",
  "Virtual CFO",
] as const;

export const team = [
  {
    name: "Shubham Teotia",
    role: "Chartered Accountant",
    badge: "CA",
    image: "/images/team/shubham.jpg",
    alt: "Shubham Teotia, Chartered Accountant",
    title: "From the first call",
    body: "Shubham leads the structure decision and the incorporation that follows. You get one Chartered Accountant on the file, from the right entity through to a registered Indian company.",
  },
  {
    name: "Rahul Chaudhary",
    role: "Chartered Accountant",
    badge: "CA",
    image: "/images/team/rahul.jpg",
    alt: "Rahul Chaudhary, Chartered Accountant",
    title: "The filings after setup",
    body: "Rahul handles the tax registrations and RBI reporting that come once the company exists, and keeps what is filed, pending and due next in plain English.",
  },
  {
    name: "Shefali Teotia",
    role: "Corporate Secretarial / Corporate Lawyer",
    badge: "CA",
    image: "/images/team/shefali.jpg",
    alt: "Shefali Teotia, Corporate Secretarial / Corporate Lawyer",
    title: "Company law, kept current",
    body: "Shefali looks after governance and secretarial work: board records, statutory registers and the company-law filings a foreign parent has to stay on top of.",
  },
  {
    name: "Kunal Teotia",
    role: "Corporate Secretarial / Corporate Lawyer",
    badge: "CS",
    image: "/images/team/kunal.jpg",
    alt: "Kunal, Corporate Secretarial / Corporate Lawyer",
    title: "The secretarial calendar",
    body: "Kunal runs the company-law filings and the annual secretarial compliance, so the deadlines sit with the same desk that set the entity up.",
  },
  {
    name: "Shaurya Nijhawan",
    role: "Chartered Accountant",
    badge: "CA",
    image: "/images/team/shaurya.jpg",
    alt: "Shaurya Nijhawan, Chartered Accountant",
    title: "Tax, once you are operating",
    body: "Shaurya stays with the accounting and tax side after incorporation, including the returns and the questions that come up as the Indian entity starts to trade.",
  },
] as const;

export const faqs = [
  {
    q: "Can a US company own 100% of an Indian company?",
    a: "In most sectors, yes. India allows 100% foreign ownership under the automatic route, without prior government approval. Some sectors have caps or need approval, so we check the rules for your business before anything is filed.",
  },
  {
    q: "Do I need to travel to India?",
    a: "Usually not. Incorporation in India is done online with digital signatures. Your US documents need to be notarised and apostilled, and we guide you through each step.",
  },
  {
    q: "Does my Indian company need a local director?",
    a: "Yes. Every Indian company must have at least one director who is resident in India. We explain your options during the consultation and help you meet this requirement.",
  },
  {
    q: "How long does it take to set up?",
    a: "It depends on your structure and how quickly documents are ready. Notarising and apostilling foreign documents is often the longest step. After reviewing your case, we share a clear timeline in writing.",
  },
  {
    q: "What happens after the company is registered?",
    a: "Your company then completes RBI reporting on the foreign investment, tax and GST registrations, bank account setup and ongoing annual filings. We can manage all of these, so you have one team from setup onwards.",
  },
  {
    q: "How are your fees structured?",
    a: "After a free consultation, we send a written scope with a fixed fee for your setup. Ongoing compliance is quoted separately, so you know your annual cost in advance.",
  },
] as const;

export const footer = {
  blurb: "Simplifying business compliance, empowering business growth.",
  columns: [
    {
      title: "India entry",
      links: [
        { href: "#structures", label: "Subsidiary setup" },
        { href: "#structures", label: "LLP & joint ventures" },
        { href: "#structures", label: "Branch & liaison offices" },
        { href: "#how", label: "How it works" },
      ],
    },
    {
      title: "Services",
      links: [
        { href: "/services/india-entry-services", label: "India entry services" },
        { href: "/services/corporate-governance", label: "Corporate governance" },
        { href: "/services/transaction-advisory", label: "Transaction advisory" },
        { href: "/services/tax-accounting-assurance", label: "Tax, accounting & assurance" },
        { href: "/services/due-diligence", label: "Due diligence" },
      ],
    },
    {
      title: "Contact",
      links: [
        { href: "mailto:Contact@easynccompliances.com", label: "Contact@easynccompliances.com" },
        { href: "tel:+918796444271", label: "+91 87964 44271" },
        { href: "/privacy", label: "Privacy policy" },
        { href: "/terms", label: "Terms" },
      ],
    },
  ],
} as const;
