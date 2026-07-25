<script setup lang="ts">
import AppIcon from './components/AppIcon.vue'
import ParticleBackground from './components/ParticleBackground.vue'
import { useTheme } from './composables/useTheme'

const light = useTheme()

const focusContent = () => {
  document.getElementById('content')?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="site" :class="{ light }">
    <ParticleBackground :light="light" />
    <a class="skip-link" href="#content">Skip to content</a>

    <header class="site-header">
      <RouterLink class="site-logo" to="/" aria-label="Nyx, home">
        <span>00/</span>
        <strong>Nyx</strong>
      </RouterLink>

      <nav aria-label="Main navigation">
        <RouterLink to="/projects">01/WORK</RouterLink>
        <RouterLink to="/friends">02/FRIENDS</RouterLink>
        <button
          type="button"
          :aria-label="light ? 'Use dark theme' : 'Use light theme'"
          @click="light = !light"
        >
          <AppIcon :name="light ? 'moon' : 'sun'" />
        </button>
      </nav>
    </header>

    <main id="content" tabindex="-1">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in" @after-enter="focusContent">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>

  </div>
</template>

<style>
:root {
  color-scheme: dark;
  font-family: Arial, Helvetica, sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

html {
  width: 100%;
  min-width: 320px;
  min-height: 100%;
  overflow-x: clip;
  background: #11100f;
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

body {
  width: 100%;
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
  overflow-x: clip;
  background: #11100f;
}

button,
a {
  font: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

#app {
  width: 100%;
  min-height: 100vh;
  overflow-x: clip;
}

.site {
  --header-height: 2.75rem;
  --bg: #11100f;
  --ink: #f1eadc;
  --muted: #aaa294;
  --blue: #315fdf;
  --orange: #ff552f;
  --on-orange: #11100f;
  --panel-ink: #fff9ee;
  display: grid;
  grid-template-rows: var(--header-height) auto;
  align-content: start;
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  transition: background 180ms ease, color 180ms ease;
}

.site.light {
  --bg: #f0eadc;
  --ink: #151413;
  --muted: #6f685f;
  --blue: #315fdf;
  --orange: #ad2e12;
  --on-orange: #fff9ee;
  --panel-ink: #fff9ee;
  color-scheme: light;
}

.site > :not(.particle-background) {
  position: relative;
  z-index: 1;
}

::selection {
  background: var(--orange);
  color: var(--bg);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 4px;
}

.skip-link {
  position: fixed;
  z-index: 100;
  top: 1rem;
  left: 50%;
  padding: 0.65rem 0.9rem;
  background: var(--orange);
  color: var(--on-orange);
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  transform: translate(-50%, -200%);
}

.skip-link:focus {
  transform: translate(-50%, 0);
}

.site-header {
  position: relative;
  z-index: 5;
  margin-inline: clamp(1rem, 3vw, 3rem);
}

.site-header {
  display: flex;
  height: var(--header-height);
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--ink);
}

.site-logo {
  display: flex;
  min-height: 2.25rem;
  align-items: baseline;
  gap: 0.5rem;
  width: max-content;
  transition: color 150ms ease;
}

.site-logo:hover,
.site-logo.router-link-exact-active {
  color: var(--orange);
}

.site-logo strong {
  font-size: 1.1rem;
  letter-spacing: -0.06em;
}

.site-logo span {
  font-size: 0.6rem;
  font-weight: 800;
}

.site-header nav {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  font-size: 0.55rem;
  font-weight: 800;
  text-transform: uppercase;
}

.site-header nav a {
  display: inline-flex;
  min-height: 2.25rem;
  align-items: center;
  transition: color 150ms ease;
}

.site-header nav a:hover,
.site-header nav a.router-link-active {
  color: var(--orange);
}

.site-header button {
  display: grid;
  width: 1.9rem;
  height: 1.9rem;
  padding: 0;
  place-items: center;
  border: 1px solid var(--ink);
  border-radius: 50%;
  background: var(--bg);
  color: var(--ink);
  cursor: pointer;
}

.site-header button .app-icon {
  font-size: 0.95rem;
}

.site > main {
  min-width: 0;
}

.site > main:focus {
  outline: none;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 160ms ease, transform 160ms ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(0.5rem);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-0.25rem);
}

@media (max-width: 700px) {
  .site {
    --header-height: 2.65rem;
  }

  .site-header nav {
    gap: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
