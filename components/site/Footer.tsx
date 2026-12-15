import Link from "next/link";
import { Mark } from "./Logo";
import { companyLinks, productLinks, resourceLinks, solutionLinks } from "@/lib/content/nav";

export default function Footer({ title = "Put an AI engine behind your pipeline", text = "Give SignalSprint an objective. It researches the account, ranks the opportunity, drafts the outreach and schedules every follow-up." }) {
  const col = (h: string, items: (readonly [string, string])[]) => <div><h5>{h}</h5>{items.map(([href, n]) => <Link key={href} href={href}>{n}</Link>)}</div>;
  return (
    <footer className="cta photo" style={{ backgroundImage: "linear-gradient(rgba(20,12,8,.3),rgba(20,12,8,.55)),url(/art/platform.jpg)" }}>
      <div className="narrow"><h2>{title}</h2><p className="mt-4 text-lg">{text}</p><Link href="/signup" className="btn light mt-6">Sign up</Link></div>
      <div className="wrap pb-10">
        <div className="foot">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
            {col("Product", productLinks.map(([s, n]) => [`/product/${s}`, n] as const))}
            {col("Solutions", solutionLinks.map(([s, n]) => [`/solutions/${s}`, n] as const))}
            {col("Resources", [...resourceLinks])}
            {col("Company", [...companyLinks])}
            {col("Account", [["/signup", "Sign up"], ["/login", "Sign in"]])}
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
