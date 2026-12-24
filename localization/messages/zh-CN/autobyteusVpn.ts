import type { TranslationCatalog } from '../../runtime/types';

// autobyteus-vpn-945 （设计）：“节点”页面和手机设置中我们自己的 VPN（autobyteus-945）。产品名称来自扩展。
const autobyteusVpnMessages = {
  'nodes.abVpn.foundLead': "你的 VPN 上、且不在以上两个列表中的 AutoByteus 节点。用访问码控制它，或与它配对。",
  'nodes.abVpn.looking': "正在查找你 VPN 上的节点…",
  'nodes.abVpn.empty': "你的 VPN 上没有其他节点。",
  'nodes.abVpn.findableHelp': "此 VPN 上你的其他节点能看到此节点，并可以请求配对。只有你添加的设备在此 VPN 上。",
  'nodes.providerSwitch.leadSetup': "{{node}} 将停止使用 {{from}}。之后请在 {{to}} 的设置中启动或加入 VPN。",
  'nodes.providerSwitch.farAway': "此窗口通过 {{from}} 访问 {{node}}，切换后会在你设置 {{to}} 之前断开。请直接在 {{node}} 上切换。",
  'nodes.providerSwitch.ends': "所有设备的 VPN 都会断开：{{names}}。",
  'phoneVpn.step1': "在手机上安装 WireGuard 应用。在应用中点按 +，扫描此二维码。",
  'phoneVpn.step2': "打开 WireGuard 中的开关。手机上的其他 VPN 会关闭。",
  'phoneVpn.step3': "在手机上打开 AutoByteus。它会自动连接。",
  'phoneVpn.notReady': "此节点尚未加入 VPN。",
  'phoneVpn.open': "打开 {{name}}",
  'phoneVpn.waiting': "正在等待手机…",
  'phoneVpn.waitingApp': "手机已加入你的 VPN。正在等待 AutoByteus…",
  'phoneVpn.asksForCode': "AutoByteus 要求扫码？",
  'phoneVpn.onItAlready': "手机已在此 VPN 上",
  'phoneVpn.qrAlt': "供 WireGuard 应用扫描的二维码",
  'phoneVpn.newCode': "新的二维码",
  'phoneVpn.trouble': "手机连接不上？",
  'phoneVpn.trouble1': "在 WireGuard 中，把开关关闭再打开。",
  'phoneVpn.trouble2': "关闭手机的 Wi-Fi，改用移动数据试一试。",
  'phoneVpn.trouble3': "请检查 UDP 端口 {{port}} 是否已开放。",
  'phoneVpn.elsewhere': "要让手机加入 VPN，请在 {{server}} 上打开“手机设置”。",
  'phoneVpn.already': "已在此 VPN 上的手机，用此二维码连接到 {{node}}。",
  'phoneVpn.paired': "{{phone}} 已连接到 {{node}}。",
  'phoneVpn.another': "添加另一部手机",
  'phoneVpn.subtitle': "把手机连接到 {{name}}，在家和外出都能用。",
} satisfies TranslationCatalog;
export default autobyteusVpnMessages;
