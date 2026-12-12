import type { SupabaseClient } from "@supabase/supabase-js";
import { fill } from "./text";

/** Adds contacts to a sequence and creates one dated task per step. Skips existing enrolments. */
export async function enroll(db: SupabaseClient, ws: string, sequenceId: string, contactIds: string[]) {
  const { data: steps } = await db.from("steps").select("*").eq("workspace_id", ws).eq("sequence_id", sequenceId).order("position");
  if (!steps?.length || !contactIds.length) return 0;
  const { data: contacts } = await db.from("contacts").select("*, companies(name)").eq("workspace_id", ws).in("id", contactIds);
  let count = 0;
  for (const c of contacts ?? []) {
    const { error } = await db.from("enrollments").insert({ workspace_id: ws, sequence_id: sequenceId, contact_id: c.id });
    if (error) continue;
    const vars = { first_name: c.first_name, last_name: c.last_name, title: c.title, company: c.companies?.name };
    let offset = 0;
    await db.from("tasks").insert(steps.map((s) => {
      offset += s.delay_days;
      return { workspace_id: ws, contact_id: c.id, sequence_id: sequenceId, channel: s.channel, subject: fill(s.subject, vars), body: fill(s.body, vars), due_on: new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10) };
    }));
    count++;
  }
  return count;
}
