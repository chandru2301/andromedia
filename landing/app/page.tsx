import "./v4.css";

import { HomeHeader } from "@/components/landing/home-header";
import { Hero } from "@/components/landing/hero";
import { DecisionGraph } from "@/components/landing/decision-graph";
import { BeforeAfter } from "@/components/landing/before-after";
import { KineticBand } from "@/components/landing/kinetic-band";
import { InstallSection } from "@/components/landing/install-section";
import { ConnectorGrid } from "@/components/landing/connector-grid";
import { TrustSection } from "@/components/landing/trust-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FooterCta } from "@/components/landing/footer-cta";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { BandEdge } from "@/components/landing/band-edge";
import { PointerEffects } from "@/components/landing/pointer-effects";

export default function Home() {
  // The homepage has its own light "Mist" scope (`.andro-home`) with dark "Night"
  // bands (`.andro-ink`), independent of the stored theme used by the app shell.
  return (
    <SmoothScroll>
      <div className="andro-home flex min-h-screen flex-1 flex-col bg-mist font-body text-ink">
        <HomeHeader />
        <main className="flex-1 overflow-x-clip">
          <Hero />
          <DecisionGraph />
          <KineticBand />
          <BandEdge shape="slope-up" from="mist" to="night" />
          <BeforeAfter />
          <BandEdge shape="curve" from="night" to="mist" />
          <InstallSection />
          <ConnectorGrid />
          <TrustSection />
          <PricingSection />
          <BandEdge shape="slope-down" from="mist" to="night" />
          <FooterCta />
        </main>
        <PointerEffects />
        {/* Film grain: static, pointer-events none, low opacity. */}
        <div aria-hidden="true" className="andro-grain" />
      </div>
    </SmoothScroll>
  );
}
