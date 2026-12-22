/**
 * phone-account-switch-902 (design): does the simulated node answer the phone now? It doesn't while the phone itself has no
 * connection (airplane mode is the real way to try a switch whose answer is lost), while a scripted outage lasts, or in the
 * scenarios where the node is away or Phone Access is off.
 */
let outageUntil = 0
const scenario = (): string => { try { return localStorage.getItem('autobyteus.prototype.scenario') || '' } catch { return '' } }

export const loseConnectionFor = (ms: number): void => { outageUntil = Date.now() + ms }
export const phoneAccessOff = (): boolean => scenario() === 'mobile_phone_access_off'
export const nodeAnswers = (): boolean => (typeof navigator === 'undefined' || navigator.onLine !== false)
  && Date.now() >= outageUntil && scenario() !== 'mobile_runs_node_offline'
