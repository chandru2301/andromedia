import { homePricing } from "@/lib/site-content";

/** Two plans as two stickers: Free on white, Team in the brand green. */
export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-20 bg-mist pb-28 pt-8 md:pb-40">
      <div className="andro-container">
        <h2 id="pricing-heading" className="andro-display text-[clamp(2.6rem,6.4vw,6rem)]">
          {homePricing.heading}
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
          {homePricing.plans.map((plan, index) => (
            <div
              key={plan.name}
              className={"andro-sticker p-8 md:p-10 " + (index === 0 ? "bg-white md:rotate-[-0.6deg]" : "bg-[#58c760] md:rotate-[0.6deg]")}
            >
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-3">
                <span className="andro-display text-[clamp(4.5rem,9vw,8rem)]">{plan.price}</span>
                <span className="text-lg font-semibold">{plan.per}</span>
              </p>
              <ul className="mt-8 space-y-3 text-lg leading-snug">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0">
                      <circle cx="12" cy="12" r="10.5" fill="#ffd23f" stroke="#111" strokeWidth="2" />
                      <path d="M7.5 12.5l3 3 6-7" fill="none" stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-base leading-relaxed text-ink">{homePricing.note}</p>
      </div>
    </section>
  );
}
