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
    phase: "India Entry",
    title: "India Entry Services",
    blurb: "Setup, compliance, legal and FDI",
    description:
      "From choosing the structure through incorporation, registrations and foreign-investment reporting, so your India entity is formed and compliant from day one.",
    cards: [
      {
        id: "entry-1",
        title: "Business Setup",
        desc: "Entity incorporation, government registrations and licences to operate and invoice in India.",
        note: "Formation",
        items: [
          "Private Limited Company, LLP & OPC incorporation",
          "Partnership firm & sole proprietorship setup",
          "DSC, PAN, TAN & GST registrations",
          "Startup India, MSME, IEC & sector licences",
          "Post-incorporation compliance",
        ],
        color: "sky",
        iconId: "deposit-invoice",
      },
      {
        id: "entry-2",
        title: "Cross-Border Compliance",
        desc: "Ongoing FEMA and RBI compliance once your entity is on the register.",
        note: "FEMA & RBI",
        items: [
          "RBI reporting & annual FLA returns",
          "FEMA compliance reviews & filings",
          "External Commercial Borrowing (ECB) compliance",
          "Inbound remittance & banking documentation",
        ],
        color: "steel",
        iconId: "client-portal",
      },
      {
        id: "entry-3",
        title: "Legal Services",
        desc: "Contracts, founder agreements and IP protection for your Indian entity.",
        note: "Legal",
        items: [
          "Investment agreements (SHA, SSA, SPA)",
          "Founder, employment & vendor contracts",
          "Joint venture & partnership agreements",
          "Trademark filing & IP portfolio support",
        ],
        color: "lime-light",
        iconId: "agreements",
      },
      {
        id: "entry-4",
        title: "FDI and ODI",
        desc: "Structuring and reporting foreign investment into India and outbound investments from India.",
        note: "Investment",
        items: [
          "FDI structuring & inbound compliance",
          "FC-GPR, FC-TRS & FIRMS portal reporting",
          "ODI advisory & outbound filings",
          "Valuation support for share issues",
        ],
        color: "main",
        iconId: "reusable",
      },
    ],
  },
  {
    id: "p2",
    num: "02",
    phase: "Governance",
    title: "Corporate Governance",
    blurb: "ROC filings, boards, records",
    description:
      "Keep your Indian company in good standing with the Registrar of Companies, with board records and secretarial filings handled year-round.",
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
    id: "p3",
    num: "03",
    phase: "Transactions",
    title: "Corporate, Commercial & Transaction Advisory",
    blurb: "M&A, restructuring, commercial deals",
    description:
      "Advisory for growth-stage deals, entity changes and commercial arrangements as your India business scales.",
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
        desc: "Entity conversions, capital reorganization and NCLT approvals.",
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
        title: "Commercial & shareholder agreements",
        desc: "Transaction documentation, commercial contracts and valuation certificates for corporate actions.",
        note: "Commercial",
        items: [
          "Shareholder & subscription agreements",
          "Commercial, vendor & service contracts",
          "Valuation certificates (DCF / NAV)",
          "Financial modelling & deal support",
        ],
        color: "lime-light",
        iconId: "todays-plate",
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
    phase: "Due Diligence",
    title: "Due Diligence",
    blurb: "Legal, secretarial, tax and financial reviews",
    description:
      "Structured diligence for investments, acquisitions and lender requests, across legal, secretarial, tax and financial workstreams.",
    cards: [
      {
        id: "dd-1",
        title: "Legal Due Diligence",
        desc: "Review of contracts, litigation, regulatory exposure and intellectual property.",
        note: "Legal DD",
        items: [
          "Material contracts & commercial terms",
          "Litigation, disputes & regulatory notices",
          "Corporate authorisations & licences",
          "IP ownership, encumbrances & filings",
        ],
        color: "apricot",
        iconId: "qa-change-log",
      },
      {
        id: "dd-2",
        title: "Corporate Secretarial Due Diligence",
        desc: "ROC filings, registers, shareholding and governance compliance.",
        note: "Secretarial DD",
        items: [
          "ROC & MCA filing history",
          "Statutory registers & board records",
          "Shareholding, cap table & transfer trail",
          "Secretarial compliance & pending actions",
        ],
        color: "sage",
        iconId: "ai-meeting",
      },
      {
        id: "dd-3",
        title: "Tax Due Diligence",
        desc: "Direct tax, GST, transfer pricing and assessment exposure.",
        note: "Tax DD",
        items: [
          "Income tax, TDS & GST return review",
          "Transfer pricing & related-party transactions",
          "Open assessments, notices & disputes",
          "Tax provisioning & indemnity support",
        ],
        color: "sky",
        iconId: "time-tracking",
      },
      {
        id: "dd-4",
        title: "Financial Due Diligence",
        desc: "Books, working capital, earnings quality and financial models.",
        note: "Financial DD",
        items: [
          "Historical financials & management accounts",
          "Quality of earnings & normalisation",
          "Working capital & debt-like items",
          "Investor-ready financial models",
        ],
        color: "steel",
        iconId: "capacity-check",
      },
    ],
  },
];