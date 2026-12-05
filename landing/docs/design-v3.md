# Homepage design v3

Why v3: the founder said v2 "looks too AI-generated". v2 was near-black plus acid green, an uppercase mono eyebrow on every section, identical rounded cards, middle-dot meta strings and a "→" on every link.

## Subject and job

Andro answers "why was this built this way?" from the archive of decisions: Slack threads, commits, tickets. The audience is developers on 5-30 person teams. The page has one job: get the MCP server installed in under two minutes. The characteristic object of this world is a **git-blame annotation on a line of code**, so the hero is an editor with that annotation on it.

## Plan (first draft)

- Colour: cream paper, serif display, terracotta accent. Rejected on sight: it is tell #1 on the skill's list.
- Second draft: near-black with an accent. Also rejected. The brief drops it, and tell #2 is the same thing.

## Plan (final)

### Palette (light page, dark product)

| Name | Hex | Role |
|---|---|---|
| Mist | `#EDEFF2` | page background (cool grey, not cream) |
| Ink | `#11141A` | text, hairlines at low alpha |
| Graphite | `#4B5363` | secondary text (about 6.8:1 on Mist) |
| Night | `#171B24` | the IDE window and the two dark bands |
| Night text | `#E6E9EF` and muted `#A9B1C1` | text on Night (above 7:1) |
| Blame amber | `#FFC53D` | the only accent. Used as the highlighted line in the product shot, the primary CTA fill, and a highlighter mark under "Zoho". Never as text on Mist. |

Amber comes from the subject: blame/annotation highlighting in editors, and highlighter on printed threads.

### Type

- Display, h1/h2: **Bricolage Grotesque** (variable, optical size). Weight 600, tracking -0.035em, sentence case, tight leading. Its slightly quirky letterforms give the page an identity without being decorative.
- Body and UI: **Instrument Sans**, 400/500, 16-18px, line-height 1.6. Clearly different from Bricolage's shapes and narrower in feel.
- Code: **JetBrains Mono**, only inside the product shot and code blocks. It is never used for labels or eyebrows.
- Scale (px): h1 clamp(44, 7vw, 92); h2 clamp(30, 4vw, 52); lead 20; body 16-17; small 14 (never below 13).

### Layout concept

Rhythm alternates between a full-bleed product shot, a split with text on one side, a dark band, a quiet single line, and a typographic comparison. Alignment is left throughout. Containers deliberately change widths.

```
HERO (Mist, left aligned, product bleeds off the right edge and is cropped at the bottom)
 Install free   Header: wordmark ......... Docs  Pricing  [Install free]
 Your coding agent
 finally knows why.                 <- h1, huge, 2 lines
 sub (1 line, 5 sources -> 2 clients)
 [Install free] Watch 60s demo   small note
 +--------------------------------------------------------------+---->
 | o o o  export.ts            | agent                          |   bleeds
 | tree | 12 const TIMEOUT = 15*60;  ~~~~ R. Menon, Mar 3 ...     |   right
 |      |                      | why is this timeout 15 min?    |
 |      |                      | andro_investigate  ...         |
 |      |                      | answer + [Slack][PR #412][ENG] |
 +--------------------------------------------------------------+---->
 (window bottom is cut by the next band: no gap under the hero)

BEFORE / AFTER (Night band, full bleed)
 h2 sentence                                   two columns, no boxes
 5 searches that light up as you scroll   |    one cited answer
 ending: best guess (unverified)          |    [chips]
 benchmark: dl with "— (benchmark coming)" rows, hairlines

INSTALL (Mist, id=install, 5/12 text + 7/12 code)
 h2: Two minutes to your first cited answer
 1 Copy the config       |  [Claude Code | Cursor] tabs
 2 Connect your tools    |  one-liner (wraps on mobile) / JSON (scrolls)
 3 Ask a why question    |  
 (plain numerals in the display face, no cards)

SOURCES (Mist, one quiet line, hairline above and below)
 Reads from  [Slack] [GitHub] [Jira] [Linear] [Notion] [Zoho (highlighter mark)]

TRUST (Mist, 4/12 heading, 8/12 definition list with hairlines)
 h2: The index lives on your host, not ours.
 Self-host  ----------------------------------------------
 What is stored ------------------------------------------
 What leaves your machine --------------------------------

PRICING (Mist, two typographic columns split by one hairline)
 Free  ₹0 forever            |  Team  TBD per team
 plain lists                 |  plain lists
 note about per-team vs per-seat

JOIN (Night band)
 h2 Join the first 20 teams.  |  form (email, team size, stack), no card chrome
 body + founder links         |
 footer inside the band
```

Mobile (390px): the hero shot drops the file tree and the agent panel stacks under the editor. The editor is cropped to the lines around TIMEOUT, in 12px text, with the blame annotation wrapping under the line. Install one-liner wraps (`pre-wrap`), JSON scrolls inside its block.

### Motion

1. Lenis inertial scrolling, off for `prefers-reduced-motion`. `#hash` clicks go through `lenis.scrollTo` with a header offset. Code blocks carry `data-lenis-prevent`.
2. Hero product shot: a subtle scroll-linked parallax and scale (`useScroll` + `useTransform`).
3. Before/after: the five searches light up in sequence as the section scrolls through (scrubbed), then the cited answer is the last thing to resolve.
4. The IDE demo plays once on load (typing, tool call, answer, chips) and respects reduced motion.
5. No fade-up on sections.

### Principles

- One memorable thing: the editor with the blame annotation. Everything else is quiet text on whitespace.
- Colour comes from the subject. One accent, used only as a highlight or a button fill.
- Structure carries information: hairlines only for a window frame, a code block, or a definition list. Numbers only for the install sequence.
- Copy is plain claims. No eyebrows, no middle-dot strings, no arrows on links.

## Review against the generic defaults

| Default | Where my first draft fell into it | Change |
|---|---|---|
| Cream + serif + terracotta | first draft | cool Mist, grotesque display, amber used only as a highlighter |
| Near-black + acid accent | second draft | page is light; dark appears only as product and two bands, in a blue-slate Night, with amber as a highlight rather than a glow |
| Broadsheet hairlines everywhere | trust list | hairlines are limited to definition lists and the install code block; the rest is whitespace |
| SaaS cards | pricing, trust, install | dropped all card chrome in favour of columns and lists |
| Template chrome (eyebrows, dots, mono labels, arrows) | eyebrows in the v2 copy | removed, and mono is limited to code |
| One section container repeated | all sections | widths and backgrounds change per section |

## Stubbed

- "Watch 60s demo" still anchors to the live demo (`#demo`); the video does not exist yet. TODO in `lib/site-content.ts`.
- Team price is TBD. Benchmark numbers are placeholders.
- The MCP server path stays a `<path-to-andro-mcp>` placeholder until the package is published.

---

# v4 additions

Why: the founder says v3 is clean but too plain. v4 adds richness that comes from Andro's own subject (a line of code traced back to the places it was decided), not generic AI decoration. Identity is unchanged: light Mist page, Night product bands, single amber "blame" accent, Bricolage + Instrument Sans, mono only in code and product UI.

## Plan

**One memorable new thing: the decision graph.** The hero already shows a blamed line. Directly under it, a graph shows where that line leads: the code line is a node, and four edges draw to the Slack thread, PR #412, ENG-218 and an Export limits RFC in Notion. Everything else added in v4 is atmosphere or a response to interaction, kept quiet.

```
HERO (Mist)  IDE tilts (rotateX ~6deg) and straightens on scroll, soft amber light behind it
GRAPH (Mist)   h2: "The reason for a line is rarely in the line."         outlined "why?" (stroke only)
  desktop                                              mobile
  [12 const TIMEOUT = 15*60;]---- Slack #eng-integrations      [code line]
        (Night, amber bar)   +--- PR #412                        |  (spine)
                             +--- ENG-218                        +-- Slack
                             +--- Notion: Export limits RFC      +-- PR / ENG-218 / Notion
  edges draw with scroll, nodes appear as the edge arrives, one amber pulse runs each edge
 ----- slope into Night
BEFORE/AFTER (Night, faint dot grid, cursor-follow light)
 ----- gentle curve into Mist
INSTALL: right column = code block + dark "connected" panel (sources index, then a cited answer)
SOURCES: one line, six real marks, inside the container, hover lift
 ----- slope into Night
JOIN (Night, dot grid)
```

- Colour: unchanged. New: a restrained amber glow (one radial ellipse, about 30% alpha at its centre) behind the hero IDE; amber pulse dots on graph edges; dot grid at 6-7% white on Night.
- Type: unchanged. One outlined "why?" in Bricolage (stroke only, ink at 1.5px) beside the graph heading. No other display tricks.
- Texture: fixed film grain overlay (inline SVG feTurbulence tile, about 6% opacity, no pointer events).
- Source previews: Slack, GitHub PR and ticket cards rendered inside the agent panel, each marked "Sample".
- Edges between bands: a slope (Mist to Night), a gentle curve (Night to Mist), a slope the other way (Mist to Night), so the page does not repeat one cut.
- Micro-interactions: CTA press scale and a magnetic pull (fine pointer only); a cursor-follow soft light on dark surfaces driven by CSS variables from one delegated pointermove listener.
- Motion budget: the graph is the only new scroll-scrubbed moment. The status panel plays once when it enters view. Everything respects reduced motion with static end states.

## Review against the generic defaults

| Default | Where the plan could slide into it | Change |
|---|---|---|
| Gradient wash glow behind hero | an amber radial behind the IDE | one ellipse sized to the window that fades out well inside the viewport; amber because it is the product accent. No full-bleed gradients anywhere |
| Glassmorphism cards | source previews | flat Night surfaces with 1px hairlines, no blur |
| Particle / mesh / "neural network" background for an AI product | the graph | it is not decoration: every node is an artifact from the sample thread, every edge is a citation, and it is labelled as sample data |
| Grid backgrounds everywhere | dot grid | faint, masked to fade out, only on the dark bands (a blueprint feel suits tracing a decision) |
| Big outlined type as filler | "why?" | used once, tied to the question the product answers, aria-hidden |
| Marquee of logos | integrations | dropped the marquee; a static single line stays legible |
| Fade-up on everything | graph and panel | graph is scroll-scrubbed (it shows progress), panel plays once on entering view; no section-level reveals |
| Emoji reactions in the Slack card | reaction row | drawn with line icons and counts |

## Built in v4

- `components/landing/decision-graph.tsx`: edges are measured from the real node boxes, so one component gives a horizontal fan on desktop and a vertical spine on mobile. Edges use `pathLength` from `useScroll`; nodes fade in as their edge arrives; one amber pulse per edge runs once via `getPointAtLength`. Reduced motion shows the finished graph.
- Atmosphere: `.andro-grain` (page.tsx), amber glow plus `rotateX` tilt and layered shadows on the hero IDE, `.andro-dots` on the two dark bands (`app/v4.css`).
- `source-cards.tsx`: Slack, PR and ticket previews inside the hero agent panel. Mouse hover and keyboard focus peek; click or tap pins.
- `brand-marks.tsx` and a rewritten `connector-grid.tsx`: six inline marks on one line at desktop, hairlines now inside the container, hover lift. No marquee: it would have hurt legibility for little gain.
- `connected-panel.tsx`: install-section status panel that indexes sample sources on entering view, then prints a cited answer.
- `band-edge.tsx`: slope, curve, slope between bands.
- `magnetic-link.tsx`, `pointer-effects.tsx`: CTA press and magnetic pull, and the cursor-follow light. Both gate on `(hover: hover) and (pointer: fine)` and reduced motion inside effects, after mount.
- Hero now has bottom padding and a fully rounded window, since the graph (Mist) follows it instead of a dark band.

Stubbed or approximate: the Zoho mark is a redrawn four-tile approximation (the repo only had a placeholder red square); swap in the official asset. All counts, names and cards are sample data and say so on the page. Not verified visually (no browser in the build environment): check the graph edges at 390px and 1440px, and the hero tilt, in a real browser.
