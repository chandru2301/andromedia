import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { connectorGuides, docsCta, docsNav } from "@/lib/docs-content";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="andro-display text-[clamp(2.5rem,5vw,4.5rem)] text-ink">{children}</h2>;
}

export function DocsPage() {
  return (
    <main className="andro-container grid w-full grid-cols-[minmax(0,1fr)] gap-10 pb-24 pt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:pt-16">
      <aside aria-label="Documentation navigation" className="min-w-0 lg:sticky lg:top-24 lg:h-fit">
        <p className="mb-4 text-sm font-bold text-ink">Documentation</p>
        <nav className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible" aria-label="On this page">
          {docsNav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="group flex shrink-0 items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-graphite transition-colors hover:bg-[#e9f7ea] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
              {item.label}<ChevronRight className="ml-3 hidden size-3.5 opacity-0 group-hover:opacity-100 lg:block" aria-hidden />
            </a>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 max-w-3xl">
        <section id="overview" className="scroll-mt-28 pb-14">
          <h1 className="andro-display max-w-2xl text-balance text-[clamp(3.2rem,7vw,6rem)] text-ink">Connect your team&apos;s knowledge to Andro.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite">Andro indexes Slack conversations, Notion pages, Jira issues, and Linear issues. You can search that material in the app or ask an MCP connected agent for answers grounded in those records.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={docsCta.href} className="andro-btn andro-btn-green h-11 gap-2 px-5 text-base">{docsCta.label}<ArrowUpRight className="size-4" aria-hidden /></Link>
            <span className="text-sm text-graphite">Sources → Configure → Test connection → Save &amp; Index</span>
          </div>
        </section>

        {connectorGuides.map((guide) => (
          <section id={guide.id} key={guide.id} className="scroll-mt-28 border-t border-border py-14">
            <SectionTitle>{guide.name}</SectionTitle>
            <p className="mt-4 text-base leading-7 text-muted-foreground">{guide.summary}</p>
            <div className="mt-9 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <h3 className="text-sm font-semibold text-foreground">What Andro indexes</h3>
                <ul className="mt-4 space-y-3">{guide.indexed.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-muted-foreground"><Check className="mt-1 size-4 shrink-0 text-mint" aria-hidden />{item}</li>)}</ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Connect it</h3>
                <ol className="mt-4 space-y-4">{guide.steps.map((step, index) => <li key={step} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="shrink-0 font-mono text-xs tabular-nums text-mint">{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol>
              </div>
            </div>
            <p className="mt-8 rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm leading-6 text-graphite">{guide.note}</p>
            <p className="mt-5 text-sm text-foreground"><span className="font-medium">Try asking:</span> “{guide.question}”</p>
          </section>
        ))}

        <section id="mcp" className="scroll-mt-28 border-t border-border py-14">
          <SectionTitle>Use with MCP</SectionTitle>
          <p className="mt-4 text-base leading-7 text-muted-foreground">After indexing a source, connect your MCP client to the Andro MCP server. The server reads from the same Andro index; connecting MCP does not connect Slack or other services by itself.</p>
          <ol className="mt-7 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            <li>Open Andro Settings and find the MCP connection details for your workspace.</li>
            <li>Add Andro as an MCP server in your client using those connection details.</li>
            <li>Run <code className="font-mono text-foreground">andro_list_sources</code> to confirm the expected sources are indexed.</li>
          </ol>
          <dl className="mt-8 divide-y divide-border border-y border-border">{[
            ["andro_list_sources", "Check which source types are indexed and when the index last synced."],
            ["andro_search", "Find matching evidence snippets. Pass source_types, such as [\"SLACK\"], to search one source."],
            ["andro_investigate", "Ask a question and receive a grounded summary with source details."],
          ].map(([name, description]) => <div key={name} className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]"><dt className="font-mono text-sm text-foreground">{name}</dt><dd className="text-sm leading-6 text-muted-foreground">{description}</dd></div>)}</dl>
          <p className="mt-6 text-sm leading-6 text-muted-foreground">Search previews are capped at 400 characters per result. Re-index a source to include new records.</p>
        </section>

        <section id="answers" className="scroll-mt-28 border-t border-border py-14">
          <SectionTitle>Reading answers</SectionTitle>
          <p className="mt-4 text-base leading-7 text-muted-foreground">Start with the summary, then inspect the cited source details. If Andro says there is insufficient data, check that the right channels, pages, projects, or teams are connected and indexed before asking again.</p>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">For a recent change, run Save &amp; Index again. Slack, Notion, Jira, and Linear do not sync in real time.</p>
        </section>
      </div>
    </main>
  );
}
