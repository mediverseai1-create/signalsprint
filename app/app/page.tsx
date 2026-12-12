import Link from "next/link";
import { session } from "@/lib/session";
import { Head, Table, when } from "@/components/app/ui";

export default async function Overview({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId, ws } = await session();
  const count = (t: string) => db.from(t).select("*", { count: "exact", head: true }).eq("workspace_id", wsId);
  const today = new Date().toISOString().slice(0, 10);
  const [contacts, companies, due, meetings, signals, tasks] = await Promise.all([
    count("contacts"), count("companies"), count("tasks").eq("status", "open").lte("due_on", today), count("contacts").eq("status", "meeting"),
    db.from("signals").select("id,title,type,created_at,companies(name)").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(6),
    db.from("tasks").select("id,channel,due_on,contacts(first_name,last_name)").eq("workspace_id", wsId).eq("status", "open").order("due_on").limit(6),
  ]);
  const todo = ([
    [!ws.brief_product, "Describe what you sell", "/app/settings"], [!contacts.count, "Import or add contacts", "/app/contacts"],
    [!signals.data?.length, "Scan a company for signals", "/app/companies"], [!tasks.data?.length, "Create a sequence and enrol people", "/app/sequences"],
  ] as const).filter((t) => t[0]);
  return (
    <>
      <Head title="Overview" text="What needs your attention today." msg={(await searchParams).msg}><Link href="/app/agent" className="btn">Ask the agent</Link></Head>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {([["Contacts", contacts.count], ["Companies", companies.count], ["Tasks due", due.count], ["Meetings", meetings.count]] as const).map(([l, v]) => <div key={l} className="panel kpi">{l}<b>{v ?? 0}</b></div>)}
      </div>
      {todo.length > 0 && <div className="panel mt-5 p-5"><h3>Get set up</h3><ul className="mt-2">{todo.map(([, t, h]) => <li key={h} className="py-1"><Link className="underline" href={h}>{t} →</Link></li>)}</ul></div>}
      <div className="grid gap-5 lg:grid-cols-2">
        <div><h3 className="mt-7">Latest signals</h3><Table head={["Date", "Company", "Signal"]} empty="No signals yet." rows={(signals.data ?? []).map((s: any) => [when(s.created_at), s.companies?.name, s.title])} /></div>
        <div><h3 className="mt-7">Next tasks</h3><Table head={["Due", "Channel", "Contact"]} empty="Nothing queued." rows={(tasks.data ?? []).map((t: any) => [when(t.due_on), <span className="tag" key="c">{t.channel}</span>, `${t.contacts?.first_name} ${t.contacts?.last_name}`])} /></div>
      </div>
    </>
  );
}
