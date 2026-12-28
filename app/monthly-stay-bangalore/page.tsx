import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { monthlyPage as content } from "@/lib/landing/monthly";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
