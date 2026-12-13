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
  'computers.ownDetail': "版本 {{version}} · 在 {{drive}}: 盘占用 {{gb}} GB",
  'computers.ownRestart': "重启",
  'computers.ownRestartDialog.title': "重启你的 AutoByteus？",
  'computers.ownRestartDialog.body': "此窗口会自动重新连接。你的其他电脑会继续运行。",
  'computers.ownRestartDialog.time': "大约需要 15 秒。",
  'computers.ownRemoveNote': "要移除 AutoByteus，请在 Windows 设置 → 应用中卸载它。你可以在那里选择是否保留你的数据。",
} satisfies TranslationCatalog;

export default windowsSetupMessages;
