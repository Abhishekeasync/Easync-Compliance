import type { Prisma, PrismaClient } from "@prisma/client";
import type { LeadRequest } from "@easync/shared";
import { emailFlags } from "./emailFlags";

export const JOB_TYPES = ["USER_CONFIRMATION", "ADMIN_NOTIFY", "EXCEL_SYNC"] as const;

const HOUR_MS = 60 * 60 * 1000;

export type IngestResult =
  | { kind: "created"; id: string }
  | { kind: "existing"; id: string }
  | { kind: "rate_limited"; retryAfterSeconds: number };

export async function ingestLead(
  prisma: PrismaClient,
  lead: LeadRequest,
  ipHash: string | null,
  captchaUnverified = false,
): Promise<IngestResult> {
  const existing = await prisma.lead.findUnique({
    where: { clientEventId: lead.clientEventId },
    select: { id: true },
  });
  if (existing) return { kind: "existing", id: existing.id };

  const since = new Date(Date.now() - HOUR_MS);
  const recent = await prisma.lead.findMany({
    where: { email: lead.email, createdAt: { gte: since } },
    select: { createdAt: true },
    orderBy: { createdAt: "asc" },
  });
  if (recent.length >= 5) {
    const oldest = recent[0]?.createdAt.getTime() ?? Date.now();
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + HOUR_MS - Date.now()) / 1000));
    return { kind: "rate_limited", retryAfterSeconds };
  }

  try {
    const id = await prisma.$transaction(async (tx) => {
      const repeat = await tx.lead.findFirst({
        where: { email: lead.email, createdAt: { gte: new Date(Date.now() - 24 * HOUR_MS) } },
        select: { id: true },
        orderBy: { createdAt: "desc" },
      });
      const domains = emailFlags(lead.email);
      const flags: Prisma.InputJsonValue = {
        ...(repeat ? { repeatOf: repeat.id } : {}),
        ...(domains.freeEmail ? { freeEmail: true } : {}),
        ...(domains.disposable ? { disposable: true } : {}),
        ...(captchaUnverified ? { captchaUnverified: true } : {}),
      };
      const created = await tx.lead.create({
        data: {
          clientEventId: lead.clientEventId,
          name: lead.name,
          email: lead.email,
          designation: lead.designation,
          company: lead.company,
          country: lead.country,
          phoneE164: lead.phone,
          need: lead.need,
          industry: lead.industry,
          industryOther: lead.industryOther,
          utmSource: lead.attribution.utmSource,
          utmMedium: lead.attribution.utmMedium,
          utmCampaign: lead.attribution.utmCampaign,
          utmTerm: lead.attribution.utmTerm,
          utmContent: lead.attribution.utmContent,
          gclid: lead.attribution.gclid,
          fbclid: lead.attribution.fbclid,
          referrer: lead.attribution.referrer,
          landingUrl: lead.attribution.landingUrl,
          ipHash,
          flags,
        },
        select: { id: true },
      });
      const now = new Date();
      const types = JOB_TYPES.filter((type) => !(type === "USER_CONFIRMATION" && repeat));
      await tx.job.createMany({
        data: types.map((type) => ({
          leadId: created.id,
          type,
          status: "PENDING",
          attempts: 0,
          runAt: now,
        })),
      });
      return created.id;
    });
    return { kind: "created", id };
  } catch (error) {
    if (isClientEventConflict(error)) {
      const row = await prisma.lead.findUnique({
        where: { clientEventId: lead.clientEventId },
        select: { id: true },
      });
      if (row) return { kind: "existing", id: row.id };
    }
    throw error;
  }
}

function isClientEventConflict(error: unknown) {
  if (!error || typeof error !== "object" || !("code" in error)) return false;
  if (error.code !== "P2002") return false;
  const target = "meta" in error && error.meta && typeof error.meta === "object" && "target" in error.meta
    ? error.meta.target
    : undefined;
  const fields = Array.isArray(target) ? target.map(String) : typeof target === "string" ? [target] : [];
  return fields.some((field) => field.includes("client_event_id") || field.includes("clientEventId"));
}
