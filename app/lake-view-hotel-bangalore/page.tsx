import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { lakePage as content } from "@/lib/landing/lake";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
