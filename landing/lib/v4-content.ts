/**
 * v4 homepage content. All of it is illustrative sample data (same sample
 * thread as `homeDemo` in site-content.ts), never a real customer record.
 */

export type GraphBrand = "slack" | "git" | "jira" | "notion";

/** The decision graph under the hero. */
export const decisionGraph = {
  heading: "The reason for a line is rarely in the line.",
  body: "Andro follows a line of code back to the Slack thread, pull request, ticket and doc where it was decided.",
  sampleNote: "Sample data",
  code: { line: 12, text: "const TIMEOUT = 15 * 60;", blame: "R. Menon, Mar 3" },
  nodes: [
    {
      id: "slack",
      brandId: "slack",
      kind: "Slack thread",
      title: "#eng-integrations",
      detail: "Asha K.: “Can we go to 15 min until we paginate?”",
    },
    {
      id: "pr",
      brandId: "git",
      kind: "Pull request",
      title: "PR #412",
      detail: "Raise EXPORT_TIMEOUT to 15m for bulk Zoho sync",
    },
    {
      id: "ticket",
      brandId: "jira",
      kind: "Ticket",
      title: "ENG-218",
      detail: "Pagination shipped Apr 9; review the temporary timeout",
    },
    {
      id: "doc",
      brandId: "notion",
      kind: "Notion doc",
      title: "Export limits RFC",
      detail: "15 min ceiling agreed, revisit after pagination",
    },
  ] as { id: string; brandId: GraphBrand; kind: string; title: string; detail: string }[],
};

/** Richer previews for the hero agent panel chips. */
export const homeSamples = {
  slack: {
    initial: "A",
    name: "Asha K.",
    channel: "#eng-integrations",
    time: "Mar 3, 4:12 PM",
    message: "exports for the big Zoho orgs die at 30s. Can we go to 15 min until we paginate?",
    reactions: [
      { kind: "up", count: 4 },
      { kind: "done", count: 2 },
    ] as { kind: "up" | "done"; count: number }[],
  },
  pr: {
    title: "fix(export): raise EXPORT_TIMEOUT to 15m for bulk Zoho sync",
    number: 412,
    author: "R. Menon",
    mergedOn: "Mar 3",
    additions: 1,
    deletions: 1,
    diff: [
      { sign: "@", text: "export-job.ts" },
      { sign: "-", text: "const TIMEOUT = 30;" },
      { sign: "+", text: "const TIMEOUT = 15 * 60;" },
    ] as { sign: "@" | "-" | "+"; text: string }[],
  },
  ticket: {
    key: "ENG-218",
    status: "Done",
    assignee: "R. Menon",
    title: "Pagination shipped; review the temporary 15 min timeout",
    label: "Integrations",
  },
};

/** The "connected" status panel in the install section. */
export const connectedPanel = {
  title: "andro-mcp",
  sampleNote: "Sample data",
  sources: [
    { brandId: "slack", label: "Slack", count: 12480, unit: "messages" },
    { brandId: "git", label: "GitHub", count: 3211, unit: "commits" },
    { brandId: "jira", label: "Jira", count: 842, unit: "issues" },
    { brandId: "notion", label: "Notion", count: 216, unit: "pages" },
  ] as { brandId: GraphBrand; label: string; count: number; unit: string }[],
  query: "is the export TIMEOUT still right?",
  answer: "The 15 min rationale may be stale: ENG-218 says pagination shipped after the temporary Slack decision.",
};
