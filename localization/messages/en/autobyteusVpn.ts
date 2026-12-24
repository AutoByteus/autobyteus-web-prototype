import type { TranslationCatalog } from '../../runtime/types';

// autobyteus-vpn-945 (design): our own VPN on the Nodes page and in Phone Setup (autobyteus-945). Its product name comes from the extension.
const autobyteusVpnMessages = {
  'nodes.abVpn.foundLead': "AutoByteus nodes on your VPN that are in neither list above. Control one with its access code, or pair with it.",
  'nodes.abVpn.looking': "Looking for nodes on your VPN…",
  'nodes.abVpn.empty': "No other nodes on your VPN.",
  'nodes.abVpn.findableHelp': "Your other nodes on this VPN see this node and can ask to pair. Only devices you added are on it.",
  'nodes.providerSwitch.leadSetup': "{{node}} will stop using {{from}}. Then start or join the VPN in the settings of {{to}}.",
  'nodes.providerSwitch.farAway': "This window reaches {{node}} through {{from}}, so it would be cut off before you can set up {{to}}. Switch on {{node}} itself.",
  'nodes.providerSwitch.ends': "The VPN ends for every device: {{names}}.",
  'phoneVpn.step1': "Install the WireGuard app on the phone. In it, tap + and scan this code.",
  'phoneVpn.step2': "Turn on the switch in WireGuard. Another VPN on the phone turns off.",
  'phoneVpn.step3': "Open AutoByteus on the phone. It connects by itself.",
  'phoneVpn.notReady': "This node is not on the VPN yet.",
  'phoneVpn.open': "Open {{name}}",
  'phoneVpn.waiting': "Waiting for the phone…",
  'phoneVpn.waitingApp': "The phone is on your VPN. Waiting for AutoByteus…",
  'phoneVpn.asksForCode': "AutoByteus asks for a code?",
  'phoneVpn.onItAlready': "The phone is on the VPN already",
  'phoneVpn.qrAlt': "Code for the WireGuard app",
  'phoneVpn.newCode': "New code",
  'phoneVpn.trouble': "The phone doesn’t connect?",
  'phoneVpn.trouble1': "In WireGuard, turn the switch off and on again.",
  'phoneVpn.trouble2': "Turn off Wi-Fi on the phone and try mobile data.",
  'phoneVpn.trouble3': "Check that UDP port {{port}} is open.",
  'phoneVpn.elsewhere': "To add a phone to the VPN, open Phone Setup on {{server}}.",
  'phoneVpn.already': "A phone that is on the VPN already connects to {{node}} with this code.",
  'phoneVpn.paired': "{{phone}} is connected to {{node}}.",
  'phoneVpn.another': "Add another phone",
  'phoneVpn.subtitle': "Connect a phone to {{name}}, at home and away.",
} satisfies TranslationCatalog;
export default autobyteusVpnMessages;
