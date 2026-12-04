import { homePricing } from "@/lib/site-content";

/** Two plans set as typography: no boxes, one hairline between them. */
export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-16 bg-mist px-5 py-28 sm:px-8 md:py-40">
      <div className="mx-auto max-w-[88rem]">
        <h2
          id="pricing-heading"
          className="max-w-[20ch] text-balance font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
        >
          {homePricing.heading}
        </h2>

        <div className="mt-14 grid md:grid-cols-2">
          {homePricing.plans.map((plan, index) => (
            <div
              key={plan.name}
              className={
                index === 0
                  ? "border-t border-ink/25 py-8 md:pr-16"
                  : "border-t border-ink/25 py-8 md:border-l md:pl-16"
              }
            >
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
                  {plan.price}
                </span>
                <span className="text-base text-graphite">{plan.per}</span>
              </p>
              <ul className="mt-7 space-y-2 text-base leading-relaxed">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-graphite">{homePricing.note}</p>
      </div>
    </section>
  );
}
