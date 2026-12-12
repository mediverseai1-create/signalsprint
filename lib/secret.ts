import { createHash, timingSafeEqual } from "node:crypto";

export const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
export function bearerMatches(header: string | null, secret: string | undefined) {
  if (!secret || secret.length < 16 || !header?.startsWith("Bearer ")) return false;
  return timingSafeEqual(Buffer.from(sha256(header.slice(7))), Buffer.from(sha256(secret)));
}
