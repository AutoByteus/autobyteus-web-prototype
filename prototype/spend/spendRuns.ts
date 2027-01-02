// token-area-687 (design): the example runs of the token area, listed under the folder "supplier-review". Each run shows one case of the
// Token tab (its usage: prototype/spend/usageWorld.ts); some of them stopped at a budget or a provider's limit. The failed-turn example
// (prototype/turn-failure) draws and continues them like its own runs. Everything is invented.
import type { OrganizationSpend } from '~/types/usageFigures'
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
const base = { root: SPEND_ROOT, node: 'spend' as const, suggestion: { runtimeKind: CODEX, model: 'gpt-6.1-terra' } }

/** The stop of two of the runs: this month's budget of DeepSeek "Company" (spendWorld.ts). */
const STOPPED: OrganizationSpend = { month: new Date().toISOString().slice(0, 7), spentUsd: 96, budget: { budgetUsd: 100, stopWhenLeftUsd: 4, leftUsd: 4, state: 'reached' } }

export const SPEND_RUNS: readonly ExampleRun[] = [
  { ...base, runId: TENDER_RUN_ID, summary: 'Summarise the tender documents', launch: { runtimeKind: AB, model: 'claude-sonnet-5-5' },
    transcript: talk('Summarise the 14 tender documents in docs/tender, one page each.', 'I have read 9 of the 14 documents and written a page for each in `summaries/`. The five long ones are next.', 38) },
  { ...base, runId: PRICES_RUN_ID, summary: 'Check the price table', launch: { runtimeKind: 'deepseek_harness', model: 'deepseek-v4' },
    transcript: [
      ...talk('Check every price in tables/prices.csv against the supplier’s PDF and list the differences.', 'I checked 1,140 of 1,320 prices and found 11 differences. Checking the rest now.', 96),
      { kind: 'failure', turnId: 'turn-tk-prices-1', code: 'PROVIDER_KEY_PROBLEM', message: '', errorKind: 'usage_limit', runtimeKind: 'deepseek_harness', model: 'deepseek-v4', ts: ago(52),
        keyProblem: { problem: 'BUDGET_REACHED', keyring: 'provider.deepseek.api-key', label: 'Company', vault: null, spend: STOPPED } },
    ] },
  { ...base, runId: CONTRACTS_RUN_ID, summary: 'Compare the contract drafts', launch: { runtimeKind: AB, model: 'kimi-k3' },
    transcript: [
      ...talk('Compare the three contract drafts in docs/contracts and list what changed between them.', 'Drafts 1 and 2 are compared: 23 changes, 4 of them in the payment terms. Draft 3 is next.', 71),
      { kind: 'failure', turnId: 'turn-tk-contracts-1', code: 'PROVIDER_KEY_PROBLEM', message: '', errorKind: 'usage_limit', runtimeKind: AB, model: 'kimi-k3', ts: ago(64),
        keyProblem: { problem: 'PROVIDER_LIMIT_REACHED', keyring: 'provider.kimi.api-key', label: 'Default', vault: null } },
    ] },
  // Model Routing on automatic: the run went on with another model by itself.
  { ...base, runId: SWITCHED_RUN_ID, summary: 'Collect the delivery dates', launch: { runtimeKind: CODEX, model: 'gpt-6.1-terra' },
    transcript: [
      ...talk('Collect the delivery dates from all order confirmations in docs/orders.', 'I have the dates from 61 of 90 confirmations.', 120),
      { kind: 'failure', turnId: 'turn-tk-switched-1', code: 'PROVIDER_KEY_PROBLEM', message: '', errorKind: 'usage_limit', runtimeKind: AB, model: 'deepseek-v4', ts: ago(113),
        keyProblem: { problem: 'BUDGET_REACHED', keyring: 'provider.deepseek.api-key', label: 'Company', vault: null, spend: STOPPED } },
      { kind: 'notice', senderId: 'system.usage_limit', ts: ago(112), content: 'Your DeepSeek budget stopped the agent \u2014 switched to Codex (gpt-6.1-terra). Chosen by the Model Router: Codex has 41% of its weekly limit left.\n\nContinue the task where it was left off.',
        details: { kind: 'runtime_switch', from: { runtimeKind: AB, llmModelIdentifier: 'deepseek-v4' }, to: { runtimeKind: CODEX, llmModelIdentifier: 'gpt-6.1-terra', llmConfig: {} }, resetAt: null, chosenBy: 'model_router', reason: 'Codex has 41% of its weekly limit left.', limit: { source: 'your_budget', provider: 'DeepSeek', label: 'Company' } } },
      { kind: 'message', role: 'assistant', content: 'All 90 dates are in `orders/delivery-dates.csv`. Four confirmations have no date; they are marked.', ts: ago(104) },
    ] },
  // Gemini through a Google Cloud project: no labelled key, so the card names the provider only.
  { ...base, runId: 'run-tk-photos', summary: 'Describe the product photos', launch: { runtimeKind: AB, model: 'gemini-3.8-flash' },
    transcript: [
      ...talk('Write a short description for each product photo in photos/.', '118 of 240 photos have a description.', 190),
      { kind: 'failure', turnId: 'turn-tk-photos-1', code: 'PROVIDER_LIMIT', message: '', errorKind: 'usage_limit', runtimeKind: AB, model: 'gemini-3.8-flash', ts: ago(181), limitProvider: 'Gemini' },
    ] },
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
