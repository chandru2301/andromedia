import { BrandMark, type MarkId } from "@/components/landing/brand-marks";
import { integrationsRow } from "@/lib/site-content";

/**
 * The sources, on one line at desktop. The hairlines live on an element inside
 * the container, so they stop at the content edge instead of running into the
 * gutters. Zoho is the first-class connector, so it gets the highlighter.
 */
export function ConnectorGrid() {
  return (
    <section id="integrations" aria-labelledby="integrations-heading" className="scroll-mt-16 bg-mist">
      <div className="andro-container">
        <div className="border-y border-ink/15 py-10">
          <h2 id="integrations-heading" className="max-w-md text-lg font-medium leading-snug text-ink">
            {integrationsRow.label}
          </h2>
          <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-4">
            {integrationsRow.items.map((item) => {
              const id = item.brandId as MarkId;
              const isZoho = id === "zoho";
              return (
                <li key={item.brandId}>
                  <div className="flex w-fit items-center gap-3 transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    {isZoho ? (
                      <span className="bg-[linear-gradient(transparent_62%,#ffc53d_62%,#ffc53d_95%,transparent_95%)] px-0.5 py-0.5">
                        <BrandMark id={id} title="Zoho" className="block h-[18px] w-auto" />
                      </span>
                    ) : (
                      <>
                        <BrandMark id={id} className="size-7 shrink-0" />
                        <span className="whitespace-nowrap text-base font-medium text-ink">{item.name}</span>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-7 text-[15px] text-graphite">{integrationsRow.note}</p>
        </div>
      </div>
    </section>
  );
}
