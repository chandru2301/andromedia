/**
 * Centralized landing page content and launch gating.
 *
 * Anything not yet true in production (billing, a public GitHub repo,
 * a booked-demo flow, a registered domain, a real testimonial) is modeled
 * here as a typed flag rather than hardcoded into JSX, so unfinished claims
 * render as disabled/"soon"/hidden states instead of dead links or invented promises.
 */

import type { BrandId } from "@/data/integration-brands";

export const siteConfig = {
  name: "Andro",
  tagline: "Your company's memory. Ask anything — get answers with sources.",
  docsUrl: "/docs",
  faqUrl: "/faq",
  trialUrl: "/app",
  githubUrl: null as string | null,
  demoBookingUrl: null as string | null,
  getStartedUrl: "/app",
  feedbackEmail: "chandru.v2301@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/chandru-v-13a822353/",
  setupGuidePath:
    "https://github.com/andromedia/andromedia/blob/main/andromedia/docs/application-setup-guide.md",
  downloadUrl: "/download",
};

/**
 * Desktop installer distribution.
 *
 * `releasesRepo` is the PUBLIC repo whose Releases hold the installers built by
 * .github/workflows/release-desktop.yml. It is deliberately separate from the
 * (private) source repo: release assets on a private repo need an authenticated
 * token, so public download links would 404.
 *
 * Until the first release is published there, the GitHub API returns 404, the
 * fetch resolves to null, and the download page renders a "builds aren't
 * published yet" state rather than dead buttons.
 */
export const desktopRelease = {
  releasesRepo: "chandruSofttwig/andro-releases" as string | null,
  signed: false,
  platforms: [
    {
      id: "windows" as const,
      label: "Windows",
      requirement: "Windows 10 or later, 64-bit",
      extensions: [".exe"],
      steps: [
        "Run the downloaded installer.",
        "Windows SmartScreen will warn that the publisher is unknown — choose More info, then Run anyway.",
        "Andro opens on the sign-in screen. Choose Sign in to start your trial.",
      ],
    },
    {
      id: "macos" as const,
      label: "macOS",
      requirement: "macOS 11 Big Sur or later",
      extensions: [".dmg"],
      steps: [
        "Open the .dmg and drag Andro into Applications.",
        "The first launch is blocked because the build is unsigned — right-click the app and choose Open, then confirm.",
        "If macOS still refuses, run: xattr -cr /Applications/andro.app",
      ],
    },
    {
      id: "linux" as const,
      label: "Linux",
      requirement: "Any x86_64 distribution with FUSE",
      extensions: [".AppImage"],
      steps: [
        "Make it executable: chmod +x andro-*.AppImage",
        "Run it: ./andro-*.AppImage",
        "No install step — the AppImage is the app.",
      ],
    },
  ],
};

export const nav = {
  links: [
    { label: "Demo", href: "/#demo" },
    { label: "Install", href: "/#install" },
    { label: "Trust", href: "/#trust" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Docs", href: siteConfig.docsUrl },
  ],
  primaryCta: { label: "Install free", href: "/#install" },
};

export const hero = {
  badge: "Decisions never lost. Docs never silently stale.",
  headline: ["Andro is your company's memory.", "Every answer, with its source."],
  subtext:
    "Andro is a local-first search and Q&A layer over your team's tools — Slack, Notion, Jira, Linear, Git, and Zoho CRM. Ask a question in the app or from your agent in Cursor and Claude Code, and get an answer grounded in your real records. When sources disagree, it tells you which is true, and why.",
  proofStrip: {
    text: "When Slack, Notion, and your CRM disagree, Andro tells you which one is true — and why.",
    linkLabel: "See how",
    href: "#one-memory",
  },
  primaryCta: { label: "Try Andro free", href: siteConfig.trialUrl },
  secondaryCta: {
    label: "Watch demo",
    href: siteConfig.demoBookingUrl,
    enabled: Boolean(siteConfig.demoBookingUrl),
  },
  trustChips: [
    "Runs on your infrastructure",
    "Data never leaves your infra",
    "Permission-aware",
    "You choose the model",
  ],
  image: {
    src: "/images/andro.png",
    alt: "Andro investigate: grounded answer recommending CRM License Renewal for TechNova Solutions, with WHY THIS ANSWER checks and deal fields from a local Zoho index",
    width: 1600,
    height: 1000,
    caption:
      "Same question Zia failed — Andro answered with CRM License Renewal ($250k, TechNova), grounded against the local Zoho index.",
  },
};

/**
 * The core differentiator: one memory across sources, not five separate
 * indexes. `live: true` because multi-source conflict surfacing is an
 * enforced rule in the Investigate integrity prompt today (see
 * andromedia/core/.../investigate/integrity-rules.md), not a roadmap claim.
 */
export const memoryPitch = {
  live: true,
  eyebrow: "Why Andro, not five search bars",
  heading: "One memory, not five silos.",
  body: "When Slack says X and Notion says Y, Andro tells you which is true — with receipts: the message, the doc, the timestamp, and which one supersedes the other.",
  example: {
    question: "Is our pricing page still accurate?",
    answer:
      "Notion still says ₹12,000/mo. But #sales-decisions on Aug 14 agreed ₹10,500/mo for new deals — that supersedes the doc. It just hasn't been updated yet.",
    sources: ["notion: pricing-v2 — stale", "slack: #sales-decisions, Aug 14 — supersedes"],
  },
};

export const howItWorks = {
  eyebrow: "How it works",
  heading: "Three steps from scattered tools to grounded answers.",
  steps: [
    {
      step: "01",
      title: "Connect your sources",
      description: "Point Andro at the tools your team already uses.",
      sources: ["Git", "Slack", "Notion", "Jira", "Linear", "Zoho"],
    },
    {
      step: "02",
      title: "Ask anything in Cursor or Claude Code",
      description:
        "Andro runs an MCP server your agent calls directly — no copy-pasting context between tabs.",
    },
    {
      step: "03",
      title: "Get grounded answers",
      description:
        "Every answer carries its sources: the Slack thread, the Notion doc, the ticket, the commit.",
    },
  ],
};

export const trust = {
  proofHeading: "One memory, not five silos.",
  proofBody:
    "When Slack, Notion, Jira, and your CRM disagree, Andro tells you which record is true — with receipts: the message, the doc, the timestamp, and which one supersedes the other.",
  proofHref: "#one-memory",
  proofLinkLabel: "See how it works",
  heading: "Your index stays on your infrastructure.",
  points: [
    {
      title: "Runs on infrastructure you control",
      description:
        "The Lucene index, ingestion jobs, and API run as a service you deploy — Docker Compose or your own host.",
    },
    {
      title: "No Andro-hosted data plane",
      description:
        "There is no Andro cloud that stores your indexed content. Retrieval happens against your own running instance.",
    },
    {
      title: "You choose which model sees retrieved context",
      description:
        "Grounded answers are generated by the chat provider you configure (Groq or OpenRouter today). Only the retrieved snippets for a given question are sent to that provider.",
    },
  ],
  setupHref: siteConfig.setupGuidePath,
  setupLabel: "Read the setup guide",
};

/* ------------------------------------------------------------------ */
/* Homepage (app/page.tsx): one job — get a dev to install the MCP     */
/* ------------------------------------------------------------------ */

const MCP_ENV = {
  ANDRO_BASE_URL: "http://localhost:8083",
  ANDRO_SERVICE: "local",
};

/**
 * Mirrors buildClaudeSnippet() in hooks/use-andro-config.tsx (stdio transport),
 * with the machine-specific path replaced by a placeholder.
 * TODO: replace the path placeholder with a published package (e.g. npx) once one exists.
 */
const MCP_SERVER_PATH = "<path-to-andro-mcp>/server.js";

export const mcpSnippets = [
  {
    id: "cursor",
    label: "Cursor",
    hint: "Add to .cursor/mcp.json (project) or ~/.cursor/mcp.json (global)",
    code: JSON.stringify(
      { mcpServers: { andro: { command: "node", args: [MCP_SERVER_PATH], env: MCP_ENV } } },
      null,
      2,
    ),
  },
  {
    id: "claude-code",
    label: "Claude Code",
    hint: "Run once in your terminal",
    code: [
      "claude mcp add andro \\",
      `  -e ANDRO_BASE_URL=${MCP_ENV.ANDRO_BASE_URL} \\`,
      `  -e ANDRO_SERVICE=${MCP_ENV.ANDRO_SERVICE} \\`,
      `  -- node ${MCP_SERVER_PATH}`,
    ].join("\n"),
  },
];

/** Short single-line form of the Claude Code command, built from the same values. */
export const claudeOneLiner = `claude mcp add andro -e ANDRO_BASE_URL=${MCP_ENV.ANDRO_BASE_URL} -e ANDRO_SERVICE=${MCP_ENV.ANDRO_SERVICE} -- node ${MCP_SERVER_PATH}`;

export const homeHero = {
  headline: "Your coding agent finally knows why.",
  sub: "Connect Slack, Git, Jira, Linear and Zoho to Cursor and Claude Code. Ask why something was built that way and get the thread, commit and ticket as proof.",
  primaryCta: { label: "Install free", href: "#install" },
  // TODO: demo video isn't ready. Point this at the real video (or a modal) when it ships.
  secondaryCta: { label: "Watch 60s demo", href: "#demo" },
  note: "Free tier, no card, about two minutes.",
};

export type DemoSourceKind = "slack" | "git" | "jira";

// Illustrative sample content, not a real customer record.
export const homeDemo = {
  file: "export-job.ts",
  question: "why is this timeout 15 min?",
  tool: "andro_investigate",
  toolArgs: '{ query: "why is the export TIMEOUT 15 * 60?" }',
  toolResult: "Searched 4 sources, cited 3",
  blame: {
    author: "R. Menon",
    when: "Mar 3",
    summary: "fix(export): raise timeout for bulk Zoho sync",
  },
  answer:
    "Raised from 30s to 15 min in PR #412 after bulk exports for large Zoho orgs kept failing. The thread agreed on 15 min as a ceiling; ENG-218 tracks pagination so it can come back down.",
  sources: [
    {
      kind: "slack",
      label: "Slack thread",
      meta: "#eng-integrations, Mar 3",
      from: "Asha K.",
      excerpt: "exports for the big Zoho orgs die at 30s. Can we go to 15 min until we paginate?",
    },
    {
      kind: "git",
      label: "PR #412",
      meta: "commit a41c9e2",
      from: "R. Menon",
      excerpt: "fix(export): raise EXPORT_TIMEOUT to 15m for bulk Zoho sync",
    },
    {
      kind: "jira",
      label: "ENG-218",
      meta: "Jira, open",
      from: "R. Menon",
      excerpt: "Paginate bulk export so the timeout can be reduced",
    },
  ] as { kind: DemoSourceKind; label: string; meta: string; from: string; excerpt: string }[],
};

export const beforeAfter = {
  heading: "Five searches and a guess, or one cited answer.",
  before: {
    label: "Plain agent + connectors",
    steps: [
      'grep -rn "TIMEOUT" src/',
      'git log -S"900000" --oneline',
      'slack.search "timeout"',
      'jira.search "timeout export"',
      'slack.search "15 min"',
    ],
    ending: "Best guess: probably a slow upstream API. (unverified, no source found)",
  },
  after: {
    label: "With Andro",
    call: "andro_investigate",
    answer: "Raised in PR #412 for bulk Zoho exports; agreed in Slack, tracked in ENG-218.",
    // The same sentence, split so each claim carries its citation inline.
    answerParts: [
      { text: "Raised in " },
      { cite: "git", label: "PR #412" },
      { text: " for bulk Zoho exports, agreed in " },
      { cite: "slack", label: "#eng-integrations" },
      { text: ", and tracked in " },
      { cite: "jira", label: "ENG-218" },
      { text: "." },
    ] as ({ text: string } | { cite: "git" | "slack" | "jira"; label: string })[],
    sources: [
      { id: "slack", kind: "Slack thread", title: "“Can we go to 15 min until we paginate?”", meta: "Asha K. in #eng-integrations · Mar 3" },
      { id: "git", kind: "Pull request", title: "PR #412: raise EXPORT_TIMEOUT to 15m", meta: "R. Menon · merged Mar 3" },
      { id: "jira", kind: "Jira ticket", title: "ENG-218: paginate bulk export", meta: "Open · assigned to R. Menon" },
    ] as { id: "git" | "slack" | "jira"; kind: string; title: string; meta: string }[],
    verdict: "3 sources agree",
  },
  benchmarkPlaceholder: "— (benchmark coming)",
  metrics: ["Accuracy", "Time to answer", "Tokens used"],
  benchmarkNote:
    "We’re benchmarking against plain Claude Code + official connectors. Numbers get published here once measured, not before.",
};

export const setup = {
  heading: "Two minutes to your first cited answer.",
  steps: [
    {
      title: "Copy the MCP config",
      body: "Pick your client. Replace the path placeholder with where andro-mcp lives on your machine.",
    },
    {
      title: "Connect your tools",
      body: "In Andro: Sources → Configure → Test → Index. Read-only access, a couple of minutes each.",
    },
    { title: "Ask a why question", body: "In Cursor or Claude Code, ask your agent:" },
  ],
  prompt: "Why is the export timeout 15 minutes? Use andro_investigate.",
  appCta: { label: "Open Andro", href: siteConfig.trialUrl },
  docsCta: { label: "Full setup docs", href: siteConfig.docsUrl },
};

export const integrationsRow = {
  label: "Reads where decisions get made.",
  items: [
    { brandId: "slack", name: "Slack" },
    { brandId: "git", name: "GitHub / Git" },
    { brandId: "jira", name: "Jira" },
    { brandId: "linear", name: "Linear" },
    { brandId: "notion", name: "Notion" },
    { brandId: "zoho", name: "Zoho" },
  ] as { brandId: Exclude<BrandId, "salesforce" | "hubspot">; name: string }[],
  note: "Zoho is a first-class connector, built for the Indian SaaS stack.",
};

export const homeTrust = {
  heading: "The index lives on your host, not ours.",
  points: [
    {
      title: "Self-host",
      body: "The index, ingestion jobs and API run as a service you deploy: Docker Compose or your own host. There is no Andro-hosted data plane.",
    },
    {
      title: "What is stored",
      body: "Text chunks and metadata (author, timestamp, link) from the sources you connect, in a local index on your host. Connectors use read-only access.",
    },
    {
      title: "What leaves your machine",
      body: "Only the snippets retrieved for a question go to the chat model provider you configure (Groq or OpenRouter today). Nothing else is sent to Andro.",
    },
  ],
  setupHref: siteConfig.setupGuidePath,
  setupLabel: "Self-host guide",
};

export const homePricing = {
  heading: "Free to start, then one price per team.",
  plans: [
    {
      name: "Free",
      price: "₹0",
      per: "forever",
      features: ["2 connectors", "Cited answers", "MCP server", "Local-first, self-host"],
    },
    {
      name: "Team",
      price: "TBD",
      per: "per team",
      features: [
        "All connectors incl. Zoho",
        "Conflict detection & supersession",
        "Permission-aware answers",
        "Full MCP tool set",
      ],
    },
  ],
  note: "Meant to be priced per team, not per seat, so adding an engineer doesn’t change your bill. Final Team price is set with our first 20 teams.",
};

export const testerCta = {
  heading: "Join the first 20 teams.",
  body: "Free forever for the first 20 teams, plus a direct line to the founder. You tell us what breaks, we fix it that week.",
  submitLabel: "Request a spot",
  success: "You’re in the queue. The founder will email you personally.",
  teamSizes: ["1–4", "5–10", "11–30", "31+"],
  stackPlaceholder: "Cursor, Slack, Linear, Zoho…",
  contact: [
    { label: "Email the founder", href: `mailto:${siteConfig.feedbackEmail}` },
    { label: "DM on LinkedIn", href: siteConfig.linkedinUrl },
  ],
};

export type ConnectorStatus = "available" | "soon";

export type Connector = {
  brandId: BrandId;
  name: string;
  status: ConnectorStatus;
  /** Optional depth note shown via tooltip (e.g. Zoho FDE layer). */
  note?: string;
};

export const connectors: Connector[] = [
  { brandId: "git", name: "Git / GitHub", status: "available" },
  { brandId: "slack", name: "Slack", status: "available" },
  { brandId: "notion", name: "Notion", status: "available" },
  { brandId: "jira", name: "Jira", status: "available" },
  { brandId: "linear", name: "Linear", status: "available" },
  {
    brandId: "zoho",
    name: "Zoho CRM",
    status: "available",
    note: "Includes full CRM intelligence layer — quality scoring, relationship enrichment, demo detection.",
  },
  { brandId: "datadog", name: "Datadog", status: "soon" },
  { brandId: "pagerduty", name: "PagerDuty", status: "soon" },
  { brandId: "teams", name: "Microsoft Teams", status: "soon" },
  { brandId: "confluence", name: "Confluence", status: "soon" },
  { brandId: "salesforce", name: "Salesforce", status: "soon" },
  { brandId: "hubspot", name: "HubSpot", status: "soon" },
];

export const connectorsFootnote =
  "Zoho includes a full CRM intelligence layer. Other LIVE sources are indexed for retrieval without the same enrichment depth yet.";

/**
 * Pricing is not finalized. `billingLive: false` renders a waitlist
 * block with no dollar amounts so the page never implies a checkout
 * flow that does not exist yet.
 */
export const pricing = {
  billingLive: false,
  eyebrow: "Pricing",
  heading: "Pricing coming soon — join the waitlist.",
  waitlistBody:
    "Billing launches soon. Early design partners get free access during the pilot and a direct say in the roadmap — join and we'll reply within a week.",
  waitlistCta: {
    label: "Join the waitlist",
    href: "#pricing",
  },
  plans: [
    {
      name: "Free",
      price: "₹0",
      description: "For trying Andro on your own sources.",
      features: ["2 connectors", "Grounded answers with sources", "MCP server", "Community support"],
      cta: { label: "Start free", href: siteConfig.getStartedUrl },
    },
    {
      // No per-seat number: self-hosted infra and per-seat monthly SaaS billing
      // are incompatible pricing models, and hosted-vs-self-hosted isn't decided
      // yet. Do not put a number here until that's settled — see pricing.billingLive.
      name: "Pro",
      price: "Custom — TBD",
      description: "For teams who want the full memory.",
      features: [
        "All connectors — Slack, Notion, Jira, Linear, Zoho CRM",
        "Conflict detection & supersession",
        "Permission-aware answers",
        "Full MCP tool set",
      ],
      cta: {
        label: "Join the waitlist",
        href: "#pricing",
      },
    },
  ],
};

/** Set to a real quote to show the section; null keeps it off the page. */
export const socialProof: { quote: string; attribution: string } | null = null;

export const footerCta = {
  eyebrow: "For developers",
  command: "docker compose up",
  heading: "That's the entire setup.",
  links: [
    { label: "Read docs", href: siteConfig.docsUrl },
    { label: "GitHub", href: siteConfig.githubUrl, enabled: Boolean(siteConfig.githubUrl) },
    {
      label: "Book a demo",
      href: siteConfig.demoBookingUrl,
      enabled: Boolean(siteConfig.demoBookingUrl),
    },
  ],
};
