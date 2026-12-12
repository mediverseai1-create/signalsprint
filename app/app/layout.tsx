import Link from "next/link";
import Nav from "@/components/app/Nav";
import { logout } from "@/app/auth-actions";
import { session } from "@/lib/session";
import { PLANS } from "@/lib/plans";

export const metadata = { title: "Workspace", robots: { index: false } };
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const s = await session();
  return (
    <div className="shell">
      <Nav />
      <div className="min-w-0">
        <div className="topbar">
          <span className="mr-auto font-medium">{s.ws.name}</span>
          <Link href="/app/billing">{PLANS[s.plan].name} · {Math.max(0, s.limit - s.used).toLocaleString("en-US")} credits left</Link>
          <Link href="/app/notifications">Notifications{s.unread ? ` (${s.unread})` : ""}</Link>
          <span className="hidden md:inline">{s.user.email}</span>
          <form action={logout}><button className="btn ghost sm">Log out</button></form>
        </div>
        <div className="page">{children}</div>
      </div>
    </div>
  );
}
