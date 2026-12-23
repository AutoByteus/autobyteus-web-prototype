export interface BuilderTarget { kind: 'agent' | 'team'; id: string; name: string; description?: string; members?: string[] }
export type WorkState = 'working' | 'waitsForComputer' | 'needsAnswer' | 'done' | 'stopped'
export type Verdict = 'good' | 'mixed' | 'poor' | 'better' | 'same' | 'worse' | 'unclear'
export interface TestRun { index: number; request: string; output: string; before?: string; file?: string; state: 'done' | 'running' | 'next' | 'notRun' }
export interface CreatedCard { type: 'created' }
export interface TestCard {
  type: 'test'; compare: boolean; names: { before: string; now: string } | null
  state: 'waiting' | 'running' | 'done' | 'stopped' | 'failed'; done: number; total: number
  /** Why it could not run. */
  failure: { kind: 'keyRefused'; provider: string } | { kind: 'noSpace' } | null
  /** While it runs: what the agent does in each computer (old, new). While it waits: whose evaluation is before it. */
  activity: { steps: string[]; done: boolean }[]; waitsFor: { id: string; name: string } | null
  verdict: Verdict; why: string; untested: string[]; models: { member: string | null; model: string }[]; runs: TestRun[]
}
export type EngineState = 'ready' | 'missing' | 'off' | 'busy' | 'notHere'
/** One of its own tool calls, shown like any other work of an agent. */
export interface ToolCard { type: 'tool'; number: number; name: string; computerId: string; status: 'executing' | 'success' | 'interrupted' }
/** The builder needs something only the user can do. Placeholder: the form comes from autobyteus-54. */
export interface RequestCard { type: 'request'; kind: 'signIn' | 'engine'; action: string; description: string }
/** This node can never run computers. */
export interface NeverCard { type: 'never' }
/** One of the two kept computers: 1 runs the old version, 2 the new one. `work`: whose evaluation runs in it. */
export interface ComputerAccount { name: string; email: string | null; expired: boolean; /** His API key is used instead. */ byKey: boolean }
export interface BuilderComputer { number: number; id: string; name: string; accounts: ComputerAccount[]; work: { id: string; name: string } | null }
export interface ComputersNow { there: boolean; signedIn: boolean; computers: BuilderComputer[] }
export interface WorkLine { id: string; from: 'user' | 'builder'; at: number; text?: string; choices: string[]; /** The choices are equal answers: none is the main button. */ even?: boolean; card: CreatedCard | TestCard | ToolCard | RequestCard | NeverCard | null }
export interface Work { id: string; subject: BuilderTarget | null; newKind: 'agent' | 'team' | 'computers'; createdAt: number; updatedAt: number; state: WorkState; log: WorkLine[] }
export const AGENT_BUILDER: BuilderTarget
export const listWorks: (now?: number) => Work[]
export const startWithWords: (text: string, targets: BuilderTarget[]) => string
export const startWithTarget: (target: BuilderTarget) => string
export const answer: (id: string, text: string, targets?: BuilderTarget[]) => void
export const stopWork: (id: string) => void
export const deleteWork: (id: string) => void
export const createdSubjects: () => BuilderTarget[]
export const setNode: (next: { engine?: EngineState; keys?: string[]; download?: { gb: number; minutes: number } | null }) => void
export const signInComputer: (number: number, account: string, email: string) => void
export const signInPagesIn: (number: number) => { account: string; email: string | null }[]
export const setLanguage: (language: 'en' | 'zh') => void
export const computersNow: (now?: number) => ComputersNow
