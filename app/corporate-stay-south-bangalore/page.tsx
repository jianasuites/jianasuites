import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { corporatePage as content } from "@/lib/landing/corporate";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
