import { notFound } from "next/navigation";
import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { CASES, caseDetail } from "@/lib/v2/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return CASES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const c = CASES.find((x) => x.id === id);
  if (!c) return {};
  return {
    title: c.title,
    description: `${c.kicker}. ${c.client}`.slice(0, 158),
    alternates: { canonical: `https://www.greyarc.co/success-stories/${c.id}` },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!CASES.some((x) => x.id === id)) notFound();
  return (
    <>
      <Html html={caseDetail(id)} />
      <Footer />
    </>
  );
}
