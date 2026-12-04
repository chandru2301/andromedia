import { Check } from "lucide-react";

import { homePricing } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-16 border-t border-border px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-mint">{homePricing.eyebrow}</p>
        <h2 id="pricing-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {homePricing.heading}
        </h2>

        <div className="mt-10 grid gap-4 md:max-w-3xl md:grid-cols-2">
          {homePricing.plans.map((plan, index) => (
            <div
              key={plan.name}
              className={cn(
                "rounded-xl border bg-card p-5",
                index === 0 ? "border-mint/40" : "border-border",
              )}
            >
              <h3 className="font-mono text-sm text-muted-foreground">{plan.name}</h3>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight">{plan.price}</span>
                <span className="font-mono text-xs text-muted-foreground">{plan.per}</span>
              </p>
              <ul className="mt-5 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-mint" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">{homePricing.note}</p>
      </div>
    </section>
  );
}
