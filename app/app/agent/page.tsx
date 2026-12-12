import { session } from "@/lib/session";
import { ask } from "@/app/app/actions";
import { Head } from "@/components/app/ui";
import Submit from "@/components/Submit";
import { COSTS } from "@/lib/plans";

export default async function Agent({ searchParams }: { searchParams: Promise<{ msg?: string; q?: string }> }) {
  const { db, wsId, user } = await session();
  const q = await searchParams;
  const { data } = await db.from("messages").select("id,role,content").eq("workspace_id", wsId).eq("user_id", user.id).order("created_at", { ascending: false }).limit(30);
  return (
    <>
      <Head title="Agent" text={`Answers use your workspace records. Each reply costs ${COSTS.agent} credits.`} msg={q.msg} />
      <div className="mt-5 grid max-w-3xl gap-3">
        {!data?.length && <p style={{ color: "var(--mute)" }}>Try: “Which accounts should I contact first, and why?”</p>}
        {(data ?? []).reverse().map((m) => <div key={m.id} className="panel whitespace-pre-wrap p-4" style={m.role === "user" ? { background: "var(--surf)", marginLeft: "12%" } : {}}><b className="block text-xs uppercase">{m.role === "user" ? "You" : "SignalSprint"}</b>{m.content}</div>)}
        <form action={ask} className="panel grid gap-3 p-3">
          <input type="hidden" name="back" value="/app/agent" />
          <textarea className="field" name="q" rows={3} required maxLength={4000} defaultValue={q.q?.slice(0, 4000)} placeholder="Ask about your accounts, contacts and signals" />
          <Submit className="btn justify-self-end">Send</Submit>
        </form>
      </div>
    </>
  );
}
