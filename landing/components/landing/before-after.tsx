import { beforeAfter } from "@/lib/site-content";

export function BeforeAfter() {
  const { before, after } = beforeAfter;
  return (
    <section aria-labelledby="before-after-heading" className="border-t border-border px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2
          id="before-after-heading"
          className="max-w-2xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {beforeAfter.heading}
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="min-w-0 rounded-xl border border-border bg-card p-5 font-mono text-[13px]">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{before.label}</p>
            <ol className="mt-4 space-y-1.5">
              {before.steps.map((step, i) => (
                <li key={step} className="flex gap-3 text-muted-foreground">
                  <span aria-hidden="true" className="w-3 shrink-0 text-right">
                    {i + 1}
                  </span>
                  <code className="min-w-0 break-all">{step}</code>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-md border border-dashed border-border px-3 py-2 text-foreground">
              {before.ending}
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-mint/40 bg-card p-5 font-mono text-[13px]">
            <p className="text-xs uppercase tracking-widest text-mint">{after.label}</p>
            <p className="mt-4 text-muted-foreground">
              <span className="text-mint">⏵ {after.call}</span>
              <span aria-hidden="true"> ×1</span>
            </p>
            <p className="mt-4 rounded-md border border-border bg-background px-3 py-2 font-sans text-sm leading-relaxed text-foreground">
              {after.answer}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {after.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-md border border-border bg-secondary px-2 py-1 text-xs text-muted-foreground"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-mint/40 px-3 py-1 font-mono text-xs uppercase tracking-wider text-mint">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-mint" />
          Benchmark in progress
        </p>
        <div className="mt-3 overflow-hidden rounded-xl border border-border">
          <table className="w-full table-fixed text-left text-sm">
            <caption className="sr-only">Benchmark: plain agent versus Andro (not yet measured)</caption>
            <thead className="border-b border-border bg-card font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2 font-normal sm:px-4">
                  Metric
                </th>
                <th scope="col" className="px-3 py-2 font-normal sm:px-4">
                  Plain
                </th>
                <th scope="col" className="px-3 py-2 font-normal text-mint sm:px-4">
                  Andro
                </th>
              </tr>
            </thead>
            <tbody>
              {beforeAfter.metrics.map((metric) => (
                <tr key={metric} className="border-b border-border last:border-0">
                  <th scope="row" className="px-3 py-2.5 font-normal text-foreground sm:px-4">
                    {metric}
                  </th>
                  <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground sm:px-4">
                    <span aria-label="Not yet measured">—</span>
                  </td>
                  <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground sm:px-4">
                    <span aria-label="Not yet measured">—</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{beforeAfter.benchmarkNote}</p>
      </div>
    </section>
  );
}
