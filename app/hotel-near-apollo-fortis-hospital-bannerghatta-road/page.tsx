import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { hospitalsPage as content } from "@/lib/landing/hospitals";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
