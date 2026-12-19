import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { contact } from "@/lib/v2/site";

export const metadata = {
  title: { absolute: "Contact GreyArc | Agrochemical Consultants, Thane–Mumbai" },
  description:
    "Talk to GreyArc, operations consultants for crop protection companies. WeWork Zenia, Thane. Call +91 83569 14504 or tell us what's going on.",
  alternates: { canonical: "https://www.greyarc.co/contact" },
};

export default function Page() {
  return (
    <>
      <Html html={contact()} />
      <Footer />
    </>
  );
}
