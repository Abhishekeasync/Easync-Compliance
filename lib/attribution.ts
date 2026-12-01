export type Attribution = {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  gclid: string;
  fbclid: string;
  referrer: string;
  landingUrl: string;
};

const ATTRIBUTION_KEY = "easync_attribution";

export function readAttribution(search: string, href: string, referrer: string): Attribution {
  if (typeof window !== "undefined") {
    try {
      const stored = window.sessionStorage.getItem(ATTRIBUTION_KEY);
      if (stored) return JSON.parse(stored) as Attribution;
    } catch {
      // Ignore storage errors and fall back to current URL.
    }
  }
  return parseAttribution(search, href, referrer);
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const existing = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const current = parseAttribution(window.location.search, window.location.href, document.referrer);
    const hasCampaignParams = Boolean(
      current.utmSource || current.utmMedium || current.utmCampaign || current.gclid || current.fbclid,
    );
    if (!existing || hasCampaignParams) {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current));
    }
  } catch {
    // Ignore storage errors (e.g. private browsing).
  }
}

function parseAttribution(search: string, href: string, referrer: string): Attribution {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  return {
    utmSource: params.get("utm_source") ?? "",
    utmMedium: params.get("utm_medium") ?? "",
    utmCampaign: params.get("utm_campaign") ?? "",
    utmTerm: params.get("utm_term") ?? "",
    utmContent: params.get("utm_content") ?? "",
    gclid: params.get("gclid") ?? "",
    fbclid: params.get("fbclid") ?? "",
    referrer,
    landingUrl: href,
  };
}
