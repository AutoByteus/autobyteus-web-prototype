import type { TranslationCatalog } from '../../runtime/types';

/**
 * applications-page-774 (design): the Applications page holds what Settings → Applications did (that section is gone).
 * Texts kept from Settings → Applications keep their wording; new ones are marked (new).
 */
const applicationsPageMessages = {
  'applicationsPage.installYourOwn': 'Install from file or folder', // (new)
  'applicationsPage.installed': 'Installed', // (new)
  'applicationsPage.available': 'Available',
  'applicationsPage.loading': 'Loading…',
  'applicationsPage.thisNode': 'this node',
  'applicationsPage.ownerOnly': 'This AutoByteus does not control {{node}} yet.',
  'applicationsPage.ownerOnlyLink': 'Connect it in Nodes to install, update or remove applications.',
  'applicationsPage.nothingInstalled': 'No applications are installed yet.', // (new)
  'applicationsPage.allInstalled': 'All applications are installed.',
  'applicationsPage.listing.unreachable': 'Cannot reach the list of applications. Installed applications keep working.',
  'applicationsPage.listing.unverified': 'The list of applications could not be verified, so nothing can be installed or updated. Installed applications keep working.',
  'applicationsPage.listing.retry': 'Try again',
  'applicationsPage.listing.empty': 'No applications to offer yet.',
  'applicationsPage.card.by': 'by {{publisher}}',
  'applicationsPage.card.versionBy': '{{version}} · by {{publisher}}',
  'applicationsPage.card.fromFolder': 'From a folder', // (new)
  'applicationsPage.card.fromFile': 'From a file', // (new)
  'applicationsPage.card.install': 'Install',
  'applicationsPage.card.update': 'Update',
  'applicationsPage.card.updateTitle': 'Update to {{version}}',
  'applicationsPage.card.open': 'Open',
  'applicationsPage.card.needsNewer': 'Needs a newer AutoByteus',
  'applicationsPage.card.needsNewerTitle': 'Update AutoByteus to install {{name}}.',
  'applicationsPage.card.updateNeedsNewerText': 'Version {{version}} needs a newer AutoByteus.',
  'applicationsPage.card.notListed': 'No longer in the list. It stays installed until you remove it.',
  'applicationsPage.card.stillInstalled': 'Version {{version}} is still installed.',
  'applicationsPage.card.stillInstalledPlain': 'The installed version still works.',
  'applicationsPage.state.installing': 'Installing…',
  'applicationsPage.state.updating': 'Updating…',
  'applicationsPage.state.removing': 'Removing…',
  'applicationsPage.state.reloading': 'Reloading…', // (new)
  'applicationsPage.state.busy': 'Working…',
  'applicationsPage.mark.installed': 'Installed',
  'applicationsPage.mark.replaced': 'Replaced', // (new)
  'applicationsPage.mark.reloaded': 'Reloaded', // (new)
  'applicationsPage.menu.label': 'Actions for {{name}}', // (new)
  'applicationsPage.menu.info': 'Info',
  'applicationsPage.info.version': 'Version',
  'applicationsPage.info.newer': '{{version}} available',
  'applicationsPage.info.publisher': 'Publisher',
  'applicationsPage.menu.reload': 'Reload',
  'applicationsPage.menu.remove': 'Remove…',
  'applicationsPage.menu.together': '{{names}} come from one folder. These act on all of them.',
  'applicationsPage.dialog.cancel': 'Cancel',
  'applicationsPage.remove.title': 'Remove {{name}}?',
  'applicationsPage.remove.text': '{{name}} and its saved secrets leave this node. Its data is kept.',
  'applicationsPage.remove.folderText': 'Your folder is not changed.',
  'applicationsPage.remove.manyText': '{{names}} and their saved secrets leave this node. Their data is kept. Your folder is not changed.',
  'applicationsPage.remove.confirm': 'Remove',
  'applicationsPage.own.title': 'Install from file or folder',
  'applicationsPage.own.lead': 'For applications that are not in the list.',
  'applicationsPage.own.close': 'Close',
  'applicationsPage.file.title': 'From a file',
  'applicationsPage.file.choose': 'Choose a .tar.gz file…',
  'applicationsPage.file.warningTitle': 'Not checked by AutoByteus',
  'applicationsPage.file.warning': '{{fileName}} is not from the list. Install it only if you trust who sent it.',
  'applicationsPage.file.install': 'Install',
  'applicationsPage.file.replaceTitle': 'Replace {{name}}?',
  'applicationsPage.file.replaceText': '{{name}} is already installed from a file. Its data and settings are kept.',
  'applicationsPage.file.replace': 'Replace',
  'applicationsPage.folder.title': 'From a folder',
  'applicationsPage.folder.forDevelopers': 'For developers',
  'applicationsPage.folder.placeholder': '/path/to/application',
  'applicationsPage.folder.browse': 'Browse…',
  'applicationsPage.folder.install': 'Install',
  'applicationsPage.folder.tip': 'The folder is used where it is. After you rebuild it, choose Reload in the application\'s ⋯ menu.',
  'applicationsPage.working': 'Installing…',
  'applicationsPage.unavailable.needsUpdate': 'Made for older AutoByteus',
  'applicationsPage.unavailable.needsNewer': 'Made for newer AutoByteus',
  'applicationsPage.unavailable.invalid': 'Broken',
  'applicationsPage.unavailable.notOutYet': 'No new version yet',
  'applicationsPage.unavailable.cannotCheck': 'Can\'t check for new versions',
  'applicationsPage.unavailable.newerFile': 'Install a newer file',
  'applicationsPage.unavailable.newerFolder': 'Rebuild for this AutoByteus',
  'applicationsPage.unavailable.updateAutoByteus': 'Update AutoByteus',
  'applicationsPage.unavailable.updateAutoByteusTo': 'Update AutoByteus to {{available}}',
  'applicationsPage.unavailable.ownerCanUpdate': 'Owner can fix this',
  'applicationsPage.unavailable.fileAgain': 'Reinstall its file',
  'applicationsPage.unavailable.fixFolder': 'Fix its folder',
  'applicationsPage.unavailable.noLongerListed': 'No longer listed',
  'applicationsPage.unavailable.reinstall': 'Reinstall',
  'applicationsPage.unavailable.reinstalling': 'Reinstalling…',
  'applicationsPage.unavailable.details': 'Details',
  'applicationsPage.unavailable.phone.available': '{{version}} available',
  'applicationsPage.unavailable.phone.updateOnComputer': 'Update on your computer',
  'applicationsPage.unavailable.phone.check': 'Check on your computer',
  'applicationsPage.unavailable.phone.reinstall': 'Reinstall on your computer',
  'applicationsPage.unavailable.phone.updateAutoByteus': 'Update AutoByteus on your computer',
} satisfies TranslationCatalog;

export default applicationsPageMessages;
