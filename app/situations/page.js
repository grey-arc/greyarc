import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { situations } from "@/lib/v2/site";

export const metadata = {
  title: "Where Crop Protection Companies Start With Us",
  description:
    "A new operations head, stock that won't move, or a listing ahead: pick the situation closest to yours and see where GreyArc would start.",
  alternates: { canonical: "https://www.greyarc.co/situations" },
};

export default function Page() {
  return (
    <>
      <Html html={situations()} />
      <Footer />
    </>
  );
}
