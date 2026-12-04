// application-full-mode-exit-732 (design, DEC-013): the agent runs an application started. Invented, illustrative data.
//
// In the product the node records the owning application on each such run (agent run metadata
// `applicationExecutionContext`, team run `applicationBinding`); the run list leaves them out and the application lists
// them. Here each application has a fixed set: `live` runs work while the application runs (they start with it and end
// with Stop); the others are finished runs from an earlier session. Opening one answers its GraphQL reads from these
// records (see `applicationAgentRunFixture`).

import { APPLICATIONS, applicationFolderOf } from './applicationsWorld.mjs'

export const APPLICATION_AGENT_RUNS = Object.freeze({
  'signal-desk': [
    {
      runId: 'app-run-signal-desk-sort',
      agentDefinitionId: 'agent-writer',
      agentName: 'Documentation Writer',
      summary: 'Sort tonight\'s incoming signals',
      live: true,
      startOffsetMs: 4000,
      request: 'Sort tonight\'s incoming signals into Urgent, Later and Ignore. Signals: Harbor crane alarm, Weekly supplier digest, Berth 4 delay notice.',
      reply: 'Sorted 3 signals: Urgent: Harbor crane alarm, Berth 4 delay notice. Later: Weekly supplier digest. Nothing was ignored.',
    },
    {
      runId: 'app-run-signal-desk-reply',
      agentDefinitionId: 'agent-writer',
      agentName: 'Documentation Writer',
      summary: 'Draft a reply to the Harbor signal',
      live: true,
      startOffsetMs: 9000,
      request: 'Draft a short reply to the Harbor crane alarm signal for the night desk.',
      reply: 'Draft: "Thanks, the night desk has the crane alarm. A technician is on the way; next update within the hour."',
    },
    {
      runId: 'app-run-signal-desk-yesterday',
      agentDefinitionId: 'agent-writer',
      agentName: 'Documentation Writer',
      summary: 'Sort yesterday\'s signals',
      live: false,
      ageMs: 26 * 60 * 60 * 1000,
      request: 'Sort yesterday\'s incoming signals into Urgent, Later and Ignore.',
      reply: 'Sorted 5 signals: 1 urgent, 3 later, 1 ignored.',
    },
  ],
})

export const applicationAgentRunById = (runId) => {
  for (const [applicationId, list] of Object.entries(APPLICATION_AGENT_RUNS)) {
    const run = list.find((entry) => entry.runId === runId)
    if (run) return { applicationId, run }
  }
  return null
}

/** The GraphQL reads that open one of these runs in the normal run view; null for every other run. */
export const applicationAgentRunFixture = (operationName, variables = {}) => {
  const found = applicationAgentRunById(variables.runId)
  if (!found) return null
  const { run } = found
  const ts = '2026-08-22T04:00:00.000Z'
  if (operationName === 'GetRunProjection') {
    return {
      getRunProjection: {
        runId: run.runId,
        summary: run.summary,
        lastActivityAt: ts,
        conversation: [
          { kind: 'message', role: 'user', content: run.request, ts },
          { kind: 'message', role: 'assistant', content: run.reply, ts },
        ],
        activities: [],
        hasEarlierActiveTraceEvents: false,
      },
    }
  }
  if (operationName === 'GetAgentRunResumeConfig') {
    return {
      getAgentRunResumeConfig: {
        runId: run.runId,
        // Stored view: the reference does not simulate a live stream for these runs (the run view header says Offline).
        isActive: false,
        metadataConfig: { agentDefinitionId: run.agentDefinitionId, workspaceRootPath: applicationFolderOf(found.applicationId), llmModelIdentifier: 'mock/gpt-prototype', llmConfig: {}, autoExecuteTools: true, runtimeKind: 'autobyteus', runtimeReference: null },
        editableFields: { llmModelIdentifier: false, llmConfig: false, autoExecuteTools: false, workspaceRootPath: false, runtimeKind: false },
        modelConfigEditability: { editable: false, reason: null },
      },
    }
  }
  return null
}

/** The server setting that lists application runs in the run history too (the developer view, beside Internal agents). */
export const SHOW_APPLICATION_RUNS_KEY = 'AUTOBYTEUS_SHOW_APPLICATION_RUNS'

/** The application whose own folder this is, or null: the Workspaces list names such a folder after the application. */
export const applicationOfFolder = (workspaceRootPath) => {
  const match = /\/server-data\/applications\/([^/]+)\/workspace\/?$/.exec(String(workspaceRootPath ?? ''))
  if (!match) return null
  const app = APPLICATIONS.find((entry) => entry.id === match[1])
  return app ? { id: app.id, name: app.name } : null
}

/**
 * With the setting on, the run history lists the application runs too: each application's own folder is a workspace
 * named after the application, holding its runs under their agent (Solution Designer review, change 3). With the
 * setting off, that folder is not listed at all (the rule for internal agents' folders).
 */
export const withApplicationRunsInHistory = (operationName, data, show) => {
  if (!show || !data) return data
  const listKey = operationName === 'ListWorkspaceRunHistory' ? 'listWorkspaceRunHistory' : operationName === 'GetWorkspaceRunHistory' ? 'workspaceRunHistory' : null
  if (!listKey || !data[listKey] || !Array.isArray(data[listKey])) return data
  const groups = Object.entries(APPLICATION_AGENT_RUNS).map(([applicationId, list]) => {
    const app = APPLICATIONS.find((entry) => entry.id === applicationId)
    const byAgent = new Map()
    for (const run of list) {
      const items = byAgent.get(run.agentDefinitionId) ?? { __typename: 'RunHistoryAgentGroupObject', agentDefinitionId: run.agentDefinitionId, agentName: run.agentName, runs: [] }
      items.runs.push({
        __typename: 'RunHistoryItemObject',
        runId: run.runId,
        summary: run.request,
        createdAt: '2026-08-22T03:00:00.000Z',
        lastUpdatedAt: '2026-08-22T03:00:00.000Z',
        archivedAt: null,
        terminatedAt: null,
        status: 'IDLE',
        isActive: false,
        shouldConnectStream: false,
        statusSource: 'stored',
        hasCollaboration: false,
      })
      byAgent.set(run.agentDefinitionId, items)
    }
    return { workspaceRootPath: applicationFolderOf(applicationId), workspaceName: app?.name ?? applicationId, agentDefinitions: [...byAgent.values()], teamDefinitions: [] }
  })
  return { ...data, [listKey]: [...structuredClone(data[listKey]), ...groups] }
}
