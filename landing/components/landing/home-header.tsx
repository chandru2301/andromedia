import Image from "next/image";
import Link from "next/link";

import { nav, siteConfig } from "@/lib/site-content";

/** Homepage header: wordmark, a few anchors, one primary action. */
export function HomeHeader() {
  const links = nav.links.filter((link) => link.label !== "Demo");
  return (
    <header className="sticky top-0 z-50 w-full bg-mist/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/brand/andro-wordmark.png"
            alt={siteConfig.name}
            width={107}
            height={20}
            className="h-5 w-auto brightness-0"
            priority
          />
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.label === "Docs" || link.label === "Install"
                  ? "hidden text-[15px] text-graphite transition-colors hover:text-ink sm:inline"
                  : "hidden text-[15px] text-graphite transition-colors hover:text-ink md:inline"
              }
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={nav.primaryCta.href}
            className="inline-flex h-9 items-center rounded-md bg-amber px-4 text-[15px] font-semibold text-ink shadow-[inset_0_0_0_1px_rgba(17,20,26,0.18)] transition-colors hover:bg-[#ffd264]"
          >
            {nav.primaryCta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
