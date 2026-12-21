import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { team, TEAM } from "@/lib/v2/site";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: { absolute: "GreyArc Partners | Agrochemical Consultants with 135+ Years in the Industry" },
  description:
    "Meet the partners behind GreyArc: supply chain, manufacturing, marketing and finance leaders from Bayer CropScience, Monsanto, Aventis, AgrEvo, Hoechst and other multinationals.",
  alternates: { canonical: `${SITE_URL}/about` },
};

const PHOTO = {
  RA: "https://2zrenqf95m.ufs.sh/f/gXqnohw5c9U1JBZMKKA9kmsiuRZrBCp3PbKal7ygjt4LxMYW",
  RS: "https://2zrenqf95m.ufs.sh/f/gXqnohw5c9U1YxbrqQngniLJU3CM4Y9Aap80FXkj1f7dRr5O",
  CD: "https://2zrenqf95m.ufs.sh/f/gXqnohw5c9U1TfnulNkPgBAUitlFxuEfQ6jTMRqrNL8XKhcd",
  RR: `${SITE_URL}/images/team/roshan-r.jpg`,
  AC: `${SITE_URL}/images/team/arnab-chowdhury.jpg`,
};
const peopleJsonLd = {
  "@context": "https://schema.org",
  "@graph": TEAM.map((t) => ({
    "@type": "Person",
    name: t.name,
    jobTitle: t.role,
    description: t.bio,
    image: PHOTO[t.i],
    worksFor: { "@id": `${SITE_URL}/#organization` },
    ...(t.cos ? { alumniOf: t.cos.filter((c) => c !== "Repairs24").map((c) => ({ "@type": "Organization", name: c })) } : {}),
    ...(t.li ? { sameAs: [t.li] } : {}),
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(peopleJsonLd) }} />
      <Html html={team()} />
      <Footer />
    </>
  );
}
