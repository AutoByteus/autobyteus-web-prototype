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
  'turnFailure.card.aria': 'This turn failed',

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
  'turnFailure.refusal.continueFailed': 'Couldn’t continue. Nothing changed; try again.',

  // The picker (REQ-009, REQ-010)
  'turnFailure.picker.title': 'Switch model and continue',
  'turnFailure.picker.loading': 'Looking for models that can run now…',
  'turnFailure.picker.suggested': 'Suggested',
  'turnFailure.picker.blockedUntil': 'Blocked until {{time}}',
  'turnFailure.picker.blocked': 'Blocked',
  'turnFailure.picker.failedHere': 'Failed this turn',
  'turnFailure.picker.empty': 'No other model can run now; continue after the reset.',
  'turnFailure.picker.cancel': 'Cancel',
  'turnFailure.picker.submit': 'Switch and continue',
  'turnFailure.picker.submitting': 'Switching…',
  'turnFailure.picker.explain': 'Switches this run to the model you pick, then continues the failed turn.',
  'turnFailure.picker.groupAria': 'Models by runtime',

  // The continue notice row (REQ-005, REQ-006): the product's notice row; label and text
  'turnFailure.notice.label': 'Continued after an error',
  'turnFailure.notice.body': 'Your previous turn stopped with an error. Continue that task where you left off, and check what you already did before repeating an action that cannot be undone.',
  'turnFailure.notice.showRequest': 'Show the request',
  'turnFailure.notice.request': 'The request of that turn:',
} as const satisfies TranslationCatalog;

export default turnFailureMessages;
