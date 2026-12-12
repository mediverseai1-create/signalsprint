import type { SupabaseClient } from "@supabase/supabase-js";
import { enroll } from "./sequences";

type Play = { id: string; workspace_id: string; sequence_id: string; signal_type: string; title_filter: string | null; last_run_at: string | null; created_at: string; enrolled_total: number };

/** Enrols contacts at companies that produced a matching signal since the previous run. */
export async function runPlay(db: SupabaseClient, play: Play) {
  const started = new Date().toISOString();
  const since = play.last_run_at ?? new Date(Date.now() - 30 * 864e5).toISOString();
  const { data: sig } = await db.from("signals").select("company_id").eq("workspace_id", play.workspace_id).eq("type", play.signal_type).gte("created_at", since).not("company_id", "is", null);
  const companies = [...new Set((sig ?? []).map((s) => s.company_id))];
  let ids: string[] = [];
  if (companies.length) {
    let q = db.from("contacts").select("id").eq("workspace_id", play.workspace_id).in("company_id", companies).not("status", "in", "(disqualified,replied,meeting)");
    const words = (play.title_filter ?? "").split(",").map((w) => w.replace(/[^\p{L}\p{N} -]/gu, "").trim()).filter(Boolean);
    if (words.length) q = q.or(words.map((w) => `title.ilike.%${w}%`).join(","));
    ids = ((await q.limit(200)).data ?? []).map((c) => c.id);
  }
  const n = await enroll(db, play.workspace_id, play.sequence_id, ids);
  await db.from("plays").update({ last_run_at: started, enrolled_total: play.enrolled_total + n }).eq("id", play.id);
  return n;
}
