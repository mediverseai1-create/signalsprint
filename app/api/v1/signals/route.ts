import { z } from "zod";
import { sha256 } from "@/lib/secret";
import { admin } from "@/lib/supabase/server";
import { cleanDomain } from "@/lib/text";

const Body = z.object({ domain: z.string().max(200), type: z.enum(["product_event", "manual"]).default("product_event"), title: z.string().trim().min(1).max(300), url: z.string().url().regex(/^https?:/).max(500).optional() });

export async function POST(req: Request) {
  const key = req.headers.get("authorization")?.match(/^Bearer (ss_[a-f0-9]{48})$/)?.[1];
  if (!key) return Response.json({ error: "Missing or malformed API key" }, { status: 401 });
  const db = admin();
  if (!db) return Response.json({ error: "The API is unavailable" }, { status: 503 });
  const { data: k } = await db.from("api_keys").select("workspace_id").eq("key_hash", sha256(key)).maybeSingle();
  if (!k) return Response.json({ error: "Invalid API key" }, { status: 401 });
  const ws = k.workspace_id;
  const { data: plan } = await db.rpc("effective_plan", { ws });
  if (plan !== "business") return Response.json({ error: "The API requires the Business plan" }, { status: 403 });
  const hour = new Date(Date.now() - 36e5).toISOString();
  const { count } = await db.from("signals").select("id", { count: "exact", head: true }).eq("workspace_id", ws).eq("type", "product_event").gte("created_at", hour);
  if ((count ?? 0) >= 1000) return Response.json({ error: "Rate limit reached" }, { status: 429 });
  const b = Body.safeParse(await req.json().catch(() => null));
  const domain = b.success ? cleanDomain(b.data.domain) : null;
  if (!b.success || !domain) return Response.json({ error: "Invalid body: domain and title are required" }, { status: 400 });
  let { data: company } = await db.from("companies").select("id").eq("workspace_id", ws).eq("domain", domain).maybeSingle();
  company ??= (await db.from("companies").insert({ workspace_id: ws, name: domain, domain }).select("id").single()).data;
  if (!company) return Response.json({ error: "Could not save" }, { status: 500 });
  const { error } = await db.from("signals").insert({ workspace_id: ws, company_id: company.id, type: b.data.type, title: b.data.title, url: b.data.url ?? null });
  return error ? Response.json({ error: "Could not save (duplicate manual signals are ignored)" }, { status: 409 }) : Response.json({ ok: true }, { status: 201 });
}
