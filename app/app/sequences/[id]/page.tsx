import { notFound } from "next/navigation";
import { session } from "@/lib/session";
import { addStep, enrollContacts } from "@/app/app/actions";
import { Field, Head, Select, Table } from "@/components/app/ui";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";

export default async function Sequence({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId } = await session();
  const { id } = await params;
  const { data: seq } = await db.from("sequences").select("*").eq("id", id).eq("workspace_id", wsId).maybeSingle();
  if (!seq) notFound();
  const [{ data: steps }, { data: contacts }, { data: enrolled }] = await Promise.all([
    db.from("steps").select("*").eq("sequence_id", id).order("position"),
    db.from("contacts").select("id,first_name,last_name,title,status").eq("workspace_id", wsId).not("status", "in", "(disqualified,replied)").order("created_at", { ascending: false }).limit(200),
    db.from("enrollments").select("contact_id").eq("sequence_id", id),
  ]);
  const done = new Set((enrolled ?? []).map((e) => e.contact_id));
  const free = (contacts ?? []).filter((c) => !done.has(c.id));
  const back = `/app/sequences/${id}`;
  return (
    <>
      <Head title={seq.name} text={`${done.size} contact(s) enrolled. Changes to steps affect future enrolments.`} msg={(await searchParams).msg} />
      <Table head={["#", "Channel", "Wait (days)", "Subject", "Message", ""]} empty="Add the first step below."
        rows={(steps ?? []).map((s, i) => [i + 1, <span className="tag" key="c">{s.channel}</span>, s.delay_days, s.subject, <div key="b" className="max-w-md whitespace-pre-wrap">{s.body}</div>, <DeleteButton key="d" table="steps" id={s.id} back={back} />])} />
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <form action={addStep} className="panel grid content-start gap-3 p-5">
          <h3>Add a step</h3><input type="hidden" name="back" value={back} /><input type="hidden" name="sequence_id" value={id} />
          <Select label="Channel" name="channel" options={[["email", "Email"], ["call", "Call"], ["social", "Social"]]} />
          <Field label="Days after the previous step" name="delay_days" type="number" min={0} max={365} defaultValue={steps?.length ? 2 : 0} required />
          <Field label="Subject" name="subject" />
          <Field label="Message. Use {{first_name}}, {{company}}, {{title}}" name="body" area />
          <Submit>Add step</Submit>
        </form>
        <form action={enrollContacts} className="panel grid content-start gap-3 p-5">
          <h3>Enrol contacts</h3><input type="hidden" name="back" value={back} /><input type="hidden" name="sequence_id" value={id} />
          <div className="max-h-80 overflow-auto">{free.map((c) => <label key={c.id} className="flex gap-2 py-1 text-sm"><input type="checkbox" name="contact" value={c.id} />{c.first_name} {c.last_name} <span style={{ color: "var(--mute)" }}>{c.title}</span></label>)}{!free.length && <p className="text-sm">No contacts available to enrol.</p>}</div>
          <Submit disabled={!free.length || !steps?.length}>Enrol selected</Submit>
        </form>
      </div>
    </>
  );
}
