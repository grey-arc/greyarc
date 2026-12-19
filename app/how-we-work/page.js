import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { approach } from "@/lib/v2/site";

export const metadata = {
  title: "How We Work: The GRACE Method and Ways to Start",
  description:
    "How a GreyArc engagement runs, from a one-day workshop or stock clearance sprint to a six-week diagnostic, using the GRACE method on your own data.",
  alternates: { canonical: "https://www.greyarc.co/how-we-work" },
};

export default function Page() {
  return (
    <>
      <Html html={approach()} />
      <Footer />
    </>
  );
}
