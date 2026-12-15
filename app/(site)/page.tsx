import Link from "next/link";
import { Accordion, PromptBox, RoleTabs } from "@/components/site/HomeClient";
import Footer from "@/components/site/Footer";
import { playbooks } from "@/lib/content/library";

const blocks = [
  ["Pipeline coverage", "Contact and company data", "data", "Import the contacts you own and let the AI profile each account from its own website. One deduplicated, searchable record per buyer, ready to act on.", ["CSV import and export", "Duplicate protection", "AI website research"]],
  ["Faster follow-up", "Multichannel sequencing", "sequencing", "Design email, call and social steps once. The AI drafts each touch from account context and queues it on the day it is due.", ["AI-drafted outreach", "Email, social and call tasks", "Reply tracking"]],
  ["Automation at scale", "Automated plays", "plays", "Convert your best tactic into a standing rule. When a signal appears, the engine enrolls the matching contacts without waiting for a person to notice.", ["Signal triggered", "On demand or scheduled", "Team-wide"]],
  ["Better timing", "Intent signals", "signals", "The engine monitors hiring, news and website changes, and ingests your own product events through the API, so outreach starts from something that happened.", ["Public data sources", "Signal history", "Inbound API"]],
  ["Lower risk", "Deliverability checks", "deliverability", "Verify SPF, DKIM and DMARC for your sending domain in real time and get exact instructions for every missing record.", ["Live DNS lookups", "Any mail provider", "Exact fixes"]],
  ["Sharper decisions", "Reporting and analytics", "analytics", "Measure tasks, replies and meetings by sequence and teammate, with every figure counted from recorded activity.", ["Sequence performance", "Rep activity", "CSV export"]],
] as const;

const sources = ["Company sites", "Greenhouse", "Lever", "Google News", "DNS records", "Your CSV"];

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <h1><span className="glow">AI agents</span> that run outbound for your revenue team</h1>
        <p className="lead mx-auto mt-5 max-w-2xl text-center">SignalSprint is the AI-native engine for B2B pipeline. It analyzes your accounts and market signals, ranks where to act, drafts the outreach and automates the follow-up.</p>
        <div className="mb-8 mt-6 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn">Sign up</Link><Link href="/login" className="btn ghost">Sign in</Link></div>
        <div className="heroframe photo" style={{ backgroundImage: "url(/art/crowd.jpg)" }}><PromptBox /></div>
      </section>

      <section className="wrap" style={{ paddingBlock: 80 }}>
        <p className="eyebrow">Built on public signals and your own data</p>
        <h2 className="headline-stat">SignalSprint turns <span className="accent">one instruction</span> into account research, ranked priorities, drafted outreach and a scheduled follow-up plan.</h2>
        <div className="strip">{sources.map((s) => <span key={s}>{s}</span>)}</div>
      </section>

      <section className="band photo" style={{ backgroundImage: "url(/art/dusk.jpg)" }}>
        <div className="wrap">
          <div className="mb-8 max-w-xl" style={{ color: "var(--bg)" }}><h2 style={{ fontWeight: 400 }}>Built for revenue teams that run on timing</h2><p className="mt-3 text-lg">SignalSprint automates the research, list building and drafting that consume selling time, so your team spends its hours with buyers.</p></div>
          <RoleTabs />
        </div>
      </section>

      <section className="wrap" style={{ paddingBlock: 100 }}>
        <div className="narrow text-center"><h2 style={{ fontWeight: 700 }}>Timing decides revenue. The AI engine owns it.</h2><p className="lead mt-4">SignalSprint carries a decision through to execution. It gathers your accounts, analyzes them for news and hiring activity worth acting on, and queues the outreach from one instruction.</p><Link href="/product/agents" className="btn ghost mt-6">See the workflow</Link></div>
        <div className="mt-16"><Accordion /></div>
      </section>

      <section className="wrap">
        <div className="grid grid-cols-2 gap-[10px] md:grid-cols-5">
          {playbooks.map((p, i) => (
            <Link href={`/customers/${p.slug}`} key={p.slug} className={`story photo ${i % 3 === 0 ? "img" : ""}`} style={i % 3 === 0 ? { backgroundImage: `url(/art/story${(i % 4) + 1}.jpg)` } : undefined}>
              <small>{p.name}</small><p>{p.hook}</p>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-center text-sm underline"><Link href="/customers">Browse all playbooks</Link></p>
      </section>

      <section className="wrap" style={{ paddingBlock: 120 }}>
        <div className="split" style={{ marginTop: 0 }}>
          <div>
            <p className="eyebrow">Agentic engine</p>
            <h2 className="my-4">One AI agent running your entire outbound motion</h2>
            <p className="lead">Research, prioritize and follow up from a single instruction. The agent analyzes your accounts, signals and selling brief, and your team approves every send.</p>
            <div className="mt-6 flex flex-wrap gap-2">{["Instruction-driven", "Grounded in your data", "Human approval on every send"].map((t) => <span className="pill" key={t}>{t}</span>)}</div>
          </div>
          <svg viewBox="0 0 244 184" className="mx-auto w-full max-w-[320px]" fill="none" stroke="#241e20" strokeWidth=".8" aria-hidden="true">
            <defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fffff9" /><stop offset=".55" stopColor="#ff3d00" stopOpacity=".65" /><stop offset="1" stopColor="#fffff9" /></linearGradient></defs>
            <rect x="62" y="2" width="61" height="80" fill="url(#h)" stroke="none" />
            <path d="M1 1h243v142H1zM62 1v182M123 1v163M183 1v142M1 102h243M183 21h61M62 143h62v20H62M1 162h61v21H1v-40" />
          </svg>
        </div>
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-3">
          {blocks.map(([e, t, s, d, tags]) => (
            <div key={s}>
              <p className="eyebrow">{e}</p><Link href={`/product/${s}`}><h3 className="my-2">{t}</h3></Link><p style={{ color: "var(--soft)" }}>{d}</p>
              <div className="mt-4 flex flex-col items-start gap-2">{tags.map((x) => <span className="pill" key={x}>{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
