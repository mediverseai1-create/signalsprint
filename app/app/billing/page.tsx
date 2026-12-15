import Link from "next/link";
import { session } from "@/lib/session";
import { requestPlan, startTrial } from "@/app/app/actions";
import { Head, Table, when } from "@/components/app/ui";
import Submit from "@/components/Submit";
import { PLANS, RANK, type PlanId } from "@/lib/plans";

export default async function Billing({ searchParams }: { searchParams: Promise<{ msg?: string; plan?: string }> }) {
  const { db, wsId, ws, plan, limit, used, owner } = await session();
  const p = await searchParams;
  const links: Partial<Record<PlanId, string | undefined>> = { base: process.env.PAYMENT_LINK_BASE, pro: process.env.PAYMENT_LINK_PRO, business: process.env.PAYMENT_LINK_BUSINESS };
  const [{ data: requests }, { data: usage }] = await Promise.all([
    db.from("payment_requests").select("*").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(10),
    db.from("usage_events").select("*").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(20),
  ]);
  const trial = Boolean(ws.trial_ends_at && new Date(ws.trial_ends_at) > new Date());
  return (
    <>
      <Head title="Billing" msg={p.msg} />
      <div className="panel mt-5 max-w-2xl p-5">
        <h3>{PLANS[plan].name} plan {trial && ws.plan === "free" && <span className="tag">trial until {when(ws.trial_ends_at)}</span>}</h3>
        <p className="my-2 text-sm">{used.toLocaleString("en-US")} of {limit.toLocaleString("en-US")} credits used this month.</p>
        <progress className="w-full" max={limit || 1} value={Math.min(used, limit)} />
        {owner && !ws.trial_ends_at && ws.plan === "free" && <form action={startTrial} className="mt-3"><input type="hidden" name="back" value="/app/billing" /><Submit className="btn ghost sm">Start 14-day Pro trial</Submit></form>}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(PLANS) as PlanId[]).map((id) => (
          <div className="price" key={id} style={p.plan === id ? { borderColor: "var(--accent)" } : {}}>
            <h3>{PLANS[id].name}</h3><p className="my-2"><b className="serif text-3xl">{PLANS[id].price}</b> <span className="text-sm">{PLANS[id].unit}</span></p>
            <ul className="mb-4 text-sm">{PLANS[id].features.map((f) => <li key={f} className="chk">{f}</li>)}</ul>
            <div className="mt-auto grid gap-2">
              {id === ws.plan ? <span className="tag text-center">Current plan</span>
                : id === "business" && !links.business ? <span className="tag text-center">Annual agreement</span>
                : id === "free" || !owner || RANK[id] <= RANK[ws.plan as PlanId] ? null
                : links[id]?.startsWith("https://") ? <>
                  <a className="btn sm" href={links[id]} target="_blank" rel="noopener noreferrer">1. Pay for {PLANS[id].name}</a>
                  <form action={requestPlan} className="grid"><input type="hidden" name="plan" value={id} /><input type="hidden" name="back" value="/app/billing" /><Submit className="btn ghost sm">2. I have paid</Submit></form>
                </> : <span className="text-sm">Checkout for this plan is temporarily unavailable.</span>}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm">Paid access starts after we verify your payment with the provider. Quote your reference if asked.</p>
      <h3 className="mt-8">Plan requests</h3>
      <Table head={["Date", "Reference", "Plan", "Status"]} empty="None." rows={(requests ?? []).map((r) => [when(r.created_at), r.reference, r.plan, <span key="s" className="tag">{r.status}</span>])} />
      <h3 className="mt-8">Recent usage</h3>
      <Table head={["Date", "Action", "Credits"]} empty="No usage yet." rows={(usage ?? []).map((u) => [when(u.created_at), u.action, u.credits])} />
    </>
  );
}
