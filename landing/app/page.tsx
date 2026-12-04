import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { BeforeAfter } from "@/components/landing/before-after";
import { InstallSection } from "@/components/landing/install-section";
import { ConnectorGrid } from "@/components/landing/connector-grid";
import { TrustSection } from "@/components/landing/trust-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FooterCta } from "@/components/landing/footer-cta";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  // The homepage is always dark: `data-theme="dark"` re-scopes the CSS variables
  // and `dark` enables Tailwind's dark variant, regardless of the user's stored theme.
  return (
    <div data-theme="dark" className="dark flex min-h-screen flex-1 flex-col bg-background text-foreground">
      <SiteHeader forceDark />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <BeforeAfter />
        <InstallSection />
        <ConnectorGrid />
        <TrustSection />
        <PricingSection />
        <FooterCta />
      </main>
      <SiteFooter />
    </div>
  );
}
