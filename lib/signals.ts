import type { SupabaseClient } from "@supabase/supabase-js";
import { safeFetch } from "./safe-fetch";

type Company = { id: string; name: string; domain: string | null; job_board: string | null; site_snapshot: string | null };
type Found = { type: string; title: string; url: string | null };

const decode = (s: string) => s.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();

export async function siteText(domain: string) {
  const { status, text } = await safeFetch(`https://${domain}`);
  if (status >= 400) throw new Error(`The website answered with status ${status}.`);
  const title = decode(text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const desc = decode(text.match(/<meta[^>]+name=["']description["'][^>]+content="([^"]*)"/i)?.[1] ?? "");
  const body = text.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 6000);
  return { head: `${title} — ${desc}`.slice(0, 500), body };
}

async function hiring(board: string): Promise<Found[]> {
  const slug = encodeURIComponent(board);
  const gh = await safeFetch(`https://boards-api.greenhouse.io/v1/boards/${slug}/jobs`, {}, 2_000_000);
  if (gh.status === 200) return (JSON.parse(gh.text).jobs ?? []).map((j: { title: string; absolute_url: string }) => ({ type: "hiring", title: `Hiring: ${j.title}`, url: j.absolute_url }));
  const lv = await safeFetch(`https://api.lever.co/v0/postings/${slug}?mode=json`, {}, 2_000_000);
  if (lv.status === 200) return JSON.parse(lv.text).map((j: { text: string; hostedUrl: string }) => ({ type: "hiring", title: `Hiring: ${j.text}`, url: j.hostedUrl }));
  throw new Error("No public job board found with that name.");
}

async function news(name: string): Promise<Found[]> {
  const q = encodeURIComponent(`"${name}" when:30d`);
  const { status, text } = await safeFetch(`https://news.google.com/rss/search?q=${q}&hl=en-US&gl=US&ceid=US:en`);
  if (status !== 200) throw new Error("News feed unavailable.");
  return [...text.matchAll(/<item>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<link>([\s\S]*?)<\/link>/g)].slice(0, 5).map((m) => ({ type: "news", title: decode(m[1]), url: decode(m[2]) }));
}

/** Runs every available check for one company and stores only signals not seen before. */
export async function scanCompany(db: SupabaseClient, ws: string, c: Company) {
  const found: Found[] = [], problems: string[] = [];
  const tryRun = async (label: string, fn: () => Promise<void>) => { try { await fn(); } catch (e) { problems.push(`${label}: ${e instanceof Error ? e.message : "failed"}`); } };
  if (c.job_board) await tryRun("jobs", async () => { found.push(...(await hiring(c.job_board!)).slice(0, 15)); });
  await tryRun("news", async () => { found.push(...(await news(c.name))); });
  if (c.domain) await tryRun("website", async () => {
    const { head } = await siteText(c.domain!);
    if (c.site_snapshot && c.site_snapshot !== head) found.push({ type: "website_change", title: `Website now says: ${head}`, url: `https://${c.domain}` });
    await db.from("companies").update({ site_snapshot: head }).eq("id", c.id);
  });
  let added = 0;
  for (const f of found) {
    const { error } = await db.from("signals").insert({ workspace_id: ws, company_id: c.id, ...f });
    if (!error) added++;
  }
  return { added, problems };
}
