import Link from "next/link";
import { session } from "@/lib/session";
import { saveSequence } from "@/app/app/actions";
import { Field, Head, Table, when } from "@/components/app/ui";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";

export default async function Sequences({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId } = await session();
  const { data } = await db.from("sequences").select("*, steps(count), enrollments(count)").eq("workspace_id", wsId).order("created_at", { ascending: false });
  return (
    <>
      <Head title="Sequences" text="Plan the steps once, then enrol people." msg={(await searchParams).msg} />
      <Table head={["Name", "Steps", "Enrolled", "Created", ""]} empty="No sequences yet."
        rows={(data ?? []).map((s: any) => [<Link key="n" className="underline" href={`/app/sequences/${s.id}`}>{s.name}</Link>, s.steps[0]?.count ?? 0, s.enrollments[0]?.count ?? 0, when(s.created_at), <DeleteButton key="d" table="sequences" id={s.id} back="/app/sequences" />])} />
      <form action={saveSequence} className="panel mt-8 grid max-w-xl gap-3 p-5"><Field label="New sequence name" name="name" required maxLength={120} /><Submit>Create sequence</Submit></form>
    </>
  );
}
