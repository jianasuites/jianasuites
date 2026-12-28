import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { christPage as content } from "@/lib/landing/christ";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
