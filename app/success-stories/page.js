import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { work } from "@/lib/v2/site";

export const metadata = {
  title: { absolute: "Agrochemical Consulting Engagements | How We Work With Companies – GreyArc" },
  description:
    "How GreyArc engagements play out for ₹500–2,000 Cr agrochemical companies: aged stock, forecast accuracy, plant cost, IPO readiness and distributor payments.",
  alternates: { canonical: "https://www.greyarc.co/success-stories" },
};

export default function Page() {
  return (
    <>
      <Html html={work()} />
      <Footer />
    </>
  );
}
