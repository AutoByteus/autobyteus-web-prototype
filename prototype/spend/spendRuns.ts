// token-area-687 (design): the example runs of the token area, listed under the folder "supplier-review". Each run shows one case of the
// Token tab (its usage: prototype/spend/usageWorld.ts). The failed-turn example (prototype/turn-failure) draws and answers them like its own
// runs; none of them failed. Everything is invented.
import type { ExampleRun } from '~/prototype/turn-failure/turnFailureFixture'

export const SPEND_ROOT = '/synthetic/supplier-review'
export const TENDER_RUN_ID = 'run-tk-tender'
export const PRICES_RUN_ID = 'run-tk-prices'
export const CONTRACTS_RUN_ID = 'run-tk-contracts'
export const SWITCHED_RUN_ID = 'run-tk-switched'
const AB = 'autobyteus', CLAUDE = 'claude_agent_sdk', CODEX = 'codex_app_server'
const ago = (minutes: number): number => Math.floor(Date.now() / 1000) - Math.round(minutes * 60)
const talk = (request: string, answer: string, minutes: number): ExampleRun['transcript'] => [
  { kind: 'message', role: 'user', content: request, ts: ago(minutes) }, { kind: 'message', role: 'assistant', content: answer, ts: ago(minutes - 4) },
]
const base = { root: SPEND_ROOT, node: 'normal' as const, suggestion: { runtimeKind: CODEX, model: 'gpt-6.1-terra' } }

export const SPEND_RUNS: readonly ExampleRun[] = [
  { ...base, runId: TENDER_RUN_ID, summary: 'Summarise the tender documents', launch: { runtimeKind: AB, model: 'claude-sonnet-5-5' },
    transcript: talk('Summarise the 14 tender documents in docs/tender, one page each.', 'I have read 9 of the 14 documents and written a page for each in `summaries/`. The five long ones are next.', 38) },
  { ...base, runId: PRICES_RUN_ID, summary: 'Check the price table', launch: { runtimeKind: 'deepseek_harness', model: 'deepseek-v4' },
    transcript: [...talk('Check every price in tables/prices.csv against the supplier’s PDF and list the differences.', 'I checked 1,140 of 1,320 prices and found 11 differences. Checking the rest now.', 96), { kind: 'message', role: 'assistant', content: 'All 1,320 prices are checked: 13 differences. The list is in `tables/differences.csv`.', ts: ago(52) }] },
  { ...base, runId: CONTRACTS_RUN_ID, summary: 'Compare the contract drafts', launch: { runtimeKind: AB, model: 'kimi-k3' },
    transcript: [...talk('Compare the three contract drafts in docs/contracts and list what changed between them.', 'Drafts 1 and 2 are compared: 23 changes, 4 of them in the payment terms. Draft 3 is next.', 71), { kind: 'message', role: 'assistant', content: 'Draft 3 is compared: 9 more changes. The full list is in `contracts/changes.md`.', ts: ago(52) }] },
  // Two runtimes, one after the other.
  { ...base, runId: SWITCHED_RUN_ID, summary: 'Collect the delivery dates', launch: { runtimeKind: CODEX, model: 'gpt-6.1-terra' },
    transcript: [...talk('Collect the delivery dates from all order confirmations in docs/orders.', 'I have the dates from 61 of 90 confirmations.', 120), { kind: 'message', role: 'assistant', content: 'All 90 dates are in `orders/delivery-dates.csv`. Four confirmations have no date; they are marked.', ts: ago(52) }] },
  // Gemini through a Google Cloud project: no labelled key, so its row names none.
  { ...base, runId: 'run-tk-photos', summary: 'Describe the product photos', launch: { runtimeKind: AB, model: 'gemini-3.8-flash' },
    transcript: [...talk('Write a short description for each product photo in photos/.', '118 of 240 photos have a description.', 190), { kind: 'message', role: 'assistant', content: 'All 240 photos have a description now. They are in `photos/descriptions.csv`.', ts: ago(52) }] },
  { ...base, runId: 'run-tk-newsletter', summary: 'Plan the autumn newsletter', launch: { runtimeKind: CLAUDE, model: 'claude-opus-5-2' },
    transcript: talk('Plan the autumn newsletter for suppliers: topics, order, and a first draft of the opening.', 'The plan has five topics. The draft of the opening is in `newsletter/opening.md`.', 150) },
  { ...base, runId: 'run-tk-calculator', summary: 'Move the price calculator to the new rates', launch: { runtimeKind: 'antigravity_cli', model: 'gemini-4-neon-medium' },
    transcript: talk('Move the price calculator to the 2027 rates and check it against last year’s offers.', 'The calculator uses the 2027 rates. 38 of 40 old offers give the expected result; two differ by a rounding step.', 210) },
  { ...base, runId: 'run-tk-sheets', summary: 'Translate the product sheets', launch: { runtimeKind: AB, model: 'claude-sonnet-5-5' },
    transcript: talk('Translate the product sheets in docs/sheets to German and French.', 'All 26 sheets are translated. The glossary I used is in `glossary.md`.', 300) },
  { ...base, runId: 'run-tk-archive', summary: 'Index the 2025 archive', launch: { runtimeKind: AB, model: 'gpt-6.1-mini' },
    transcript: talk('Index the 2025 archive by supplier and year.', 'The index has 412 entries. 7 files have no supplier name; they are listed at the end.', 1560) },
  // Older than the day keys and billing were recorded from.
  { ...base, runId: 'run-tk-folders', summary: 'Rename the supplier folders', launch: { runtimeKind: AB, model: 'claude-sonnet-5-5' },
    transcript: talk('Rename the supplier folders by country and name.', 'All 86 folders are renamed. The old and new names are in `folders/renamed.csv`.', 108_400) },
  { ...base, runId: 'run-tk-tags', summary: 'Tag the old invoices', launch: { runtimeKind: AB, model: 'qwen3.5-32b' },
    transcript: talk('Tag the invoices of 2024 by supplier.', '1,204 invoices have a tag. 11 could not be read; they are listed at the end.', 111_900) },
  { ...base, runId: 'run-tk-inbox', summary: 'Sort the support inbox', launch: { runtimeKind: AB, model: 'qwen3.5-32b' },
    transcript: talk('Sort the exported support inbox by topic.', 'I sorted 640 messages into 9 topics. The list is in `inbox/topics.csv`.', 2900) },
]
