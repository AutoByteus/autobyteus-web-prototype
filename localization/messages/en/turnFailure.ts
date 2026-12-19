import type { TranslationCatalog } from '../../runtime/types';

// turn-failure-error-and-continue: the failed-turn card, Continue, and Switch model.
// The English strings are normative UI copy (tickets/…/turn-failure-error-and-continue/ui-ux-spec.md).
const turnFailureMessages = {
  // The card (REQ-003)
  'turnFailure.title.usageLimit': '{{runtime}} usage limit reached',
  'turnFailure.title.other': 'An Error Occurred',
  'turnFailure.resets': 'Resets at {{time}}',
  'turnFailure.guidance.usageLimit': 'Switch the model, or continue after the reset.',
  'turnFailure.guidance.usageLimitLater': 'Switch the model, or continue later.',
  'turnFailure.guidance.other': 'Continue to try again, or switch the model.',
  'turnFailure.showMessage': 'Show the runtime’s message',
  'turnFailure.key.title.NO_KEY_IN_USE': 'No {{provider}} key in use',
  'turnFailure.key.title.VAULT_NOT_REACHABLE': '{{node}} can’t be reached',
  'turnFailure.key.title.ACCESS_KEY_REFUSED': '{{node}} refused this node’s access key',
  'turnFailure.key.title.NETWORK_REFUSED': '{{node}} refused this node’s network',
  'turnFailure.key.title.SHARING_OFF': 'Sharing is off on {{node}}',
  'turnFailure.key.title.NOT_IN_RANGE': 'This node’s access key does not include {{provider}}',
  'turnFailure.key.title.KEY_REMOVED': 'The {{provider}} key “{{label}}” was removed',
  'turnFailure.key.title.KEY_REMOVED_UNNAMED': 'The {{provider}} key this node used was removed',
  'turnFailure.key.title.KEY_REJECTED_BY_PROVIDER': '{{provider}} refused the key “{{label}}”',
  'turnFailure.key.title.KEY_REJECTED_BY_PROVIDER_UNNAMED': '{{provider}} refused the key',
  'turnFailure.key.key': '{{provider}} key “{{label}}”',
  'turnFailure.key.provider': '{{provider}} key',
  'turnFailure.key.vault': 'Key Vault: {{name}} ({{address}})',
  'turnFailure.key.ownVault': 'Key Vault: this node',
  'turnFailure.key.openVault': 'Open Key Vault',
  'turnFailure.key.guidance.NO_KEY_IN_USE': 'Use a key in Settings → Key Vault, then continue.',
  'turnFailure.key.guidance.VAULT_NOT_REACHABLE': 'Check that AutoByteus is running on {{node}}, then continue.',
  'turnFailure.key.guidance.ACCESS_KEY_REFUSED': 'Check the access key, and that AutoByteus is up to date on {{node}}, then continue.',
  'turnFailure.key.guidance.NETWORK_REFUSED': 'Enter an address of {{node}} in your private network, such as Tailscale, in Settings → Key Vault → Sharing, then continue.',
  'turnFailure.key.guidance.SHARING_OFF': 'Turn on sharing there, then continue.',
  'turnFailure.key.guidance.NOT_IN_RANGE': 'Create an access key on {{node}} that includes {{provider}} and enter it in Settings → Key Vault → Sharing, then continue.',
  'turnFailure.key.guidance.KEY_REMOVED': 'Use another key in Settings → Key Vault, then continue.',
  'turnFailure.key.guidance.KEY_REJECTED_BY_PROVIDER': 'Use another key or add a new one in Settings → Key Vault, then continue.',

  // Buttons (REQ-005, REQ-009)
  'turnFailure.continue': 'Continue',
  'turnFailure.continueAria': 'Continue the failed turn',
  'turnFailure.continuing': 'Continuing…',
  'turnFailure.switchModel': 'Switch model',
  'turnFailure.switchModelAria': 'Switch model and continue',

  // Refusals, shown on the card (REQ-007, REQ-009)
  'turnFailure.refusal.alreadyContinued': 'Already continued.',
  'turnFailure.refusal.notContinuable': 'This turn can no longer be continued.',
  'turnFailure.refusal.alreadySwitched': 'The run was switched to another model in the meantime. Nothing changed.',
  'turnFailure.refusal.switchRefused': 'Couldn’t switch: {{reason}} Nothing changed.',
  'turnFailure.refusal.switchedNotContinued': 'The run was switched, but it could not be continued. Use Continue.',
  'turnFailure.refusal.continueFailed': 'Couldn’t continue. Nothing changed; try again.',

  // The picker (REQ-009, REQ-010)
  'turnFailure.picker.title': 'Switch model and continue',
  'turnFailure.picker.loading': 'Looking for models that can run now…',
  'turnFailure.picker.suggested': 'Suggested',
  'turnFailure.picker.empty': 'No other model can run now; continue after the reset.',
  'turnFailure.picker.cancel': 'Cancel',
  'turnFailure.picker.submit': 'Switch and continue',
  'turnFailure.picker.submitting': 'Switching…',
  'turnFailure.picker.groupAria': 'Models by runtime',

  // The continue notice row (REQ-005, REQ-006): the product's notice row; label and text
  // model-routing-telemetry-314 (SR-009): the router's progress on the card, one short line.
  'turnFailure.router.asking': 'Router is choosing a model…',
  'turnFailure.router.suggests': 'Router suggests',
  'turnFailure.router.failed': 'Router failed: {{reason}}',
  'turnFailure.notice.showFullMessage': 'Show the full message',
  'turnFailure.notice.label': 'Continued after an error',
} as const satisfies TranslationCatalog;

export default turnFailureMessages;
