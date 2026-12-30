import connectDB from "@/lib/mongoose";
import Blog from "@/app/models/Blog";
import { SITE_URL, EXPERTISE_PAGES, MARKET_PAGES, GUIDE_PAGES, CONTENT_UPDATED, DESIGN_UPDATED } from "@/lib/site";
import { SITUATIONS, CASES, SVC_SLUG } from "@/lib/v2/site";

// Content here comes from the CMS (MongoDB), which changes independently
// of code deploys. Force this to run at request time rather than build
// time, so newly published posts/services show up without a redeploy.
// Cached for an hour to keep DB load reasonable for a low-traffic route.
export const dynamic = "force-dynamic";
export const revalidate = 3600;

// Every URL carries a lastmod (Dec 2026: 33 of 48 had none). Pages whose
// copy changed in the latest content push use CONTENT_UPDATED; the rest
// use the redesign date.
const CONTENT_PATHS = new Set([
  "/",
  "/blogs",
  "/field-guides",
  ...EXPERTISE_PAGES.map((p) => p.href),
  ...GUIDE_PAGES.map((p) => p.href),
  ...MARKET_PAGES.map((p) => p.href),
]);
const withLastmod = (r) => {
  if (r.lastModified) return r;
  const path = r.url.slice(SITE_URL.length) || "/";
  return { ...r, lastModified: new Date(CONTENT_PATHS.has(path) ? CONTENT_UPDATED : DESIGN_UPDATED) };
};

export default async function sitemap() {
  await connectDB();

  const staticRoutes = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/services`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/blogs`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.3 },
    // Previously only reachable as homepage anchors (#about, #results,
    // #credentials, #contact) and absent from the sitemap — see the
    // Aug 2026 site audit. Now standalone routes under app/about,
    // app/success-stories, app/credentials, app/contact.
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/success-stories`, changeFrequency: "monthly", priority: 0.7 },
    // /credentials now 301s to /about (Dec 2026 redesign).
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
    // Dec 2026 redesign pages.
    { url: `${SITE_URL}/situations`, changeFrequency: "monthly", priority: 0.7 },
    ...SITUATIONS.map((s) => ({ url: `${SITE_URL}/situations/${s.id}`, changeFrequency: "monthly", priority: 0.6 })),
    ...CASES.map((c) => ({ url: `${SITE_URL}/success-stories/${c.id}`, changeFrequency: "monthly", priority: 0.6 })),
    { url: `${SITE_URL}/how-we-work`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/field-guides`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/careers`, changeFrequency: "monthly", priority: 0.4 },
    // Code-managed keyword landing pages (Sep 2026 visibility push).
    ...EXPERTISE_PAGES.map((p) => ({
      url: `${SITE_URL}${p.href}`,
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    ...GUIDE_PAGES.map((p) => ({
      url: `${SITE_URL}${p.href}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    ...MARKET_PAGES.map((p) => ({
      url: `${SITE_URL}${p.href}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];

  // Services are stored as Blog documents with author: "services".
  // NOTE: current service records are all published: false, so no
  // published/active filter is applied here (matches /api/services'
  // actual behavior) — otherwise the sitemap would omit every service.
  const services = await Blog.find(
    { author: "services" },
    "slug updatedAt"
  ).lean();

  // Services from the redesign reuse CMS slugs where they exist; add the
  // new ones (procurement, investor readiness, stock clearance) too.
  const cmsSlugs = new Set(services.map((s) => s.slug));
  const newServiceRoutes = Object.values(SVC_SLUG)
    .filter((slug) => !cmsSlugs.has(slug))
    .map((slug) => ({ url: `${SITE_URL}/services/${slug}`, changeFrequency: "monthly", priority: 0.8 }));

  const serviceRoutes = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: service.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Regular blog posts: matches /api/blogs/fetchAll's filter.
  const posts = await Blog.find(
    { active: true, published: true, author: { $ne: "services" } },
    "slug updatedAt"
  ).lean();

  const blogRoutes = posts.map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...newServiceRoutes, ...blogRoutes].map(withLastmod);
}
