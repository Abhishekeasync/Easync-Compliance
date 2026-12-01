import { describe, expect, it } from "vitest";
import { countries, isCountryCode } from "./countries";
import { leadFormSchema, leadRequestSchema } from "./lead";
import { INDUSTRY_OTHER, industries, needs } from "./options";

const valid = {
  name: "Jane Carter",
  email: "Jane@Company.com",
  designation: "CEO",
  company: "Acme",
  phone: "",
  country: "US",
  industry: "",
  industryOther: "",
  need: "Set up an LLP",
};

function messages(input: Record<string, string>) {
  const result = leadFormSchema.safeParse(input);
  if (result.success) return {};
  const out: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0]);
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

describe("option lists", () => {
  it("keeps the exact need and industry labels", () => {
    expect(needs).toEqual([
      "Set up a subsidiary (Private Limited)",
      "Set up an LLP",
      "Branch, liaison or project office",
      "Registrations or licences only",
      "Compliance for an existing Indian entity",
      "Not sure yet, need advice",
    ]);
    expect(industries).toContain(INDUSTRY_OTHER);
    expect(industries).not.toContain("other");
  });

  it("exposes ISO codes and a display name for every country", () => {
    expect(isCountryCode("US")).toBe(true);
    expect(isCountryCode("United States")).toBe(false);
    expect(countries.find((country) => country.code === "US")?.name).toMatch(/United States/);
    expect(countries.find((country) => country.code === "XK")?.name).toBeTruthy();
    expect(new Set(countries.map((country) => country.code)).size).toBe(countries.length);
  });
});

describe("leadFormSchema", () => {
  it("accepts a lead with no phone and no industry", () => {
    const result = leadFormSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data).toEqual({
      name: "Jane Carter",
      email: "jane@company.com",
      designation: "CEO",
      company: "Acme",
      phone: null,
      country: "US",
      need: "Set up an LLP",
      industry: null,
      industryOther: null,
    });
  });

  it("trims text fields", () => {
    const result = leadFormSchema.safeParse({
      ...valid,
      name: "  Jo  ",
      company: "  Acme  ",
      designation: "  CFO  ",
    });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.name).toBe("Jo");
    expect(result.data.company).toBe("Acme");
    expect(result.data.designation).toBe("CFO");
  });

  it("rejects an empty form on every required field at once", () => {
    expect(
      messages({
        ...valid,
        name: " ",
        email: "",
        designation: " ",
        company: " ",
        country: "",
        need: "",
      }),
    ).toEqual({
      name: "Please enter your name.",
      email: "Please enter a valid email.",
      designation: "Please enter your designation.",
      company: "Please enter your company.",
      country: "Please select a country.",
      need: "Please choose an option.",
    });
  });

  it("rejects a one-character name or designation and a blank company", () => {
    expect(messages({ ...valid, name: "J" }).name).toBe("Please enter your name.");
    expect(messages({ ...valid, designation: "C" }).designation).toBe("Please enter your designation.");
    expect(messages({ ...valid, company: "   " }).company).toBe("Please enter your company.");
    expect(leadFormSchema.safeParse({ ...valid, company: "A" }).success).toBe(true);
  });

  it("rejects a malformed email and lowercases a valid one", () => {
    expect(messages({ ...valid, email: "jane@company" }).email).toBe("Please enter a valid email.");
    const result = leadFormSchema.safeParse({ ...valid, email: "  Jane@Company.com " });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.email).toBe("jane@company.com");
  });

  it("stores an ISO country code and rejects a display name", () => {
    expect(messages({ ...valid, country: "United States" }).country).toBe("Please select a country.");
    expect(leadFormSchema.safeParse({ ...valid, country: "GB" }).success).toBe(true);
  });

  it("allows a known industry and rejects an unknown one", () => {
    const selected = leadFormSchema.safeParse({ ...valid, industry: "Manufacturing", industryOther: "ignored" });
    expect(selected.success).toBe(true);
    if (!selected.success) return;
    expect(selected.data.industry).toBe("Manufacturing");
    expect(selected.data.industryOther).toBeNull();
    expect(messages({ ...valid, industry: "other" }).industry).toBe("Please choose an industry.");
  });

  it("requires a specified industry only when Other is selected", () => {
    expect(messages({ ...valid, industry: INDUSTRY_OTHER, industryOther: "" }).industryOther).toBe(
      "Please specify your industry.",
    );
    expect(messages({ ...valid, industry: INDUSTRY_OTHER, industryOther: "  A  " }).industryOther).toBe(
      "Please specify your industry.",
    );
    const result = leadFormSchema.safeParse({
      ...valid,
      industry: INDUSTRY_OTHER,
      industryOther: "  Climate tech  ",
    });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.industry).toBe("Other");
    expect(result.data.industryOther).toBe("Climate tech");
  });

  it("ignores industry other text when industry is empty", () => {
    const result = leadFormSchema.safeParse({ ...valid, industry: "", industryOther: "Climate tech" });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.industry).toBeNull();
    expect(result.data.industryOther).toBeNull();
  });

  it("accepts only the exact need labels", () => {
    expect(messages({ ...valid, need: "llp" }).need).toBe("Please choose an option.");
    for (const need of needs) {
      expect(leadFormSchema.safeParse({ ...valid, need }).success).toBe(true);
    }
  });

  it("normalizes a valid phone to E.164 and rejects an invalid one", () => {
    const local = leadFormSchema.safeParse({ ...valid, country: "US", phone: "650-253-0000" });
    expect(local.success).toBe(true);
    if (!local.success) return;
    expect(local.data.phone).toBe("+16502530000");

    const uk = leadFormSchema.safeParse({ ...valid, country: "GB", phone: "020 7946 0958" });
    expect(uk.success).toBe(true);
    if (!uk.success) return;
    expect(uk.data.phone).toBe("+442079460958");

    expect(messages({ ...valid, phone: "123" }).phone).toBe("Please enter a valid phone number.");
  });

  it("accepts an international number when the selected country has no calling code", () => {
    const empty = leadFormSchema.safeParse({ ...valid, country: "AQ", phone: "" });
    expect(empty.success).toBe(true);

    expect(messages({ ...valid, country: "AQ", phone: "6502530000" }).phone).toBe(
      "Please enter a valid phone number.",
    );

    const international = leadFormSchema.safeParse({ ...valid, country: "AQ", phone: "+16502530000" });
    expect(international.success).toBe(true);
    if (!international.success) return;
    expect(international.data.phone).toBe("+16502530000");
  });

  it("reports phone and industry-other errors together", () => {
    expect(
      messages({
        ...valid,
        industry: INDUSTRY_OTHER,
        industryOther: "",
        phone: "123",
      }),
    ).toMatchObject({
      industryOther: "Please specify your industry.",
      phone: "Please enter a valid phone number.",
    });
  });
});

describe("leadRequestSchema", () => {
  const request = {
    ...valid,
    clientEventId: "4f6d4d1e-6a1c-4e3a-9c1b-6d0e2f4a8b10",
    captchaToken: "token",
    attribution: {
      utmSource: " google ",
      utmMedium: "",
      gclid: "abc",
      landingUrl: "http://localhost:3000/",
    },
  };

  it("carries the submission id, captcha token, and attribution", () => {
    const result = leadRequestSchema.safeParse(request);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.clientEventId).toBe(request.clientEventId);
    expect(result.data.captchaToken).toBe("token");
    expect(result.data.email).toBe("jane@company.com");
    expect(result.data.attribution).toMatchObject({
      utmSource: "google",
      utmMedium: null,
      gclid: "abc",
      fbclid: null,
      landingUrl: "http://localhost:3000/",
    });
  });

  it("accepts an empty optional phone", () => {
    const result = leadRequestSchema.safeParse({ ...request, phone: "" });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.phone).toBeNull();
  });

  it("treats null phone as empty", () => {
    const result = leadRequestSchema.safeParse({ ...request, phone: null });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.phone).toBeNull();
  });

  it("accepts a request without a captcha token", () => {
    const { captchaToken: _omit, ...rest } = request;
    const result = leadRequestSchema.safeParse(rest);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.captchaToken).toBeUndefined();
  });

  it("rejects when the honeypot is filled", () => {
    const result = leadRequestSchema.safeParse({ ...request, companyWebsite: "https://spam.example" });
    expect(result.success).toBe(false);
    if (result.success) return;
    const fields = Object.fromEntries(result.error.issues.map((issue) => [issue.path.join("."), issue.message]));
    expect(fields.email).toBe("Please enter a valid email.");
  });

  it("rejects a bad submission id", () => {
    const result = leadRequestSchema.safeParse({ ...request, clientEventId: "nope" });
    expect(result.success).toBe(false);
    if (result.success) return;
    const fields = Object.fromEntries(result.error.issues.map((issue) => [issue.path.join("."), issue.message]));
    expect(fields.clientEventId).toBeTruthy();
  });

  it("still rejects an invalid lead when the envelope is present", () => {
    const result = leadRequestSchema.safeParse({ ...request, company: " ", country: "United States" });
    expect(result.success).toBe(false);
    if (result.success) return;
    const paths = result.error.issues.map((issue) => issue.path[0]);
    expect(paths).toContain("company");
    expect(paths).toContain("country");
  });
});
