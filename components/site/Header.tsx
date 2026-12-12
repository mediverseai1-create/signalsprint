"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { companyLinks, productLinks, resourceLinks, solutionLinks } from "@/lib/content/nav";

export default function Header() {
  const [bar, setBar] = useState(true);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); (document.activeElement as HTMLElement | null)?.blur(); }, [path]);
  return (
    <>
      {bar && <div className="announce"><Link href="/product/dialer">New: click-to-call with outcome logging. See how it works →</Link><button aria-label="Dismiss" onClick={() => setBar(false)}>×</button></div>}
      <header className="header">
        <div className="wrap">
          <Link href="/" aria-label="SignalSprint home"><Logo /></Link>
          <nav className="desk flex items-center">
            <div className="drop"><button className="navlink">Product ⌄</button>
              <div className="menu">
                <Link href="/product/agents" className="banner photo" style={{ backgroundImage: "url(/art/dusk.jpg)" }}>✦ Agents →</Link>
                <div className="grid3">{productLinks.slice(1).map(([s, n, i]) => <Link key={s} href={`/product/${s}`}><span className="accent">{i}</span>{n}</Link>)}</div>
              </div>
            </div>
            <div className="drop"><button className="navlink">Solutions ⌄</button>
              <div className="menu"><div className="grid3">{solutionLinks.map(([s, n]) => <Link key={s} href={`/solutions/${s}`}>{n}</Link>)}</div></div>
            </div>
            <Link className="navlink" href="/customers">Customers</Link>
            <div className="drop"><button className="navlink">Resources ⌄</button>
              <div className="menu"><div className="grid3">{resourceLinks.map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}</div></div>
            </div>
            <Link className="navlink" href="/pricing">Pricing</Link>
          </nav>
          <span className="desk flex-1" />
          <Link href="/login" className="desk px-4 font-medium">Sign in</Link>
          <Link href="/get-started" className="desk btn ghost">Book a Demo</Link>
          <Link href="/signup" className="btn">Try for free</Link>
          <button className="burger ml-3" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
        </div>
      </header>
      {open && (
        <div className="mobilemenu">
          <p className="eyebrow mt-2">Product</p>{productLinks.map(([s, n]) => <Link key={s} href={`/product/${s}`}>{n}</Link>)}
          <p className="eyebrow mt-5">Solutions</p>{solutionLinks.map(([s, n]) => <Link key={s} href={`/solutions/${s}`}>{n}</Link>)}
          <p className="eyebrow mt-5">More</p>{[...resourceLinks, ...companyLinks].map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}
          <p className="eyebrow mt-5">Account</p><Link href="/login">Sign in</Link><Link href="/get-started">Book a Demo</Link>
        </div>
      )}
    </>
  );
}
