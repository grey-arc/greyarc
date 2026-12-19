import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { services } from "@/lib/v2/site";

export const metadata = {
  title: { absolute: "Agrochemical Consulting Services | All Practices – GreyArc" },
  description:
    "S&OP, stock and depots, stock clearance, plant cost, procurement, ERP, distributors and investor readiness for agrochemical companies. See all services.",
  alternates: { canonical: "https://www.greyarc.co/services" },
};

export default function Page() {
  return (
    <>
      <Html html={services()} />
      <Footer />
    </>
  );
}
