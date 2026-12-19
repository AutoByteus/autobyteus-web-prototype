import type { TranslationCatalog } from '../../runtime/types';

// windows-first-run-792 (design): the Windows app's later openings (the first start is windowsFirstStart.* in
// sharedFolders.ts), and what the Your AutoByteus row adds on Windows (version, disk, restart, how to remove it).
const windowsSetupMessages = {
  'windowsSetup.copied': "已复制",
  'windowsSetup.starting': "正在启动 AutoByteus…",
  'windowsSetup.restarting': "正在重启 AutoByteus…",
  'windowsSetup.updating': "正在将 AutoByteus 更新到 {{version}}…",
  'windowsSetup.notAnswering.title': "AutoByteus 没有响应",
  'windowsSetup.notAnswering.body': "重启通常可以解决。你的工作会保留。",
  'windowsSetup.notAnswering.restart': "重启 AutoByteus",
  'windowsSetup.notAnswering.showDetails': "显示详情",
  'windowsSetup.notAnswering.hideDetails': "隐藏详情",
  'windowsSetup.notAnswering.copyDetails': "复制详情",
  'windowsSetup.updateFailed.title': "更新没有完成",
  'windowsSetup.updateFailed.body': "更新到 {{version}} 没有完成。点“继续”会打开 {{current}} 版本，你的工作会保留。",
  'windowsSetup.updateFailed.continue': "继续",
  'windowsFolderPick.title': "请先共享这个文件夹",
  'windowsFolderPick.body': "AutoByteus 只能使用你共享过的 Windows 文件夹。请在 设置 → 扩展 → 计算机引擎 → 共享文件夹 中添加它。",
  'windowsFolderPick.openList': "打开共享文件夹",
  'windowsFolderPick.again': "选择其他文件夹",
  'computers.yourAutoByteus': "你的 AutoByteus",
  'computers.ownDetail': "版本 {{version}} · 在 {{drive}}: 盘占用 {{gb}} GB",
  'computers.ownRestart': "重启",
  'computers.ownRestartDialog.title': "重启你的 AutoByteus？",
  'computers.ownRestartDialog.body': "此窗口会自动重新连接。你的其他电脑会继续运行。",
  'computers.ownRestartDialog.time': "大约需要 15 秒。",
  'computers.ownRemoveNote': "要移除 AutoByteus，请在 Windows 设置 → 应用中卸载它。你可以在那里选择是否保留你的数据。",
  'settings.agentRuntimes.signIn.waitingYourAutoByteus': "请在你的 AutoByteus 的浏览器中完成 {{name}} 的登录。它的屏幕在“电脑”中。",
  'settings.agentRuntimes.signIn.openScreen': "打开它的屏幕",
} satisfies TranslationCatalog;

export default windowsSetupMessages;
