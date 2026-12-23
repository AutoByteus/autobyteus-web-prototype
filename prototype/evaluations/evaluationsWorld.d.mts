export type EvaluationState = 'running' | 'waiting' | 'done' | 'stopped' | 'failed'
export type EvaluationVerdict = 'good' | 'mixed' | 'poor' | 'unclear' | 'better' | 'same' | 'worse'
export type EvaluationMark = 'met' | 'partly' | 'notMet'
export type EvaluationTarget = { kind: 'agent' | 'team'; id: string; name: string }
export type EvaluationRun = { index: number; request: string; output: string; before?: string; file?: string; state: 'done' | 'running' | 'waiting' | 'next' | 'notRun' }
export type EvaluationCheck = { text: string; run: number; evidence: string; result?: EvaluationMark; before?: EvaluationMark; now?: EvaluationMark }
export type Evaluation = {
  id: string; subject: EvaluationTarget; question: string; startedAt: number; state: EvaluationState; step: 'preparing' | 'testing' | 'judging' | null
  copy: 'changed' | 'unchanged' | 'unreadable' | null; subjectDeleted: boolean; comparedWith: { id: string | null; at: number } | null; /** Two versions the user named himself. */ versions: { before: string; now: string } | null; models: { member: string | null; model: string }[]
  ask: string | null; failure: string | null; evaluator: EvaluationTarget; runs: EvaluationRun[]; done: number; total: number | null
  result: { verdict: EvaluationVerdict; why: string; checks: EvaluationCheck[]; untested: string[] } | null
}
export const EVALUATIONS_SEED_KEY: string
export const READY_MADE_EVALUATOR: EvaluationTarget
export function missingToolsOf(subject: { id: string }): ('browser' | 'images' | 'video')[]
export function listEvaluations(now?: number): Evaluation[]
export function startEvaluation(input: { subject: EvaluationTarget; question: string; evaluator: EvaluationTarget; compareWithId: string | null }): string
export function stopEvaluation(id: string): void
export function deleteEvaluation(id: string): void
export function answerEvaluation(runId: string): boolean
export function evaluatorRunIdOf(item: { id: string }): string
export function isEvaluatorRun(runId: unknown): boolean
export function evaluatorRuns(): any[]
