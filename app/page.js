import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { home, HOME_FAQ } from "@/lib/v2/site";
import { SITE_URL } from "@/lib/site";
import LatestPosts from "@/components/seo/LatestPosts";

// Blog list below is read from the CMS; refresh it hourly.
export const revalidate = 3600;

export const metadata = {
  title: { absolute: "Agrochemical Consultants India | Crop Protection Consulting – GreyArc" },
  description:
    "Agrochemical consulting firm for ₹500–2,000 Cr crop protection companies: S&OP, inventory and depots, stock clearance, plant cost, procurement, ERP and distributor credit. Partners with 135+ years in the industry.",
  alternates: { canonical: `${SITE_URL}/` },
};

const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: strip(a) },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Html html={home()} />
      <LatestPosts tint heading="Reading from the field" />
      <Footer />
    </>
  );
}
