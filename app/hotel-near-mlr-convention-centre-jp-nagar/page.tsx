import { LandingPage, landingMetadata } from "@/components/landing/LandingPage";
import { mlrPage as content } from "@/lib/landing/mlr";

export const metadata = landingMetadata(content);

export default function Page() {
  return <LandingPage content={content} />;
}
