<script setup lang="ts">
import { computed } from 'vue'
import ProjectCounters from '../components/ProjectCounters.vue'
import SocialLinks from '../components/SocialLinks.vue'
import { rankProjects, type ProjectStats } from '../composables/useProjectStats'
import { projects } from '../projects'

const props = defineProps<{ stats: Record<string, ProjectStats> }>()
const publicProjects = projects.filter(project => project.repo)
const featured = computed(() => rankProjects(publicProjects, props.stats, 'downloads')?.slice(0, 3))
</script>

<template>
  <main id="content" tabindex="-1">
    <div class="impression">
      <h1>NYX</h1>
      <img class="screenprint" src="/art/overprint.webp" fetchpriority="high" alt="Nyx's raccoon printed in red ink">
      <RouterLink class="scrap" to="/about">they / them</RouterLink>
    </div>
    <section class="credits">
      <nav aria-label="Main navigation">
        <RouterLink to="/about">about me</RouterLink>
        <RouterLink to="/friends">friends</RouterLink>
      </nav>
      <div class="greeting">
        <p>hey, i'm <em>nyx.</em></p>
        <p>i develop stuff that some people use.</p>
      </div>
      <div class="paste-list" role="group" aria-label="Most downloaded projects" :aria-busy="!featured">
        <template v-if="featured">
          <RouterLink
            v-for="project in featured"
            :key="project.title"
            class="strip"
            :to="{ path: '/projects', query: { project: project.title } }"
          >
            <span class="project-name" :class="{ long: project.title.length > 11 }">{{ project.title }}</span>
            <ProjectCounters v-if="project.repo" :stats="stats[project.repo]" />
          </RouterLink>
        </template>
        <template v-else>
          <div v-for="i in 3" :key="i" class="strip" aria-hidden="true">
            <span class="placeholder"></span>
          </div>
        </template>
      </div>
      <RouterLink class="more-work" to="/projects">all my projects ↗</RouterLink>
      <SocialLinks />
    </section>
  </main>
</template>
