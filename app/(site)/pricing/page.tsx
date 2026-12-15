import Link from "next/link";
import Footer from "@/components/site/Footer";
import { Faqs } from "@/components/site/Blocks";
import { COSTS, PLANS, type PlanId } from "@/lib/plans";

export const metadata = { title: "Pricing" };

const Y = "Yes", N = "No";
const table: [string, [string, ...string[]][]][] = [
  ["Pricing & credits", [["Price", "$0", "$47/seat monthly", "$97/seat monthly", "Custom annual"], ["Credits per month", "100", "800/seat", "2,400/seat", "20,000 pool"], ["Seats", "3", "Unlimited", "Unlimited", "Unlimited"]]],
  ["Data & research", [["Contacts and companies", Y, Y, Y, Y], ["CSV import and export", Y, Y, Y, Y], ["Website research", Y, Y, Y, Y], ["Agent chat", Y, Y, Y, Y]]],
  ["Signals", [["Hiring (public job boards)", Y, Y, Y, Y], ["News", Y, Y, Y, Y], ["Website changes", Y, Y, Y, Y], ["Product events via API", N, N, N, Y]]],
  ["Sequencing & deliverability", [["Email, call and social steps", Y, Y, Y, Y], ["AI copywriting", Y, Y, Y, Y], ["Click-to-call logging", Y, Y, Y, Y], ["SPF, DKIM, DMARC checks", Y, Y, Y, Y]]],
  ["Reporting", [["Sequence and rep analytics", Y, Y, Y, Y], ["CSV export", Y, Y, Y, Y]]],
  ["Integrations & platform", [["Slack notifications", N, N, Y, Y], ["Automated plays", N, N, N, Y], ["Webhooks and API keys", N, N, N, Y], ["Team management", Y, Y, Y, Y]]],
];

export default function Pricing() {
  return (
    <>
      <section className="wrap text-center" style={{ paddingTop: 40 }}>
        <h1 className="mx-auto max-w-4xl">Pricing metered by the AI work you use.</h1>
        <p className="lead mt-6">Start free, scale as your pipeline grows, and see the exact credit cost of every AI action before you run it.</p>
      </section>
      <section className="wrap mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(PLANS) as PlanId[]).map((id) => {
          const p = PLANS[id];
          return (
            <div className={`price ${id === "pro" ? "pop" : ""}`} key={id}>
              {id === "pro" && <span className="badge">MOST POPULAR</span>}
              <h3>{p.name}</h3><p className="mt-1 min-h-[40px] text-sm" style={{ color: "var(--soft)" }}>{p.blurb}</p>
              <p className="mt-8"><span className="serif text-4xl font-bold">{p.price}</span> <span className="text-sm">{p.unit}</span></p>
              <p className="mt-2 text-sm">{p.credits.toLocaleString("en-US")} credits {id === "base" || id === "pro" ? "/ seat / mo" : "/ mo"}</p>
              <Link className={`btn my-5 ${id === "pro" ? "" : "ghost"}`} href="/signup">
                Sign up
              </Link>
              <p className="mb-2 text-sm font-medium">{p.includes}</p>
              <ul className="text-sm">{p.features.map((f) => <li key={f} className="chk py-1">{f}</li>)}</ul>
            </div>
          );
        })}
      </section>
      <section className="wrap mt-24">
        <h2 className="text-center">Compare plans.</h2>
        <div className="tablewrap mt-10">
          <table className="cmp">
            <thead><tr><th>Compare Plans</th>{Object.values(PLANS).map((p) => <th key={p.name} className="serif text-xl">{p.name}</th>)}</tr></thead>
            {table.map(([group, rows]) => (
              <tbody key={group}>
                <tr><th colSpan={5} style={{ textAlign: "left", paddingTop: 34 }} className="serif text-lg">{group}</th></tr>
                {rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
              </tbody>
            ))}
          </table>
        </div>
      </section>
      <Faqs items={[
        ["What are credits and how do they work?", "Credits meter the AI work that costs us to run. Your allowance resets at the start of each calendar month."],
        ["How much do common actions cost?", `An agent reply is ${COSTS.agent} credits, an AI draft ${COSTS.draft}, website research ${COSTS.research} and a signal scan ${COSTS.signals}.`],
        ["How is a paid plan activated?", "Pay through the link on your Billing page. We confirm the payment with the provider before switching your plan on."],
        ["Can I buy more credits?", "Credits scale with seats. Move to a higher plan or add seats to raise your monthly allowance."],
        ["Is my data secure?", "Every workspace is isolated with database row-level security, and private keys stay on the server."],
        ["How do I avoid overspending?", "The remaining balance is shown in the app and actions stop when it reaches zero. There are no overage charges."],
      ]} />
      <Footer />
    </>
  );
}
