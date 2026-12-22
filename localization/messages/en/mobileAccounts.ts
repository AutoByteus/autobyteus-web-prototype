import type { TranslationCatalog } from '../../runtime/types';

// phone-account-switch-902 (design): the phone's Accounts screen. Its other texts are the desktop page's (settings.agentRuntimes.*).
const messages = {
  "mobile.accounts.title": "Accounts",
  "mobile.accounts.runtimes": "Codex, Claude, Antigravity, Grok",
  "mobile.accounts.switchQuestion": "Switch {{name}} to {{who}}?",
  "mobile.accounts.effect": "Every {{name}} agent on {{node}} will use this account.",
  "mobile.accounts.running.none": "None is running now.",
  "mobile.accounts.running.one": "1 is running now. If it is at work, it stops and goes on with your next message.",
  "mobile.accounts.running.other": "{{count}} are running now. Those at work stop and go on with your next message.",
  "mobile.accounts.switching": "Switching…",
  "mobile.accounts.note.checking": "The connection was lost. Checking which account is in use…",
  "mobile.accounts.note.ifWorking": "If an agent was at work, send it a message to continue.",
  "mobile.accounts.note.answerLost": "The connection was lost. Agents use {{active}} now.",
  "mobile.accounts.note.ended": "{{who}} was signed out. Sign in on your computer to use it.",
  "mobile.accounts.note.busy": "{{name}} is busy with another account change. Try again in a moment.",
  "mobile.accounts.onComputer": "Sign in and add accounts in AutoByteus on your computer.",
  "mobile.accounts.cantReach": "Can’t reach {{node}}.",
  "mobile.accounts.accessOff": "{{node}} is reachable, but Phone access is off.",
  "mobile.accounts.notKnown": "It isn’t known yet whether {{name}} switched to {{who}}. You’ll see it here when {{node}} answers.",
  "mobile.accounts.retry": "Retry",
  "mobile.accounts.loading": "Loading accounts",
  "mobile.accounts.back": "Back",
} satisfies TranslationCatalog;

export default messages;
