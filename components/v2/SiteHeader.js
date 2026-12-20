"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PILLARS, SERVICES, SVC_SLUG } from "@/lib/v2/site";

const LINKS = [
  { href: "/situations", label: "Your situation" },
  { href: "/services", label: "Services", mega: true },
  { href: "/how-we-work", label: "How we work" },
  { href: "/success-stories", label: "Work" },
  { href: "/about", label: "Team" },
  { href: "/field-guides", label: "Field guides" },
  { href: "/careers", label: "Careers" },
];

const MORE = [
  { href: "/how-we-work", label: "How we work", note: "Ways to start, the GRACE method" },
  { href: "/about", label: "Team", note: "The partners and their background" },
  { href: "/field-guides", label: "Field guides", note: "Checklists and short reads" },
  { href: "/careers", label: "Careers", note: "Open roles" },
  { href: "/contact", label: "Contact", note: "Tell us what's going on" },
];

const svcHref = (s) => `/services/${SVC_SLUG[s.id] || s.id}`;

const Icon = ({ d }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
);

const TABS = [
  { href: "/", label: "Home", d: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>' },
  { href: "/situations", label: "Situation", d: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>' },
  { href: "/services", label: "Services", d: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>' },
  { href: "/success-stories", label: "Work", d: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [megaShut, setMegaShut] = useState(false);

  useEffect(() => { setOpen(false); setSheet(false); }, [pathname]);
  // Close the Services panel once a service is picked; it opens again on the next hover.
  const shutMega = () => { setMegaShut(true); if (typeof document !== "undefined") document.activeElement?.blur?.(); };
  useEffect(() => {
    document.getElementById("v2root")?.classList.toggle("menu-open", open);
  }, [open]);
  useEffect(() => {
    document.documentElement.classList.toggle("sheet-open", sheet);
  }, [sheet]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); setSheet(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const isCurrent = (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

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
          <Link className="m-cta" href="/contact">Talk to us</Link>
          <button className="menu-btn" aria-expanded={open} aria-controls="navLinks" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
          <ul className={`links${open ? " open" : ""}`} id="navLinks">
            {LINKS.map((l) => (
              <li key={l.href} className={l.mega ? `has-mega${megaShut ? " shut" : ""}` : undefined}
                onMouseLeave={l.mega ? () => setMegaShut(false) : undefined}
                onKeyDown={l.mega ? (e) => { if (e.key === "Escape") shutMega(); } : undefined}>
                <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined} onClick={l.mega ? shutMega : undefined} aria-haspopup={l.mega ? "true" : undefined}>{l.label}</Link>
                {l.mega && (
                  <div className="mega">
                    <div className="mega-in">
                      {PILLARS.map((p) => (
                        <div key={p.id}>
                          <p className="mega-h">{p.name}</p>
                          {SERVICES.filter((s) => s.pillar === p.id).map((s) => (
                            <Link key={s.id} href={svcHref(s)} onClick={shutMega}>
                              <b>{s.plain}</b>
                              <span>{s.name}</span>
                            </Link>
                          ))}
                        </div>
                      ))}
                      <div className="mega-cta">
                        <p>Not sure which one?</p>
                        <Link className="btn btn-accent" href="/situations" onClick={shutMega}>Start from your situation</Link>
                        <Link className="all" href="/services" onClick={shutMega}>All services →</Link>
                      </div>
                    </div>
                  </div>
                )}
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

      {/* Phone navigation: bottom tab bar and a "More" sheet */}
      <nav className="tabbar" aria-label="Main">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} aria-current={isCurrent(t.href) ? "page" : undefined}>
            <Icon d={t.d} />
            <span>{t.label}</span>
          </Link>
        ))}
        <button type="button" aria-expanded={sheet} aria-controls="moreSheet" onClick={() => setSheet(!sheet)}>
          <Icon d='<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>' />
          <span>More</span>
        </button>
      </nav>
      <div className="sheet-back" hidden={!sheet} onClick={() => setSheet(false)} />
      <div className="sheet" id="moreSheet" role="dialog" aria-modal="true" aria-label="More pages" hidden={!sheet}>
        <div className="grab" aria-hidden="true" />
        <ul>
          {MORE.map((m) => (
            <li key={m.href}>
              <Link href={m.href}>
                {m.label}
                <span>{m.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="sheet-acts">
          <Link className="btn btn-accent" href="/contact">Talk to us</Link>
          <a className="btn btn-line" href="tel:+918356914504">Call +91 83569 14504</a>
        </div>
        <p className="sheet-mail">info@greyarc.co</p>
      </div>
    </>
  );
}
