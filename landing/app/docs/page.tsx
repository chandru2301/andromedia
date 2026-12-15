import type { Metadata } from "next";
import { DocsPage } from "@/components/landing/docs-page";
import { SiteFooter } from "@/components/landing/site-footer";
import { HomeHeader } from "@/components/landing/home-header";
import { docsMeta } from "@/lib/docs-content";

export const metadata: Metadata = {
  title: docsMeta.title,
  description: docsMeta.description,
};

export default function DocsRoute() {
  return (
    <div className="andro-home min-h-screen bg-mist font-body text-ink">
      <HomeHeader />
      <DocsPage />
      <SiteFooter />
    </div>
  );
}
