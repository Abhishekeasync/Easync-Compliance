import { sanitizeCell } from "./sanitize";

export const SHEET_HEADERS = [
  "Lead ID",
  "Submitted at",
  "Name",
  "Work email",
  "Designation",
  "Company",
  "Country",
  "Phone",
  "Need",
  "Industry",
  "Industry other",
  "Status",
] as const;

export type SheetHeader = (typeof SHEET_HEADERS)[number];
export type SheetValues = Record<SheetHeader, string>;

export type SheetLead = {
  id: string;
  createdAt: Date;
  name: string;
  email: string;
  designation: string;
  company: string;
  country: string;
  phoneE164: string | null;
  need: string;
  industry: string | null;
  industryOther: string | null;
};

export function toSheetValues(lead: SheetLead): SheetValues {
  return {
    "Lead ID": sanitizeCell(lead.id),
    "Submitted at": sanitizeCell(lead.createdAt.toISOString()),
    Name: sanitizeCell(lead.name),
    "Work email": sanitizeCell(lead.email),
    Designation: sanitizeCell(lead.designation),
    Company: sanitizeCell(lead.company),
    Country: sanitizeCell(lead.country),
    Phone: sanitizeCell(lead.phoneE164 ?? ""),
    Need: sanitizeCell(lead.need),
    Industry: sanitizeCell(lead.industry ?? ""),
    "Industry other": sanitizeCell(lead.industryOther ?? ""),
    Status: "new",
  };
}
