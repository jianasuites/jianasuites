import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { metroPage as content } from "@/lib/landing/metro";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
