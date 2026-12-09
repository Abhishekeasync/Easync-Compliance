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
  const company = oneLine(lead.company);
  const need = oneLine(lead.need);
  const country = countryName(lead.country);
  const reference = oneLine(lead.id);

  const summaryRows: Array<[string, string]> = [
    ["Company", company],
    ["Country", country],
    ["Request", need],
    ["Reference ID", reference],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  const text = [
    `Hello ${name},`,
    "",
    "Thank you for reaching out to Easync Compliances. We have received your consultation request.",
    "",
    "Request summary:",
    ...summaryRows.map(([label, value]) => `- ${label}: ${value}`),
    "",
    "What happens next:",
    "A senior advisor will review your details and be in touch within one business day.",
    "",
    "If you have any questions in the meantime, reply to this email or contact us at Contact@easynccompliances.com.",
    "",
    "Best regards,",
    "Easync Compliances",
  ].join("\n");

  const summaryHtml = summaryRows
    .map(
      ([label, value]) =>
        `<tr>` +
        `<td style="padding:8px 0;color:#64748b;font-size:13px;width:120px;vertical-align:top;">${escapeHtml(label)}</td>` +
        `<td style="padding:8px 0;color:#0f172a;font-size:13px;font-weight:500;vertical-align:top;">${escapeHtml(value)}</td>` +
        `</tr>`,
    )
    .join("");

  const html = [
    `<div style="background-color:#f8fafc;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;line-height:1.6;">`,
    `<div style="max-width:560px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">`,
    `<div style="background-color:#0f172a;padding:20px 28px;">`,
    `<span style="color:#ffffff;font-size:16px;font-weight:600;letter-spacing:0.2px;">Easync Compliances</span>`,
    `</div>`,
    `<div style="padding:28px;">`,
    `<p style="margin:0 0 16px;font-size:16px;font-weight:600;color:#0f172a;">Hello ${escapeHtml(name)},</p>`,
    `<p style="margin:0 0 20px;font-size:14px;color:#334155;">Thank you for reaching out to Easync Compliances. We have received your consultation request and logged it with our advisory team.</p>`,
    `<div style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px 20px;margin:0 0 20px;">`,
    `<p style="margin:0 0 8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.6px;color:#475569;">Request summary</p>`,
    `<table role="presentation" style="width:100%;border-collapse:collapse;">${summaryHtml}</table>`,
    `</div>`,
    `<p style="margin:0 0 6px;font-size:14px;font-weight:600;color:#0f172a;">What happens next</p>`,
    `<p style="margin:0 0 20px;font-size:14px;color:#334155;">A senior advisor will review your requirements and be in touch within one business day.</p>`,
    `<p style="margin:0 0 24px;font-size:14px;color:#334155;">If you have any questions in the meantime, reply to this email or contact us at <a href="mailto:Contact@easynccompliances.com" style="color:#0f172a;text-decoration:underline;">Contact@easynccompliances.com</a>.</p>`,
    `<p style="margin:0;font-size:14px;color:#334155;">Best regards,<br><strong style="color:#0f172a;">Easync Compliances</strong></p>`,
    `</div>`,
    `<div style="background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:14px 28px;font-size:12px;color:#64748b;">`,
    `This is an automated confirmation of your consultation request. Contact us at <a href="mailto:Contact@easynccompliances.com" style="color:#64748b;text-decoration:underline;">Contact@easynccompliances.com</a>.`,
    `</div>`,
    `</div>`,
    `</div>`,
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
