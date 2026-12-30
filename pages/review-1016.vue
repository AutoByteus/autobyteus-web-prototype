<template>
  <!-- request-user-action-1016 (design-only review aid, not part of the product): the three directions of the card side by side.
       Each frame is the app itself with one direction; the page only chooses the chat and the device. It goes once one is chosen. -->
  <div class="flex h-screen h-[100dvh] flex-col bg-slate-200 text-slate-900">
    <header class="flex flex-shrink-0 flex-wrap items-center gap-x-3 gap-y-2 bg-white px-3 py-2 shadow-sm">
      <div v-if="small" class="flex w-full gap-1.5" role="tablist" aria-label="Direction">
        <button v-for="item in DIRECTIONS" :key="item.id" type="button" role="tab" :aria-selected="shown === item.id" class="h-10 flex-1 rounded-lg text-sm font-semibold" :class="shown === item.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'" :data-testid="`review-direction-${item.id}`" @click="shown = item.id">{{ item.letter }}</button>
      </div>
      <select v-model="example" class="h-10 min-w-0 flex-1 rounded-lg border-slate-300 md:max-w-xs md:mr-auto py-0 pl-3 pr-8 text-sm min-[1400px]:hidden" aria-label="Example" data-testid="review-example-select">
        <option v-for="item in EXAMPLES" :key="item.key" :value="item.key">{{ item.title }}</option>
      </select>
      <nav class="hidden flex-1 flex-wrap gap-1 min-[1400px]:flex" aria-label="Example">
        <button v-for="item in EXAMPLES" :key="item.key" type="button" class="h-8 rounded-full px-3 text-sm" :class="example === item.key ? 'bg-slate-900 font-medium text-white' : 'text-slate-700 hover:bg-slate-100'" :aria-pressed="example === item.key" :data-testid="`review-example-${item.key}`" @click="example = item.key">{{ item.title }}</button>
      </nav>
      <div v-if="!small" class="flex rounded-lg bg-slate-100 p-0.5">
        <button v-for="item in DEVICES" :key="item.id" type="button" class="h-8 rounded-md px-3 text-sm" :class="device === item.id ? 'bg-white font-medium shadow-sm' : 'text-slate-600'" :aria-pressed="device === item.id" :data-testid="`review-device-${item.id}`" @click="device = item.id">{{ item.title }}</button>
      </div>
      <button type="button" class="h-9 rounded-lg px-3 text-sm text-slate-700 hover:bg-slate-100" data-testid="review-again" @click="again">Start again</button>
    </header>
    <main v-if="ready" :key="String(phone)" class="flex min-h-0 flex-1 justify-center" :class="small ? '' : 'gap-3 overflow-x-auto p-3'">
      <section v-for="item in DIRECTIONS" v-show="!small || shown === item.id" :key="item.id" class="flex min-h-0 flex-col" :class="phone ? (small ? 'w-full' : 'w-[390px] flex-shrink-0') : 'min-w-[28rem] max-w-[44rem] flex-1'">
        <h2 v-if="!small" class="flex flex-shrink-0 items-baseline gap-2 px-1 pb-2 text-sm"><b>{{ item.letter }}</b> {{ item.title }}</h2>
        <div class="min-h-0 flex-1 overflow-hidden bg-white" :class="small ? '' : phone ? 'max-h-[844px] rounded-[1.75rem] ring-4 ring-slate-800' : 'rounded-lg ring-1 ring-slate-300'">
          <!-- On the computer the frame is wider than its place, so that only the chat shows and not the strips beside it. -->
          <iframe :ref="(element) => { frames[item.id] = element as HTMLIFrameElement }" :name="`card-${item.id}`" :src="phone ? '/mobile' : '/workspace'" :title="`Direction ${item.letter}`" class="block h-full border-0" :class="phone ? 'w-full' : '-ml-[50px] w-[calc(100%+100px)]'" :data-testid="`review-frame-${item.id}`" />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'

definePageMeta({ layout: false })

type Direction = 'a' | 'b' | 'c'
const DIRECTIONS: Array<{ id: Direction; letter: string; title: string }> = [
  { id: 'a', letter: 'A', title: 'Message box' }, { id: 'b', letter: 'B', title: 'Note' }, { id: 'c', letter: 'C', title: 'Conversation' },
]
const DEVICES = [{ id: 'computer', title: 'Computer' }, { id: 'phone', title: 'Phone' }] as const
const EXAMPLES = [
  { key: 'heating', title: 'Long choices' }, { key: 'lamp', title: 'Own words' }, { key: 'logo', title: 'Short choices' }, { key: 'topics', title: 'Several choices' },
  { key: 'trip', title: 'Two questions' }, { key: 'party', title: 'Six questions' }, { key: 'menu', title: 'Two files' }, { key: 'signin', title: 'Show and Done' }, { key: 'confirm', title: 'Only Done' },
]
const frames = reactive<Partial<Record<Direction, HTMLIFrameElement | null>>>({})
const example = ref('heating')
const device = ref<'computer' | 'phone'>('computer')
const shown = ref<Direction>('a')
const small = ref(false)
const ready = ref(false)
const phone = computed(() => small.value || device.value === 'phone')

const tell = (frame: HTMLIFrameElement | null | undefined) => frame?.contentWindow?.postMessage({ type: 'card-review-open', key: example.value }, location.origin)
watch(example, () => { for (const item of DIRECTIONS) tell(frames[item.id]) })
const forget = () => { for (const item of DIRECTIONS) sessionStorage.removeItem(`autobyteus.design.userRequest.state.${item.id}`) }
/** The old frames go first: they would hand their answers on to the new ones. */
const again = () => { ready.value = false; window.setTimeout(() => { forget(); ready.value = true }, 400) }
const onMessage = ({ data, origin }: MessageEvent) => {
  if (origin !== location.origin || data?.type !== 'card-review-ready') return
  tell(frames[String(data.name).slice(5) as Direction])
}
const measure = () => { small.value = window.innerWidth < 700 }
onMounted(() => { measure(); forget(); ready.value = true; window.addEventListener('resize', measure); window.addEventListener('message', onMessage) })
onBeforeUnmount(() => { window.removeEventListener('resize', measure); window.removeEventListener('message', onMessage) })
</script>
