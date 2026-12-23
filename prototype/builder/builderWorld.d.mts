export interface BuilderTarget { kind: 'agent' | 'team'; id: string; name: string; description?: string; members?: string[] }
export type WorkState = 'working' | 'waitsForComputer' | 'needsAnswer' | 'done' | 'stopped'
export type Verdict = 'good' | 'mixed' | 'poor' | 'better' | 'same' | 'worse' | 'unclear'
export interface TestRun { index: number; request: string; output: string; before?: string; file?: string; state: 'done' | 'running' | 'next' | 'notRun' }
export interface CreatedCard { type: 'created' }
export interface TestCard {
  type: 'test'; compare: boolean; names: { before: string; now: string } | null
  state: 'waiting' | 'running' | 'done' | 'stopped'; done: number; total: number
  verdict: Verdict; why: string; untested: string[]; models: { member: string | null; model: string }[]; runs: TestRun[]
}
export interface WorkLine { id: string; from: 'user' | 'builder'; at: number; text?: string; choices: string[]; /** The choices are equal answers: none is the main button. */ even?: boolean; card: CreatedCard | TestCard | null }
export interface Work { id: string; subject: BuilderTarget | null; builder: BuilderTarget; newKind: 'agent' | 'team'; createdAt: number; updatedAt: number; state: WorkState; log: WorkLine[] }
export const AGENT_BUILDER: BuilderTarget
export const listWorks: (now?: number) => Work[]
export const startWithWords: (text: string, targets: BuilderTarget[], builder?: BuilderTarget) => string
export const startWithTarget: (target: BuilderTarget, builder?: BuilderTarget) => string
export const answer: (id: string, text: string) => void
export const stopWork: (id: string) => void
export const deleteWork: (id: string) => void
export const createdSubjects: () => BuilderTarget[]
