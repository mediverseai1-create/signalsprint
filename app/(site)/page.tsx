import Link from "next/link";
import { Accordion, PromptBox, RoleTabs } from "@/components/site/HomeClient";
import Footer from "@/components/site/Footer";
import { playbooks } from "@/lib/content/library";

const blocks = [
  ["Build any list", "Contact & company data", "data", "Import your own contacts, add them by hand or summarise a company from its website. Everything lands in one searchable place.", ["CSV import and export", "Duplicate protection", "Website research"]],
  ["Native sales engagement", "Multi-channel sequencing", "sequencing", "Plan email, call and social steps with the delays you choose. Each step becomes a task on the right day.", ["AI copywriting", "Email, social & call tasks", "Reply tracking"]],
  ["Scale your creativity", "Automated plays", "plays", "Turn a good habit into a rule: when a signal appears, enrol the contacts at that company.", ["Signal triggered", "Run on demand or on schedule", "Team-wide"]],
  ["Catch buyers at the right time", "Intent signals", "signals", "Watch hiring, news and website changes, or post your own product events through the API.", ["Public data sources", "Signal history", "Inbound API"]],
  ["Protect your sender name", "Deliverability checks", "deliverability", "Look up SPF, DKIM and DMARC for your sending domain and get plain instructions for anything missing.", ["Live DNS lookups", "Any mail provider", "Fix-it guidance"]],
  ["Know what is working", "Reporting & analytics", "analytics", "Follow tasks, replies and meetings by sequence and teammate, and take the raw data with you.", ["Sequence performance", "Rep activity", "CSV export"]],
] as const;

const sources = ["Company sites", "Greenhouse", "Lever", "Google News", "DNS records", "Your CSV"];

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <h1><span className="glow">Outreach agents</span> for every seller</h1>
        <div className="heroframe photo" style={{ backgroundImage: "url(/art/crowd.jpg)" }}><PromptBox /></div>
      </section>

      <section className="wrap" style={{ paddingBlock: 80 }}>
        <p className="text-sm"><span className="accent">★</span> Built on public signals and your own data</p>
        <h2 className="headline-stat">SignalSprint turns <span className="accent">a single sentence</span> into research, drafts and a follow-up plan your team can actually finish.</h2>
        <div className="strip">{sources.map((s) => <span key={s}>{s}</span>)}</div>
      </section>

      <section className="band photo" style={{ backgroundImage: "url(/art/dusk.jpg)" }}>
        <div className="wrap">
          <div className="mb-8 max-w-xl" style={{ color: "var(--bg)" }}><h2 style={{ fontWeight: 400 }}>Made for people who sell</h2><p className="mt-3 text-lg">SignalSprint takes the clerical work out of outbound, so research, list building and writing stop eating the hours you meant to spend talking to buyers.</p></div>
          <RoleTabs />
        </div>
      </section>

      <section className="wrap" style={{ paddingBlock: 100 }}>
        <div className="narrow text-center"><h2 style={{ fontWeight: 700 }}>Good selling starts with good timing</h2><p className="lead mt-4">SignalSprint carries an idea through to execution. Gather your accounts, check them for news worth mentioning, and queue the outreach from one conversation.</p><Link href="/product/agents" className="btn ghost mt-6">See the workflow</Link></div>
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
        <p className="mt-6 text-center text-sm underline"><Link href="/customers">Browse all example playbooks</Link></p>
      </section>

      <section className="wrap" style={{ paddingBlock: 120 }}>
        <div className="split" style={{ marginTop: 0 }}>
          <div>
            <p className="eyebrow">Upgrade your routine</p>
            <h2 className="my-4">One agent with your whole outbound kit within reach</h2>
            <p className="lead">Research, plan and follow up from one conversation. The agent reads your accounts, your signals and your notes on how you sell.</p>
            <div className="mt-6 flex flex-wrap gap-2">{["Chat-based interface", "Grounded in your data", "You approve every send"].map((t) => <span className="pill" key={t}>{t}</span>)}</div>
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
              <p className="eyebrow">{e}</p><Link href={`/product/${s}`}><h3 className="my-2">{t} →</h3></Link><p style={{ color: "var(--soft)" }}>{d}</p>
              <div className="mt-4 flex flex-col items-start gap-2">{tags.map((x) => <span className="pill" key={x}>{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
