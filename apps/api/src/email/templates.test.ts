import { describe, expect, it } from "vitest";
import { adminNotice, userConfirmation, type LeadMail } from "./templates";

const lead: LeadMail = {
  id: "lead-1",
  name: "Jane <script>",
  email: "jane@company.com",
  designation: "CEO",
  company: "A&B",
  country: "US",
  phoneE164: "+16502530000",
  need: "Set up an LLP",
  industry: "Manufacturing",
  industryOther: null,
  repeat: false,
  freeEmail: false,
};

describe("email templates", () => {
  it("escapes the person's details in the confirmation", () => {
    const message = userConfirmation(lead);
    expect(message.to).toEqual(["jane@company.com"]);
    expect(message.subject).toBe("We received your consultation request");
    expect(message.html).toContain("Jane &lt;script&gt;");
    expect(message.html).toContain("A&amp;B");
    expect(message.html).toContain("United States");
    expect(message.html).toContain("Set up an LLP");
    expect(message.html).toContain("lead-1");
    expect(message.html).not.toContain("<script>");
    expect(message.text).toContain("Jane <script>");
    expect(message.text).toContain("Company: A&B");
    expect(message.text).toContain("Reference ID: lead-1");
    expect(message.text).toContain("within one business day");
    expect(message.text).toContain("Contact@easynccompliances.com");
    expect(message.html).toContain("mailto:Contact@easynccompliances.com");
  });

  it("tags a repeat from a free address and escapes the notice", () => {
    const message = adminNotice({ ...lead, repeat: true, freeEmail: true }, ["advisor@easync.example"]);
    expect(message.to).toEqual(["advisor@easync.example"]);
    expect(message.subject).toBe("New consultation [Repeat] [Free email]");
    expect(message.html).toContain("A&amp;B");
    expect(message.html).not.toContain("A&B");
    expect(message.html).toContain("United States");
    expect(message.text).toContain("Lead ID: lead-1");
  });

  it("omits tags and blank optional fields", () => {
    const message = adminNotice({ ...lead, phoneE164: null, industry: null }, ["advisor@easync.example"]);
    expect(message.subject).toBe("New consultation");
    expect(message.text).not.toContain("Phone:");
    expect(message.text).not.toContain("Industry:");
  });
});
