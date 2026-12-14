<template>
  <div
    class="rounded-xl border border-gray-200 bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-300"
    :class="hasMenus ? 'relative' : 'overflow-hidden'"
  >
    <!-- With a `/` or `@` menu, only the Context Files area clips, so the menu can open above the box. -->
    <!-- autobyteus-278: a run another node runs takes text only (attachments across nodes come later). -->
    <div v-if="!remote" :class="hasMenus ? 'overflow-hidden rounded-t-xl' : ''">
      <ContextFilePathInputArea ref="contextFiles" :target="target" :compact="phone" />
    </div>
    <div :class="[remote || (phone && !contextFiles?.visible) ? '' : 'border-t border-gray-100', hasMenus ? (remote || (phone && !contextFiles?.visible) ? 'rounded-xl' : 'rounded-b-xl') : '']">
      <div
        v-if="skillTagging && requestedSkillNames.length"
        class="flex flex-wrap items-center gap-1.5 px-3 pt-2.5"
        data-test="agent-input-skill-chips"
      >
        <SkillTagChips :names="requestedSkillNames" @remove="removeSkill" />
      </div>
      <AgentUserInputTextArea :target="target" :before-send="beforeSend" :skill-tagging="skillTagging" :placeholder="placeholder" :leading-action="phone && !remote">
        <!-- phone-fold-composer-836 (UC-007): on the phone, attaching files is the + at the text field's left end. -->
        <template #leading>
          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50"
            :aria-label="t('agentInput.components.agentInput.ContextFilePathInputArea.upload_files')"
            :disabled="!target || !contextFiles?.canUpload"
            data-testid="composer-attach-files"
            @click="contextFiles?.triggerFileInput()"
          >
            <Icon icon="heroicons:plus" class="h-6 w-6" aria-hidden="true" />
          </button>
        </template>
      </AgentUserInputTextArea>
    </div>
  </div>
</template>

<script setup lang="ts">
import ContextFilePathInputArea from '~/components/agentInput/ContextFilePathInputArea.vue';
import { useRemoteRun } from '~/composables/remoteRuns/useRemoteRun';
import AgentUserInputTextArea from '~/components/agentInput/AgentUserInputTextArea.vue';
import SkillTagChips from '~/components/chat/SkillTagChips.vue';
import { computed, ref } from 'vue';
import { Icon } from '@iconify/vue';
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime';
import { useLocalization } from '~/composables/useLocalization';
import { useComposerTarget } from '~/composables/agentInput/useComposerTarget';
import type { SkillTaggingCapability } from '~/composables/agentInput/useSkillTagMenu';

const props = defineProps<{
  beforeSend?: () => void | Promise<void>;
  /** `/` skill tags and their chip row; supplied only for standalone agent runs. */
  skillTagging?: SkillTaggingCapability | null;
  placeholder?: string | null;
}>();

const target = useComposerTarget();
const { t } = useLocalization();
/** The phone UI (phones and iPad): the compact box (phone-fold-composer-836, UC-007). */
const phone = isMobileRemoteAccessRuntime();
const contextFiles = ref<{ triggerFileInput: () => void; canUpload: boolean; visible: boolean } | null>(null);
const remote = useRemoteRun(() => target.value?.context.state.runId);
const requestedSkillNames = computed(() => target.value?.context.requestedSkillNames ?? []);
const hasMenus = computed(() => Boolean(props.skillTagging) || Boolean(target.value?.mentionScope));
const removeSkill = (name: string) => {
  const context = target.value?.context;
  if (!context) return;
  context.requestedSkillNames = context.requestedSkillNames.filter((entry) => entry !== name);
};
</script>
