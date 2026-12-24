/** `steps` (evaluations-927, design): what the Agent Builder is at and what it published; only in its conversations. */
export type WorkspaceToolName = 'steps' | 'projects' | 'files' | 'teamMembers' | 'terminal' | 'progress' | 'usage' | 'artifacts' | 'browser' | 'computers'

/** Projects comes first, before Files (projects-always-on D-002). */
export const WORKSPACE_TOOL_ORDER: readonly WorkspaceToolName[] = [
  'steps',
  'projects',
  'files',
  'teamMembers',
  'terminal',
  'progress',
  'usage',
  'artifacts',
  'browser',
  'computers',
]

export interface WorkspaceToolOrderInput {
  includeSteps?: boolean
  includeProjects?: boolean
  includeFiles?: boolean
  includeTeam?: boolean
  includeBrowser?: boolean
}

export const getWorkspaceToolOrder = ({
  includeSteps = false,
  includeProjects = true,
  includeFiles = true,
  includeTeam = true,
  includeBrowser = true,
}: WorkspaceToolOrderInput = {}): WorkspaceToolName[] => {
  return WORKSPACE_TOOL_ORDER.filter((tool) => {
    if (tool === 'steps') return includeSteps
    if (tool === 'projects') return includeProjects
    if (tool === 'files') return includeFiles
    if (tool === 'teamMembers') return includeTeam
    if (tool === 'browser') return includeBrowser
    return true
  })
}

export const compareWorkspaceToolOrder = (left: WorkspaceToolName, right: WorkspaceToolName): number => {
  return WORKSPACE_TOOL_ORDER.indexOf(left) - WORKSPACE_TOOL_ORDER.indexOf(right)
}
