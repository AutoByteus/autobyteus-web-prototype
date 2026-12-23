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
  activity: { steps: string[]; done: boolean }[]; waitsFor: { id: string; name: string } | null; setUp: SetUp | null
  verdict: Verdict; why: string; untested: string[]; models: { member: string | null; model: string }[]; runs: TestRun[]
}
export type EngineState = 'ready' | 'missing' | 'off' | 'busy' | 'notHere'
/** One of the two kept computers: 1 runs the old version, 2 the new one. */
export interface ComputerAccount { name: string; email: string | null; expired: boolean; /** His API key is used instead. */ byKey: boolean }
export interface BuilderComputer { number: number; state: 'none' | 'creating' | 'there'; accounts: ComputerAccount[] }
export interface SignIn { number: number; account: string }
/** The steps before an evaluation, live. `shows`: the first time all of them, later only what is missing again. */
export interface SetUp { shows: { engine: boolean; create: boolean; signIn: SignIn[]; /** A sign-in ended. */ again: boolean }; engine: EngineState; /** The accounts the agent's models need. */ accounts: string[]; useKey: boolean; hasKey: boolean; computers: BuilderComputer[] }
/** In a conversation; `settled` once the evaluation went on. */
export interface NeedCard extends SetUp { type: 'need'; settled: boolean }
/** Their fixed place on the page. `work`: whose evaluation runs in it. */
export interface ComputersNow extends SetUp { ready: boolean; computers: (BuilderComputer & { work: { id: string; name: string } | null })[] }
export interface WorkLine { id: string; from: 'user' | 'builder'; at: number; text?: string; choices: string[]; /** The choices are equal answers: none is the main button. */ even?: boolean; card: CreatedCard | TestCard | NeedCard | null }
export interface Work { id: string; subject: BuilderTarget | null; newKind: 'agent' | 'team'; createdAt: number; updatedAt: number; state: WorkState; /** The two computers are being made: nothing to stop. */ settingUp: boolean; log: WorkLine[] }
export const AGENT_BUILDER: BuilderTarget
export const listWorks: (now?: number) => Work[]
export const startWithWords: (text: string, targets: BuilderTarget[]) => string
export const startWithTarget: (target: BuilderTarget) => string
export const answer: (id: string, text: string) => void
export const stopWork: (id: string) => void
export const deleteWork: (id: string) => void
export const createdSubjects: () => BuilderTarget[]
export const setNode: (next: { engine?: EngineState; keys?: string[] }) => void
export const createComputers: () => void
export const signInComputer: (number: number, account: string, email: string) => void
export const takeKey: (accounts: string[]) => void
export const setLanguage: (language: 'en' | 'zh') => void
export const computersNow: (now?: number) => ComputersNow
