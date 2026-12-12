import Link from "next/link";
import type { Page } from "@/lib/content/products";
import Footer from "./Footer";

const art = ["dusk", "ember", "platform", "crowd"];

export function Demo({ ask, rows, i }: { ask: string; rows: string[][]; i: number }) {
  return (
    <div className="visual photo" style={{ backgroundImage: `url(/art/${art[i % 4]}.jpg)` }}>
      <div className="bubble">{ask}</div>
      <div className="tablewrap"><table className="mock"><tbody>{rows.map((r, k) => <tr key={k}>{r.map((c, j) => k === 0 ? <th key={j}>{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
      <p className="text-xs" style={{ color: "#fff", textShadow: "0 1px 6px #000" }}>Illustrative sample data</p>
    </div>
  );
}

export function Faqs({ items }: { items: [string, string][] }) {
  return <section className="narrow" style={{ marginTop: 100 }}><h2 className="mb-6">Common questions</h2>{items.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>;
}

export function Intro({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: React.ReactNode }) {
  return <section className="wrap" style={{ paddingTop: 48, paddingBottom: 40 }}>{eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}<h1 style={{ maxWidth: 920 }}>{title}</h1>{text && <p className="lead mt-5" style={{ maxWidth: 640 }}>{text}</p>}{children}</section>;
}

export function Marketing({ page }: { page: Page }) {
  return (
    <>
      <Intro eyebrow={page.eyebrow} title={page.title} text={page.intro}><Link href="/signup" className="btn mt-6">Try for free</Link></Intro>
      <div className="wrap"><div className="photo rounded-sm p-6 md:p-16" style={{ backgroundImage: "url(/art/crowd.jpg)" }}><div className="mx-auto max-w-2xl"><Demo {...page.features[0].demo} i={2} /></div></div></div>
      <section className="wrap" style={{ marginTop: 100 }}>
        <h2 className="mb-8">{page.statsTitle}</h2>
        <div className="grid gap-3 md:grid-cols-3">{page.stats.map(([n, t]) => <div className="statcard" key={t}><b>{n}</b><p className="mt-3 max-w-[240px] text-sm">{t}</p></div>)}</div>
      </section>
      <div className="wrap">
        {page.features.map((f, i) => (
          <section className={`split ${i % 2 ? "flip" : ""}`} key={f.title}>
            <div>
              <p className="eyebrow mb-3">{f.eyebrow}</p><h2 style={{ fontSize: "clamp(30px,3vw,40px)" }}>{f.title}</h2><p className="mt-4" style={{ color: "var(--soft)" }}>{f.text}</p>
              <ul className="my-5 flex flex-col items-start gap-2">{f.points.map((p) => <li className="pill" key={p}>{p}</li>)}</ul>
              <Link href="/docs" className="btn ghost">Learn more</Link>
            </div>
            <Demo {...f.demo} i={i} />
          </section>
        ))}
      </div>
      <Faqs items={page.faqs} />
      <Footer title="Give your next week a better start" />
    </>
  );
}
