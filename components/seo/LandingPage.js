import Link from "next/link";
import Footer from "@/components/home/Footer";
import { SITE_URL, AREA_SERVED, EXPERTISE_PAGES, MARKET_PAGES } from "@/lib/site";

// Server-rendered template for the code-managed keyword landing pages
// (expertise pillars and market pages). Everything — copy, FAQ answers and
// structured data — is in the initial HTML.
//
// `page` shape: { path, eyebrow, h1, lede, stats?, sections[{h2, body[], bullets?}],
//                 proof?[{label, result}], faqs?[{q, a}], serviceName, breadcrumb,
//                 kind?: "service" | "article", relatedLinks?[{href, label, note?}] }
// kind "article" (guides) emits Article schema instead of Service.
export default function LandingPage({ page }) {
  const url = `${SITE_URL}${page.path}`;

  const isArticle = page.kind === "article";

  const serviceJsonLd = isArticle
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: page.h1,
        description: page.lede,
        about: page.serviceName,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        datePublished: page.datePublished,
        dateModified: page.dateModified || page.datePublished,
        mainEntityOfPage: url,
        url,
      }
    : {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.serviceName,
    description: page.lede,
    serviceType: page.serviceName,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: page.areaServed || AREA_SERVED,
    url,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: page.breadcrumb, item: url },
    ],
  };

  const faqJsonLd = page.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const related = [...EXPERTISE_PAGES, ...MARKET_PAGES].filter(
    (p) => p.href !== page.path
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <main>
        {/* Hero — Dec 2026 design; copy, URL and schema unchanged */}
        <div className="page-head">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>{page.breadcrumb}</span>
            </nav>
            {page.eyebrow && (
              <p className="eyebrow" style={{ marginTop: 18 }}>
                {page.eyebrow}
              </p>
            )}
            <h1>{page.h1}</h1>
            <p className="lede">{page.lede}</p>
            <div className="hero-actions">
              <Link className="btn btn-accent" href="/contact">
                Talk to us
              </Link>
              <Link className="btn btn-ghost" href="/success-stories" style={{ borderColor: "rgba(255,255,255,.55)", color: "#fff" }}>
                See our work
              </Link>
            </div>
          </div>
        </div>

        <section>
          <div className="wrap detail">
            <article>
              {page.stats?.length > 0 && (
                <div className="outcomes lp-stats">
                  {page.stats.map((s) => (
                    <div key={s.label}>
                      <b>{s.value}</b>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {page.sections.map((sec) => (
                <div key={sec.h2} style={{ marginTop: 52 }}>
                  <h2>{sec.h2}</h2>
                  <div className="prose">
                    {sec.body?.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  {sec.bullets?.length > 0 && (
                    <ul className="lp-bullets">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {page.proof?.length > 0 && (
                <div style={{ marginTop: 52 }}>
                  <h2>Results from GreyArc engagements</h2>
                  <div className="outcomes">
                    {page.proof.map((p) => (
                      <div key={p.label}>
                        <b>{p.result}</b>
                        <span>{p.label}</span>
                      </div>
                    ))}
                  </div>
                  <p style={{ marginTop: 14 }}>
                    <Link href="/success-stories">See our work →</Link>
                  </p>
                </div>
              )}

              {/* FAQ — plain HTML so answers are always crawlable */}
              {page.faqs?.length > 0 && (
                <div className="faq" style={{ marginTop: 52 }}>
                  <h2>Frequently asked questions</h2>
                  {page.faqs.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              )}

              {page.relatedLinks?.length > 0 && (
                <div style={{ marginTop: 52 }} aria-label="Related services and reading">
                  <h2>{isArticle ? "Related services and reading" : "Related services"}</h2>
                  <ul className="rel-links">
                    {page.relatedLinks.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href}>{l.label}</Link>
                        {l.note && <span>{l.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>

            <aside className="side">
              <div className="side-cta">
                <h3 style={{ fontSize: 24 }}>Start with a conversation</h3>
                <p>
                  Tell us where planning, stock or depots are hurting. We will tell you honestly whether we can help.
                  First findings usually land within 60 days.
                </p>
                <Link className="btn btn-accent" href="/contact">
                  Talk to us
                </Link>
              </div>
              <nav className="side-box" aria-label="Related pages">
                <h4>Explore more</h4>
                <ul>
                  {related.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href}>{p.label}</Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/services">All services</Link>
                  </li>
                </ul>
              </nav>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
