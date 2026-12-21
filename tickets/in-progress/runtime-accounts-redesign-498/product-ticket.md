# Product Ticket — runtime-accounts-redesign-498

## Identity And Scope

- Ticket / request ID: `runtime-accounts-redesign-498` (second design round of `runtime-accounts-498`, Project Task autobyteus-498)
- Title: Settings → Agent Runtimes: accounts by email, the one in use obvious, sign-in from inside the app
- Mode: Product Experience Design (existing surface: Settings → Agent Runtimes; the failed-turn card's account line)
- Status: `Awaiting User Review`
- Requested by: Solution Designer (run `solution_designer_42db1c23a3f14128a67a190e941600f6`), for the founder, 2026-12-21
- Approval: the founder tries it on the test site first. No spec and no merge before that.
- Replaces from `runtime-accounts-498`: names given by the user, "Default", Rename, the copied command, "Use" buttons in a table.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/runtime-accounts-redesign-498`, `design/runtime-accounts-redesign-498`
- Accepted design base: `fd5fbcb0` (`origin/personal`, 2026-12-21)
- Baseline: current. The app's page differs from this base only by the approved `runtime-accounts-498` parts.
- Dev port: 4598 (started by this ticket). The review server on 3729 is not this ticket's and stays as it is.

## Design Changes

- DC-01: every runtime lists its accounts, also a single one. Email first, then plan; the organization only when two accounts share an email.
- DC-02: the account in use has a green check, a bold email and "In use". The others have an empty circle; clicking the line uses it.
- DC-03: never signed in: "Not signed in" and a blue Sign in. The account in use signed out: amber mark, "Signed out" and Sign in.
- DC-04: Sign in and Add account open a terminal on the page with the vendor's login command running, the same for all four runtimes.
  One sentence above says what to do; "Open it" and "Copy link" below it. It accepts typing and pasting and closes by itself.
- DC-05: adding never switches. A note says the new account is signed in and how to use it.
- DC-06: Remove… is in a small menu of the accounts not in use, with a confirmation.
- DC-07: usage per account. The reset time is written when less than 20% is left, otherwise it is on hover. Each limit keeps its words together.
- DC-08: the table header is gone; version and update state are on the runtime's name line.
- DC-09: the usage-limit card looks up the account's email when it is shown; the conversation keeps only an account id.
  With one account, or when the account was removed, the card names none.
- DC-10: the signed-out card says "{runtime} is signed out" and opens Agent Runtimes.

## Simulated Underneath

- The sign-in terminal. Claude's and Antigravity's texts are real up to the browser step; Codex's and Grok's texts and all endings are illustrative.
- The vendor's page: `public/prototype-assets/vendor-sign-in.html`, a stand-in that says so. All accounts, plans and usage are made up.

## Checked In The Browser (2026-12-21)

- 1440 px, en: one, several, never signed in, signed out, email and usage unknown, switching while agents work, Remove and its refusal,
  sign-in finished / failed / cancelled, code typed in, copied link, account already listed, reload, sign-in ended before the click.
- 1280 px: remote windows (with and without sign-in), relayed node, node that installs its runtimes, update channel, zh-CN.
- 390 px: working + switch note (en), terminal (zh-CN).
- Failed-turn cards: usage limit with and without a reset time, signed out, Continue after switching.

## History

- 2026-12-21: opened after the founder tried the first design; built; sent for his review.
