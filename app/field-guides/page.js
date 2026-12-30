import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { insights } from "@/lib/v2/site";
import LatestPosts from "@/components/seo/LatestPosts";

export const revalidate = 3600;

export const metadata = {
  title: "Field Guides for Agrochemical Supply Chain Teams",
  description:
    "Checklists and short reads from crop protection plants and depots: hidden expired stock, real forecast accuracy, and planning for the Kharif hangover.",
  alternates: { canonical: "https://www.greyarc.co/field-guides" },
};

export default function Page() {
  return (
    <>
      <Html html={insights()} />
      <LatestPosts heading="Longer reads" />
      <Footer />
    </>
  );
}
