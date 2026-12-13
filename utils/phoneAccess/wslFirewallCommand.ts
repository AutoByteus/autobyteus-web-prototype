/**
 * windows-sr014-792 (design-spec DS-B12, DEC-019): the PowerShell line that allows AutoByteus in WSL's Hyper-V firewall
 * (run once, as administrator, by the user). The VM creator ID is WSL's; the port is Your AutoByteus's fixed port.
 */
export const wslFirewallCommand = (port: number): string =>
  `New-NetFirewallHyperVRule -Name AutoByteus -DisplayName AutoByteus -Direction Inbound -VMCreatorId '{40E0AC32-46A5-438A-A0B2-2B479E8F2E90}' -Protocol TCP -LocalPorts ${port}`;
