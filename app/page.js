import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { home } from "@/lib/v2/site";

export const metadata = {
  title: { absolute: "Agrochemical Consultants India | Crop Protection – GreyArc" },
  description:
    "Operations consultants for crop protection and agrochemical companies in India: planning, stock, depots, plants and distributors. Talk to a partner.",
  alternates: { canonical: "https://www.greyarc.co/" },
};

export default function Home() {
  return (
    <>
      <Html html={home()} />
      <Footer />
    </>
  );
}
