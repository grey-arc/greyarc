import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { careers } from "@/lib/v2/site";

export const metadata = {
  title: "Careers at GreyArc",
  description:
    "Join a small team of operators and analysts working inside crop protection companies. Open roles in supply chain, data, chemical engineering, quality and ERP.",
  alternates: { canonical: "https://www.greyarc.co/careers" },
};

export default function Page() {
  return (
    <>
      <Html html={careers()} />
      <Footer />
    </>
  );
}
