import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/site/Footer";
import LeadForm from "@/components/site/LeadForm";
import { Intro } from "@/components/site/Blocks";
import { articles, changelog, events, integrations, playbooks, posts, useCases } from "@/lib/content/library";
import { pages, type Section } from "@/lib/content/pages";

type View = { title: string; eyebrow?: string; intro: string; body: React.ReactNode };

const cards = (items: { href: string; kicker: string; title: string; text?: string }[]) => (
  <div className="grid gap-3 md:grid-cols-3">
    {items.map((c) => <Link href={c.href} key={c.href + c.title} className="statcard" style={{ minHeight: 190 }}><p className="eyebrow">{c.kicker}</p><h3 className="my-3">{c.title}</h3><p className="text-sm" style={{ color: "var(--soft)" }}>{c.text}</p></Link>)}
  </div>
);
const prose = (sections: Section[]) => (
  <div className="prose-x max-w-[760px]">{sections.map(([h, t, list]) => <div key={h}><h2>{h}</h2><p>{t}</p>{list && <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>}</div>)}</div>
);
const day = (d: string) => new Date(d).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

function resolve([root, id, extra]: string[]): View | null {
  if (extra) return null;
  if (root === "blog") {
    if (!id) return { title: "Blog", intro: "Practical notes on outbound that people do not mind receiving.", body: cards(posts.map((p) => ({ href: `/blog/${p.slug}`, kicker: day(p.date), title: p.title, text: p.summary }))) };
    const p = posts.find((x) => x.slug === id);
    return p ? { title: p.title, eyebrow: day(p.date), intro: p.summary, body: prose(p.body) } : null;
  }
  if (root === "customers") {
    if (!id) return { title: "Playbooks you can borrow today.", intro: "SignalSprint is new, so instead of customer stories we publish the workflows it was built to run. These are examples, not reported results.", body: cards(playbooks.map((p) => ({ href: `/customers/${p.slug}`, kicker: p.name, title: p.hook, text: p.situation }))) };
    const p = playbooks.find((x) => x.slug === id);
    return p ? { title: p.hook, eyebrow: `Example playbook: ${p.name}`, intro: p.situation, body: <><div className="grid gap-3 md:grid-cols-2">{p.steps.map((s, i) => <div className="panel p-5" key={s}><b className="serif text-3xl accent">{i + 1}</b><p className="mt-2">{s}</p></div>)}</div><Link className="btn mt-8" href="/signup">Run this playbook</Link></> } : null;
  }
  if (root === "integrations") {
    if (!id) return { title: "Integration library", intro: "The services SignalSprint connects to today, and how to switch each one on.", body: cards(integrations.map((x) => ({ href: `/integrations/${x.slug}`, kicker: x.group, title: x.name, text: x.text }))) };
    const x = integrations.find((i) => i.slug === id);
    return x ? { title: x.name, eyebrow: x.group, intro: x.text, body: <>{prose([["How to set it up", x.setup]])}<Link className="btn" href="/app/integrations">Open integrations</Link></> } : null;
  }
  if (root === "use-cases") {
    if (!id) {
      const groups = [...new Set(useCases.map((u) => u.group))];
      return { title: "What would you like to get done?", intro: "Pick a job, open it in the agent and adapt the prompt to your market.", body: <>{groups.map((g) => <div key={g} className="mb-10"><h3 className="mb-4">{g}</h3>{cards(useCases.filter((u) => u.group === g).map((u) => ({ href: `/use-cases/${u.slug}`, kicker: "Prompt", title: u.title, text: u.prompt })))}</div>)}</> };
    }
    const u = useCases.find((x) => x.slug === id);
    return u ? { title: u.title, eyebrow: u.group, intro: "Start from this prompt. The agent answers using the records in your workspace.", body: <><div className="panel max-w-2xl p-6 text-lg">{u.prompt}</div><Link className="btn mt-6" href={`/app/agent?q=${encodeURIComponent(u.prompt)}`}>Try this prompt</Link></> } : null;
  }
  if (id && root !== "legal") return null;
  if (root === "resources") return { title: "Content library", intro: "Guides, templates and playbooks in one place.", body: cards(articles.map(([k, t, h]) => ({ href: h, kicker: k, title: t }))) };
  if (root === "changelog") return { title: "What's new at SignalSprint", intro: "Every meaningful change, newest first.", body: <>{changelog.map(([d, t, items]) => <div key={d} className="grid gap-4 border-t py-8 md:grid-cols-[220px_1fr]" style={{ borderColor: "var(--line)" }}><p>{d}</p><div><h3 className="mb-3">{t}</h3><ul className="list-disc pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul></div></div>)}</> };
  if (root === "events") return { title: "Events", intro: "Sessions and self-paced workshops to get you moving.", body: cards(events.map(([k, t, d, h]) => ({ href: h, kicker: k, title: t, text: d }))) };
  if (root === "get-started") return { title: "See SignalSprint on your own market", intro: "Tell us what you sell and who you want to reach. We will reply to arrange a walkthrough.", body: <LeadForm kind="demo" /> };
  if (root === "contact") return { title: "Talk to us", intro: "Sales questions, Business pricing or support: send a note and we will get back to you.", body: <LeadForm kind="contact" /> };
  if (root === "partner-program") return { title: "SignalSprint Partner Program", intro: "For consultants and agencies who help teams build outbound that works.", body: <>{prose(pages["partner-program"].sections)}<LeadForm kind="partner" /></> };
  if (root === "careers") return { title: pages.careers.title, intro: pages.careers.intro, body: <>{prose(pages.careers.sections)}<LeadForm kind="careers" /></> };
  const key = root === "legal" ? `legal/${id}` : root;
  const p = Object.hasOwn(pages, key) ? pages[key] : null;
  return p ? { title: p.title, intro: p.intro, body: prose(p.sections) } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const v = resolve((await params).slug);
  return v ? { title: v.title, description: v.intro } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const v = resolve((await params).slug);
  if (!v) notFound();
  return (
    <>
      <Intro eyebrow={v.eyebrow} title={v.title} text={v.intro} />
      <div className="wrap">{v.body}</div>
      <Footer />
    </>
  );
}
