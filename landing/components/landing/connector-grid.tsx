import { IntegrationIcon } from "@/components/app-shell/integration-icon";
import { integrationsRow } from "@/lib/site-content";

/** One quiet line of logos between two hairlines. Zoho gets the highlighter. */
export function ConnectorGrid() {
  return (
    <section id="integrations" aria-labelledby="integrations-heading" className="scroll-mt-16 bg-mist px-5 sm:px-8">
      <div className="mx-auto grid max-w-[88rem] gap-6 border-y border-ink/15 py-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-24">
        <h2 id="integrations-heading" className="max-w-sm text-lg font-medium leading-snug text-ink">
          {integrationsRow.label}
        </h2>
        <div>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {integrationsRow.items.map((item) => (
              <li key={item.brandId} className="flex items-center gap-2.5">
                <IntegrationIcon id={item.brandId} size="md" className="size-6" />
                <span
                  className={
                    item.brandId === "zoho"
                      ? "bg-[linear-gradient(transparent_58%,#ffc53d_58%,#ffc53d_92%,transparent_92%)] px-0.5 text-base font-semibold text-ink"
                      : "text-base font-medium text-ink"
                  }
                >
                  {item.name}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] text-graphite">{integrationsRow.note}</p>
        </div>
      </div>
    </section>
  );
}
