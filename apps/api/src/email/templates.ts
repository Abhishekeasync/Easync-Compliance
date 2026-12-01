import { escapeHtml, oneLine } from "./escape";
import type { OutboundEmail } from "./sender";

export type LeadMail = {
  id: string;
  name: string;
  email: string;
  designation: string;
  company: string;
  country: string;
  phoneE164: string | null;
  need: string;
  industry: string | null;
  industryOther: string | null;
  repeat: boolean;
  freeEmail: boolean;
};

const confirmationSubject = "We received your consultation request";

export function userConfirmation(lead: LeadMail): OutboundEmail {
  const name = oneLine(lead.name);
  const text = [`Hello ${name},`, "", "Thank you. A senior advisor will be in touch within one business day.", "", "Easync Compliances"].join("\n");
  const html = [
    `<p>Hello ${escapeHtml(name)},</p>`,
    "<p>Thank you. A senior advisor will be in touch within one business day.</p>",
    "<p>Easync Compliances</p>",
  ].join("");
  return { to: [lead.email], subject: confirmationSubject, text, html };
}

export function adminNotice(lead: LeadMail, adminEmails: string[]): OutboundEmail {
  const tags = [lead.repeat ? "[Repeat]" : "", lead.freeEmail ? "[Free email]" : ""].filter(Boolean);
  const subject = oneLine(["New consultation", ...tags].join(" "));
  const lines = [
    ["Name", lead.name],
    ["Work email", lead.email],
    ["Designation", lead.designation],
    ["Company", lead.company],
    ["Country", countryName(lead.country)],
    ["Phone", lead.phoneE164 ?? ""],
    ["Need", lead.need],
    ["Industry", lead.industry ?? ""],
    ["Industry details", lead.industryOther ?? ""],
    ["Lead ID", lead.id],
  ].filter(([, value]) => value !== "");
  const text = lines.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = lines.map(([label, value]) => `<p><strong>${escapeHtml(label ?? "")}</strong> ${escapeHtml(value ?? "")}</p>`).join("");
  return { to: adminEmails, subject, text, html };
}

function countryName(code: string) {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
