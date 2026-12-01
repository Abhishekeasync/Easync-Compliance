import { prisma } from "./db";
import { emailSettings, excelSettings, loadEnv } from "./env";
import { emailHandlers } from "./email/handlers";
import { resendDomainReady, resendSender } from "./email/sender";
import { excelHandlers } from "./excel/handler";
import { graphSheetWriter } from "./excel/writer";
import { startRunner } from "./jobs/runner";
import type { ClaimedJob } from "./jobs/queue";

const env = loadEnv();
const mail = emailSettings(env);
const sheet = excelSettings(env);
const mailReady = mail ? await resendDomainReady(mail.apiKey, mail.from) : false;
if (mail && !mailReady) console.error("email domain not verified");

try {
  await prisma.$queryRaw`SELECT 1`;
} catch {
  console.error("database unreachable");
  process.exit(1);
}

function alertDead(job: ClaimedJob) {
  console.error(JSON.stringify({ msg: "job dead", jobId: job.id, leadId: job.leadId, type: job.type }));
}

const runner = startRunner({
  prisma,
  handlers: {
    ...(mail && mailReady ? emailHandlers(prisma, resendSender({ apiKey: mail.apiKey, from: mail.from }), mail.adminEmails) : {}),
    ...(sheet ? excelHandlers(prisma, graphSheetWriter(sheet)) : {}),
  },
  onDead: alertDead,
});

async function stop() {
  await runner.stop();
  await prisma.$disconnect();
  process.exit(0);
}

process.on("SIGINT", () => {
  void stop();
});
process.on("SIGTERM", () => {
  void stop();
});
