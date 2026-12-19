import type { TranslationCatalog } from '../../runtime/types';

// windows-first-run-792 (design): the Windows app's later openings (the first start is windowsFirstStart.* in
// sharedFolders.ts), and what the Your AutoByteus row adds on Windows (version, disk, restart, how to remove it).
// Sizes, versions and times in these texts are filled in by the app; the values in the reference are illustrative.
const windowsSetupMessages = {
  'windowsSetup.copied': "Copied",
  'windowsSetup.starting': "Starting AutoByteus…",
  'windowsSetup.restarting': "Restarting AutoByteus…",
  'windowsSetup.updating': "Updating AutoByteus to {{version}}…",
  'windowsSetup.notAnswering.title': "AutoByteus isn’t responding",
  'windowsSetup.notAnswering.body': "Restarting it usually helps. Your work is kept.",
  'windowsSetup.notAnswering.restart': "Restart AutoByteus",
  'windowsSetup.notAnswering.showDetails': "Show details",
  'windowsSetup.notAnswering.hideDetails': "Hide details",
  'windowsSetup.notAnswering.copyDetails': "Copy details",
  'windowsSetup.updateFailed.title': "The update didn’t finish",
  'windowsSetup.updateFailed.body': "The update to {{version}} didn’t finish. Continue opens version {{current}}; your work is kept.",
  'windowsSetup.updateFailed.continue': "Continue",
  'windowsFolderPick.title': "Share this folder first",
  'windowsFolderPick.body': "AutoByteus can use a Windows folder only after you share it. Add it in Settings → Extensions → Computer Engine → Shared folders.",
  'windowsFolderPick.openList': "Open Shared folders",
  'windowsFolderPick.again': "Choose another folder",
  'computers.yourAutoByteus': "Your AutoByteus",
  'computers.ownDetail': "Version {{version}} · {{gb}} GB on {{drive}}:",
  'computers.ownRestart': "Restart",
  'computers.ownRestartDialog.title': "Restart Your AutoByteus?",
  'computers.ownRestartDialog.body': "This window reconnects by itself. Your other computers keep running.",
  'computers.ownRestartDialog.time': "It takes about 15 seconds.",
  'computers.ownRemoveNote': "To remove AutoByteus, uninstall it in Windows Settings → Apps. You choose there whether your data is kept.",
  'settings.agentRuntimes.signIn.waitingYourAutoByteus': "Finish signing in to {{name}} in Your AutoByteus’s browser. Its screen is in Computers.",
  'settings.agentRuntimes.signIn.openScreen': "Open its screen",
} satisfies TranslationCatalog;

export default windowsSetupMessages;
