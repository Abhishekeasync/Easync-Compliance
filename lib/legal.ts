export const legalMeta = {
  company: "Easync Compliances",
  firm: "Teotia & Co.",
  contactEmail: "[EMAIL]",
  lastUpdated: "1 December 2025",
  jurisdiction: "India",
} as const;

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

export const privacySections: readonly LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      `${legalMeta.company} (“we”, “us”, “our”) is operated by ${legalMeta.firm}. We help companies and founders set up and maintain compliance for Indian entities. This privacy policy explains what personal data we collect, how we use it, and the choices you have when you use our website or engage our services.`,
      "By using this website or submitting an enquiry, you agree to the practices described here. If you do not agree, please do not use the site or share personal data with us.",
    ],
  },
  {
    id: "data-we-collect",
    title: "Information we collect",
    paragraphs: ["We may collect the following categories of information:"],
    bullets: [
      "Contact details you provide (such as name, work email, phone number, company name and role).",
      "Enquiry and consultation details, including the information you share about your India entry plans.",
      "Technical data from your visit (such as IP address, browser type, device information and pages viewed), typically via cookies or similar technologies where permitted.",
      "Records created when we deliver professional services, including correspondence and documents you share for compliance work.",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    paragraphs: ["We use personal data to:"],
    bullets: [
      "Respond to enquiries and schedule consultations.",
      "Provide incorporation, registration, reporting and ongoing compliance services you request.",
      "Send service-related updates, reminders and administrative messages.",
      "Improve our website, security and client experience.",
      "Meet legal, regulatory and professional obligations applicable to our practice.",
    ],
  },
  {
    id: "legal-bases",
    title: "Legal basis",
    paragraphs: [
      "Where applicable law requires a legal basis for processing, we rely on your consent (for example when you submit a form), performance of a contract or steps prior to entering a contract, legitimate interests in operating and improving our practice (balanced against your rights), and compliance with legal obligations.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing and disclosures",
    paragraphs: [
      "We do not sell your personal data. We may share information with trusted service providers who assist us (such as hosting, email delivery, CRM or document tools), government or regulatory authorities when required for filings you authorise, and professional advisers where necessary. We require processors to protect data and use it only for the purpose we specify.",
    ],
  },
  {
    id: "retention",
    title: "Retention",
    paragraphs: [
      "We keep personal data only as long as needed for the purposes above, including statutory limitation periods and record-keeping rules that apply to Chartered Accountant and company-secretarial practice in India.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "We use reasonable administrative, technical and organisational measures to protect personal data. No method of transmission or storage is completely secure; we cannot guarantee absolute security.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    paragraphs: [
      "Depending on applicable law, you may have rights to access, correct, delete or restrict use of your personal data, object to certain processing, withdraw consent where processing is consent-based, and lodge a complaint with a supervisory authority. To exercise these rights, contact us using the details below.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    paragraphs: [
      "Our site may use essential cookies to function and, where enabled, analytics cookies to understand usage. You can control cookies through your browser settings. Disabling some cookies may affect site functionality.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The “Last updated” date at the top of this page will change when we do. Material changes may also be noted on the website.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      `For privacy-related questions or requests, email ${legalMeta.contactEmail} or write to ${legalMeta.company}, ${legalMeta.firm}, ${legalMeta.jurisdiction}.`,
    ],
  },
];

export const termsSections: readonly LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement",
    paragraphs: [
      `These terms govern your use of the ${legalMeta.company} website (“Site”) operated by ${legalMeta.firm}. By accessing the Site, you agree to these terms. If you do not agree, do not use the Site.`,
      "Separate engagement letters, proposals or service agreements apply when you become a client. If there is a conflict between those documents and these terms regarding paid services, the engagement documents prevail.",
    ],
  },
  {
    id: "not-advice",
    title: "No professional advice on the Site",
    paragraphs: [
      "Content on the Site is for general information about India entry and compliance. It is not legal, tax, regulatory or investment advice for your specific situation. You should obtain advice tailored to your facts before relying on any information here or deciding on a structure, filing or transaction.",
    ],
  },
  {
    id: "permitted-use",
    title: "Permitted use",
    paragraphs: ["You may use the Site only for lawful purposes. You must not:"],
    bullets: [
      "Attempt to gain unauthorised access to our systems or data.",
      "Interfere with the Site’s operation or security.",
      "Copy, scrape or republish substantial parts of the Site without our written permission.",
      "Use the Site in a way that violates applicable law or third-party rights.",
    ],
  },
  {
    id: "enquiries",
    title: "Enquiries and consultations",
    paragraphs: [
      "Submitting a form or booking a consultation does not create a client relationship until we confirm engagement in writing. We may decline or defer work at our discretion, including where there is a conflict of interest or incomplete information.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    paragraphs: [
      "The Site’s design, text, logos and other materials are owned by us or our licensors and are protected by applicable intellectual property laws. You may view and print pages for personal, non-commercial reference. Any other use requires our prior written consent.",
    ],
  },
  {
    id: "third-party",
    title: "Third-party links",
    paragraphs: [
      "The Site may link to third-party websites or tools. We are not responsible for their content, policies or practices. Your use of third-party services is at your own risk.",
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimers",
    paragraphs: [
      'The Site and its content are provided "as is" and "as available" without warranties of any kind, whether express or implied, to the fullest extent permitted by law. We do not warrant that the Site will be uninterrupted, error-free or free of harmful components.',
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by law, we are not liable for any indirect, incidental, special, consequential or punitive damages, or for loss of profits, data or goodwill, arising from your use of the Site. Our total liability for claims relating to the Site is limited to INR 10,000 unless mandatory law requires otherwise.",
    ],
  },
  {
    id: "indemnity",
    title: "Indemnity",
    paragraphs: [
      "You agree to indemnify and hold harmless us and our partners, employees and agents from claims, losses and expenses (including reasonable legal fees) arising from your misuse of the Site or breach of these terms.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing law",
    paragraphs: [
      `These terms are governed by the laws of ${legalMeta.jurisdiction}. Courts in India shall have exclusive jurisdiction over disputes arising from these terms or use of the Site, subject to any mandatory consumer protections that apply to you.`,
    ],
  },
  {
    id: "changes-terms",
    title: "Changes",
    paragraphs: [
      "We may revise these terms at any time. Continued use of the Site after changes are posted constitutes acceptance of the revised terms.",
    ],
  },
  {
    id: "contact-terms",
    title: "Contact",
    paragraphs: [
      `Questions about these terms: ${legalMeta.contactEmail}.`,
    ],
  },
];