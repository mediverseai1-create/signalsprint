import Link from "next/link";
import { session } from "@/lib/session";
import { playAction, savePlay } from "@/app/app/actions";
import { Field, Head, Select, Table, when } from "@/components/app/ui";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";

export default async function Plays({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId, plan } = await session();
  const [{ data }, { data: seqs }] = await Promise.all([
    db.from("plays").select("*, sequences(name)").eq("workspace_id", wsId).order("created_at", { ascending: false }),
    db.from("sequences").select("id,name").eq("workspace_id", wsId),
  ]);
  const op = (id: string, o: string, label: string) => <form action={playAction}><input type="hidden" name="id" value={id} /><input type="hidden" name="op" value={o} /><input type="hidden" name="back" value="/app/plays" /><Submit className="btn ghost sm">{label}</Submit></form>;
  return (
    <>
      <Head title="Plays" text="When a signal appears, enrol matching contacts." msg={(await searchParams).msg} />
      {plan !== "business" && <p className="flash">Automated plays are part of the Business plan. <Link className="underline" href="/app/billing">View plans</Link></p>}
      <Table head={["Play", "Trigger", "Sequence", "Title filter", "Last run", "Enrolled", ""]} empty="No plays yet."
        rows={(data ?? []).map((p: any) => [<span key="n">{p.name} {!p.active && <span className="tag">paused</span>}</span>, p.signal_type, p.sequences?.name, p.title_filter, p.last_run_at ? when(p.last_run_at) : "never", p.enrolled_total,
          <div key="a" className="flex gap-1">{op(p.id, "run", "Run now")}{op(p.id, "toggle", p.active ? "Pause" : "Activate")}<DeleteButton table="plays" id={p.id} back="/app/plays" /></div>])} />
      {plan === "business" && (seqs?.length ? (
        <form action={savePlay} className="panel mt-8 grid max-w-xl gap-3 p-5">
          <h3>New play</h3><input type="hidden" name="back" value="/app/plays" />
          <Field label="Name" name="name" required />
          <Select label="When this signal appears" name="signal_type" options={["hiring", "news", "website_change", "product_event", "manual"].map((t) => [t, t] as const)} />
          <Select label="Enrol into" name="sequence_id" options={seqs.map((s) => [s.id, s.name] as const)} />
          <Field label="Only job titles containing (comma separated)" name="title_filter" />
          <Submit>Create play</Submit>
        </form>
      ) : <p className="mt-6"><Link className="underline" href="/app/sequences">Create a sequence first →</Link></p>)}
    </>
  );
}
