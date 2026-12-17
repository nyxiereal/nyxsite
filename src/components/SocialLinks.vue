<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const label = ref('Discord')
let timer: ReturnType<typeof setTimeout>

async function copyDiscord() {
  try {
    await navigator.clipboard.writeText('@n7e3')
    label.value = 'Copied!'
  } catch {
    label.value = '@n7e3'
  }
  clearTimeout(timer)
  timer = setTimeout(() => { label.value = 'Discord' }, 2000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="socials" role="group" aria-label="Social links">
    <a href="https://github.com/nyxiereal" target="_blank" rel="noreferrer">GitHub ↗</a>
    <a href="https://twitter.com/nyxiereal" target="_blank" rel="noreferrer">Twitter ↗</a>
    <button title="Copy @n7e3" aria-live="polite" @click="copyDiscord">{{ label }}</button>
  </div>
</template>
