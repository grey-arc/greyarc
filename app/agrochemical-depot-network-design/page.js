import LandingPage from "@/components/seo/LandingPage";
import { LANDING_PAGES, landingMetadata } from "@/lib/landing-content";

// Code-managed keyword landing page — copy lives in lib/landing-content.js.
export const metadata = landingMetadata("agrochemical-depot-network-design");

export default function Page() {
  return <LandingPage page={LANDING_PAGES["agrochemical-depot-network-design"]} />;
}
