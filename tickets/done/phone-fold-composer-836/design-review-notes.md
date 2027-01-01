# Design review notes: phone-fold-composer-836, round 3 (2027-01-01)

The ticket is now only the fold (`product-design-request-2.md`). Rounds 1 and 2 (December) are in `review-round-1/`, `round-2-sweep/` and this file's history.
Base: the phone's run screen as it is at `autobyteus-web@ab1bd81e79` (baseline ticket `phone-run-screen-baseline-refresh-836-2`).

## Outcome

- **Passed** the Solution Designer's own test at `2c2714f8` (touch walk, Android walk, no diff in the input form), no changes asked. Under the founder's rule that counts as approved. He then tried it in v1.5.24-beta.6: "super nice", the blue dot "perfect".
- **One tap folds, also with the keyboard open** (the founder, 2027-01-01, on the release: "Why not one tab, right?"). Round 3 had asked for two: the first only closed the keyboard. Corrected here, in the reference and in `ui-ux-spec.md` (TR-004).
- **The icon is the keyboard.** The round showed a keyboard and a pencil in place; the founder left the choice to the Solution Designer. In AutoByteus a pencil already means "new chat" and "edit a file". The pencil and the review's start page are removed. Pictures 14 to 19 of the first Android walk, with the pencil, are in git history (`2c2714f8`).
- **Changed after that test, none with a new look:**
  - while the box grew for dictation at 412 px, its recording line covered the end of the last message; the message now stays whole (found when the final screens were looked at one by one: 3 of 3 tries before, 0 of 9 after);
  - the room under the conversation grows with the Text size; at Largest the bottom edge of a last card could reach 6 px under the icon;
  - an Agent Builder run whose notice stands in the box's place counts as a run without a box. The phone never shows one today.

## When the box folds, and when it doesn't

| You do | What happens |
| --- | --- |
| Tap the conversation (text, empty space, code, tables) | The box folds into the icon at the bottom right |
| Tap the icon | The box is back with the cursor in it and the keyboard open. What you typed and your files are still there |
| Tap the conversation with the keyboard open | The keyboard closes and the box folds. The same when you were typing in an agent's request card. To close only the keyboard, use the phone's own way |
| Scroll, press long, clear a text selection | Nothing folds |
| Tap a link, button, file, tool card, picture, or anywhere on an agent's request card | Only that happens; nothing folds |
| Tap the conversation while dictating (starting, recording, transcribing) | Nothing folds |
| The agent works and the box is folded | The red Stop stands beside the icon, also with a draft waiting |
| Something waits in the box | A blue dot on the icon |
| Open a run, or change to another | The box is open; nothing is remembered |
| iPad | The box never folds |

## Settled for the product as it is now

| Point | Design | Why |
| --- | --- | --- |
| Dictation (848) | No fold from the tap on the microphone until the text is in the box. | The box is the only place that says it records, and has the button that ends it. |
| Draft while the agent works (925) | Open box: as today, Send replaces Stop once something is typed. Folded: Stop always shows while the run works; the dot shows the draft. | Folded there is no Send, so nothing competes with Stop. |
| Request cards | The whole card never folds, also during its first half second, when it takes no input. | Its text is part of a question he is answering. |
| Typing in a card with the box folded | The icon and Stop step aside while the keyboard is up. | They would lie over the card's own Send. |
| Agent Builder (927) | Nothing to design: the Agent Builder is not available on the phone (`utils/mobileFeatureGates.ts`), so its notice never stands there. The general rule covers every notice: no box, no icon. | |
| Blank screen after unfolding | Chrome on Android pushed the run's header off the screen and the box covered the last lines. Two things, **on the run screen only**: (1) the keyboard setting the product already has for Settings (`useKeyboardResizesContent`), set on entering and taken back on leaving; (2) a conversation that shows its latest message keeps showing it when its space changes. Someone reading further up keeps their place. | Without (1) the header is gone (walked on Android, Chrome 124). Without (2) the end of the last answer stays behind the box. |
| A tap that changes nothing (box already folded, or while dictating) | The screen keeps the tap. A long press still selects text. | Otherwise Chrome on Android takes the tap as "look this word up" and slides a Google panel over the bottom of the screen, over the icon. |
| Double tap on the icon | For half a second after unfolding the box takes no tap, and the field keeps its focus. | The box's Send appears where the icon was: a second tap would send the waiting draft. Request cards do the same. |

(2) also has an effect with the open box: when it grows by a line or the keyboard opens, the last message moves up with it. Today it is covered.

## How it was checked

- **Every run on the phone's list** (`round-3/sweep.mjs`): 62 chats, every control in them tapped, at 412 × 915 with Standard text and 360 × 780 with Largest text. **124 chat screens, 0 failed checks.** 118 have a box and passed every check; 6 are on a computer that can't be reached, so they have no box and no icon. 32 had a request card. Stop with a draft waiting was checked on 89; on the other 29 the sample agent does not start working on a sent message, or had already finished. Output: `round-3/sweep-412-standard.txt`, `round-3/sweep-360-largest.txt`.
- **Android 15 with the real keyboard** (`round-3/android-walk.mjs`, pictures in `round-3/android/`): 29 steps, real touches, Chrome 124, all as designed on this build. An earlier walk, before the first two fixes below, passed on Chrome 159.
- **Growing for dictation**: the last message stays whole at 412 and 390 px Standard and 360 px Largest, three tries each.
- **One tap with the keyboard open** (after the founder's correction): the Android walk again, with the box's field, a request card's field, and two fast taps in a row; the sweep again at 412 × 915.
- **Double taps and the first action on a fresh page**: a double tap on the icon with a draft waiting unfolds and sends nothing; a double tap on the conversation folds once; the first tap right after opening folds.
- **Other screens**: a phone on its side folds; an iPad does not; a tool call's details cover the icon, and going back leaves the box folded; the run list has the normal viewport setting again.
- **Largest Text size**: the icon grows with it (54 px) and the last message still clears it.

Found and fixed by these checks:
- a tap on a choice in a request card folded the box, because the card redraws the tapped mark before the tap is judged. The tap is now judged by where it was made;
- Chrome's Google panel covered the icon after a second tap on a folded chat;
- a double tap on the icon could send the waiting draft;
- the card's Send was half hidden while typing with the box folded.

Not checked: a real iPhone. Safari ignores the keyboard setting and keeps its own behavior; the field gets its focus within the tap, which Safari asks for before it opens the keyboard. Dictation is simulated (no microphone opens, the text is invented), and in the product the microphone shows only in the phone app.
