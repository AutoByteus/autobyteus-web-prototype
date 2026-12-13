import type { TranslationCatalog } from '../../runtime/types';

// windows-sr014-792 (design, DS-B12): see en/windowsNetworkSetup.ts.
const windowsNetworkSetupMessages = {
  'windowsNetwork.title': '让其他设备连接到 {{name}}',
  'windowsNetwork.lead': '目前 Windows 只允许这台电脑访问它。下面的步骤只需做一次，对这台电脑上的所有 AutoByteus 都有效。',
  'windowsNetwork.leadDocker': 'AutoByteus 还看不到这台电脑的网络，所以无法列出连接到 {{name}} 的方式。下面的步骤只需做一次，对这台电脑上的所有 AutoByteus 都有效。',
  'windowsNetwork.step1': '在 %USERPROFILE%\\.wslconfig 中添加这两行：',
  'windowsNetwork.step1Warning': '这会改变这台电脑上所有 WSL 的网络，包括 Docker Desktop 和你自己的 Linux。Microsoft 推荐这样做；删除这两行即可撤销。',
  'windowsNetwork.step2': '在 WSL 的防火墙中允许 AutoByteus：以管理员身份在 PowerShell 中运行一次：',
  'windowsNetwork.restart': '重启 WSL 和 AutoByteus',
  'windowsNetwork.restarting': '正在重启…',
  'windowsNetwork.saved': '已保存。WSL 需要重启后才能使用它。',
  'windowsNetwork.notTurnedOn': 'Windows 没有在这台电脑上打开镜像网络模式。',
  'windowsNetwork.copy': '复制',
  'windowsNetwork.copied': '已复制',
  'windowsNetwork.confirm.title': '重启 WSL 和 AutoByteus？',
  'windowsNetwork.confirm.body': '你的其他 WSL Linux 程序和 Docker Desktop 会停止一次。',
  'windowsNetwork.confirm.cancel': '取消',
  'windowsNetwork.confirm.restart': '重启',
  'windowsNetwork.nodes.notYet': '你 Wi-Fi 上的其他设备暂时还无法连接到你的 AutoByteus。',
  'windowsNetwork.nodes.setUp': '去设置',
  'windowsNetwork.firewallHelp': '手机无法连接？请检查防火墙这一步：',
  'windowsSetup.restartingWsl': '正在重启 WSL 和 AutoByteus…',
} satisfies TranslationCatalog;

export default windowsNetworkSetupMessages;
