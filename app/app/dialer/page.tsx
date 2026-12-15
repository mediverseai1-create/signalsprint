import { session } from "@/lib/session";
import { logCall } from "@/app/app/actions";
import { Head, Table, when } from "@/components/app/ui";
import Submit from "@/components/Submit";

export default async function Dialer({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId } = await session();
  const [{ data: list }, { data: calls }] = await Promise.all([
    db.from("contacts").select("id,first_name,last_name,title,phone,company_id,companies(name)").eq("workspace_id", wsId).not("phone", "is", null).neq("status", "disqualified").order("created_at", { ascending: false }).limit(50),
    db.from("calls").select("*, contacts(first_name,last_name)").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(30),
  ]);
  const ids = (list ?? []).map((c) => c.company_id).filter(Boolean);
  const { data: sig } = ids.length ? await db.from("signals").select("company_id,title").in("company_id", ids).order("created_at", { ascending: false }).limit(200) : { data: [] };
  return (
    <>
      <Head title="Dialer" text="Calls open in your phone app or softphone. Log the outcome here." msg={(await searchParams).msg} />
      <Table head={["Contact", "Latest signal", "Call", "Outcome"]} empty="Add phone numbers to contacts to build your call list."
        rows={(list ?? []).map((c: any) => [
          <div key="n"><b>{c.first_name} {c.last_name}</b><br />{c.title} {c.companies?.name && `· ${c.companies.name}`}</div>,
          <div key="s" className="max-w-xs">{sig?.find((s) => s.company_id === c.company_id)?.title ?? "None"}</div>,
          <a key="c" className="btn sm" href={`tel:${c.phone.replace(/[^\d+]/g, "")}`}>{c.phone}</a>,
          <form key="f" action={logCall} className="flex flex-wrap gap-1"><input type="hidden" name="contact_id" value={c.id} /><input type="hidden" name="back" value="/app/dialer" />
            <select className="field" style={{ width: 140 }} name="outcome" aria-label="Outcome">{["connected", "voicemail", "no_answer", "wrong_number", "meeting"].map((o) => <option key={o}>{o}</option>)}</select>
            <input className="field" style={{ width: 170 }} name="notes" placeholder="Note" /><Submit className="btn ghost sm">Log</Submit></form>,
        ])} />
      <h3 className="mt-8">Call history</h3>
      <Table head={["Date", "Contact", "Outcome", "Note"]} empty="No calls logged." rows={(calls ?? []).map((c: any) => [when(c.created_at), `${c.contacts?.first_name} ${c.contacts?.last_name}`, <span className="tag" key="o">{c.outcome}</span>, c.notes])} />
    </>
  );
}
