import Link from "next/link";
import { session } from "@/lib/session";
import { draftTask, saveTask } from "@/app/app/actions";
import { Head, when } from "@/components/app/ui";
import Submit from "@/components/Submit";
import { COSTS } from "@/lib/plans";

export default async function Tasks({ searchParams }: { searchParams: Promise<{ msg?: string; view?: string }> }) {
  const { db, wsId } = await session();
  const p = await searchParams;
  const done = p.view === "done";
  let query = db.from("tasks").select("*, contacts(first_name,last_name,email,phone,linkedin_url)").eq("workspace_id", wsId).limit(50);
  query = done ? query.neq("status", "open").order("completed_at", { ascending: false }) : query.eq("status", "open").order("due_on");
  const { data } = await query;
  const today = new Date().toISOString().slice(0, 10);
  const back = done ? "/app/tasks?view=done" : "/app/tasks";
  return (
    <>
      <Head title="Tasks" text={`Nothing is sent automatically. An AI draft costs ${COSTS.draft} credits.`} msg={p.msg}>
        <Link className={`btn sm ${done ? "ghost" : ""}`} href="/app/tasks">Open</Link><Link className={`btn sm ${done ? "" : "ghost"}`} href="/app/tasks?view=done">Completed</Link>
      </Head>
      {!data?.length && <p className="mt-6" style={{ color: "var(--mute)" }}>{done ? "Nothing completed yet." : "Your queue is empty. Enrol contacts in a sequence to create tasks."}</p>}
      <div className="mt-5 grid max-w-3xl gap-4">
        {(data ?? []).map((t: any) => {
          const c = t.contacts;
          return (
            <div className="panel p-4" key={t.id}>
              <div className="mb-3 flex flex-wrap items-center gap-2"><span className="tag">{t.channel}</span><b>{c?.first_name} {c?.last_name}</b><span className="text-sm" style={{ color: t.due_on <= today ? "var(--accent)" : "var(--mute)" }}>due {when(t.due_on)}</span>{done && <span className="tag">{t.status}</span>}</div>
              <form action={saveTask} className="grid gap-2" key={`${t.subject}${t.body}`}>
                <input type="hidden" name="id" value={t.id} /><input type="hidden" name="back" value={back} />
                {t.channel === "email" && <input className="field" name="subject" defaultValue={t.subject} aria-label="Subject" />}
                <textarea className="field" name="body" rows={4} defaultValue={t.body} aria-label="Message" />
                <div className="flex flex-wrap gap-2">
                  <select className="field" style={{ width: 150 }} name="status" defaultValue={done ? t.status : "done"} aria-label="Result"><option value="open">keep open</option><option value="done">done / sent</option><option value="replied">replied</option><option value="skipped">skipped</option></select>
                  <Submit className="btn sm">Update</Submit>
                </div>
              </form>
              <div className="mt-2 flex flex-wrap gap-2">
                <form action={draftTask}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="back" value={back} /><Submit className="btn ghost sm">Draft with AI</Submit></form>
                {t.channel === "email" && c?.email && <a className="btn ghost sm" href={`mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`}>Open in mail</a>}
                {t.channel === "call" && c?.phone && <a className="btn ghost sm" href={`tel:${c.phone.replace(/[^\d+]/g, "")}`}>Call {c.phone}</a>}
                {t.channel === "social" && /^https?:\/\//.test(c?.linkedin_url ?? "") && <a className="btn ghost sm" href={c.linkedin_url} target="_blank" rel="noopener noreferrer">Open profile</a>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
