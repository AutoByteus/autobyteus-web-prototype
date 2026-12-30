<template>
  <!-- What one can do here, in one word and one sentence each (DEC-027), always at the top of the page. Text on the white page: the
       type alone catches the eye. It is dark, not the blue of the sentences to click, and there is nothing to click. -->
  <div class="w-full" :class="$style.info" data-testid="builder-info">
    <div :class="$style.ways">
      <section v-for="way in (['create', 'improve'] as const)" :key="way">
        <h2 class="text-gray-900" :class="$style.word">{{ t(`agentBuilder.way.${way}`) }}</h2>
        <p class="whitespace-pre-line text-balance font-medium text-gray-700" :class="$style.text">{{ t(`agentBuilder.way.${way}Text`) }}</p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLocalization } from '~/composables/useLocalization'

const { t } = useLocalization()
</script>

<style module>
@font-face {
  font-family: 'Fraunces';
  src: url('~/assets/fonts/fraunces-latin.woff2') format('woff2');
  font-weight: 100 900;
  font-display: swap;
}
/* Also the font of the sample sentences (BuilderIdeas.vue). */
@font-face {
  font-family: 'Bricolage Grotesque';
  src: url('~/assets/fonts/bricolage-grotesque-latin.woff2') format('woff2');
  font-weight: 200 800;
  font-display: swap;
}
/* The page's own width counts, not the window's: the menu and the panel take theirs from it. */
.info { container-type: inline-size; padding-top: 2.25rem; }
.ways { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; max-width: 48rem; margin: 0 auto; text-align: center; }
.word { font-family: 'Fraunces', 'Songti SC', 'Noto Serif SC', serif; font-size: 2.75rem; line-height: 3.25rem; font-weight: 600; letter-spacing: -0.025em; }
.text { margin-top: 0.375rem; font-family: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif; font-size: 1.0625rem; line-height: 1.5rem; }

/* Little room beside each other. */
@container (max-width: 36rem) {
  .ways { gap: 1rem; }
  .word { font-size: 2.25rem; line-height: 2.75rem; }
  .text { font-size: 0.9375rem; line-height: 1.3125rem; }
}
/* No room beside each other: one below the other. */
@container (max-width: 27rem) {
  .ways { grid-template-columns: 1fr; gap: 1.25rem; }
  .word { font-size: 2rem; line-height: 2.375rem; }
  .text { margin-top: 0.125rem; }
}
/* A low window: the field comes first. */
@media (max-height: 700px) {
  .info { padding-top: 1.25rem; }
  .word { font-size: 2rem; line-height: 2.375rem; }
  .text { margin-top: 0.125rem; font-size: 0.9375rem; line-height: 1.25rem; }
}
</style>
