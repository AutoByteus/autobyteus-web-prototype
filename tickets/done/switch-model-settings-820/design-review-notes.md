# Review notes: switch-model-settings-820 (autobyteus-820), rounds 1 and 2

Review build: `http://127.0.0.1:3820/workspace` (desktop) and `http://127.0.0.1:3820/mobile` (phone); on the same Wi-Fi: `http://192.168.2.158:3820/…`. Tailscale is stopped on this Mac, so there is no Tailscale link. Design revision `fb7467c4` on `design/switch-model-settings-820`.

## What changed (DC-*)

- **DC-01: Switch model is Settings' model area.** Desktop: the form is Settings' card (white, rounded, the same rows): **Model** (runtime, then model, in Settings' own menu), then the chosen model's settings rows, **Thinking** and each other setting (for example **Fast mode**). Phone: the phone Settings' rows, **Runtime**, **Model**, **Thinking**, then the model's other settings (Reasoning Effort, Fast mode), each opening its bottom sheet. The model's defaults are preselected; picking another model resets them to that model's defaults, as Settings does.
- **DC-02: the suggestion.** It is still listed first ("Suggested" group in the menu or sheet) and preselected. While it is the chosen model, a small blue "Suggested" chip sits after the Model menu on the desktop (it moves under the menu when the row is narrow); on the phone, "Suggested" is the Model row's help line.
- **DC-03: removed line.** "Switches this run to the model you pick, then continues the failed turn." is removed: the button "Switch and continue" already says it. Kept: "Switch and continue", "Cancel", "Looking for models that can run now…", "No other model can run now; continue after the reset.", and every outcome text.
- **DC-04: the switch carries the settings.** After "Switch and continue", Settings (desktop and phone) shows the new runtime, model and the chosen settings (for example Codex App Server · GPT-5.6 Sol, Thinking High, Fast).
- **DC-05: Settings open during a switch, no unsaved edits.** The values change in place to the run's new runtime, model and settings. A running run's rows stay locked; a delegated copy keeps its lock line ("Stop this copy to change its model; its next message resumes it on the new model."), now beside the current values.
- **DC-06: Settings open during a switch, with unsaved edits.** The edits stay; Save waits; a note above the card says what the run uses now, with Refresh: **"This run now uses GPT-5.6 Sol (Codex App Server)."** [Refresh]. Desktop: the existing note line (amber). Phone: the same sentence and Refresh as an amber row under the run's name (the phone had no refresh note before). Refresh shows the run's current settings. The header shows the run's live status (Running, with its stop icon).
- **DC-07: the source line after a switch.** A person's switch has no source line (the server records `settings`, which shows none). The Model Router's switch at a usage limit shows its reason at the top of the card and "Model Router · runtime switch" under the rows, with no "View decision" (REQ-010). "Team default" no longer stays under a new model.

- **DC-08 (round 2): the form is no wider than its rows; Cancel, then Switch and continue.** Desktop: the card is at most 32rem (512 px) wide, so the buttons sit right under the rows, at the card's right: **Cancel** on the left, **Switch and continue** on the right. When no other model can run, the card shows the empty sentence with **Cancel** at the right. Phone: the card stays as wide as the conversation; under the rows, **Cancel** keeps its size on the left and **Switch and continue** takes the rest of the row, so it stays on one line. Captures: `review-round-2/` (01 desktop form, Codex suggestion; 02 desktop form, Claude suggestion; 03 empty; 04 phone form; 05 after the switch).

## How to try it (what triggers each change)

1. **Form, desktop:** left tree prototype-workspace → Research Assistant → "Draft the changelog for 1.6" (failed on Claude) → **Switch model**. The suggestion is Codex · GPT-5.6 Sol with Thinking and Fast mode. Change Thinking to High and Fast on, **Switch and continue**, then the gear (Settings). "Send the pilot invitation email (one time)" (Codex used up) suggests Claude Sonnet 4.5 with its Thinking row.
2. **Form, phone:** `/mobile` → "Draft the changelog for 1.6" → Switch model; then ⋮ → Settings.
3. **Settings open during a switch (another screen):** open the same run's Settings in one tab, and in a second tab of the same browser (desktop or `/mobile`) use Switch and continue on that run. Without edits the first tab's Settings changes in place; change Thinking first to see the note and Refresh. (The reference carries a switch between tabs of one browser; the product's node reports it to every screen.)
4. **Model Router switch of a running Team copy's member (the founder's screenshot case):** set `localStorage['autobyteus.prototype.runningCopies'] = 'worker-team-review-001'` and `localStorage['autobyteus.design.usageLimitSoon'] = 'worker-team-review-researcher-001'`, reload, open Research Assistant → "Compare current navigation states" → product review team → researcher → gear. About 20 s after the load the copy reaches its usage limit and the router switches it: the open Settings changes from AutoByteus · mock/gpt-prototype, "Team default" to Codex App Server · GPT-5.6 Sol with the router's reason and "Model Router · runtime switch"; the lock line stays.

Not triggered by anything else: Continue without a switch, a Settings Save and an unswitched run behave as before.

## Alternatives considered (not built)

- **Edits during a switch:** instead of keeping the edits (DEC-004), Settings could show the new values at once and say the unsaved change was dropped. Simpler, never shows old values, but it drops work; kept DEC-004, with the note naming the new model.
- **Phone form as a separate screen** (like Settings, with its own bar and a bottom "Switch and continue"): rejected; the form stays on the card so the error stays in view, and the rows and sheets are already the phone Settings'.
- **A highlight on values that changed in place:** not added; the conversation's "Agent runtime changed" row already records the change, and a quiet update is the product's way.

## Limitations of the reference

- The researcher's own conversation does not show the usage-limit card and "Agent runtime changed" row for the router's switch; only Settings is under review there.
- The phone's model names come from the node's reading in the form ("Claude Sonnet 4.5") and from the catalog in Settings ("claude-sonnet-4.5"), as in the product today.
