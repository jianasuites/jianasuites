import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { iimbPage as content } from "@/lib/landing/iimb";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
