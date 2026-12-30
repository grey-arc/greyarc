import Link from "next/link";
import { EXPERTISE_PAGES, MARKET_PAGES, GUIDE_PAGES, ORG } from "@/lib/site";
import { SERVICES, SVC_SLUG, PH } from "@/lib/v2/site";

// Site footer (Dec 2026 redesign). Still exported from this path so every
// page that already renders <Footer /> picks up the new design. Keeps the
// keyword pages, guide and markets linked from every page for crawlers.

// Service pages that live only in the CMS (not in the redesign's service
// list). Linked here so every page points to them; before Dec 2026 they
// were reachable only from the sitemap and a few related-link boxes.
const MORE_SERVICES = [
  { href: "/services/logistics", label: "Logistics and distribution" },
  { href: "/services/warehouse-depot-operations", label: "Depot operations and FEFO" },
  { href: "/services/export-offshore-market-entry", label: "Export and market entry" },
  { href: "/services/toll-manufacturing-origination", label: "Toll manufacturing sourcing" },
];
export default function Footer() {
  const credits = "Photos from Unsplash: " + Object.values(PH).map((p) => p.by).join(", ") + ".";
  return (
    <footer className="site">
      <div className="wrap">
        <div className="foot foot-5">
          <div>
            <div className="brand">
              <svg width="34" height="34" viewBox="0 0 512 512" aria-hidden="true">
                <path d="M429 83 A245 245 0 1 0 383 465 L300 385 A136 136 0 1 1 352 160 Z" fill="#FFFFFF" />
                <path d="M278 258 Q266 258 274 268 L430 428 A245 245 0 0 0 500 256 Z" fill="#FD964B" />
              </svg>
              <span className="word">GreyArc Consulting</span>
            </div>
            <p style={{ marginTop: 8, maxWidth: "38ch" }}>
              Operations consulting for crop protection and chemical companies. We find what growth leaves behind
              and fix it with your team.
            </p>
            <p className="tagline">
              We&apos;ve run it. <span>Now we fix it.</span>
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services/${SVC_SLUG[s.id] || s.id}`}>{s.plain}</Link>
                </li>
              ))}
              {MORE_SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Expertise</h4>
            <ul>
              {[...EXPERTISE_PAGES, ...GUIDE_PAGES, ...MARKET_PAGES].map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Firm</h4>
            <ul>
              <li><Link href="/situations">Your situation</Link></li>
              <li><Link href="/how-we-work">How we work</Link></li>
              <li><Link href="/success-stories">Work</Link></li>
              <li><Link href="/about">Team</Link></li>
              <li><Link href="/field-guides">Field guides</Link></li>
              <li><Link href="/blogs">Blog</Link></li>
              <li><Link href="/careers">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><Link href="/contact">Talk to us</Link></li>
              <li><a href={`mailto:${ORG.email}`}>{ORG.email}</a></li>
              <li><a href="tel:+918356914504">+91 83569 14504</a></li>
              <li>5th Floor, WeWork Zenia<br />Hiranandani Business Park<br />Thane West 400607</li>
              <li><a href={ORG.linkedin} rel="noopener" target="_blank">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 GreyArc Consulting · {ORG.legalName}</span>
          <span>
            <Link href="/privacy-policy">Privacy Policy</Link> · <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </span>
        </div>
        <p className="credits">{credits}</p>
      </div>
    </footer>
  );
}
