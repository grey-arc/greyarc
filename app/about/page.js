import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { team } from "@/lib/v2/site";

export const metadata = {
  title: { absolute: "About GreyArc – Agrochemical Consultants & GRACE Framework" },
  description:
    "Partners who ran supply chain, plants and marketing at Bayer CropScience and other agrochemical companies. Meet the GreyArc team.",
  alternates: { canonical: "https://www.greyarc.co/about" },
};

export default function Page() {
  return (
    <>
      <Html html={team()} />
      <Footer />
    </>
  );
}
