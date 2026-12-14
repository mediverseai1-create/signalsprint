import { resolveCname, resolveMx, resolveTxt } from "node:dns/promises";

const txt = async (h: string) => { try { return (await resolveTxt(h)).map((p) => p.join("")); } catch { return []; } };

export async function checkDomain(domain: string, selector?: string) {
  const mx = await resolveMx(domain).catch(() => []);
  const spf = (await txt(domain)).find((r) => r.startsWith("v=spf1"));
  const dmarc = (await txt(`_dmarc.${domain}`)).find((r) => r.startsWith("v=DMARC1"));
  const selectors = [selector, "google", "selector1", "selector2", "default", "k1", "s1", "mail"].filter(Boolean) as string[];
  const hits = await Promise.all(selectors.map(async (s) => {
    const h = `${s}._domainkey.${domain}`;
    return (await txt(h)).some((r) => /(^|;)\s*p=[A-Za-z0-9+/]/.test(r)) || (await resolveCname(h).catch(() => [])).length > 0;
  }));
  const dkim = selectors[hits.indexOf(true)] ?? "";
  const items = [
    { name: "MX", ok: mx.length > 0, detail: mx.map((m) => m.exchange).join(", "), fix: "Add the MX records given by your mail provider." },
    { name: "SPF", ok: !!spf, detail: spf ?? "", fix: "Publish one TXT record on the root, for example: v=spf1 include:YOUR_PROVIDER ~all" },
    { name: "DKIM", ok: !!dkim, detail: dkim ? `selector ${dkim}` : "", fix: "Enable DKIM signing with your provider and publish its key, or enter your selector above." },
    { name: "DMARC", ok: !!dmarc, detail: dmarc ?? "", fix: `Add a TXT record at _dmarc.${domain}: v=DMARC1; p=none; rua=mailto:you@${domain}` },
  ];
  return { items, score: items.filter((i) => i.ok).length };
}
