import { session } from "@/lib/session";
import { Head, Table } from "@/components/app/ui";

export default async function Analytics() {
  const { db, wsId } = await session();
  const [tasks, calls, contacts, seqs, members] = await Promise.all([
    db.from("tasks").select("sequence_id,status,completed_at,completed_by").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(1000),
    db.from("calls").select("outcome,user_id").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(1000),
    db.from("contacts").select("id", { count: "exact", head: true }).eq("workspace_id", wsId).eq("status", "meeting"),
    db.from("sequences").select("id,name, enrollments(count)").eq("workspace_id", wsId),
    db.from("members").select("user_id,email").eq("workspace_id", wsId),
  ]);
  const t = tasks.data ?? [], c = calls.data ?? [];
  const sent = t.filter((x) => x.status === "done" || x.status === "replied");
  const replied = t.filter((x) => x.status === "replied").length;
  const kpis = [["Touches completed", sent.length], ["Replies", replied], ["Reply rate", sent.length ? `${Math.round((replied / sent.length) * 100)}%` : "n/a"], ["Calls logged", c.length], ["Connected", c.filter((x) => x.outcome === "connected" || x.outcome === "meeting").length], ["Meetings", contacts.count ?? 0]] as const;
  const days = Array.from({ length: 14 }, (_, i) => new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10));
  const counts = days.map((d) => sent.filter((x) => x.completed_at?.slice(0, 10) === d).length);
  const max = Math.max(1, ...counts);
  return (
    <>
      <Head title="Analytics" text="Counted from the records in this workspace (latest 1,000 tasks and 1,000 calls)."><a className="btn ghost sm" href="/app/export/tasks">Export tasks</a><a className="btn ghost sm" href="/app/export/calls">Export calls</a></Head>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">{kpis.map(([l, v]) => <div className="panel kpi" key={l}>{l}<b>{v}</b></div>)}</div>
      <div className="panel mt-6 p-5">
        <h3>Completed tasks, last 14 days</h3>
        <svg viewBox="0 0 560 170" className="mt-3 w-full" role="img" aria-label={`Completed tasks per day: ${counts.join(", ")}`}>
          {counts.map((n, i) => <g key={days[i]}><rect x={i * 40 + 6} width="28" y={140 - (n / max) * 120} height={(n / max) * 120} rx="2" fill="#ff3d00"><title>{`${days[i]}: ${n}`}</title></rect><text x={i * 40 + 20} y={134 - (n / max) * 120} fontSize="10" textAnchor="middle">{n || ""}</text><text x={i * 40 + 20} y="158" fontSize="9" textAnchor="middle" fill="#888">{days[i].slice(5)}</text></g>)}
          <path d="M0 141H560" stroke="#ddd" />
        </svg>
      </div>
      <h3 className="mt-8">By sequence</h3>
      <Table head={["Sequence", "Enrolled", "Completed", "Replies", "Reply rate"]} empty="No sequences yet."
        rows={(seqs.data ?? []).map((s: any) => { const d = sent.filter((x) => x.sequence_id === s.id); const r = d.filter((x) => x.status === "replied").length; return [s.name, s.enrollments[0]?.count ?? 0, d.length, r, d.length ? `${Math.round((r / d.length) * 100)}%` : "n/a"]; })} />
      <h3 className="mt-8">By teammate</h3>
      <Table head={["Teammate", "Completed tasks", "Calls"]} empty="No members." rows={(members.data ?? []).map((m) => [m.email, sent.filter((x) => x.completed_by === m.user_id).length, c.filter((x) => x.user_id === m.user_id).length])} />
    </>
  );
}
