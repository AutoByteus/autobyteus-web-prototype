import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import { useNodeStore } from '~/stores/nodeStore'
import { useMobileNodeSessionStore } from '~/stores/mobileNodeSessionStore'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { remoteRunFileNode } from '~/composables/remoteRuns/remoteRunFile'
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime'
import { nodeNameOrDefault } from '~/utils/remoteAccess/nodeName'
import { isLocalAddress } from '~/utils/userRequests/askedRequest'

/**
 * closed-request-card-1047 (design): whether an address an agent gives opens where the user reads it. An address such as
 * `localhost:3000` opens only on the computer the agent runs on: in this app's own window there, not on the phone, not
 * in the window of another node, not for an agent another node runs.
 */
export const useAddressReach = () => {
  const phone = isMobileRemoteAccessRuntime()
  const active: any = useActiveContextStore()
  const [windowNode, nodes, session] = [useWindowNodeContextStore(), useNodeStore(), useMobileNodeSessionStore()]
  /** The name of the only node the address opens on, or null when it opens here. */
  const onlyOn = (url: string, runId: string | null = active.activeWorkspaceTarget?.context?.state.runId ?? null): string | null => {
    if (!isLocalAddress(url)) return null
    const peer = remoteRunFileNode(runId)
    if (peer) return peer
    if (phone) return nodeNameOrDefault(session.session?.nodeName)
    return windowNode.isEmbeddedWindow ? null : nodeNameOrDefault(nodes.getEntryById(windowNode.entryId)?.name)
  }
  return { onlyOn }
}
