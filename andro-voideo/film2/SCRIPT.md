# Andro: before and after (45 s draft script)

**One world.** A milky white desk. On it lie the Cursor window, the Claude Code terminal and the team's sources (Slack, PR, Jira sticker cards). A single 3D camera travels between them with no scene cuts. The green thread is the only new thing Andro brings to the desk.

| Time | Picture | VO (Zara, version B) | Sound |
|---|---|---|---|
| **0.0-3.0 HOOK** | Extreme macro in Cursor, with the other lines out of focus: `max_retries = 1`. The agent's caret selects the `1`, deletes it and types `5`. | "Your agent just changed one number." | One dry key, then a deep sub thump on the delete |
| **3.0-6.0** | A fast pull-out through 3D reveals the whole Cursor window on the desk. The agent pane reads: "I'll raise it to 5." Undo / Keep. | "It looked like a bug." | Whoosh into a low pulse |
| **6.0-10.0** | The camera glides across the desk to Claude Code, which makes the same edit: `- max_retries = 1` / `+ max_retries = 5`. | "Claude Code thought so too." | Pulse, ticks of the tool calls |
| **10.0-15.0** | Tilt down across the desk: Asha's Slack message, PR #318 and BILL-481 lie just out of reach. A grey dashed line tries to reach them from the terminal and falls short. | "The reason was right here. In Slack, in a PR, in a ticket. Your agent never saw it." | Music thins out |
| **15.0-18.0 TURN** | Back at the terminal prompt, `npx andro-mcp` is typed and `andro connected` appears. | "Add Andro." | Keys, then silence |
| **18.0-21.0** | The terminal rewinds: the bad diff unrolls, and the same request is sent again. | "Same agent. Same request." | Rewind swish |
| **21.0-29.0 HERO** | `andro_investigate` is called. The green thread shoots out of the terminal and the camera rides beside it, low across the paper. It lands under "Keep it at 1", then branches to PR #318 and BILL-481. | "This time it follows the line back to the decision..." | The music drops in; three ticks on the branches |
| **29.0-34.0** | The answer travels back along the thread: "Set to 1 on purpose: retries double-charged customers." The agent keeps the 1 and adds `idempotency_key`. | "...and fixes the real problem instead." | Typing, then a confirm tick |
| **34.0-39.0 COMPARE** | In Cursor, the green thread sweeps across the agent pane like a before/after slider. Before shows 1 → 5; after keeps 1 and adds the key, with Slack, PR and Jira chips. | "In Cursor. In Claude Code. Any agent that speaks MCP." | Music full |
| **39.0-45.0 CTA** | The camera lifts off the desk to the lockup: the Andro wordmark card, `npx andro-mcp` and a blinking caret. The resolved hold is about 1 s. | "Your coding agent finally knows why." | Music resolves; one soft low hit |

**Real versus recreated.**
- The Cursor and Claude Code windows are faithful HTML recreations: real logos from the landing repo and the real tool-call formats.
- All conversation content is illustrative demo data.
- `npx andro-mcp` is a placeholder until it is published.
