# Design Change Log: application-link-confirmation-749 (749 part 2)

IDs continue part 1's DC-749-01…12 (`tickets/done/application-header-and-links-749/design-change-log.md`).

| ID | Round | Kind | Change | Requirement |
| --- | --- | --- | --- | --- |
| DC-749-13 | 1 | Addition | The link box: AutoByteus's own dialog in the product's confirmation style; "Open link?", the app named, the full address with the host bold, "Don't ask again for <app>" (counts only with Open), Cancel · Open (default; Enter), Esc cancels, focus back to the page | REQ-006, AC-006 |
| DC-749-14 | 1 | Addition | Configure and the application page: a Links section after Settings with the switch "Ask before opening" (on by default, off after "Don't ask again", applies at once), only for applications that can open links | REQ-007, AC-006 |
| DC-749-16 | Consistency check | Change | The Links section shows for every application (AutoByteus can't tell from a package whether an app can open links); for an app built with today's SDK the switch does nothing. In Full screen, the desktop app is like the browser: one Esc leaves Full screen and cancels the box (Esc is Chromium's there, A-02) | REQ-007, REQ-006 |
| DC-749-15 | 1 | Addition (fixture) | Signal Desk's synthetic page: a "Latest signals" list with new-tab and plain web links whose clicks go to the host as link requests (the new SDK's behaviour) | REQ-005 (simulated) |

Preserved: every part 1 and 732 behaviour; nothing of AutoByteus on the application's page until the user clicks a link.
