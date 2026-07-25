<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ light: boolean }>()

const tileCache = new Map<boolean, string>()
const backgroundImage = ref('')

function createTile(light: boolean) {
  const cached = tileCache.get(light)
  if (cached) return cached

  const size = 256
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) return ''

  canvas.width = size
  canvas.height = size
  context.clearRect(0, 0, size, size)

  const rgb = light ? '22, 20, 18' : '241, 234, 220'
  for (let index = 0; index < 1800; index += 1) {
    const alpha = Math.random() * 0.18
    const dotSize = Math.random() < 0.92 ? 1 : 2
    context.fillStyle = `rgba(${rgb}, ${alpha})`
    context.fillRect(Math.random() * size, Math.random() * size, dotSize, dotSize)
  }

  const tile = `url(${canvas.toDataURL('image/png')})`
  tileCache.set(light, tile)
  return tile
}

watch(
  () => props.light,
  (light) => {
    backgroundImage.value = createTile(light)
  },
  { immediate: true },
)
</script>

<template>
  <div class="particle-background" :style="{ backgroundImage }" aria-hidden="true"></div>
</template>

<style scoped>
.particle-background {
  position: fixed;
  z-index: 0;
  inset: 0;
  background-repeat: repeat;
  background-size: 256px 256px;
  opacity: 0.65;
  pointer-events: none;
}
</style>
