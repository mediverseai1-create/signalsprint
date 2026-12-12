"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/site/Logo";

const groups = [
  ["Workspace", [["", "Overview"], ["agent", "Agent"]]],
  ["Data", [["contacts", "Contacts"], ["companies", "Companies"], ["signals", "Signals"]]],
  ["Engage", [["sequences", "Sequences"], ["tasks", "Tasks"], ["dialer", "Dialer"], ["plays", "Plays"], ["deliverability", "Deliverability"]]],
  ["Manage", [["analytics", "Analytics"], ["integrations", "Integrations"], ["billing", "Billing"], ["settings", "Settings"]]],
] as const;

export default function Nav() {
  const path = usePathname();
  return (
    <aside className="side">
      <Link href="/app"><Logo /></Link>
      {groups.map(([g, items]) => (
        <div key={g} className="contents md:block"><h6>{g}</h6>
          {items.map(([slug, name]) => {
            const href = slug ? `/app/${slug}` : "/app";
            return <Link key={name} href={href} className={(slug ? path.startsWith(href) : path === href) ? "on" : ""}>{name}</Link>;
          })}
        </div>
      ))}
    </aside>
  );
}
