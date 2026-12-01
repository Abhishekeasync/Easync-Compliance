import { isSupportedCountry, parsePhoneNumberFromString } from "libphonenumber-js";
import { z } from "zod";
import { isCountryCode } from "./countries";
import { INDUSTRY_OTHER, industries, isListed, needs } from "./options";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const messages = {
  name: "Please enter your name.",
  email: "Please enter a valid email.",
  designation: "Please enter your designation.",
  company: "Please enter your company.",
  country: "Please select a country.",
  industry: "Please choose an industry.",
  industryOther: "Please specify your industry.",
  need: "Please choose an option.",
  phone: "Please enter a valid phone number.",
} as const;

function issue(ctx: z.RefinementCtx, path: string, message: string) {
  ctx.addIssue({ code: z.ZodIssueCode.custom, path: [path], message });
}

function parsedPhone(phone: string, country: string) {
  if (phone === "") return undefined;
  const region = isSupportedCountry(country) ? country : undefined;
  return parsePhoneNumberFromString(phone, region);
}

const leadFields = {
  name: z.string().trim(),
  email: z.string().trim(),
  designation: z.string().trim(),
  company: z.string().trim(),
  phone: z.string().trim(),
  country: z.string().trim(),
  industry: z.string().trim(),
  industryOther: z.string().trim(),
  need: z.string().trim(),
};

function refineLead(value: { [K in keyof typeof leadFields]: string }, ctx: z.RefinementCtx) {
  if (value.name.length < 2) issue(ctx, "name", messages.name);
  if (!emailRe.test(value.email)) issue(ctx, "email", messages.email);
  if (value.designation.length < 2) issue(ctx, "designation", messages.designation);
  if (value.company.length < 1) issue(ctx, "company", messages.company);
  if (!isCountryCode(value.country)) issue(ctx, "country", messages.country);

  if (value.industry !== "" && !isListed(industries, value.industry)) {
    issue(ctx, "industry", messages.industry);
  }

  if (value.industry === INDUSTRY_OTHER && value.industryOther.length < 2) {
    issue(ctx, "industryOther", messages.industryOther);
  }

  if (!isListed(needs, value.need)) issue(ctx, "need", messages.need);

  if (value.phone !== "" && !parsedPhone(value.phone, value.country)?.isValid()) {
    issue(ctx, "phone", messages.phone);
  }
}

function toLead(value: { [K in keyof typeof leadFields]: string }) {
  return {
    name: value.name,
    email: value.email.toLowerCase(),
    designation: value.designation,
    company: value.company,
    phone: value.phone === "" ? null : (parsedPhone(value.phone, value.country)?.number ?? null),
    country: value.country,
    need: value.need,
    industry: value.industry === "" ? null : value.industry,
    industryOther: value.industry === INDUSTRY_OTHER ? value.industryOther : null,
  };
}

function blankToNull(value: string | undefined) {
  const trimmed = value?.trim() ?? "";
  return trimmed === "" ? null : trimmed;
}

const attributionSchema = z
  .object({
    utmSource: z.string().trim().max(255).optional(),
    utmMedium: z.string().trim().max(255).optional(),
    utmCampaign: z.string().trim().max(255).optional(),
    utmTerm: z.string().trim().max(255).optional(),
    utmContent: z.string().trim().max(255).optional(),
    gclid: z.string().trim().max(255).optional(),
    fbclid: z.string().trim().max(255).optional(),
    referrer: z.string().trim().max(2048).optional(),
    landingUrl: z.string().trim().max(2048).optional(),
  })
  .optional();

export const leadFormSchema = z.object(leadFields).superRefine(refineLead).transform(toLead);

const requestLeadFields = {
  ...leadFields,
  phone: z.preprocess((value) => (value == null ? "" : value), z.string().trim()),
};

export const leadRequestSchema = z
  .object({
    ...requestLeadFields,
    companyWebsite: z.string().trim().max(2048).optional(),
    clientEventId: z.string().trim().uuid("A valid submission id is required."),
    captchaToken: z.string().trim().min(1).optional(),
    attribution: attributionSchema,
  })
  .superRefine((value, ctx) => {
    if (value.companyWebsite?.trim()) {
      issue(ctx, "email", messages.email);
      return;
    }
    refineLead(value as { [K in keyof typeof leadFields]: string }, ctx);
  })
  .transform((value) => ({
    ...toLead(value as { [K in keyof typeof leadFields]: string }),
    clientEventId: value.clientEventId,
    captchaToken: value.captchaToken,
    attribution: {
      utmSource: blankToNull(value.attribution?.utmSource),
      utmMedium: blankToNull(value.attribution?.utmMedium),
      utmCampaign: blankToNull(value.attribution?.utmCampaign),
      utmTerm: blankToNull(value.attribution?.utmTerm),
      utmContent: blankToNull(value.attribution?.utmContent),
      gclid: blankToNull(value.attribution?.gclid),
      fbclid: blankToNull(value.attribution?.fbclid),
      referrer: blankToNull(value.attribution?.referrer),
      landingUrl: blankToNull(value.attribution?.landingUrl),
    },
  }));

export type LeadFormInput = z.input<typeof leadFormSchema>;
export type LeadForm = z.output<typeof leadFormSchema>;
export type LeadRequestInput = z.input<typeof leadRequestSchema>;
export type LeadRequest = z.output<typeof leadRequestSchema>;
