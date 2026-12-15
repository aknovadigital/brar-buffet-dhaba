"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/pricing", label: "Buffet & Pricing" },
  { href: "/contact", label: "Contact" }
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link href="/" className="brand-lockup" aria-label="Brar Buffet & Dhaba home">
      <img src="/brar-buffet-dhaba/images/brar-logo.webp" alt="Brar Buffet & Dhaba — A Unit of Brar Caterers" className="brand-logo" />
    </Link>
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(link => <Link key={link.href} href={link.href} className={pathname === link.href ? "nav-link active" : "nav-link"}>{link.label}</Link>)}
    </nav>
    <Link href="/contact" className="nav-cta">Visit us</Link>
    <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={pathname === link.href ? "active" : ""}>{link.label}</Link>)}</nav>}
  </header>;
}