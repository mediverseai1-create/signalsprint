import Link from "next/link";
import { session } from "@/lib/session";
import { research, saveCompany, scan } from "@/app/app/actions";
import { Field, Head, Table } from "@/components/app/ui";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";
import { COSTS } from "@/lib/plans";

export default async function Companies({ searchParams }: { searchParams: Promise<{ msg?: string; search?: string; edit?: string }> }) {
  const { db, wsId } = await session();
  const p = await searchParams;
  let query = db.from("companies").select("*").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(200);
  const term = p.search?.replace(/[^\p{L}\p{N} .-]/gu, "").trim();
  if (term) query = query.or(`name.ilike.%${term}%,domain.ilike.%${term}%`);
  const { data } = await query;
  const edit = data?.find((c) => c.id === p.edit);
  const hidden = (id: string) => <><input type="hidden" name="id" value={id} /><input type="hidden" name="back" value="/app/companies" /></>;
  return (
    <>
      <Head title="Companies" text={`Research costs ${COSTS.research} credits, a scan ${COSTS.signals}.`} msg={p.msg}>
        <a className="btn ghost sm" href="/app/export/companies">Export CSV</a>
        <form action={scan}><input type="hidden" name="back" value="/app/companies" /><Submit className="btn sm">Scan latest 10</Submit></form>
      </Head>
      <form className="mt-5 flex gap-2" action="/app/companies"><input className="field" style={{ maxWidth: 280 }} name="search" placeholder="Search" defaultValue={p.search} /><button className="btn ghost">Search</button></form>
      <Table head={["Company", "Profile", "Actions"]} empty="No companies yet."
        rows={(data ?? []).map((c) => [
          <div key="n" style={{ minWidth: 160 }}><b>{c.name}</b><br />{c.domain}</div>,
          <div key="r" className="whitespace-pre-wrap" style={{ maxWidth: 520 }}>{c.research ? <details><summary className="cursor-pointer underline">Read research</summary>{c.research}</details> : <span style={{ color: "var(--mute)" }}>{c.notes || "Not researched yet"}</span>}</div>,
          <div key="a" className="flex flex-wrap gap-1">
            <form action={scan}>{hidden(c.id)}<Submit className="btn ghost sm">Scan</Submit></form>
            <form action={research}>{hidden(c.id)}<Submit className="btn ghost sm" disabled={!c.domain}>Research</Submit></form>
            <Link className="btn ghost sm" href={`/app/companies?edit=${c.id}#form`}>Edit</Link>
            <DeleteButton table="companies" id={c.id} back="/app/companies" />
          </div>,
        ])} />
      <form id="form" action={saveCompany} className="panel mt-8 grid max-w-3xl gap-3 p-5 sm:grid-cols-2" key={edit?.id ?? "new"}>
        <h3 className="sm:col-span-2">{edit ? "Edit company" : "Add a company"}</h3>
        <input type="hidden" name="back" value="/app/companies" /><input type="hidden" name="id" value={edit?.id ?? ""} />
        <Field label="Name" name="name" required defaultValue={edit?.name} />
        <Field label="Domain" name="domain" placeholder="example.com" defaultValue={edit?.domain ?? ""} />
        <Field label="Greenhouse or Lever board name" name="job_board" defaultValue={edit?.job_board ?? ""} />
        <Field label="Notes" name="notes" defaultValue={edit?.notes ?? ""} />
        <Submit>Save company</Submit>
      </form>
    </>
  );
}
