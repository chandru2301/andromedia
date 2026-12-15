# Andro launch film: NOTE

`final-a.mp4` (music + SFX) and `final-b.mp4` (the same picture plus the Zara voiceover), 27.0 s, 1920x1080, 30 fps, 810 frames.
Editable source: `index.html` (motionmaxxing's seek-safe GSAP runtime in `runtime/`). Plan: `STORYBOARD.md`. Review sheet: `look/sheet.jpg`. Key stills: `stills/`.

This note describes what was checked and how. It does not certify the film; judge it on the sheet and at speed.

## The idea, and why this one

A UI documentary of one real task. The agent is about to raise `max_retries = 1` to 5. A drawn thread follows that line out of the editor to the Slack message where the team decided it. Andro's cited answer builds. The agent keeps the 1 and fixes the real problem with an idempotency key.

It is the landing's own signature graphic set in motion: one code line, a drawn thread, sticker cards with the real Slack, GitHub and Jira marks, and a cited answer. It happens in the brand's two materials, night-green code and fibre paper. Three other kinds were put aside, with reasons in `STORYBOARD.md` section 3:
- a glowing knowledge graph (any RAG tool could run it)
- a mascot joke (the sticky note would do Andro's job)
- a typographic essay (it says the claim instead of showing it)

**The carrier is the thread.** It changes role at every seam:
1. A pale pencil line drawn out of the `1` leaves the frame to the right.
2. It enters the paper from the top-left, turns green, and lands under "Keep it at 1".
3. It runs on into Andro's answer card.
4. It splits from the answer into the three sources, then retracts upward.
5. It rises out of the bottom of the editor and docks as a green node in line 39's gutter.
6. It unspools from that node into an underline under the `1`. The camera dives through the `1`'s stem into paper, where the thread is the underline under `npx andro-mcp`.

It never becomes the logo.

## Beats and what each buys

| # | Frames / s | Buys: the viewer... |
|---|---|---|
| 1 hook | 0-120 / 0-4 s | ...sees a real agent about to make a reasonable-looking change: `- max_retries = 1`, `+ max_retries = 5`. The editor is already scrolling at frame 0. |
| 2 problem | 120-240 / 4-8 s | ...sees the line has history (blame: `R. Menon, Mar 3`) that the agent isn't reading. A pale line pulls out of the `1` and accelerates off the right edge. |
| 3 hero | 240-450 / 8-15 s | ...sees where the reason actually lives: Asha's Slack message. The green thread lands on "Keep it at 1" and underlines it. Andro's answer builds word by word with three citation chips. |
| 4 proof | 450-570 / 15-19 s | ...sees the answer is grounded in three real sources. A one-frame snap pulls back, the cards fan out, and the thread branches to each in turn (at 16.4, 16.9 and 17.4 s), then retracts upward. The answer card is the hero; each source card is under half its width, so it never reads as two equal panels. |
| 5 payoff | 570-720 / 19-24 s | ...sees the agent change its own plan. The diff collapses, the agent types `idempotency_key = uuid()` in an irregular rhythm and passes it to `gateway.charge`, and the note reads "Keeping max_retries at 1. Adding an idempotency key instead." A green underline draws under the `1` and the camera pushes in. |
| 6 CTA | 720-810 / 24-27 s | ...remembers one thing to type. The Andro mark settles from 1.4x beside `npx andro-mcp`, the thread arrives as its underline, and a caret blinks. The lockup completes at f776; the resolved hold is about 1.1 s, ending mid-blink (caret on). |

The strongest frame, the decision graph, is at f525 (17.5 s), which is 65% of the runtime.

## Real versus illustrative

**Real (taken from the product's own materials):**
- the Andro mark (`assets/brand/andro-mark.png`, md5-identical to the landing's file), used as is and never recoloured
- the Slack, GitHub and Jira marks (`landing/public/brands/`)
- the three fonts (the landing's own woff2 subsets)
- the palette and the sticker-card grammar (captured from the landing with `brand.mjs`; `brand/`)
- the `andro_investigate` tool name and the cited-answer-with-chips shape (both on the landing)

**Placeholders (from the brief):**
- the name Andro
- `npx andro-mcp` (not published yet)
- the live connectors

**Illustrative demo data (not a real incident or real people):**
- `max_retries`, `idempotency_key`, `payments/charge.py` and its code
- R. Menon, Asha K., `#payments`, Mar 3, Mar 14
- PR #318 "Cap charge retries at 1", BILL-481 "Add idempotency key to gateway charges"
- the "2 replies" count

None of these appear on screen as a claim; they sit inside the UI only.

**Generated:** the paper fibre plate (`assets/gen/paper-fibre.png`, Codex image generation, `plates.json`), remapped to the brand paper colour (`assets/gen/paper-brand.jpg`). It is a surface only, with no text, logo, UI or people.

**Declared deviations from the brief:**
- **The thread is pale, not ink, in the editor.** An ink line on night green would be invisible, so beat 2's line is drawn in the editor's text colour. It turns green when it reaches the paper, the moment Andro has the reason.
- **Agent signals use blue and rose, not green.** The agent's own selection and `+` row are blue (`#9fbaff`), and the `-` row is rose (`#ff5a6e`), the landing's strike colour. Green stays reserved for "Andro brought the reason".
- **Line numbers are sage instead of the landing's amber**, because the brief bans amber.
- **The answer card's header shows the small Andro mark.** It's the product's real answer UI. The mark appears there and in the CTA only.

## Gates (numbers quoted from the scripts)

GATES_PLACEHOLDER

## The sheet, frame by frame

SHEET_PLACEHOLDER

## Sound

- **Version A** uses music and sparse SFX:
  - room tone and dry key clicks in the editor (0-8 s)
  - a faint pencil (6.2-8.0 s)
  - a plucked bed that enters at 7.7 s as the thread leaves the editor, dips about 8 dB from 9.15 s, and recovers after the landing
  - one soft tick at the landing (9.73 s)
  - three quiet rising ticks for the branches (16.37, 16.90 and 17.43 s)
  - irregular typing (20.47 s), then three keys for `, idempotency_key` (21.80-22.03 s)
  - a confirm tick as the underline lands under the `1` (23.47 s)
  - the bed fades out by 24.0 s, leaving 4 frames of silence, then one soft low hit (24.13 s) and its natural tail

  The hero hits are the landing tick and the low hit.
- **Version B** adds Zara (ElevenLabs `jqcCZkN6Knx8BJ5TBdYR`, `eleven_multilingual_v2`, stability 0.45, similarity 0.8, style 0.15). One take, split into lines and placed on picture:
  - L1 at 0.42 s
  - L2 at 4.57 s ("decided it" as the line leaves the `1`)
  - L3 at 7.99 s ("thread." lands at about 9.7 s with the thread)
  - beat 4 silent
  - L4 at 20.97 s ("one" at 22.4 s as the note's "1." rises)
  - L5 at 24.52 s ("why." as the underline completes)

  The music is ducked 7 dB under speech (mix.py measured 7.0 dB).
- **Both mixes** are -14.1 LUFS integrated and -1.0 dBTP (mix.py measurement).
- **ElevenLabs takes:**
  - VO: 1 take
  - music: 1 take
  - SFX: 1 take each, except the confirm tick, which needed 2. Take 1 was near-silent and boosted 38.7 dB into hiss, with a -32 dB noise floor. It is kept as `audio/sfx/confirm-take1.mp3` and unused.
- **Credits:** CREDITS_PLACEHOLDER

## What could still improve

IMPROVE_PLACEHOLDER
