<template>
  <!-- shared-folders-808 (design, flow 5.9 / REQ-026): when an Update step cannot be done automatically, the card shows the
       steps. The steps are the extension's own words (English, like its other status text); these are illustrative. -->
  <div class="mt-3 max-w-2xl rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900" role="alert" lang="en" data-testid="engine-update-steps">
    <p class="font-medium">The update to 1.1.0 could not finish by itself. Nothing was deleted; your kept computers are safe.</p>
    <ol class="mt-1.5 list-decimal space-y-0.5 pl-5">
      <li>Quit Docker Desktop if it is open: it holds a file the engine must replace.</li>
      <li>Press Update again.</li>
    </ol>
  </div>
</template>
