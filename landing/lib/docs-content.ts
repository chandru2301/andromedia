import { siteConfig } from "@/lib/site-content";

export const docsMeta = {
  title: "Documentation | Andro",
  description: "Connect Slack, Notion, Jira, and Linear to Andro and use the indexed knowledge through MCP.",
};

export const docsNav = [
  { id: "overview", label: "Overview" },
  { id: "slack", label: "Slack" },
  { id: "notion", label: "Notion" },
  { id: "jira", label: "Jira" },
  { id: "linear", label: "Linear" },
  { id: "mcp", label: "Use with MCP" },
  { id: "answers", label: "Reading answers" },
] as const;

export const connectorGuides = [
  {
    id: "slack",
    name: "Slack",
    summary: "Search the conversations and decisions in channels your bot can access.",
    indexed: ["Channel name and thread timestamp", "Message text, participant names, and thread size", "Reaction names and counts"],
    steps: [
      "Create or install a Slack app with a bot token. Give it channels:read, channels:history, groups:read, groups:history, and users:read scopes.",
      "Invite the bot to every public or private channel you want indexed.",
      "In Andro, open Sources → Slack → Configure. Paste the bot token, enter channel names or IDs, and choose the lookback period.",
      "Select Test connection, then Save & Index. Return to Sources to confirm Slack is connected.",
    ],
    note: "The default lookback is 90 days, with a limit of 5,000 messages per channel. Bot and system messages are skipped. Attachments and files are not extracted; long threads may omit middle messages from indexed text.",
    question: "What did we decide about the launch date in Slack?",
  },
  {
    id: "notion",
    name: "Notion",
    summary: "Make shared pages and database content available as cited source material.",
    indexed: ["Page title, author, and last update", "Text from accessible pages, organized by section", "Page or database identity for source attribution"],
    steps: [
      "Create a Notion integration and copy its integration token.",
      "Share the pages or databases you want Andro to read with that integration.",
      "In Andro, open Sources → Notion → Configure. Enter the integration token and comma-separated page IDs; add database IDs if needed.",
      "Select Test connection, then Save & Index. Check Sources for the completed index.",
    ],
    note: "Andro can read only content shared with the integration. Re-index to pick up edits.",
    question: "Does the current onboarding guide still match what the team agreed?",
  },
  {
    id: "jira",
    name: "Jira",
    summary: "Ground answers in issue history and project work.",
    indexed: ["Issue key, summary, type, priority, and status", "Description and comments", "Project key, author, and update time"],
    steps: [
      "Create an Atlassian API token for an account with access to the relevant projects.",
      "In Andro, open Sources → Jira → Configure. Enter your Atlassian site URL, account email, API token, and project keys.",
      "Choose the lookback period, select Test connection, then Save & Index.",
    ],
    note: "The default lookback is 90 days. Only issues the connected account can access are available.",
    question: "Which launch blockers are still open in Jira?",
  },
  {
    id: "linear",
    name: "Linear",
    summary: "Search issue context from the teams you choose.",
    indexed: ["Issue identifier, title, state, team, and cycle", "Description and comments", "Author and update time"],
    steps: [
      "Create a Linear API key with read access to the teams you want to index.",
      "In Andro, open Sources → Linear → Configure. Paste the key and enter comma-separated team keys.",
      "Choose the lookback period, select Test connection, then Save & Index.",
    ],
    note: "The default lookback is 90 days. Issue content is capped in the index, so very long discussions may be shortened.",
    question: "What changed in the authentication work this sprint?",
  },
] as const;

export const docsCta = { label: "Open Andro", href: siteConfig.trialUrl };

export const docsQuestions = {
  good: [
    "What did we decide about the launch date in Slack?",
    "Does the onboarding guide still match the latest decision?",
    "Which launch blockers are still open in Jira?",
    "What changed in the Linear authentication work this sprint?",
  ],
};
