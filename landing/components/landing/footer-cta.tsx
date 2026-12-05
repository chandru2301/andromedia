import Link from "next/link";

import { WaitlistForm } from "@/components/landing/waitlist-form";
import { siteConfig, testerCta } from "@/lib/site-content";

/** Final band: the tester call to action and the page footer share one dark surface. */
export function FooterCta() {
  return (
    <div className="andro-ink andro-dots andro-light bg-night">
      <section
        id="join"
        aria-labelledby="join-heading"
        className="scroll-mt-16 pb-20 pt-24 md:pb-24 md:pt-32"
      >
        <div className="andro-container grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2
              id="join-heading"
              className="max-w-[12ch] text-balance font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[1] tracking-[-0.04em]"
            >
              {testerCta.heading}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{testerCta.body}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base">
              {testerCta.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-medium text-foreground underline decoration-white/35 underline-offset-[6px] hover:decoration-white"
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:pt-3">
            <WaitlistForm />
          </div>
        </div>
      </section>

      <footer className="pb-10">
        <div className="andro-container">
          <div className="flex flex-col gap-3 border-t border-white/15 pt-6 text-[15px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} {siteConfig.name}. Local-first context for AI coding agents.
            </p>
            <nav className="flex gap-6" aria-label="Footer">
              <Link href={siteConfig.docsUrl} className="hover:text-foreground">
                Docs
              </Link>
              <Link href={siteConfig.faqUrl} className="hover:text-foreground">
                FAQ
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
