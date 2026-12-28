import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { jpNagarPage as content } from "@/lib/landing/jp-nagar";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
