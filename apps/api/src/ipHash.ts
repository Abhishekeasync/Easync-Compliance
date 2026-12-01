import { createHmac } from "node:crypto";

export function hashIp(ip: string, pepper: string) {
  return createHmac("sha256", pepper).update(ip).digest("hex");
}
