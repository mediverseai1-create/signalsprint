import { session } from "@/lib/session";
import { checkDeliverability } from "@/app/app/actions";
import { Field, Head, when } from "@/components/app/ui";
import Submit from "@/components/Submit";

export default async function Deliverability({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId } = await session();
  const { data } = await db.from("domain_checks").select("*").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(10);
  return (
    <>
      <Head title="Deliverability" text="Live DNS lookup of your sending domain." msg={(await searchParams).msg} />
      <form action={checkDeliverability} className="panel mt-5 grid max-w-xl gap-3 p-5">
        <input type="hidden" name="back" value="/app/deliverability" />
        <Field label="Domain" name="domain" placeholder="yourcompany.com" required />
        <Field label="DKIM selector (optional)" name="selector" />
        <Submit>Run check</Submit>
      </form>
      {(data ?? []).map((d) => (
        <div className="panel mt-5 max-w-3xl p-5" key={d.id}>
          <h3>{d.domain} <span className="tag">{d.score}/4</span> <span className="text-sm">{when(d.created_at)}</span></h3>
          {(d.result as { name: string; ok: boolean; detail: string; fix: string }[]).map((r) => (
            <div key={r.name} className="border-t py-2 text-sm" style={{ borderColor: "var(--line)" }}><b>{r.ok ? "Pass" : "Fail"}: {r.name}</b> <span className="break-all">{r.ok ? r.detail : r.fix}</span></div>
          ))}
        </div>
      ))}
    </>
  );
}
