import { getCountryCallingCode, isSupportedCountry } from "libphonenumber-js";

const displayNames = new Intl.DisplayNames(["en"], { type: "region" });

/** ISO 3166-1 alpha-2 assigned codes, plus Kosovo (XK). */
export const countryCodes = [
  "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ",
  "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ",
  "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ",
  "DE", "DJ", "DK", "DM", "DO", "DZ",
  "EC", "EE", "EG", "EH", "ER", "ES", "ET",
  "FI", "FJ", "FK", "FM", "FO", "FR",
  "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY",
  "HK", "HM", "HN", "HR", "HT", "HU",
  "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT",
  "JE", "JM", "JO", "JP",
  "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ",
  "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY",
  "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ",
  "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ",
  "OM",
  "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY",
  "QA",
  "RE", "RO", "RS", "RU", "RW",
  "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ",
  "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ",
  "UA", "UG", "UM", "US", "UY", "UZ",
  "VA", "VC", "VE", "VG", "VI", "VN", "VU",
  "WF", "WS",
  "XK",
  "YE", "YT",
  "ZA", "ZM", "ZW",
] as const;

const fallbackNames: Record<string, string> = {
  XK: "Kosovo",
};

export type Country = { code: (typeof countryCodes)[number]; name: string };

function regionName(code: string): string | null {
  try {
    const name = displayNames.of(code);
    if (name && name !== code) return name;
  } catch {
    // Intl can reject a code this runtime does not know.
  }
  return fallbackNames[code] ?? null;
}

export const countries: Country[] = countryCodes
  .map((code) => {
    const name = regionName(code);
    return name ? { code, name } : null;
  })
  .filter((country): country is Country => country !== null)
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

const countryCodeSet = new Set<string>(countries.map((country) => country.code));

export const countryNames = countries.map((country) => country.name);

export function isCountryCode(value: string): value is Country["code"] {
  return countryCodeSet.has(value);
}

export function getDialCode(code: string): string {
  return isSupportedCountry(code) ? `+${getCountryCallingCode(code)}` : "";
}
