import type { TranslationCatalog } from '../../runtime/types';

// windows-sr014-792 (design, DS-B12, DEC-019, DEC-020): Phone access and the local network on Windows. Your AutoByteus
// runs in WSL; in WSL's default NAT networking no other device can reach it, so the user turns on mirrored networking
// and allows AutoByteus in WSL's firewall (the user runs the steps; AutoByteus shows them).
const windowsNetworkSetupMessages = {
  'windowsNetwork.title': 'Let other devices reach {{name}}',
  'windowsNetwork.lead': 'For now, Windows lets only this PC reach it. Do these steps once; they work for every AutoByteus on this PC.',
  'windowsNetwork.leadDocker': "AutoByteus can't see this PC's networks yet, so it can't list the ways to reach {{name}}. Do these steps once; they work for every AutoByteus on this PC.",
  'windowsNetwork.step1': 'Add these two lines to %USERPROFILE%\\.wslconfig:',
  'windowsNetwork.step1Warning': 'This changes networking for all of WSL on this PC, including Docker Desktop and your own Linux. Microsoft recommends it; you can undo it by removing the lines.',
  'windowsNetwork.step2': 'Allow AutoByteus in WSL’s firewall: run this once in PowerShell as administrator:',
  'windowsNetwork.restart': 'Restart WSL and AutoByteus',
  'windowsNetwork.restarting': 'Restarting…',
  'windowsNetwork.saved': 'Saved. WSL needs a restart to use it.',
  'windowsNetwork.notTurnedOn': 'Windows did not turn on mirrored networking on this PC.',
  'windowsNetwork.copy': 'Copy',
  'windowsNetwork.copied': 'Copied',
  'windowsNetwork.confirm.title': 'Restart WSL and AutoByteus?',
  'windowsNetwork.confirm.body': 'Your other WSL Linux programs and Docker Desktop will stop once.',
  'windowsNetwork.confirm.cancel': 'Cancel',
  'windowsNetwork.confirm.restart': 'Restart',
  'windowsNetwork.nodes.notYet': 'Other devices on your Wi-Fi can’t reach Your AutoByteus yet.',
  'windowsNetwork.nodes.setUp': 'Set it up',
  'windowsNetwork.firewallHelp': 'Phone can’t connect? Check the firewall step:',
  'windowsSetup.restartingWsl': 'Restarting WSL and AutoByteus…',
} satisfies TranslationCatalog;

export default windowsNetworkSetupMessages;
