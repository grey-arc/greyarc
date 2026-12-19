import Html from "@/components/v2/Html";
import Footer from "@/components/home/Footer";
import { notFound } from "@/lib/v2/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Html html={notFound()} />
      <Footer />
    </>
  );
}
