import { bearerMatches } from "@/lib/secret";
import { admin } from "@/lib/supabase/server";
import { scanCompany } from "@/lib/signals";
import { runPlay } from "@/lib/plays";
import { notify } from "@/lib/notify";

export const dynamic = "force-dynamic";

// Scheduled from Hostinger cron: scans companies of Business workspaces with active plays, then runs the plays.
export async function POST(req: Request) {
  if (!bearerMatches(req.headers.get("authorization"), process.env.CRON_SECRET)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const db = admin();
  if (!db) return Response.json({ error: "SUPABASE_SERVICE_ROLE_KEY is not set" }, { status: 503 });
  const { data: plays } = await db.from("plays").select("*").eq("active", true).limit(200);
  let enrolled = 0, added = 0;
  for (const ws of new Set((plays ?? []).map((p) => p.workspace_id))) {
    const { data: plan } = await db.rpc("effective_plan", { ws });
    if (plan !== "business") continue;
    const { data: w } = await db.from("workspaces").select("*").eq("id", ws).single();
    const { data: companies } = await db.from("companies").select("*").eq("workspace_id", ws).order("created_at", { ascending: false }).limit(25);
    for (const c of companies ?? []) {
      const { data: ok } = await db.rpc("consume_credits", { ws, amount: 1, what: "signals" });
      if (!ok) break;
      added += (await scanCompany(db, ws, c)).added;
    }
    let n = 0;
    for (const p of plays!.filter((p) => p.workspace_id === ws)) n += await runPlay(db, p);
    if (n) await notify(db, w, "business", `Scheduled plays enrolled ${n} contact(s).`);
    enrolled += n;
  }
  return Response.json({ ok: true, signals: added, enrolled });
}
