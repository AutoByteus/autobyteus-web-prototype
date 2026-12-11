import type { TranslationCatalog } from '../../runtime/types';

/**
 * applications-page-774 (design): the Applications page holds what Settings → Applications did (that section is gone).
 * Texts kept from Settings → Applications keep their wording; new ones are marked (new).
 */
const applicationsPageMessages = {
  'applicationsPage.installYourOwn': 'Install from file or folder', // (new)
  'applicationsPage.installed': 'Installed', // (new)
  'applicationsPage.available': 'Available to install', // (new)
  'applicationsPage.loading': 'Loading…',
  'applicationsPage.thisNode': 'this node',
  'applicationsPage.ownerOnly': 'This AutoByteus does not control {{node}} yet.',
  'applicationsPage.ownerOnlyLink': 'Connect this node in Nodes to install, update or remove its applications.', // (changed: "manage" said what)
  'applicationsPage.nothingInstalled': 'No applications are installed yet.', // (new)
  'applicationsPage.allInstalled': 'Every application AutoByteus offers is installed.', // (new)
  'applicationsPage.listing.unreachable': 'The list of applications cannot be reached. Installed applications keep working. Install and Update from the list return when the connection does.',
  'applicationsPage.listing.unverified': 'The list of applications could not be verified, so nothing can be installed or updated from it. Installed applications keep working.',
  'applicationsPage.listing.retry': 'Try again',
  'applicationsPage.listing.empty': 'AutoByteus has no applications to offer yet.',
  'applicationsPage.card.by': 'by {{publisher}}',
  'applicationsPage.card.fromFolder': 'From a folder', // (new)
  'applicationsPage.card.fromFile': 'From a file', // (new)
  'applicationsPage.card.install': 'Install',
  'applicationsPage.card.update': 'Update to {{version}}',
  'applicationsPage.card.open': 'Open',
  'applicationsPage.card.needsNewer': 'Needs a newer AutoByteus',
  'applicationsPage.card.needsNewerTitle': '{{name}} needs a newer AutoByteus than this one. Update AutoByteus to install it.',
  'applicationsPage.card.updateNeedsNewerText': 'Version {{version}} needs a newer AutoByteus than this one. The installed version keeps working.',
  'applicationsPage.card.notListed': 'No longer in the list of applications. It stays installed until you remove it.',
  'applicationsPage.card.stillInstalled': 'Version {{version}} is still installed and works as before.',
  'applicationsPage.card.stillInstalledPlain': 'The installed version still works as before.', // (new: a file or folder install)
  'applicationsPage.state.installing': 'Installing…',
  'applicationsPage.state.updating': 'Updating…',
  'applicationsPage.state.removing': 'Removing…',
  'applicationsPage.state.reloading': 'Reloading…', // (new)
  'applicationsPage.state.busy': 'Working…',
  'applicationsPage.mark.installed': 'Installed',
  'applicationsPage.mark.replaced': 'Replaced', // (new)
  'applicationsPage.mark.reloaded': 'Reloaded', // (new)
  'applicationsPage.menu.label': 'Actions for {{name}}', // (new)
  'applicationsPage.menu.reload': 'Reload',
  'applicationsPage.menu.remove': 'Remove…',
  'applicationsPage.menu.together': '{{names}} come from one folder. Reload and Remove act on all of them.', // (new)
  'applicationsPage.dialog.cancel': 'Cancel',
  'applicationsPage.remove.title': 'Remove {{name}}?',
  'applicationsPage.remove.text': '{{name}} leaves this node, and the secrets you saved for it are removed. Its data is kept.',
  'applicationsPage.remove.folderText': 'Your folder is not changed.',
  'applicationsPage.remove.manyText': '{{names}} leave this node, and the secrets you saved for them are removed. Their data is kept. Your folder is not changed.', // (new)
  'applicationsPage.remove.confirm': 'Remove',
  'applicationsPage.own.title': 'Install from file or folder', // (new)
  'applicationsPage.own.lead': 'For an application that is not in the list: one someone sent you, or one you are building.',
  'applicationsPage.own.close': 'Close',
  'applicationsPage.file.title': 'From a file',
  'applicationsPage.file.text': 'A released application file (.tar.gz) that someone sent you.',
  'applicationsPage.file.choose': 'Choose a file…',
  'applicationsPage.file.warningTitle': 'AutoByteus has not checked this application',
  'applicationsPage.file.warning': '{{fileName}} is not from the list of applications. An application runs on this node and can use its data. Install it only if you trust the person who sent it.',
  'applicationsPage.file.install': 'Install',
  'applicationsPage.file.replaceTitle': 'Replace {{name}}?',
  'applicationsPage.file.replaceText': '{{name}} is already installed from a file. This file replaces it. Its data and configuration are kept.',
  'applicationsPage.file.replace': 'Replace',
  'applicationsPage.folder.title': 'From a folder',
  'applicationsPage.folder.text': 'For developers: a built application folder on this node. The folder is used where it is; Reload in the application\'s ⋯ menu reads it again.', // (changed: where Reload is)
  'applicationsPage.folder.label': 'Folder on this node',
  'applicationsPage.folder.placeholder': '/absolute/path/to/application-package',
  'applicationsPage.folder.browse': 'Browse…',
  'applicationsPage.folder.install': 'Install',
  'applicationsPage.working': 'Installing…',
} satisfies TranslationCatalog;

export default applicationsPageMessages;
