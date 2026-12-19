"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/situations", label: "Your situation" },
  { href: "/services", label: "Services" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/success-stories", label: "Work" },
  { href: "/about", label: "Team" },
  { href: "/field-guides", label: "Field guides" },
  { href: "/careers", label: "Careers" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.getElementById("v2root")?.classList.toggle("menu-open", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="site">
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="GreyArc home">
            <svg width="38" height="38" viewBox="0 0 512 512" aria-hidden="true">
              <path d="M429 83 A245 245 0 1 0 383 465 L300 385 A136 136 0 1 1 352 160 Z" fill="#0D5578" />
              <path d="M278 258 Q266 258 274 268 L430 428 A245 245 0 0 0 500 256 Z" fill="#FD964B" />
            </svg>
            <span>
              <span className="word">GreyArc</span>
              <span className="sub">Crop protection operations</span>
            </span>
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <ul className={`links${open ? " open" : ""}`} id="navLinks">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="cta" aria-current={isCurrent("/contact") ? "page" : undefined}>
                Talk to us
              </Link>
            </li>
          </ul>
        </div>
      </header>
      <nav className="mbar" aria-label="Quick actions">
        <a className="mbar-call" href="tel:+918356914504">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
          Call
        </a>
        <Link className="mbar-book" href="/contact">
          Talk to us
        </Link>
      </nav>
    </>
  );
}
