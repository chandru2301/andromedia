import Image from "next/image";
import { Mail } from "lucide-react";
import Link from "next/link";

import { WaitlistForm } from "@/components/landing/waitlist-form";
import { siteConfig, testerCta } from "@/lib/site-content";

/** LinkedIn's "in" mark in its brand blue. */
function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#0a66c2"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

function ContactIcon({ href }: { href: string }) {
  if (href.startsWith("mailto:")) {
    return (
      <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-[#ffd23f] ring-2 ring-ink">
        <Mail className="size-4" strokeWidth={2.4} />
      </span>
    );
  }
  return <LinkedInMark className="size-6" />;
}

/**
 * Final band: the tester call to action on the forest ground, the form on a
 * white sticker, Andro waving it off, and the name closing the page at full width.
 */
export function FooterCta() {
  return (
    <div className="andro-ink andro-dots andro-light overflow-hidden bg-night">
      <section id="join" aria-labelledby="join-heading" className="scroll-mt-20 pb-20 pt-24 md:pb-28 md:pt-32">
        <div className="andro-container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="join-heading" className="andro-display max-w-[11ch] text-[clamp(3rem,7vw,6.6rem)]">
              {testerCta.heading}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground">{testerCta.body}</p>
            <ul className="mt-8 flex flex-wrap gap-4">
              {testerCta.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="andro-btn andro-btn-light h-12 gap-2.5 pl-3 pr-6 text-base !border-[#050d08] !shadow-[4px_4px_0_#050d08]"
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <ContactIcon href={link.href} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG, nothing for next/image to optimize */}
            <img
              src="/mascot/andro-astronaut.svg"
              alt=""
              aria-hidden="true"
              width={300}
              height={340}
              draggable={false}
              className="pointer-events-none absolute -top-36 right-2 hidden w-40 rotate-6 select-none sm:block lg:-right-6 lg:-top-40 lg:w-48"
            />
            <div className="andro-home andro-form andro-sticker relative p-7 md:p-9">
              <WaitlistForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="pb-8">
        <div className="andro-container">
          {/* The name closes the page at full width, as the real wordmark. */}
          <Image
            src="/brand/andro-wordmark.png"
            alt={siteConfig.name}
            width={1068}
            height={200}
            sizes="(min-width: 1200px) 1088px, calc(100vw - 2.5rem)"
            draggable={false}
            className="h-auto w-full select-none"
          />
          <div className="mt-10 flex flex-col gap-3 text-base text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} {siteConfig.name}. Local-first context for AI coding agents.
            </p>
            <nav className="flex gap-6" aria-label="Footer">
              <Link href={siteConfig.docsUrl} className="font-semibold text-foreground hover:text-[#58c760]">
                Docs
              </Link>
              <Link href={siteConfig.faqUrl} className="font-semibold text-foreground hover:text-[#58c760]">
                FAQ
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
