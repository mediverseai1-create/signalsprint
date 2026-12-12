import Link from "next/link";
import { session } from "@/lib/session";
import { importContacts, saveContact } from "@/app/app/actions";
import { Field, Head, Select, Table } from "@/components/app/ui";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";

const statuses = ["new", "contacted", "replied", "meeting", "disqualified"] as const;

export default async function Contacts({ searchParams }: { searchParams: Promise<{ msg?: string; search?: string; status?: string; edit?: string }> }) {
  const { db, wsId } = await session();
  const p = await searchParams;
  let query = db.from("contacts").select("*, companies(name)").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(200);
  const term = p.search?.replace(/[^\p{L}\p{N} @.-]/gu, "").trim();
  if (term) query = query.or(["first_name", "last_name", "email", "title", "notes"].map((c) => `${c}.ilike.%${term}%`).join(","));
  if (statuses.includes(p.status as never)) query = query.eq("status", p.status!);
  const { data } = await query;
  const edit: any = data?.find((c) => c.id === p.edit);
  return (
    <>
      <Head title="Contacts" text="Up to 200 shown. Search to narrow the list." msg={p.msg}><a className="btn ghost sm" href="/app/export/contacts">Export CSV</a></Head>
      <form className="mt-5 flex flex-wrap gap-2" action="/app/contacts">
        <input className="field" style={{ maxWidth: 280 }} name="search" placeholder="Search" defaultValue={p.search} />
        <select className="field" style={{ maxWidth: 170 }} name="status" defaultValue={p.status ?? ""}><option value="">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
        <button className="btn ghost">Filter</button>
      </form>
      <Table head={["Name", "Title", "Company", "Email", "Phone", "Status", "", ""]} empty="No contacts yet. Add one or import a CSV below."
        rows={(data ?? []).map((c: any) => [`${c.first_name} ${c.last_name}`, c.title, c.companies?.name, c.email, c.phone, <span className="tag" key="s">{c.status}</span>,
          <Link key="e" className="btn ghost sm" href={`/app/contacts?edit=${c.id}#form`}>Edit</Link>, <DeleteButton key="d" table="contacts" id={c.id} back="/app/contacts" />])} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <form id="form" action={saveContact} className="panel grid gap-3 p-5 sm:grid-cols-2" key={edit?.id ?? "new"}>
          <h3 className="sm:col-span-2">{edit ? "Edit contact" : "Add a contact"}</h3>
          <input type="hidden" name="back" value="/app/contacts" />
          <input type="hidden" name="id" value={edit?.id ?? ""} />
          <Field label="First name" name="first_name" required defaultValue={edit?.first_name} />
          <Field label="Last name" name="last_name" defaultValue={edit?.last_name} />
          <Field label="Email" name="email" type="email" defaultValue={edit?.email ?? ""} />
          <Field label="Job title" name="title" defaultValue={edit?.title ?? ""} />
          <Field label="Phone" name="phone" defaultValue={edit?.phone ?? ""} />
          <Field label="LinkedIn URL" name="linkedin_url" defaultValue={edit?.linkedin_url ?? ""} />
          <Field label="Company" name="company" defaultValue={edit?.companies?.name ?? ""} />
          <Select label="Status" name="status" defaultValue={edit?.status ?? "new"} options={statuses.map((s) => [s, s] as const)} />
          <div className="sm:col-span-2"><Field label="Notes" name="notes" area defaultValue={edit?.notes ?? ""} /></div>
          <Submit>Save contact</Submit>
        </form>
        <form action={importContacts} className="panel grid content-start gap-3 p-5">
          <h3>Import CSV</h3>
          <p className="text-sm">Columns: name or first_name and last_name, email, title, phone, company, domain, notes.</p>
          <input type="hidden" name="back" value="/app/contacts" />
          <input className="field" type="file" name="file" accept=".csv,text/csv" required />
          <Submit>Import</Submit>
        </form>
      </div>
    </>
  );
}
