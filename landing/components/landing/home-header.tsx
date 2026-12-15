import Image from "next/image";
import Link from "next/link";

import { nav, siteConfig } from "@/lib/site-content";

/** Homepage header: wordmark, a few plain links, one pill action. */
export function HomeHeader() {
  const links = nav.links.filter((link) => link.label !== "Demo");
  return (
    <header className="sticky top-0 z-50 w-full bg-mist">
      <div className="andro-container flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="flex items-center" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/brand/andro-wordmark.png"
            alt={siteConfig.name}
            width={128}
            height={24}
            className="h-6 w-auto brightness-0"
            priority
          />
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                (link.label === "Docs" || link.label === "Install"
                  ? "hidden sm:inline"
                  : "hidden md:inline") +
                " text-base font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#58c760]"
              }
            >
              {link.label}
            </Link>
          ))}
          <Link href={nav.primaryCta.href} className="andro-btn andro-btn-green h-11 px-5 text-base">
            {nav.primaryCta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
