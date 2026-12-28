import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { brigadePage as content } from "@/lib/landing/brigade";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
