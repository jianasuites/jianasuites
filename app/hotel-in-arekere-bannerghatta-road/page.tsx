import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { arekerePage as content } from "@/lib/landing/arekere";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
