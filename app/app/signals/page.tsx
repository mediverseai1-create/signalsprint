import { session } from "@/lib/session";
import { addSignal, scan } from "@/app/app/actions";
import { Field, Head, Select, Table, when } from "@/components/app/ui";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";

const types = ["hiring", "news", "website_change", "product_event", "manual"];

export default async function Signals({ searchParams }: { searchParams: Promise<{ msg?: string; type?: string }> }) {
  const { db, wsId } = await session();
  const p = await searchParams;
  let query = db.from("signals").select("*, companies(name)").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(200);
  if (types.includes(p.type!)) query = query.eq("type", p.type!);
  const [{ data }, companies] = await Promise.all([query, db.from("companies").select("id,name").eq("workspace_id", wsId).order("name").limit(500)]);
  return (
    <>
      <Head title="Signals" text="Changes worth mentioning, newest first." msg={p.msg}>
        <a className="btn ghost sm" href="/app/export/signals">Export CSV</a>
        <form action={scan}><input type="hidden" name="back" value="/app/signals" /><Submit className="btn sm">Scan latest 10 companies</Submit></form>
      </Head>
      <form className="mt-5 flex gap-2" action="/app/signals"><select className="field" style={{ maxWidth: 220 }} name="type" defaultValue={p.type ?? ""}><option value="">All types</option>{types.map((t) => <option key={t}>{t}</option>)}</select><button className="btn ghost">Filter</button></form>
      <Table head={["Date", "Company", "Type", "Signal", ""]} empty="No signals yet. Add companies, then scan."
        rows={(data ?? []).map((s: any) => [when(s.created_at), s.companies?.name, <span className="tag" key="t">{s.type}</span>,
          /^https?:\/\//.test(s.url ?? "") ? <a key="l" className="underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title,
          <DeleteButton key="d" table="signals" id={s.id} back="/app/signals" />])} />
      {!!companies.data?.length && (
        <form action={addSignal} className="panel mt-8 grid max-w-xl gap-3 p-5">
          <h3>Record a signal yourself</h3><input type="hidden" name="back" value="/app/signals" />
          <Select label="Company" name="company_id" options={companies.data.map((c) => [c.id, c.name] as const)} />
          <Field label="What happened" name="title" required maxLength={300} />
          <Submit>Add signal</Submit>
        </form>
      )}
    </>
  );
}
