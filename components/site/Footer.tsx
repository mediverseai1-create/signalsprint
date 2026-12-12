import Link from "next/link";
import { Mark } from "./Logo";
import { companyLinks, productLinks, resourceLinks, solutionLinks } from "@/lib/content/nav";
import { playbooks, posts } from "@/lib/content/library";

export default function Footer({ title = "Start with a sentence, finish with a pipeline", text = "Describe who you want to reach. SignalSprint researches the account, drafts the outreach and keeps every follow-up on your list." }) {
  const col = (h: string, items: (readonly [string, string])[]) => <div><h5>{h}</h5>{items.map(([href, n]) => <Link key={href} href={href}>{n}</Link>)}</div>;
  return (
    <footer className="cta photo" style={{ backgroundImage: "linear-gradient(rgba(20,12,8,.3),rgba(20,12,8,.55)),url(/art/platform.jpg)" }}>
      <div className="narrow"><h2>{title}</h2><p className="mt-4 text-lg">{text}</p><Link href="/signup" className="btn light mt-6">Try for free</Link></div>
      <div className="wrap pb-10">
        <div className="foot">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
            {col("Product", productLinks.map(([s, n]) => [`/product/${s}`, n] as const))}
            {col("Solutions", solutionLinks.map(([s, n]) => [`/solutions/${s}`, n] as const))}
            {col("Resources", [...resourceLinks])}
            {col("Company", [...companyLinks])}
            {col("Talk to us", [["/contact", "Contact sales"], ["/get-started", "Book a demo"], ["/login", "Sign in"]])}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {col("Playbooks", playbooks.map((p) => [`/customers/${p.slug}`, p.name] as const))}
            <div className="md:col-span-2">{col("Blog", posts.map((p) => [`/blog/${p.slug}`, p.title] as const))}</div>
          </div>
          <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
            <Mark size={92} />
            <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--mute)" }}>
              <span>SignalSprint © {new Date().getFullYear()}</span>
              <Link href="/legal/terms">Terms</Link><Link href="/legal/privacy">Privacy</Link><Link href="/legal/dpa">DPA</Link><Link href="/trust">Trust</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
