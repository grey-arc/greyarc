import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { work } from "@/lib/v2/site";

export const metadata = {
  title: { absolute: "Agrochemical Consulting Case Studies | Results – GreyArc" },
  description:
    "How GreyArc works with crop protection companies: a live S&OP and network diagnostic, and scenarios for stock, forecasting, plant cost, IPO readiness and DSO.",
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
