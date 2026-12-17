<script setup lang="ts">
import { computed } from 'vue'
import ProjectCounters from '../components/ProjectCounters.vue'
import { rankProjects, type ProjectStats } from '../composables/useProjectStats'
import { projects, type Project } from '../projects'

const props = defineProps<{ stats: Record<string, ProjectStats>, selected?: Project }>()
const visible = computed(() => props.selected
  ? [props.selected]
  : rankProjects(projects, props.stats, 'stars') ?? projects)
</script>

<template>
  <article v-for="project in visible" :key="project.title">
    <div class="project-heading">
      <h3>{{ project.title }}</h3>
      <small>{{ project.language }}{{ project.abandoned ? ' · Retired' : '' }}</small>
    </div>
    <ProjectCounters v-if="project.repo" :stats="stats[project.repo]" />
    <span v-else class="counts">Closed source</span>
    <p>{{ project.description }}</p>
    <nav :aria-label="project.title">
      <a v-for="link in project.links" :key="link.url" :href="link.url" target="_blank" rel="noreferrer">
        {{ link.label }} ↗
      </a>
    </nav>
  </article>
  <RouterLink v-if="selected" to="/projects" replace>See all projects</RouterLink>
</template>
