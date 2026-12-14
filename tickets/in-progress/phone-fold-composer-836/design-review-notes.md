# Design review notes: phone-fold-composer-836, round 2 (2026-12-14)

Review URL (the founder's phone, his Tailscale devices only): `https://normys-macbook-pro.tail0347f8.ts.net:8449/mobile`. The local URL is `http://127.0.0.1:3836/mobile`.
Round 1 screens are in `review-round-1/`. Round 2 evidence (the sweep, the Android walk and their screens) is in `round-2-sweep/`.

## Round 2: what changed after the founder's review

| Founder's feedback | Round 2 |
| --- | --- |
| "you shouldn't change my agent input form because I need you like upload files context files" | **The message box is today's form again**: its "Context Files (0) (drag, paste, or upload) +" row, its wording, its + and its height are as they were. UC-007 is dropped, and nothing of round 1's one-line box, + on the left or hint text is left. The only change to the box is that it folds and unfolds. Runs on another node (docker) still have no Context Files row and no +, as before. |
| Bug 2 (Android Chrome, campaign_lead): the first tap on the conversation did not fold; the second did. | Cause: the field still had focus after the keyboard was put away (Android's Back hides the keyboard but keeps the focus), so the first tap was spent "closing" a keyboard that was not there. Now "keyboard open" means the field has focus **and** the visible screen is shorter than the full screen by more than 120 px (or 15%), as `visualViewport` reports. With the keyboard gone, the first tap folds. With the keyboard up, the first tap still only closes it. |
| Bug 3: after unfolding, the keyboard opened but the screen above the box was blank. | Cause: Chrome on Android does not shrink the page for the keyboard; it slides the visible part up over the page. On a short conversation, what is left above the box is empty page. **The same blank screen happens today when you tap the open box directly** (seen in the emulator without the fold: `round-2-sweep/emulator/before-today-open-box-tapped.png`). The phone pages now ask Chrome to shrink the page for the keyboard (`interactive-widget=resizes-content` in the viewport tag), so the header stays at the top, the conversation fills the space, and the box sits on the keyboard. Safari on iPhone ignores this setting and keeps its own behavior. |
| iOS: the keyboard opens only when focus is given in the tap itself. | The button now gives the field focus synchronously in its tap (then checks again on the next tick). |
| A sweep of every run | `round-2-sweep/sweep.mjs` and its output, below. |

## What to try

1. Open **campaign_lead** (Marketing Team, docker) or any run. The box is today's form.
2. Tap the conversation text. The box folds into the keyboard button at the bottom right. Tap the button: the box comes back with the cursor in it, the keyboard opens, and **the header and conversation stay above the box**.
3. Put the keyboard away with Back, then tap the conversation once: it folds on that first tap.
4. Type something, then tap the conversation. The first tap only closes the keyboard; the second folds the box. The button shows a blue dot because your draft is waiting.
5. Send a message (a run works for about 20 s on the reference). Fold the box: the red **Stop** sits beside the keyboard button. Tap it: it spins, then goes away when the run stops.

## Decisions (approved in round 1, kept)

| Question | Design | Why | Alternatives considered |
| --- | --- | --- | --- |
| Folded look and place | A 44 px round white keyboard button with a slate border and shadow, 12 px from the right edge and 16 px from the bottom. It sits on the same line as the feed's centred "jump to latest" arrow, so they never touch. With the box folded, the conversation gets 60 px of room at its end, so the last message can scroll clear of the button. | It is his keyboard icon, as quiet as the existing round arrow. | A blue filled button: louder than anything else on the screen. A bar along the bottom: it keeps taking room. |
| Something waiting | A blue dot (10 px, white ring) at the button's top right when the box holds text, files or skill tags. The button's spoken name says "Your draft is waiting." | The standard "unread or pending" sign; no count is needed. | A count: text has none. Turning the button blue: too loud. |
| Which taps fold | A plain tap on the conversation (text, empty space, code blocks, tables). | | |
| Which taps never fold | Scrolling or swiping (no tap). A long press (over 0.5 s). A tap that clears a text selection. A tap on anything that acts: links, buttons, file chips, tool cards, expanders ("Show Details", Thinking), images and media, the failed card's buttons and form, "jump to latest", the retry button. | Nothing the user means to press does two things. | |
| Keyboard open | The first tap only closes the keyboard; the next tap folds. "Open" means the keyboard is on screen (round 2), not only that the field has focus. | Each tap takes one step back (keyboard, then box). | One tap closes and folds: the draft disappears at the moment you stop typing. |
| Unfolding | The box comes back with the cursor in it, so the keyboard opens too. | The button is a keyboard: tapping it means "I want to type." | Box only: then a second tap on the field is always needed. |
| Stop while folded | While the run works, the box's own red Stop (same look; its spinner while stopping) sits to the left of the keyboard button. It goes when the run stops. The keyboard button never moves. | Stop stays one tap away, in the familiar look. | The keyboard button turning into Stop: you could not open the box to type a follow-up while the run works. |
| Defaults | A run screen always opens with the box open. The fold lasts while that run stays on screen; nothing is saved. Sending never folds. A "message not sent" notice opens the box (its draft is back in it). | The box is the run's main action: it is never missing when you arrive. | Remembered per run or for all runs: you would arrive at a run with no box and wonder where it went. |
| Devices (DEC-003) | Phones only, both orientations: the fold works when the screen's shorter side is under 600 px, or in any window narrower than 600 px. A full-screen or split iPad keeps the box open (`review-round-1/09`). | A phone in landscape is where the box takes the most room. | |
| UC-006 Switch model rows | In the phone's setting rows (shared with New run and Settings), a label never breaks inside a word, and the value takes all the rest of the row, cut with "…" only when it doesn't fit. Before, the value could use at most 55% of the row. On the phone, the form also spans the card from the error icon's left edge, which adds 36 px. | Readable at every Text size. | |
| ~~UC-007 Context Files~~ | **Dropped by the founder in round 2.** The row stays as it is today. | | |

## How round 2 was checked

**The sweep** (`round-2-sweep/sweep.mjs`, output `sweep-summary.txt` and `sweep-results.jsonl`): every run on the phone's run list, older ones and every Team or delegated child included, at Standard and Largest Text size, on a 412×915 and a 360×780 phone (headless Chrome with touch). Per run:
- it opens with the box open (or with no box: read-only and application runs; a run on a node that is not reachable does not open at all) and no box means no button;
- a touch swipe up and down does not fold;
- every control in the conversation, tapped one by one, does not fold (a sheet, view or picture it opens is closed again);
- a plain tap folds; the button unfolds with the cursor in the field;
- with the field focused and no keyboard on screen (bug 2's case), the first tap folds, and the dot shows the draft;
- the draft is kept;
- folded at the bottom, the last message ends above the button;
- after sending, fold, Stop: it shows "stopping", then goes.

**Result (final run, 2026-12-14): 188 run screens (47 runs × 4 setups), 0 failed checks.**
- 176 run screens with a box passed every check.
- 12 are the Support Team and its two members on office-mac, which is not reachable. They don't open, as today, so there is no button.
- Stop while folded was checked on 148. On the other 28 (the failed-card runs), the reference does not start working on a sent message, so the sweep notes "n/a".

Folded screens at the two extremes are in `round-2-sweep/folded-screens/` (412 Standard, 360 Largest). The console output is in `sweep-console.log`.

The sweep only picks plain text with nothing tappable within a fingertip (12 px) of the tap point. Chrome moves a tap on the tiny gap between two links onto the nearest link, as on a real phone, so such a tap opens the link and does not fold. That is correct.

The sweep cannot show an on-screen keyboard. **Bugs 2 and 3 were walked in Android Chrome with its real keyboard** (`round-2-sweep/emulator-walk.mjs`; logs `round-2-sweep/emulator/walk-campaign_lead.log` and `walk-daily_assistant.log`; a phone screenshot per step in `round-2-sweep/emulator/`): an Android 15 emulator, phone size 1080×2400 at 420 dpi (411×914 CSS px), Chrome 124, Gboard. Every tap is a real touch (`adb shell input tap`), and Back is the real Back key. The page is only read through Chrome DevTools. Walked on campaign_lead (the founder's run: short conversation, docker, no Context Files) and on Daily Assistant (long conversation, Context Files row):

| Step | campaign_lead | Daily Assistant |
| --- | --- | --- |
| 1st tap on the conversation | folds | folds |
| Tap the keyboard button | box back, cursor in it, keyboard up; visible page 471 px, header at 0, box top 387 (`-03`) | same; box top 342 (`-03`) |
| Back (keyboard away, focus stays), then 1st tap (bug 2) | folds | folds |
| Type with the keyboard up, 1st tap | closes the keyboard only | closes the keyboard only |
| 2nd tap | folds, blue dot (`-07`) | folds, blue dot (`-07`) |
| Tap the open box directly (today's path) | keyboard up, header stays (`-08`) | same |
| Send, fold, Stop | Stop beside the button, "stopping", then gone (`-10`…`-12`) | same |

Before, for bug 3: `emulator/before-round1-unfolded-keyboard.png` (round 1 unfolded: blank above the box, as the founder saw) and `emulator/before-today-open-box-tapped.png` (today's product without the fold: tapping the open box gives the same blank screen).

## Not changed

- The desktop.
- The message box itself (round 2): its rows, wording, + and send.
- Read-only runs and runs an application owns: they have no box, so no button.
- Sending, attachments and Stop themselves.

## Notes for engineering (not decisions)

- The box stays mounted while folded (it is only hidden), so the draft is untouched and the field can take focus in the same tap. On iOS, the keyboard opens only when focus is given synchronously within the tap (R-001).
- `interactive-widget=resizes-content` applies to every `/mobile` screen, not only the run screen: with the keyboard up, Chrome on Android now shrinks the page instead of sliding it. It also fixes today's blank screen when tapping the open box on a short conversation. Other `/mobile` screens with a text field (New run, Settings) should be checked with the keyboard up.
- "Keyboard on screen" is judged from `visualViewport` (the visible height against the tallest seen at the same width), and "keyboard open" needs the field's focus too.
