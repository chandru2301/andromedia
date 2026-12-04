import { IntegrationIcon } from "@/components/app-shell/integration-icon";
import { integrationsRow } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function ConnectorGrid() {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="scroll-mt-16 border-t border-border px-5 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="integrations-heading" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {integrationsRow.label}
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {integrationsRow.items.map((item) => (
            <li
              key={item.brandId}
              className={cn(
                "flex items-center gap-2.5 rounded-lg border bg-card px-3 py-3",
                item.brandId === "zoho" ? "border-mint/50" : "border-border",
              )}
            >
              <IntegrationIcon id={item.brandId} size="md" className="size-6" onDark />
              <span className="truncate text-sm text-foreground">{item.name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{integrationsRow.note}</p>
      </div>
    </section>
  );
}
