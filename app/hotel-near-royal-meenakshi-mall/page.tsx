import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { meenakshiMallPage as content } from "@/lib/landing/meenakshi-mall";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
