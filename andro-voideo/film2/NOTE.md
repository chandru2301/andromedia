# Andro: before and after (45 s), NOTE

Deliverables:
- `final-a.mp4`: music and SFX, no voice.
- `final-b.mp4`: music, SFX and Zara's voiceover.
- `index.html`: the editable film.
- `SCRIPT.md`: the beat table.

## The one idea
The agents don't fail because they are bad at code. They fail because the reason for the code lives elsewhere: in Slack, in a PR, in a ticket.

The whole film is one milky white desk. The line of code, Cursor, Claude Code and the team's sources all lie on it as flat stickers with ink borders and hard shadows. One camera travels between them, with no scene cuts.

Andro is the only new thing on the desk. It brings a green thread that ties the `1` to the decision behind it. Green means "Andro brought the reason" and nothing else.

## Beats and what each one buys
| Time | Beat | Buys: the viewer… |
|---|---|---|
| 0–3.2 s | Macro on `max_retries = 1`. The agent selects the 1 and types 5. Asha's Slack message slaps down on top. | …sees the danger before any explanation. |
| 3.2–7.6 s | Pull-out to Cursor. The agent says "I'll raise it to 5" and the pointer presses Keep. | …recognises their own tool doing it. |
| 7.6–10.8 s | Glide to Claude Code, which makes the same edit. | …sees it isn't one tool's bug. |
| 10.8–15 s | Tilt down the desk. The agent's dotted reach stops short of the Slack card (red ✕). | …sees the reason existed and was out of reach. |
| 15–18.7 s | `! claude mcp add andro -- npx andro-mcp` is typed. The Andro sticker (wordmark + Slack/GitHub/Jira) slaps onto the terminal. | …sees the turn: one install. |
| 18.7–20.7 s | The terminal rewinds and the same question is asked again. | …knows only Andro changed. |
| 20.7–28.6 s | Hero. `andro_investigate` runs and the thread leaves the sticker. It pins the `1`, runs under the card, stitches under "Keep it at 1", and branches to PR #318 and BILL-481. | …watches the reason being found. |
| 28.6–33 s | Claude Code answers: keeps the 1 and adds an idempotency key. | …sees the outcome. |
| 33–39 s | In Cursor, the green thread sweeps the agent pane from before to after: the Andro pill, the chips, the correct `+2 −1` diff. | …sees the same result in Cursor. |
| 39–45 s | Lift off the desk to the close: "Your coding agent finally knows why.", the wordmark card and the `npx andro-mcp` sticker. The thread underlines "why." | …gets the line and the command. |

## What is real and what is illustrative
- **Real assets:** `andro-wordmark.png`, the Cursor, Claude and Slack/GitHub/Jira logos, the fonts, and Claude Code's real `claude mcp add` syntax and `⏺`/`⎿` output format.
- **HTML recreations, not captures:** the Cursor and Claude Code windows.
- **Illustrative demo data:** all conversation content, Asha K., R. Menon, PR #318, BILL-481 and `charge.py`.
- **Placeholder:** `npx andro-mcp` is not published yet.
- **Logo:** per your note, the A letter mark (`andro-mark.png`) is not used anywhere.
- **No generated images.** The ground is CSS: milky #f6f5f1 with soft pools of light and a slight vignette. The render adds 0.03 grain.

## Gates (numbers quoted from the scripts)
FINAL_GATES

**G1 proof readable / G4 one hero per frame (no script; judged by eye on `look/sheet.jpg` and the stills):**
- After your "too zoomed in" note, the camera holds are wider: UI reads sit at 1.0–1.22×.
- So, honestly: Cursor agent text is about 32–35 px (≈0.03 H) and terminal text about 30 px (0.028 H). That is under the skill's 0.04 H rule, traded for showing each window whole on the desk.
- The wide graph shot (s 0.73) makes the source-card meta lines small, about 20 px. They were read up close earlier, or are not needed.
- There is one hero per hold. The two app windows are never held together.

**G5:** `lint.mjs` GATE G5: PASS. Its only warnings are V4 "zinc-grey text", raised on the recreated Cursor UI's own greys.

**Seek safety:** `Motion.selfTest`: PASS, 24 samples, 243 elements, 0 mismatches.

## Sound
- **Music:** one ElevenLabs take: airy ambient pads and felt piano, explicitly no drums, no percussion and no beat. It was looped to 45 s with `music-fit --loop-bars` (15 bars, 200 ms crossfade, seam at about 33.5 s).
- **SFX:** soft sounds (`sfx.json`): air whoosh, long airy swoosh, cloudy tap, paper card set down, quiet keys, silk-thread swish, felt dot, airy rewind, and the low tone below. No hits or booms.
- **Tone:** a soft, low felt-piano note (`tone.mp3`, take 2) on the two moments that matter: the pin on the `1` (22.3 s) and "why." (42.1 s). It replaced the glassy chime (take 1, kept as `chime-take1.mp3`) after your note that its pitch was too hard. Median spectral centroid: 267 Hz, against the chime's 1683 Hz.
- **Voiceover:** one take of Zara (`vo.txt`), split into 10 lines and placed by beat (`audio/vo.place`). In mix B the music ducks 8 dB under the voice.
- **Mixes:**
  - A: -14.6 LUFS, true peak -2.0 dBTP after AAC.
  - B: -14.3 LUFS, about -1.5 dBTP after AAC.
  - Mix A is 0.6 LU under the -14 target, kept there to stay under -1 dBTP once encoded.
- **ElevenLabs credits:** 4704 → 5524 = 820 used. VO, music and 8 SFX are one take each. The chime/tone had 2 takes. The total is updated below once the final run is counted.

## Independent critic (run twice; I'm not overriding it silently)
- **Style frames:** verdict "no". The frames you saw were rebuilt after that review.
- **45 s draft:** verdict "no". Scores:
  - story 5
  - hook 4
  - identity 5
  - composition 5
  - legibility 5
  - restraint 6
  - premium 5
- **Applied:** the reading holds are now flat to camera. The keystone tilt is gone and in-plane roll is ≤ 0.3°. The lift-off overview is recentred.
- **Your notes, applied after the critic:**
  - every hold widened (about 0.72× the earlier zoom)
  - the hard chime replaced
  - motion blur raised to a 300° shutter with 10 samples per frame (the draft you watched had none)
- **Not applied, because they conflict with your approved frames and brief:**
  - shrinking the app windows to small cards
  - hiding the Slack note until the hero
  - cutting one of the two "after" beats (you asked for both Cursor and Claude Code before/after)
  - cutting the rewind

  These are my calls; you may side with the critic.

## What I would still improve
- Real Cursor chrome from a screen capture. That needs a visible window briefly; I didn't open one without asking.
- The music loop seam at about 33.5 s sits under the Cursor sweep. A second music take composed to 45 s would remove it.
- The red ✕ "out of reach" beat is the weakest idea. The critic suggested showing the agent's read highlight boxing only `charge.py` instead.
- The PR and ticket meta lines are too small in the wide graph shot.
