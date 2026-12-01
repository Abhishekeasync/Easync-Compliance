import type { Prisma, PrismaClient } from "@prisma/client";
import type { JobHandler } from "../jobs/runner";
import { PermanentError } from "../jobs/errors";
import type { EmailSender } from "./sender";
import { adminNotice, userConfirmation, type LeadMail } from "./templates";

export function emailHandlers(prisma: PrismaClient, sender: EmailSender, adminEmails: string[]) {
  const load = (leadId: string) => loadLead(prisma, leadId);
  const handlers: { USER_CONFIRMATION: JobHandler; ADMIN_NOTIFY: JobHandler } = {
    USER_CONFIRMATION: async (job) => {
      const lead = await load(job.leadId);
      await sender.send(userConfirmation(lead));
    },
    ADMIN_NOTIFY: async (job) => {
      const lead = await load(job.leadId);
      await sender.send(adminNotice(lead, adminEmails));
    },
  };
  return handlers;
}

async function loadLead(prisma: PrismaClient, leadId: string): Promise<LeadMail> {
  const lead = await prisma.lead.findUnique({
    where: { id: leadId },
    select: {
      id: true,
      name: true,
      email: true,
      designation: true,
      company: true,
      country: true,
      phoneE164: true,
      need: true,
      industry: true,
      industryOther: true,
      flags: true,
    },
  });
  if (!lead) throw new PermanentError("lead missing");
  const flags = readFlags(lead.flags);
  return {
    id: lead.id,
    name: lead.name,
    email: lead.email,
    designation: lead.designation,
    company: lead.company,
    country: lead.country,
    phoneE164: lead.phoneE164,
    need: lead.need,
    industry: lead.industry,
    industryOther: lead.industryOther,
    repeat: flags.repeat,
    freeEmail: flags.freeEmail,
  };
}

function readFlags(flags: Prisma.JsonValue) {
  if (!flags || typeof flags !== "object" || Array.isArray(flags)) return { repeat: false, freeEmail: false };
  const record = flags as Record<string, unknown>;
  return {
    repeat: typeof record.repeatOf === "string" && record.repeatOf.length > 0,
    freeEmail: record.freeEmail === true,
  };
}
