<script setup lang="ts">
import { computed, ref, watchPostEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProjectStats } from './composables/useProjectStats'
import { useTheme } from './composables/useTheme'
import { projects } from './projects'
import './site.css'

const route = useRoute()
const router = useRouter()
const stats = useProjectStats(projects)
const light = useTheme()
const dialog = ref<HTMLDialogElement>()
const selected = computed(() => route.name === 'projects'
  ? projects.find(project => project.title === route.query.project)
  : undefined)

watchPostEffect(() => {
  const panel = dialog.value
  if (!panel) return
  if (!route.meta.heading) {
    panel.close()
    return
  }
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
  panel.querySelector('button')?.focus({ preventScroll: true })
})

function close() {
  if (window.history.state?.back === '/') router.back()
  else router.replace('/')
}

function closeOutside(event: MouseEvent) {
  const rect = dialog.value!.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) close()
}
</script>

<template>
  <a class="skip-link" href="#content">Skip to content</a>
  <RouterView :stats="stats" />

  <dialog ref="dialog" aria-labelledby="heading" @cancel.prevent="close" @click.self="closeOutside">
    <header>
      <h2 id="heading">{{ selected?.title ?? route.meta.heading }}</h2>
      <button @click="close">Close ×</button>
    </header>
    <RouterView name="dialog" v-slot="{ Component }">
      <component :is="Component" v-bind="route.name === 'projects' ? { stats, selected } : {}" />
    </RouterView>
    <button v-if="route.name === 'about'" class="theme" @click="light = !light">
      Use {{ light ? 'dark' : 'light' }} theme
    </button>
  </dialog>
</template>
