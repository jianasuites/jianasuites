import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { nationalParkPage as content } from "@/lib/landing/national-park";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
