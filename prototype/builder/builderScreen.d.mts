export interface BuilderScreen { size: [number, number]; paint: () => Uint8Array; click: (x: number, y: number) => void; redraw: () => void; onChange: (listener: () => void) => () => void }
export const createBuilderScreen: (pagesOf: () => { account: string; email: string | null }[], signIn: (account: string) => void) => BuilderScreen
