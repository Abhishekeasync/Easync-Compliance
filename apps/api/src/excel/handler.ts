import type { PrismaClient } from "@prisma/client";
import type { JobHandler } from "../jobs/runner";
import { PermanentError } from "../jobs/errors";
import { toSheetValues } from "./row";
import type { SheetWriter } from "./writer";

export function excelHandlers(prisma: PrismaClient, writer: SheetWriter) {
  const handlers: { EXCEL_SYNC: JobHandler } = {
    EXCEL_SYNC: async (job) => {
      const lead = await prisma.lead.findUnique({
        where: { id: job.leadId },
        select: {
          id: true,
          createdAt: true,
          name: true,
          email: true,
          designation: true,
          company: true,
          country: true,
          phoneE164: true,
          need: true,
          industry: true,
          industryOther: true,
        },
      });
      if (!lead) throw new PermanentError("lead missing");
      await writer.append(lead.id, toSheetValues(lead), job.attempts);
    },
  };
  return handlers;
}
