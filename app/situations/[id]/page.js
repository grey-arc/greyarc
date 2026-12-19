import { notFound } from "next/navigation";
import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { SITUATIONS, situationDetail } from "@/lib/v2/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return SITUATIONS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const s = SITUATIONS.find((x) => x.id === id);
  if (!s) return {};
  return {
    title: s.title,
    description: s.short.slice(0, 158),
    alternates: { canonical: `https://www.greyarc.co/situations/${s.id}` },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!SITUATIONS.some((x) => x.id === id)) notFound();
  return (
    <>
      <Html html={situationDetail(id)} />
      <Footer />
    </>
  );
}
