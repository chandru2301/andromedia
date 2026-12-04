import { WaitlistForm } from "@/components/landing/waitlist-form";
import { testerCta } from "@/lib/site-content";

export function FooterCta() {
  return (
    <section id="join" aria-labelledby="join-heading" className="scroll-mt-16 border-t border-border px-5 py-20 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-mint">{testerCta.eyebrow}</p>
          <h2 id="join-heading" className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {testerCta.heading}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{testerCta.body}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
            {testerCta.contact.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-foreground underline underline-offset-4 hover:text-mint"
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.label} →
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 rounded-xl border border-border bg-card p-5 sm:p-6">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
