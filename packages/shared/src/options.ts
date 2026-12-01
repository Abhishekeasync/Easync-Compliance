export const needs = [
  "Set up a subsidiary (Private Limited)",
  "Set up an LLP",
  "Branch, liaison or project office",
  "Registrations or licences only",
  "Compliance for an existing Indian entity",
  "Not sure yet, need advice",
] as const;

export const industries = [
  "Technology & Software",
  "Manufacturing",
  "Financial Services",
  "Healthcare & Life Sciences",
  "E-commerce & Consumer",
  "Professional Services",
  "Energy & Infrastructure",
  "Logistics & Supply Chain",
  "Education & EdTech",
  "Real Estate & Construction",
  "Other",
] as const;

/** Exact select value. The visible label is the same string. */
export const INDUSTRY_OTHER = "Other" as const;

export function isListed<T extends readonly string[]>(list: T, value: string): value is T[number] {
  return (list as readonly string[]).includes(value);
}
