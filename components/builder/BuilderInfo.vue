<template>
  <!-- What one can do here, in one drawing and a few words each (DEC-027), always at the top of the page. It is a picture, not a
       control: no box around it and nothing to click. -->
  <div class="pointer-events-none absolute inset-x-0 top-0 h-80" :class="$style.ground" aria-hidden="true" />
  <div class="relative w-full" :class="$style.info" data-testid="builder-info">
    <div :class="$style.scenes">
      <section v-for="way in (['create', 'improve'] as const)" :key="way" :class="$style.scene">
        <BuilderInfoDrawing :class="$style.drawing" :scene="way" />
        <div class="min-w-0">
          <h2 class="font-bold tracking-tight text-gray-900" :class="$style.word">{{ t(`agentBuilder.way.${way}`) }}</h2>
          <p class="whitespace-pre-line text-balance font-medium text-gray-700" :class="$style.text">{{ t(`agentBuilder.way.${way}Text`) }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import BuilderInfoDrawing from './BuilderInfoDrawing.vue'
import { useLocalization } from '~/composables/useLocalization'

const { t } = useLocalization()
</script>

<style module>
@font-face {
  font-family: 'Bricolage Grotesque';
  src: url('~/assets/fonts/bricolage-grotesque-latin.woff2') format('woff2');
  font-weight: 200 800;
  font-display: swap;
}
/* A pale blue ground with a fine grid of dots that runs out into the page: no edge, so it does not read as a box. */
.ground {
  background: radial-gradient(circle, rgb(59 130 246 / 0.16) 1px, transparent 1.2px) 0 0 / 18px 18px, linear-gradient(#e3eeff, #fff);
  mask-image: linear-gradient(#000 35%, transparent);
}
/* The page's own width counts, not the window's: the menu and the panel take theirs from it. */
.info { container-type: inline-size; font-family: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif; }
.scenes { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; max-width: 45rem; margin: 0 auto; padding-top: 2.25rem; }
.scene { display: flex; flex-direction: column; align-items: center; text-align: center; }
.drawing { width: 13.5rem; max-width: 100%; }
.word { margin-top: 0.5rem; font-size: 1.5rem; line-height: 2rem; }
.text { margin-top: 0.125rem; font-size: 1rem; line-height: 1.375rem; }

/* Much room: larger. */
@container (min-width: 60rem) {
  @media (min-height: 860px) {
    .scenes { max-width: 52rem; gap: 3rem; }
    .drawing { width: 15.5rem; }
    .word { font-size: 1.75rem; line-height: 2.25rem; }
    .text { font-size: 1.0625rem; line-height: 1.5rem; }
  }
}
/* Little room beside each other. */
@container (max-width: 36rem) {
  .scenes { gap: 1rem; }
  .drawing { width: 11rem; }
  .word { font-size: 1.375rem; line-height: 1.75rem; }
  .text { font-size: 0.9375rem; line-height: 1.3125rem; }
}
/* No room beside each other: one below the other, the drawing left of its words. */
@container (max-width: 27rem) {
  .scenes { grid-template-columns: 1fr; gap: 1rem; }
  .scene { flex-direction: row; gap: 1rem; text-align: left; }
  .drawing { width: 7.5rem; flex: none; }
  .word { margin-top: 0; font-size: 1.25rem; line-height: 1.5rem; }
}
/* A low window: the field comes first. */
@media (max-height: 700px) {
  .scenes { padding-top: 1.25rem; }
  .drawing { width: 9.5rem; }
  .word { margin-top: 0.25rem; font-size: 1.25rem; line-height: 1.5rem; }
  .text { font-size: 0.9375rem; line-height: 1.25rem; }
}
</style>
