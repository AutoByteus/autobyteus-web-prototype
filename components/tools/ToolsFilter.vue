<template>
  <div class="mb-6">
    <div class="flex flex-col md:flex-row gap-4">
      <!-- Search Input -->
      <div class="flex-grow">
        <label for="search" class="sr-only">Search</label>
        <div class="relative">
          <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Icon icon="heroicons:magnifying-glass-20-solid" class="text-gray-400 w-5 h-5" aria-hidden="true" />
          </div>
          <input
            type="text"
            v-model="searchQuery"
            name="search"
            id="search"
            class="block w-full rounded-lg border border-gray-300 bg-white p-2 pl-10 text-sm max-lg:min-h-11 max-lg:text-base focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            :placeholder="$t('tools.components.tools.ToolsFilter.search_by_name_or_description')"
          />
        </div>
      </div>

      <!-- Category Filter -->
      <div v-if="showCategoryFilter" class="flex-shrink-0">
        <label for="category-filter" class="sr-only">{{ $t('tools.components.tools.ToolsFilter.filter_by_category') }}</label>
        <select
          id="category-filter"
          v-model="selectedCategory"
          class="block w-full md:w-auto rounded-lg border border-gray-300 bg-white p-2 text-sm max-lg:min-h-11 max-lg:text-base focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
const searchQuery = defineModel('searchQuery', { type: String, default: '' });
const selectedCategory = defineModel('selectedCategory', { type: String, default: 'all' });

defineProps<{  categories?: string[];
  showCategoryFilter?: boolean;
}>();
</script>
