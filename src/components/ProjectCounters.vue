<script setup lang="ts">
import { projectMetricLabel, type ProjectStats } from '../composables/useProjectStats'

defineProps<{ stats: ProjectStats }>()

const metrics = [
  { key: 'stars', name: 'GitHub stars' },
  { key: 'downloads', name: 'GitHub release downloads' },
] as const
</script>

<template>
  <span class="counts">
    <span v-for="{ key, name } in metrics" :key="key" :title="name">
      <span class="sr-only">{{ projectMetricLabel(stats[key], name) }}</span>
      <span v-if="stats[key].status !== 'error'" aria-hidden="true"><b>{{ stats[key].value }}</b> {{ key }}</span>
    </span>
  </span>
</template>
