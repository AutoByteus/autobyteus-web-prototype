<template>
  <!-- applications-settings-baseline-refresh-774: `relative`, as the source's main area around Settings is (it renders
       Settings in its default layout with `hostNavigation: false`), so a visually hidden control (a file input) stays
       inside the page and the window does not grow a blank scroll area below it. -->
  <div class="relative h-screen h-[100dvh] overflow-hidden bg-white">
    <slot />
  </div>
</template>
