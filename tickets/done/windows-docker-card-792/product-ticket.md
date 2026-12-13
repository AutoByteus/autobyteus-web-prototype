# Product Ticket: windows-docker-card-792

- Status: Completed
- Mode: Product Experience UI/UX Design
- Package: autobyteus-792-windows-computer-engine (Project Task autobyteus-792)
- Requester: Solution Designer (run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`), under DEC-009's delegation
- Request: SR-019, the walk of windows-sr014-792 at `77a39d36`: the card in a Docker node's window (design-spec DS-B12 at `7d5be09095`)
- Canonical repository: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote origin)
- Worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/windows-docker-card-792` / `design/windows-docker-card-792` (removed at closure)
- Accepted base: `origin/personal@77a39d36`
- Baseline: Phone Setup refreshed to source `631ac539d6` (phone-setup-baseline-refresh-792); no new baseline needed
- Runtime: dev server port 3799 (this ticket), temp `/tmp/wdc792`; stopped and deleted at closure
- User confirmation: the SD's SR-019 message gives the exact lead (en) and the port rule; the zh lead follows the accepted zh lead's wording

## Scope

1. Lead in a Docker node's window: `windowsNetwork.leadDocker` (en, zh-CN). The card prop is `dockerNode`; PhonesPanel passes `store.kind === 'local_container'`.
2. Port: the firewall step names Your AutoByteus's port in every window. It already did, so no code change. Evidence: VIS-054 and VIS-059 both show 29695 in the profile "with a Docker node". The Docker node is at `localhost:8001`.
3. Spec: the correction record, UXJ-W14, the content key, the data boundaries (port; `.wslconfig` time versus VM start), Open Decisions (confirmed, answered), and VIS-054 (retaken), VIS-059 and VIS-060 (added).

## Artifacts

- `tickets/done/windows-first-run-792/ui-ux-spec.md` (Correction windows-docker-card-792)
- `tickets/done/windows-first-run-792/design-review-notes.md`
- `tickets/done/windows-first-run-792/visual-references/VIS-054-docker-node-setup-card.png`, `VIS-059-own-window-docker-profile.png`, `VIS-060-zh-docker-node-setup-card.png`

## Final check

Walked the docker_node profile in en and zh through `/windows`:
- the Docker window's card shows the Docker lead and `-LocalPorts 29695`;
- the own window keeps its lead and shows the same port;
- no page errors.

## Integration

- Ticket commit: `1074d151`, pushed to `origin/personal` as a fast-forward from `77a39d36`; the canonical checkout was fast-forwarded to `1074d151`.
- Default-entry check from the canonical checkout (port 3801, `/windows` → "with a Docker node"): the Docker window shows the Docker lead; both windows show `-LocalPorts 29695`; no page errors.
- Integration: Completed. This record is the follow-up commit on `personal`.
- Cleanup: the worktree and branch are removed, servers 3799 and 3801 stopped, and `/tmp/wdc792` deleted.
