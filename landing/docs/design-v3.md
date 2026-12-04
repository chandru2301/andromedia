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
