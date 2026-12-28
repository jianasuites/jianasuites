import type { ReactNode } from "react";
import { CookieConsent } from "@/components/sections/CookieConsent";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { MobileStickyCta } from "@/components/ui/MobileStickyCta";

/** Header, footer and floating elements shared by every page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <CookieConsent />
      <MobileStickyCta />
    </>
  );
}
