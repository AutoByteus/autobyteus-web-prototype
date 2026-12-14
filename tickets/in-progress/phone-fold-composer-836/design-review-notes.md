# Design review notes: phone-fold-composer-836, round 1 (2026-12-14)

Review URL (the founder's phone, his Tailscale devices only): `https://normys-macbook-pro.tail0347f8.ts.net:8449/mobile`. The local URL is `http://127.0.0.1:3836/mobile`.
Screens are in `review-round-1/`, at 412 px (`08` at the Largest Text size).

## What to try

1. Open **Research Assistant – "Draft the changelog for 1.6"**. The box is now one line with a **+** on the left (`01`).
2. Tap the conversation text. The box folds into the keyboard button at the bottom right (`02`). Tap the button: the box comes back with the cursor in it, so the keyboard opens.
3. Type something, then tap the conversation. The first tap only closes the keyboard; the second folds the box. The button shows a blue dot because your draft is waiting (`03`).
4. Open **Daily Assistant** and send a message. The run works for about 20 s. Fold the box: the red **Stop** sits beside the keyboard button (`04`). Tap it: it spins ("Stopping…", `05`), then goes away when the run stops.
5. Tap **+** and pick a file: "Context Files (1)" appears above the text (`06`). Fold: the dot shows the file is waiting (`07`).
6. **Switch model** on the failed card at the Largest Text size (run list ⋮ → Text size): "Runtime" stays one word, and the values have the card's full width (`08`; before: `00` and the founder's screenshot).

## Decisions (recommended; one design, alternatives in words)

| Question | Design | Why | Alternatives considered |
| --- | --- | --- | --- |
| Folded look and place | A 44 px round white keyboard button with a slate border and shadow, 12 px from the right edge and 16 px from the bottom. It sits on the same line as the feed's centred "jump to latest" arrow, so they never touch. With the box folded, the conversation gets 60 px of room at its end, so the last message can scroll clear of the button. | It is his keyboard icon, as quiet as the existing round arrow. | A blue filled button: louder than anything else on the screen. A bar along the bottom: it keeps taking room. |
| Something waiting | A blue dot (10 px, white ring) at the button's top right when the box holds text, files or skill tags. The button's spoken name says "Your draft is waiting." | The standard "unread or pending" sign; no count is needed. | A count: text has none. Turning the button blue: too loud. |
| Which taps fold | A plain tap on the conversation (text, empty space, code blocks, tables). | | |
| Which taps never fold | Scrolling or swiping (no tap). A long press (over 0.5 s). A tap that clears a text selection. A tap on anything that acts: links, buttons, file chips, tool cards, expanders ("Show Details", Thinking), images and media, the failed card's buttons and form, "jump to latest", the retry button. | Nothing the user means to press does two things. | |
| Keyboard open | The first tap only closes the keyboard; the next tap folds. | Each tap takes one step back (keyboard, then box). It is what every chat app does on the first tap, and you still see your draft. | One tap closes and folds: the draft disappears at the moment you stop typing. |
| Unfolding | The box comes back with the cursor in it, so the keyboard opens too. | The button is a keyboard: tapping it means "I want to type." | Box only: then a second tap on the field is always needed. |
| Stop while folded | While the run works, the box's own red Stop (same look; its spinner while stopping) sits to the left of the keyboard button. It goes when the run stops. The keyboard button never moves. | Stop stays one tap away, in the familiar look. | The keyboard button turning into Stop: you could not open the box to type a follow-up while the run works. |
| Defaults | A run screen always opens with the box open. The fold lasts while that run stays on screen; nothing is saved. Sending never folds. A "message not sent" notice opens the box (its draft is back in it). | The box is the run's main action: it is never missing when you arrive, and a follow-up is one tap away after sending. | Remembered per run or for all runs: you would arrive at a run with no box and wonder where it went. |
| Devices (DEC-003) | Phones only, both orientations: the fold works when the screen's shorter side is under 600 px, or in any window narrower than 600 px. A full-screen or split iPad keeps the box open (`09`). | A phone in landscape is where the box takes the most room. | |
| UC-007 Context Files | Everywhere on the phone UI (phones and iPad): the "Context Files (0) (drag, paste, or upload) +" row is gone. A **+** at the text field's left end opens the file picker. The row comes back as "Context Files (N)" with its list once files are attached, without its own +. The field is one line high when empty, and its text is centred on + and send. Measured at 412 px: the box is **64 px instead of 120 px**, so the conversation gains 56 px with the box open; folded, the box is gone completely. | Drag and paste are not phone gestures; a + beside the field is the familiar phone pattern (ChatGPT, Claude). | Phone wording only: the box would still be two rows. |
| UC-006 Switch model rows | In the phone's setting rows (shared with New run and Settings), a label never breaks inside a word, and the value takes all the rest of the row, cut with "…" only when it doesn't fit. Before, the value could use at most 55% of the row. On the phone, the form also spans the card from the error icon's left edge, which adds 36 px. | Readable at every Text size. | |

## Not changed

- The desktop.
- Read-only runs and runs an application owns: they have no box, so no button.
- Sending, attachments and Stop themselves.

## Notes for engineering (not decisions)

- The box stays mounted while folded (it is only hidden), so the draft is untouched and the field can take focus in the same tap. On iOS, the keyboard opens only when focus is given synchronously within the tap (R-001; the founder checks on Android).
- The + is disabled when uploads are unavailable, as the row's + was before. The founder's "no disabled buttons" rule may apply; this is recorded as a finding, not changed here.
