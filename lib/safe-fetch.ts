import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";

const blocked = new BlockList();
for (const [a, p] of [["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["224.0.0.0", 4], ["240.0.0.0", 4]] as const) blocked.addSubnet(a, p, "ipv4");
for (const [a, p] of [["::", 127], ["64:ff9b::", 96], ["fc00::", 7], ["fe80::", 10], ["ff00::", 8]] as const) blocked.addSubnet(a, p, "ipv6");

export function isPrivate(ip: string) {
  const v = isIP(ip);
  return !v || blocked.check(ip, v === 4 ? "ipv4" : "ipv6");
}

/** fetch() for user-supplied URLs: public http(s) hosts only, redirects re-checked, size and time limited. */
export async function safeFetch(input: string, init: RequestInit = {}, maxBytes = 600_000): Promise<{ status: number; text: string }> {
  let url = new URL(input);
  for (let hop = 0; hop < 4; hop++) {
    if (!/^https?:$/.test(url.protocol) || url.username || (url.port && !["80", "443"].includes(url.port))) throw new Error("URL not allowed");
    const host = url.hostname.replace(/^\[|\]$/g, "");
    const addrs = isIP(host) ? [{ address: host }] : await lookup(host, { all: true });
    if (!addrs.length || addrs.some((a) => isPrivate(a.address))) throw new Error("URL not allowed");
    const res = await fetch(url, { ...init, redirect: "manual", signal: AbortSignal.timeout(8000) });
    const next = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && next) { url = new URL(next, url); continue; }
    const chunks: Uint8Array[] = []; let size = 0;
    const reader = res.body?.getReader();
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); size += value.length;
      if (size >= maxBytes) { await reader.cancel(); break; }
    }
    return { status: res.status, text: Buffer.concat(chunks).toString("utf8") };
  }
  throw new Error("Too many redirects");
}
