import { featureStages } from "./featuresData";

// Extract SVGs from featureStages by icon ID
const allCards = featureStages.flatMap((s) => s.cards);
const iconMap: Record<string, string> = {};
allCards.forEach((c) => {
  iconMap[c.id] = c.iconSvg;
});

export const getIconSvg = (id: string): string => {
  return iconMap[id] || "";
};

export interface ServiceCardItem {
  id: string;
  title: string;
  desc: string;
  note?: string | null;
  items: string[];
  color: "sky" | "steel" | "coral" | "main" | "lime-light" | "sage" | "apricot";
  iconId: string;
}

export interface ServiceStage {
  id: string;
  phase: string;
  num: string;
  title: string;
  blurb: string;
  description: string;
  cards: ServiceCardItem[];
}

export const servicesStagesData: ServiceStage[] = [
  {
    id: "p1",
    num: "01",
    phase: "Setup & Formation",
    title: "Entity Setup & Registrations",
    blurb: "Incorporation, registrations, licences",
    description:
      "We establish your legal entity in India and complete every mandatory registration, so you can open a bank account, hire and invoice.",
    cards: [
      {
        id: "setup-1",
        title: "Business entity setup",
        desc: "Private Limited Company, LLP & OPC incorporation with complete post-incorporation filings.",
        note: "Core Setup",
        items: [
          "Private Limited Company, LLP & OPC incorporation",
          "Partnership firm & sole proprietorship setup",
          "Charitable trusts & non-profit companies",
          "Post-incorporation compliance",
        ],
        color: "sky",
        iconId: "deposit-invoice",
      },
      {
        id: "setup-2",
        title: "Govt & startup registrations",
        desc: "MSME, Startup India recognition, DSC, PAN, TAN & GST credentials.",
        note: "Registrations",
        items: [
          "Startup India & MSME / Udyam registration",
          "Digital Signature Certificates (DSC)",
          "PAN, TAN & GST registrations",
          "Tax registrations for non-profits",
        ],
        color: "steel",
        iconId: "reusable",
      },
      {
        id: "setup-3",
        title: "Trade & industry licensing",
        desc: "Import Export Code, Shops & Establishment, FSSAI, and labour law compliance.",
        note: "Licensing",
        items: [
          "Import Export Code (IEC)",
          "FSSAI food licensing",
          "Trade licence & Shops & Establishment",
          "Professional tax & sectoral approvals",
        ],
        color: "coral",
        iconId: "agreements",
      },
    ],
  },
  {
    id: "p2",
    num: "02",
    phase: "FDI & Cross-Border",
    title: "Cross-Border, Legal & IP",
    blurb: "FDI, FEMA, contracts, trademarks",
    description:
      "The foreign-investment filings, agreements and IP protection that a foreign-owned Indian company needs.",
    cards: [
      {
        id: "fdi-1",
        title: "Cross-border investments",
        desc: "FDI structuring, FIRMS portal reporting, FC-GPR / FC-TRS filings & FLA returns.",
        note: "FEMA & RBI",
        items: [
          "FDI structuring & inbound compliance",
          "FC-GPR, FC-TRS & annual FLA returns",
          "RBI reporting & FEMA compliance",
          "External Commercial Borrowing (ECB)",
        ],
        color: "main",
        iconId: "client-portal",
      },
      {
        id: "fdi-2",
        title: "Contracts & agreements",
        desc: "Founder, commercial, shareholder (SHA/SSA), vendor, employment & NDA agreements.",
        note: "Legal Drafting",
        items: [
          "Investment agreements (SHA, SSA, SPA)",
          "Founder & commercial contracts",
          "Joint venture & partnership agreements",
          "Employment, vendor & NDA agreements",
        ],
        color: "lime-light",
        iconId: "todays-plate",
      },
      {
        id: "fdi-3",
        title: "Intellectual property",
        desc: "Trademark search, portfolio filing, objections, copyright and patent coordination.",
        note: "IP Protection",
        items: [
          "Trademark search, filing & management",
          "Trademark objections & oppositions",
          "Copyright registration assistance",
          "Brand asset security",
        ],
        color: "apricot",
        iconId: "qa-change-log",
      },
    ],
  },
  {
    id: "p3",
    num: "03",
    phase: "Corporate Secretarial",
    title: "Corporate Governance & Secretarial",
    blurb: "ROC filings, boards, records",
    description:
      "Keep your Indian company in good standing with the Registrar of Companies, every year.",
    cards: [
      {
        id: "gov-1",
        title: "Annual ROC & MCA filings",
        desc: "AOC-4, MGT-7/7A, DIR-3 KYC, DPT-3 and mandatory board resolutions.",
        note: "MCA Good Standing",
        items: [
          "Annual ROC filings (AOC-4, MGT-7/7A)",
          "Director KYC (DIR-3 KYC)",
          "DPT-3, ADT-1 & MSME-1 returns",
          "Filing special resolutions with ROC",
        ],
        color: "sage",
        iconId: "ai-meeting",
      },
      {
        id: "gov-2",
        title: "Secretarial & board records",
        desc: "Board meetings, AGM support, dematerialisation of shares and statutory registers.",
        note: "Governance",
        items: [
          "Board meeting & AGM support",
          "Dematerialisation of shares",
          "Statutory registers & secretarial records",
          "Secretarial audits",
        ],
        color: "steel",
        iconId: "meetings-hub",
      },
      {
        id: "gov-3",
        title: "Corporate lifecycle changes",
        desc: "Director appointments, share transfers, registered office changes and capital alteration.",
        note: "Lifecycle",
        items: [
          "Director appointment & resignation",
          "Capital alteration & share transfers",
          "Registered office change",
          "Company strike-off & closure",
        ],
        color: "coral",
        iconId: "gantt",
      },
    ],
  },
  {
    id: "p4",
    num: "04",
    phase: "Tax & Financials",
    title: "Tax, Accounting & Assurance",
    blurb: "Tax, GST, books, audits",
    description:
      "Direct tax, GST, bookkeeping and audits for your Indian entity, including transfer pricing for transactions with your US parent.",
    cards: [
      {
        id: "tax-1",
        title: "Direct tax & transfer pricing",
        desc: "Income tax returns, TDS, advance tax, transfer pricing documentation and cross-border audits.",
        note: "Direct Tax",
        items: [
          "Income tax returns, TDS & TCS filings",
          "Corporate tax planning & advance tax",
          "Tax audit & assessments",
          "Transfer pricing study & documentation",
        ],
        color: "sky",
        iconId: "time-tracking",
      },
      {
        id: "tax-2",
        title: "Indirect tax (GST)",
        desc: "Monthly/quarterly returns, input tax credit reconciliation, refunds & e-invoicing.",
        note: "GST Compliance",
        items: [
          "GST registration & regular monthly filings",
          "GST annual return & reconciliation",
          "Input tax credit optimization",
          "Export refunds & LUT filing",
        ],
        color: "coral",
        iconId: "retro-notes",
      },
      {
        id: "tax-3",
        title: "Accounting & assurance",
        desc: "Monthly bookkeeping, US GAAP reconciliation, statutory audit and internal reviews.",
        note: "Assurance",
        items: [
          "Bookkeeping & financial statements",
          "Statutory audit coordination",
          "Internal, stock & management reviews",
          "US parent reporting packages",
        ],
        color: "steel",
        iconId: "final-invoice",
      },
    ],
  },
  {
    id: "p5",
    num: "05",
    phase: "Growth & Deals",
    title: "Transactions & Restructuring",
    blurb: "M&A, conversions, valuation",
    description:
      "Support for deals, conversions, valuations and due diligence as your India business grows.",
    cards: [
      {
        id: "trx-1",
        title: "M&A and corporate deals",
        desc: "Mergers, acquisitions, deal structuring and quality of earnings analysis.",
        note: "Deal Advisory",
        items: [
          "Mergers, acquisitions & takeover advisory",
          "Quality of earnings reports",
          "Deal structuring & tax optimization",
          "Post-transaction integration",
        ],
        color: "main",
        iconId: "pipeline",
      },
      {
        id: "trx-2",
        title: "Restructuring & conversions",
        desc: "Entity conversions (LLP to Pvt Ltd), capital reorganization and NCLT approvals.",
        note: "Restructuring",
        items: [
          "Company & LLP conversions",
          "Partnership to LLP / Private Limited",
          "Capital & shareholding reorganisation",
          "NCLT approval assistance",
        ],
        color: "coral",
        iconId: "earnings-forecast",
      },
      {
        id: "trx-3",
        title: "Valuation & due diligence",
        desc: "Registered valuer certificates, financial models, and full legal/tax due diligence.",
        note: "Due Diligence",
        items: [
          "Valuation certificates (DCF / NAV)",
          "Financial modelling & valuation advisory",
          "Financial, tax & secretarial due diligence",
          "Investor readiness audits",
        ],
        color: "sky",
        iconId: "capacity-check",
      },
    ],
  },
];
