# Andro, launch film: storyboard

27 s, 1920x1080, 30 fps, 810 frames. Brief: `~/Downloads/PROMPT.md`. Built in motionmaxxing's HTML + GSAP runtime (`film/index.html`).

## 0. Toolbox and taste (step 0)

- providers: Chrome (Playwright Chromium 1248 via `CHROME_PATH`), ffmpeg 6.1.1, Node 26, Python 3.12, ElevenLabs key found (Starter, 4,221 / 40,000 credits used at start), Codex image generation on.
- Taste read: `taste/verdicts.md`, `taste/edits.md`. What this user rejects hardest and this plan must avoid: slide anatomy (left headline, header/footer, kicker), page chrome (labels, counters), flat swatch grounds, a small generic card on a void, a pinned object, a long end card, self-certification. What they picked: joints with a physical cause, one carried motif, real material and a paper ground, designed sound, calm and legible over frantic.

## 1. Brand (step 1)

Captured from the live landing (`http://localhost:3111`, the user's current working copy) with `brand.mjs` -> `film/brand/` (board.png, 6 screens). Logo files taken literally from `landing/public/brand/` (md5 checked). Third-party marks from `landing/public/brands/` (the same files the landing ships).

| Look at | What Andro already owns |
|---|---|
| Logo shape | A green, ribbon-like "A" with a ring and a ball (`andro-mark.png`). The wordmark is light grey, made for dark grounds; on paper only the mark is used. |
| Core control | The question "why is this line like this?" asked about ONE line of code; the answer comes back cited. The landing's own signature graphic is a code card whose one highlighted line fans out by drawn ink curves into sticker cards (Slack, PR, ticket). |
| Signature material | Code on a night-green card (`#0f2417`, `#163321`), and white "sticker" cards (2.5 px ink border, hard offset shadow) on a fibre-textured paper ground `#faf9f4`. |
| Key verb | Follow (a line back to where it was decided). Cite. |
| Success moment | A cited answer: a sentence with inline source chips (Slack / GitHub / Jira) instead of a guess. |
| Voice | Plain, dry, technical, a little wry: "The reason for a line is rarely in the line." "Five searches and a guess, or one cited answer." "Your coding agent finally knows why." |
| Colour logic | Ink black for structure, paper for ground, green `#58c760` for fills and the brand. Source chips keep their own brand tints (Slack pink edge, GitHub ink edge, Jira blue edge). A rose strike (`#ff5a6e`) marks the wrong path on the landing. |
| Type | Bricolage Grotesque (display; condensed caps on the site, sentence case here per the brief), Instrument Sans (UI body), JetBrains Mono (code, commands). |
| What they would never do | Glow, chrome, space-age gradients in the product story, invented stats, a stock "AI" orb. (The mascot astronaut exists on the site but space imagery is off-limits for this film.) |

## 2. One true thing + PAGE (step 2)

- **P**roblem: an AI coding agent sees `max_retries = 1`, thinks it is a bug, and "fixes" it, undoing a decision the team made after a real incident. The reason lives in Slack, a PR and a ticket, not in the line.
- **A**udience: CTOs and tech leads at 5-30 person AI-native startups; developers watching on a launch page or a social feed, sound often on, sceptical of AI tools.
- **G**oal: they believe Andro gives the agent the reason behind a line, and they remember `npx andro-mcp`.
- **E**motion: from a small dread ("my agent does this to us") to relief ("it read the thread, and it found a better fix").
- **One true thing:** Andro follows a line of code back to the Slack thread / PR / ticket where it was decided, and hands the agent a cited answer, so the agent changes its own plan. (Assumption: the cited answer format with inline chips is the product's real answer shape, as on the landing.)

## 3. The idea (step 3)

1. **First idea (put aside):** a decision graph that blooms out of a code line into many glowing nodes, ending on the logo: the category's "knowledge graph" costume; a competitor (any RAG / code-search tool) could run it.
2. **A joke with a character:** the agent as a small eager figure about to "fix" a sign that says 1, a teammate's sticky note stops it. Funny, but it puts a mascot on a dev tool and the sticky note does Andro's job: the product is not literal.
3. **A typographic essay in the brand's voice:** "The reason for a line is rarely in the line." performed on a single line of code whose words fall away to reveal the thread. Strong voice, but it states the claim instead of performing it.
4. **UI documentary of one real task (chosen, as the brief asks):** the agent is about to raise `max_retries = 1` to 5; a drawn thread follows that line out of the editor to the Slack message where the team decided it; Andro's cited answer builds; the agent keeps the 1 and fixes the real problem another way.

Cover-the-logo: the film is the landing's own signature graphic (one code line, a drawn thread, sticker cards with the real Slack / GitHub / Jira marks, a cited answer) set in motion in the brand's paper-and-night-green world; swap in a competitor and the thread, the sticker grammar and the cited-answer chips stop being theirs. **Why this one:** it is the only kind where the viewer watches the product's real consequence (the agent changes its plan) rather than being told; and it is exactly the case the landing already tells.

## 4. Film system (step 4)

| Field | Decision |
|---|---|
| Film shape | UI documentary of one task (rejected: joke with a character, typographic essay; reasons above) |
| Length | 810 f / 27.0 s |
| Clock | smooth 30 fps (typing and the caret are stepped by nature) |
| Motion grammar | **shutter blur at render** (`--shutter 180 --subframes 8`), no per-element smear anywhere |
| Type | Bricolage Grotesque 560-620 for the one statement (Andro's answer); Instrument Sans 400-600 for UI body (Slack message, agent note, card text); JetBrains Mono 400-500 for code and `npx andro-mcp`. Readable object >= 0.04 H (43 px at 1080). Sentence case throughout. |
| Accent | `#58c760`, ONE meaning: **"Andro brought the reason."** Fills, strokes, the thread, underlines, nodes and the logo only; never text. |
| Other signal colours (product UI's own) | agent's proposal = cool blue `#9fbaff` (the landing's own code keyword blue) for the `+` lines and the agent's selection; going against the decision = rose `#ff5a6e` (the landing's strike colour) on the `-` line. No amber anywhere (the landing's amber line numbers become sage `#6f8f78`). |
| Carrier | **The thread.** Born in beat 2 as a pale pencil line drawn out of the `1` (ink on night green would be invisible, so it is drawn in the editor's text ink); it turns green the moment it reaches the paper world, because that is the moment Andro has the reason. It changes position and role at every seam (table in section 6) and never becomes the logo. |
| Cursor art | none: the agent acts by typing and selecting; no human pointer in this story |
| Overshoot spent on | nothing visible: the brand is flat and dry; the one "physical reward" is the hard sticker shadow catching up as the Slack card lands |
| Hero moment | **f ~525 (17.5 s, 65 %)**: the decision graph in paper: Andro's answer card sharp in front, its three citation chips each joined by the green ink-edged thread to a fanned sticker card behind (Slack, PR #318, BILL-481, real marks), green nodes at the joints, fibre paper lit from the upper left. It is the landing's signature diagram, alive. |
| Importance (max 25 % at 3) | beat 3 = 3 (the turn and proof); beats 2, 4, 5 = 2; beats 1, 6 = 1. One of six beats is a 3 (17 %). |

### World per act

| Act | Ground (source) | Light | Depth | Texture | Sound |
|---|---|---|---|---|---|
| I editor (beats 1-2) | night-green editor plane, the landing's own code card material (`#0f2417` / `#163321`), cropped by every frame edge | a soft screen sheen from the upper left (`#1b3f29` -> `#0b1d12` falloff) | the editor is the frame; in the macro push, rows above and below defocus (lens depth of field) | fine digital noise, indentation guides, a faint dot of the caret | low room tone, dry key clicks, then the clicks stop and a faint pencil-on-paper scratch |
| II paper (beats 3-4) | `assets/gen/paper-fibre` plate (generated, declared) blended over `#faf9f4`, larger than the frame so it can parallax | warm key from the upper left, slow falloff to the lower right; the hard 3 px ink shadows of the stickers are the "contact" | 3 planes: the near sticker sharp, the far stickers blurred 6-9 px and smaller, the paper slowest in parallax | paper fibre, the 2.5 px ink sticker border | a soft plucked bed enters as the thread leaves the editor, dips before the landing, one soft tick; three quiet ticks for the branches |
| III editor (beat 5) | the same editor plane (rhyme with act I) | same sheen, now the gutter node is the one lit thing | macro push into the `1` at the end | same | irregular typing, one confirm tick; bed thins |
| IV paper (beat 6) | the same paper plate; we arrive by diving through the pale stem of the `1` | same key | the mark slightly forward of the command (it settles from 1.4x) | paper fibre | a few frames of silence, one soft low hit, a short tail |

## 5. Beats

| # | Role | Imp | Buys: the viewer ... | Picture with the text covered | On-screen words | VO (version B) | What moves | Enters | Exits | Into next | Carried | Frames |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hook | 1 | ... sees an AI agent about to change a number in real code | a dark green editor filling the frame, rows of code sliding up and stopping, one row lighting up, a thin two-row strip opening under it | `- max_retries = 1` / `+ max_retries = 5` | "Your coding agent read the line." | the editor scrolls (already moving at f0, decelerating, lands f26); the agent's selection sweeps across line 43 (f30-36); the rows below part and the diff strip unmasks (f44-58); slow camera push 1.00 -> 1.10 | already scrolling at f0 | no exit: the camera keeps pushing | same shot, the push accelerates | none (the thread is born in beat 2) | 0-120 (120) |
| 2 | problem | 2 | ... feels the line has no reason attached: only a name and a date | the camera pushes until one digit is huge; ghost text sits after it; a thin pale line grows out of the digit and runs off the right edge, faster and faster | `R. Menon, Mar 3` | "It didn't read the thread where your team decided it." | push to macro on the `1` (1.10 -> 2.6, glide); rows above and below defocus; blame ghost text appears whole (f150); the `+5` strip drifts out of focus; the pale line draws out of the `1` (f186) and accelerates right (accelExit) | the push continues from beat 1 | the line exits the right edge at peak speed | **hard cut on the line's motion** (f240) | the thread: pale, moving right at ~140 px/f | 120-240 (120) |
| 3 | turn + proof (HERO) | 3 | ... sees the reason exists, in the team's own words, and Andro brings it back as a cited answer | fibre paper lit from the left; a big white sticker card near the camera, two blurred stickers behind it; a green ink-edged line sweeps in from the top and lands under three words, underlining them; the camera tilts down to a second card where a sentence builds and three small coloured chips click in | Slack · `#payments` · Asha K. · Mar 14: "Retries double-charged two customers. Keep it at 1 until the idempotency fix ships." Answer: "Set to 1 on purpose: retries double-charged customers." Chips: `Slack` `PR #318` `BILL-481` | "So Andro follows the line back to that thread." | thread enters from the top moving right then down (f240-292), lands on "Keep it at 1" (f292), green underline draws (f292-302); camera tilts down 0.30 H (f318-346, glide); answer words rise (f336-372, 5 f gaps); chips step in (f378, 384, 390) | the paper scene opens already moving: the thread mid-flight, the near card still settling down from 1.06x | the camera starts to pull back | no cut: a pull-back (beat 4) | the thread, now green: from "searching" to "found" | 240-450 (210) |
| 4 | proof | 2 | ... sees the answer is grounded in three real places, not one lucky hit | the answer card in front; three smaller stickers fan out behind it, each with a real mark; the green line branches from each chip to its sticker, nodes at the joints; then the lines pull back up out of the frame | the same answer with its inline chips; card titles `#payments`, `PR #318 Cap charge retries at 1`, `BILL-481 Add idempotency key to gateway charges` | (silent) | pull-back snap (scale 1.28 -> 0.86, 1-frame snap + softLand tail, f450-468); source cards fan out (f456-480); branches draw one by one (f480, 496, 512), a node lands on each card; strongest frame f525; branches retract upward accelerating (f548-570) | already pulled-back on the first frame of the snap | the threads retract upward at peak speed | **hard cut on the thread's upward motion** (f570) | the thread: green, moving up | 450-570 (120) |
| 5 | payoff | 2 | ... watches the agent change its own plan because of the reason | back in the dark editor rising into place; a green node docks in the gutter beside the line; the two-row strip folds away; a new row types itself under the unchanged line; a short note appears; a green stroke runs under one digit and the camera pushes into it | `+ idempotency_key = uuid()` and the agent note "Keeping max_retries at 1. Adding an idempotency key instead." | "The agent sees why the number is one, and keeps it." | editor rises into place (f570-586, softLand); the thread rises from the bottom edge and docks as a green node in the gutter at line 43 (f572-588); diff strip collapses (f590-598); agent types the new line (f604-654, authored irregular rhythm); note words rise (f658-684); the node unspools a short underline under the `1` (f688-700), confirm tick; push into the `1` (f700-720, accelerating) | already rising at f570 | the push accelerates into the `1`'s pale stem | **dive through the stem** into paper (f720) | the thread: from a gutter node to the underline of the `1` | 570-720 (150) |
| 6 | cta | 1 | ... knows the next action is theirs: one command | fibre paper; the green mark settling from slightly larger beside one line of mono type with a blinking block caret; a short green stroke under the command | `npx andro-mcp` | "Your coding agent finally knows why." | paper continues the push (scale 1.12 -> 1.0, f720-740); the mark settles from 1.4x (snapSettle, f724-752); the command steps in whole (f744); the thread draws under the command from the left (f752-770); caret blinks from f770 (its own clock), lockup creeps 1.00 -> 0.985 | the dive lands on paper already moving | ends mid-blink, still creeping | end | the thread: under the command (pointing at the action) | 720-810 (90) |

Sums: 120 + 120 + 210 + 120 + 150 + 90 = 810. CTA 90 f = 11 % of the film. Resolved hold: lockup complete f772 -> f810 = 38 f (1.27 s) with the caret and creep alive.

## 6. Seams (carried object, both sides)

| Seam | A's last frames | B's first frame | Device |
|---|---|---|---|
| 1 -> 2 (f120) | camera pushing at 1.10x, gaining speed | the same shot, still pushing | no cut (one camera move) |
| 2 -> 3 (f240) | the pale line's head leaving the right edge at ~0.07 W/f, accelerating; editor defocused, ground night green | the green thread's head entering from the top-left quarter moving right at the same speed, curving down; paper ground; near card settling from 1.06x | T1 hard cut on motion + T15 ground flip by act, carried line (colour changes because the meaning changes: it found the reason) |
| 3 -> 4 (f450) | the camera starting to pull back from the answer | snap pull-back, the fan opening | no cut (T12 pull-back reveal with snap) |
| 4 -> 5 (f570) | three green branches retracting upward at peak speed | the editor rising into place, the green thread rising from the bottom edge toward line 43 | T1 hard cut on motion, upward vector carried; ground flips back to night green |
| 5 -> 6 (f720) | the camera diving into the pale stem of the underlined `1`, accelerating; the underline sliding off the bottom | paper (the stem's colour, nearly the paper's) still rushing toward us, scale 1.12 settling | T11 dive through a detail; the effect (the stem filling the frame) becomes the ground |

Carrier audit: pale line moving right (beat 2) -> green thread landing under a phrase (3) -> green branches to three cards (4) -> gutter node, then underline of the `1` (5) -> underline of the command (6). Position, scale and role differ at every seam; never pinned; never becomes the mark.

## 7. Checks before building

- **G1** (proof readable): editor code 50 px (0.046 H) at camera 1.0 and larger in every push; Slack body 50 px; answer 60 px; the agent note 44 px (0.041 H). Fragments are cropped by the frame edge (editor) or >= 0.55 W (Slack card 0.62 W, answer card 0.60 W).
- **G3**: CTA 90 f (11 %), resolved hold 1.27 s.
- **G4**: beat 3 has the near card and the answer card in one frame only while the camera tilts between them, and the answer card is the frame's subject after the tilt; beat 4's front answer card is >= 2x each source card's area.
- **G5 audit (chrome)**: no on-screen text outside the editor's own UI (file tab, line numbers, code, blame ghost, agent note), the stickers' own UI words, the answer and the command. No labels, no counters, no corner text.
- **Picture audit**: every beat has a ground with light and texture (editor plane or fibre paper). No beat is "a card on a flat colour".
- **Placeholders / illustrative** (NOTE.md, never on screen): the name Andro, `npx andro-mcp` (not published), the live connectors; `max_retries`, `idempotency_key`, R. Menon, Asha K., `#payments`, Mar 3, Mar 14, PR #318, BILL-481 are demo data.

## 8. Sound plan

Mode: music-led with sparse SFX (A); hybrid with one VO line per beat (B). Beat grid: none printed; cuts are placed by picture, music phrases change where the picture changes.

| Time | A (music + SFX) | B adds |
|---|---|---|
| 0-4 s | low room tone; 3-4 dry key clicks while the agent selects and writes the diff (f30, f46, f52) | line 1 at ~0.5 s |
| 4-8 s | clicks stop; faint pencil scratch under the line drawing (6.2-8.0 s); the bed's first pluck lands as the line leaves the editor (~7.7 s) | line 2 at ~4.4 s |
| 8-15 s | bed; a dip of ~10 dB from 9.3 s; one soft tick when the thread lands (9.73 s); bed returns, pulled down while the answer is read | line 3 at ~8.4 s |
| 15-19 s | three quiet ticks on the branch landings | silence (beat 4) |
| 19-24 s | irregular typing texture (20.1-21.8 s), one confirm tick on the underline (23.3 s) | line 5 at ~19.4 s |
| 24-27 s | music out at 24.0 s; ~4 frames of silence; one soft low hit (24.13 s) with a short tail | line 6 at ~24.6 s |

Mix: -14 LUFS integrated, -1 dBTP. At most 2 ElevenLabs takes per asset; credits measured before and after.
