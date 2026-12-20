<template>
  <div
    v-if="windowNodeContextStore.isEmbeddedWindow"
    class="server-monitor"
  >
    <div class="mb-4">
      <h2 :class="sectionTitle">{{ $t('server.components.server.ServerMonitor.server_status') }}</h2>
    </div>
    
    <div>
    
    <!-- Server Status Card -->
    <div 
      class="status-card mb-8 rounded-lg p-4"
      :class="{
        'bg-green-50 border border-green-200': serverStore.status === 'running',
        'bg-yellow-50 border border-yellow-200': (serverStore.status === 'starting' || serverStore.status === 'restarting'),
        'bg-red-50 border border-red-200': serverStore.status === 'error'
      }"
    >
      <div class="flex items-center mb-2">
        <div 
          class="w-3 h-3 rounded-full mr-3" 
          :class="{
            'bg-green-500': serverStore.status === 'running',
            'bg-yellow-500': (serverStore.status === 'starting' || serverStore.status === 'restarting'),
            'bg-red-500': serverStore.status === 'error'
          }"
        ></div>
        <h3 class="text-sm font-medium">
          <span v-if="serverStore.status === 'running'">{{ $t('server.components.server.ServerMonitor.server_running') }}</span>
          <span v-else-if="(serverStore.status === 'starting' || serverStore.status === 'restarting')">{{ $t('server.components.server.ServerMonitor.server_starting') }}</span>
          <span v-else-if="serverStore.status === 'error'">{{ $t('server.components.server.ServerMonitor.server_error') }}</span>
          <span v-else>{{ $t('server.components.server.ServerMonitor.unknown_status') }}</span>
        </h3>
      </div>
      
      <div class="mb-4 text-sm">
        <p v-if="serverStore.status === 'running'" class="text-green-700">{{ $t('server.components.server.ServerMonitor.the_server_is_running_and_ready') }}</p>
        <p v-else-if="(serverStore.status === 'starting' || serverStore.status === 'restarting')" class="text-yellow-700">
          {{ serverStore.connectionMessage }}
        </p>
        <p v-else-if="serverStore.status === 'error'" class="text-red-700">
          {{ serverStore.userFriendlyError }}
        </p>
      </div>
      
      <div class="flex justify-end items-center gap-2">
        <button 
          @click="serverStore.checkServerHealth" 
          data-testid="server-monitor-refresh-button"
          :class="secondaryButton"
        >{{ $t('server.components.server.ServerMonitor.refresh_status') }}</button>
        <template v-if="canRestartServerControl">
          <button
            @click="handleRestartServer"
            data-testid="server-monitor-restart-button"
            :class="primaryButton"
          >{{ $t('server.components.server.ServerMonitor.restart_server') }}</button>
        </template>
      </div>
    </div>
    
    <!-- Server Technical Details -->
    <div class="technical-details">
      <h3 class="mb-4" :class="sectionTitle">Technical Details</h3>
      
      <div class="grid gap-4 md:grid-cols-2 mb-4">
        <!-- Removed Server Type block as it's no longer needed -->
        
        <div class="detail-item">
          <span class="text-sm text-gray-500">Server URL:</span>
          <p class="break-all font-mono text-sm">{{ serverStore.urls.graphql }}</p>
        </div>
        
        <div class="detail-item">
          <span class="text-sm text-gray-500">Health Check Status:</span>
          <p class="break-all font-mono text-sm">{{ serverStore.healthCheckStatus || 'Not checked' }}</p>
        </div>
        
        <div class="detail-item" v-if="logFilePath">
          <span class="text-sm text-gray-500">Log File:</span>
          <p class="break-all font-mono text-sm">{{ logFilePath }}</p>
        </div>
      </div>
      
      <!-- Server Logs Section - only show in Electron mode -->
      <ServerLogViewer 
        v-if="logFilePath" 
        :logFilePath="logFilePath" 
      />
    </div>
    </div>
  </div>
  <div v-else class="h-full flex items-center justify-center text-gray-500 p-8">
    Embedded server monitor is unavailable for remote node windows.
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useServerStore } from '~/stores/serverStore'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import ServerLogViewer from '~/components/server/ServerLogViewer.vue'
import { primaryButton, secondaryButton, sectionTitle } from '~/components/settings/settingsStyles'

const serverStore = useServerStore()
const windowNodeContextStore = useWindowNodeContextStore()
const logFilePath = ref('')
const canRestartServerControl = computed(
  () => windowNodeContextStore.isEmbeddedWindow && serverStore.isElectron && Boolean(window.electronAPI?.restartServer),
)

const handleRestartServer = async () => {
  if (!canRestartServerControl.value) return
  await serverStore.restartServer()
}

onMounted(async () => {
  console.log('ServerMonitor: Component mounted with status:', serverStore.status)
  
  if (windowNodeContextStore.isEmbeddedWindow && window.electronAPI?.getLogFilePath) {
    try {
      logFilePath.value = await window.electronAPI.getLogFilePath()
    } catch (e) {
      console.error('Failed to get log file path:', e)
    }
  }
  
  serverStore.checkServerHealth()
})
</script>

<style scoped>
.detail-item {
  margin-bottom: 0.5rem;
}
</style>
