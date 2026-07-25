<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import ExpressiveRail from '../components/ExpressiveRail.vue'
import { projectMetricLabel, useProjectStats } from '../composables/useProjectStats'

const projects = [
  {
    name: 'Metrolist',
    language: 'Kotlin',
    description: 'A YouTube Music client for Android.',
    url: 'https://metrolist.cc',
    className: 'metrolist',
    repo: 'MetrolistGroup/Metrolist',
    downloads: true,
    abandoned: false,
  },
  {
    name: 'XToolBox',
    language: 'Dart',
    description: 'A Windows 10 and 11 optimization utility.',
    url: 'https://github.com/nyxiereal/XToolBox',
    className: 'xtoolbox',
    repo: 'nyxiereal/XToolbox',
    downloads: true,
    abandoned: true,
  },
  {
    name: 'metroserver',
    language: 'Go',
    description: "A high-performance WebSocket server for Metrolist's Listen Together feature.",
    url: 'https://github.com/MetrolistGroup/metroserver',
    className: 'metroserver',
    repo: 'MetrolistGroup/metroserver',
    downloads: false,
    abandoned: false,
  },
  {
    name: 'ReVancedPacker',
    language: 'Python',
    description: 'A retired utility for repacking apps with ReVanced.',
    url: 'https://github.com/nyxiereal/ReVancedPacker',
    className: 'packer',
    repo: 'nyxiereal/ReVancedPacker',
    downloads: true,
    abandoned: true,
  },
]

const stats = useProjectStats(projects)

const discordHandle = '@n7e3'
const isDiscordHovered = ref(false)
const discordCopyStatus = ref<'idle' | 'copied' | 'failed'>('idle')
let discordCopyTimeout: ReturnType<typeof setTimeout> | null = null

const copyDiscordHandle = async () => {
  try {
    await navigator.clipboard.writeText(discordHandle)
    discordCopyStatus.value = 'copied'
    if (discordCopyTimeout) clearTimeout(discordCopyTimeout)
    discordCopyTimeout = setTimeout(() => {
      discordCopyStatus.value = 'idle'
    }, 1600)
  } catch {
    discordCopyStatus.value = 'failed'
    if (discordCopyTimeout) clearTimeout(discordCopyTimeout)
    discordCopyTimeout = setTimeout(() => {
      discordCopyStatus.value = 'idle'
    }, 2000)
  }
}

const discordPopoverText = computed(() => {
  if (discordCopyStatus.value === 'copied') return 'copied'
  if (discordCopyStatus.value === 'failed') return 'copy failed'
  return discordHandle
})

onBeforeUnmount(() => {
  if (discordCopyTimeout) clearTimeout(discordCopyTimeout)
})
</script>

<template>
  <article class="home-page">
    <section class="hero">
      <h1>
        <span class="make-line">
          I MAKE
          <small>somewhat</small>
        </span>
        <span class="useful-line">USEFUL</span>
        <span class="things-wrap">
          <RouterLink class="things-link" to="/projects" aria-label="View things Nyx has made">
            <span class="things-line"><span class="things-t">T</span>HINGS.</span>
            <AppIcon name="arrow" />
          </RouterLink>
        </span>
      </h1>

      <div class="intro">
        <ExpressiveRail />
        <div class="profile-summary">
          <div class="profile-picture-wrap" tabindex="0" aria-describedby="profile-picture-note">
            <img
              class="profile-picture"
              src="https://github.com/nyxiereal.png?size=160"
              alt="Illustration of a purple raccoon, Nyx's GitHub profile picture"
              width="80"
              height="80"
            >
            <span id="profile-picture-note" class="profile-picture-note" role="tooltip">it's a raccoon, not a cat.</span>
          </div>
          <p>
            hey, i'm <b>nyx</b>.<br>
            i develop stuff that some people use.
          </p>
        </div>
        <ul class="identity-flags" aria-label="Identity and pronouns">
          <li>
            <span class="identity-flag nonbinary-flag" aria-hidden="true"></span>
            <span><b>nonbinary</b><small>outside the man/woman gender binary</small></span>
          </li>
          <li>
            <span class="identity-flag pronoun-flag" aria-hidden="true">T/T</span>
            <span><b>they/them</b><small>the pronouns i use</small></span>
          </li>
          <li class="androsexual-identity">
            <span class="identity-flag androsexual-flag" aria-hidden="true"></span>
            <span><b>androsexual</b><small>attracted to men, but not gay</small></span>
          </li>
        </ul>
        <nav class="socials" aria-label="Social links">
          <a href="https://github.com/nyxiereal" target="_blank" rel="noreferrer">GitHub <span class="link-arrow" aria-hidden="true">↗</span></a>
          <a href="https://twitter.com/nyxiereal" target="_blank" rel="noreferrer">Twitter <span class="link-arrow" aria-hidden="true">↗</span></a>
          <button
            type="button"
            class="social-link social-copy"
            :class="{
              reveal: isDiscordHovered || discordCopyStatus !== 'idle',
              copied: discordCopyStatus === 'copied',
            }"
            @mouseenter="isDiscordHovered = true"
            @mouseleave="isDiscordHovered = false"
            @focus="isDiscordHovered = true"
            @blur="isDiscordHovered = false"
            @click="copyDiscordHandle"
            :aria-label="discordCopyStatus === 'copied' ? 'Copied @n7e3 to clipboard' : 'Copy Discord handle @n7e3'"
          >
            <span>Discord</span>
            <span class="discord-popover" role="status" aria-live="polite">{{ discordPopoverText }}</span>
            <span class="link-arrow" aria-hidden="true">↗</span>
          </button>
        </nav>
      </div>
    </section>

    <section class="project-preview" aria-labelledby="project-preview-title">
      <div class="project-heading">
        <h2 id="project-preview-title">Stuff I made.</h2>
      </div>

      <div class="project-grid">
        <a
          v-for="(project, index) in projects"
          :key="project.name"
          class="project-card"
          :class="[project.className, { 'before-abandoned': projects[index + 1]?.abandoned }]"
          :href="project.url"
          target="_blank"
          rel="noreferrer"
        >
          <span v-if="project.abandoned" class="grave" aria-label="Abandoned project">
            <b>RIP</b>
          </span>
          <span v-if="project.abandoned" class="grave-grass" aria-hidden="true">
            <i v-for="strand in 7" :key="strand"></i>
          </span>
          <span class="project-meta">{{ project.language }}</span>
          <h3>{{ project.name }}</h3>
          <p>{{ project.description }}</p>
          <span class="project-card-footer">
            <span class="project-card-stats">
              <span
                class="project-card-stat"
              >
                <span class="sr-only">{{ projectMetricLabel(stats[project.repo]?.stars, 'Stars') }}</span>
                <AppIcon name="star" />
                <b aria-hidden="true">{{ stats[project.repo]?.stars.value }}</b>
                <small aria-hidden="true">Stars</small>
              </span>
              <span
                v-if="project.downloads"
                class="project-card-stat"
              >
                <span class="sr-only">{{ projectMetricLabel(stats[project.repo]?.downloads, 'Downloads') }}</span>
                <AppIcon name="download" />
                <b aria-hidden="true">{{ stats[project.repo]?.downloads?.value }}</b>
                <small aria-hidden="true">Downloads</small>
              </span>
            </span>
            <AppIcon name="arrow" />
          </span>
        </a>
      </div>
    </section>
  </article>
</template>

<style scoped>
.home-page {
  width: min(1380px, calc(100% - 2rem));
  max-width: 100%;
  margin-inline: auto;
  overflow-x: clip;
  padding: clamp(2rem, 4vh, 3.5rem) clamp(0rem, 2vw, 2rem) clamp(4rem, 8vh, 7rem);
}

.hero {
  position: relative;
}

h1 {
  width: max-content;
  margin: 0;
  font-size: clamp(4.6rem, 11.7vw, 11rem);
  font-weight: 900;
  line-height: 0.68;
  letter-spacing: -0.09em;
}

h1 > span {
  display: block;
  width: max-content;
}

.make-line {
  position: relative;
  z-index: 2;
}

.make-line small {
  position: absolute;
  right: 0.1em;
  bottom: 0.1rem;
  color: var(--orange);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(0.8rem, 1.1vw, 1.15rem);
  font-style: italic;
  font-weight: 700;
  letter-spacing: 0;
}

.useful-line {
  margin-left: 8%;
  padding: 0 0.12em 0.04em 0.07em;
  background: var(--blue);
  color: var(--bg);
  font-family: Georgia, 'Times New Roman', serif;
  font-style: italic;
  font-weight: 400;
  transform: rotate(-1.5deg);
}

.things-wrap {
  position: relative;
  margin-left: 16%;
}

.things-line {
  display: block;
  color: transparent;
  letter-spacing: -0.035em;
  -webkit-text-stroke: 2px var(--orange);
  cursor: pointer;
  transition: color 180ms ease, text-shadow 180ms ease, -webkit-text-stroke-color 180ms ease;
}

.things-link {
  display: block;
}

.things-t {
  display: inline-block;
  margin-right: 0.055em;
}

.things-link:hover .things-line,
.things-link:focus-visible .things-line {
  color: var(--orange);
  -webkit-text-stroke-color: var(--orange);
  text-shadow: 0 0 0.055em color-mix(in srgb, var(--orange) 28%, transparent);
}

.things-link > .app-icon {
  position: absolute;
  right: 0.01em;
  bottom: 0.53em;
  z-index: 2;
  width: clamp(1rem, 0.18em, 1.8rem);
  height: clamp(1rem, 0.18em, 1.8rem);
  fill: transparent;
  stroke: var(--orange);
  stroke-linejoin: round;
  stroke-width: 1.35;
  transition: fill 180ms ease, filter 180ms ease;
}

.things-link:hover > .app-icon,
.things-link:focus-visible > .app-icon {
  fill: var(--orange);
  filter: drop-shadow(0 0 0.12em color-mix(in srgb, var(--orange) 30%, transparent));
}

.things-link:focus-visible {
  outline: none;
}

.intro {
  position: absolute;
  right: 2%;
  bottom: 4%;
  width: min(29rem, 31%);
  padding-left: 1.7rem;
}

.intro p {
  margin: 0;
  color: var(--muted);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1rem, 1.45vw, 1.28rem);
  line-height: 1.55;
}

.profile-summary {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.profile-picture-wrap {
  position: relative;
  flex: 0 0 auto;
  width: 5rem;
  height: 5rem;
}

.profile-picture {
  display: block;
  width: 5rem;
  height: 5rem;
  border: 2px solid var(--ink);
  object-fit: cover;
  transform: rotate(-2deg);
}

.profile-picture-note {
  position: absolute;
  left: 0;
  bottom: calc(100% + 0.65rem);
  z-index: 3;
  width: max-content;
  max-width: min(15rem, 75vw);
  padding: 0.38rem 0.52rem;
  border: 1px solid var(--orange);
  background: var(--bg);
  color: var(--orange);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 0.72rem;
  font-style: italic;
  font-weight: 700;
  line-height: 1.2;
  opacity: 0;
  pointer-events: none;
  transform: translateY(0.25rem);
  transition: opacity 150ms ease, transform 150ms ease;
}

.profile-picture-note::before,
.discord-popover::before {
  content: '';
  position: absolute;
  bottom: -0.26rem;
  width: 0.26rem;
  height: 0.26rem;
  border: 1px solid currentColor;
  background: var(--bg);
  transform: rotate(45deg);
}

.profile-picture-note::before {
  left: 1.1rem;
}

.profile-picture-wrap:hover .profile-picture-note,
.profile-picture-wrap:focus .profile-picture-note {
  opacity: 1;
  transform: translateY(0);
}

.profile-picture-wrap:focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 4px;
}

.intro b {
  color: var(--orange);
}

.identity-flags {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  margin: 1.1rem 0 0;
  padding: 0;
  list-style: none;
}

.identity-flags li {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 0.55rem;
  padding: 0.42rem;
  border: 1px solid var(--ink);
  color: var(--muted);
  font-size: 0.62rem;
  font-weight: 700;
  line-height: 1.15;
  text-transform: uppercase;
}

.identity-flags .androsexual-identity {
  grid-column: 1 / -1;
}

.identity-flags b {
  display: block;
  font-size: 0.65rem;
}

.identity-flags small {
  display: block;
  margin-top: 0.18rem;
  color: var(--muted);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 0.68rem;
  font-style: italic;
  font-weight: 400;
  text-transform: none;
}

.identity-flag {
  flex: 0 0 auto;
  width: 2.5rem;
  height: 1.55rem;
  border: 1px solid var(--ink);
}

.nonbinary-flag {
  background: linear-gradient(to bottom, #fff430 0 25%, #fff 25% 50%, #9c59d1 50% 75%, #2d2d2d 75%);
}

.pronoun-flag {
  display: grid;
  place-items: center;
  background: var(--ink);
  color: var(--bg);
  font-size: 0.58rem;
  font-weight: 900;
  letter-spacing: 0.08em;
}

.androsexual-flag {
  background: linear-gradient(to bottom, #00ccff 0 33.333%, #603524 33.333% 66.666%, #b899df 66.666%);
}

.socials {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem 1.25rem;
  margin-top: 1.25rem;
}

.socials .social-link,
.socials a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  border: 0;
  border-bottom: 1px solid currentColor;
  color: var(--ink);
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: uppercase;
  transition: color 150ms ease;
}

.link-arrow {
  color: currentColor;
}

.social-link {
  position: relative;
  background: transparent;
  padding-inline: 0;
  cursor: pointer;
  font-family: inherit;
}

.discord-popover {
  position: absolute;
  left: 2rem;
  top: -1.35rem;
  z-index: 2;
  padding: 0.12rem 0.33rem;
  border: 1px solid currentColor;
  background: var(--bg);
  color: var(--ink);
  font-size: 0.56rem;
  font-weight: 800;
  letter-spacing: 0;
  white-space: nowrap;
  line-height: 1;
  text-transform: none;
  opacity: 0;
  pointer-events: none;
  transform: translateY(2px);
  transition: opacity 300ms cubic-bezier(0.22, 1, 0.36, 1), transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.social-copy.reveal .discord-popover,
.social-copy.copied .discord-popover {
  opacity: 1;
  transform: translateY(0);
}

.discord-popover::before {
  right: 0.52rem;
}

.social-copy:hover,
.social-copy:focus-visible,
.social-copy.reveal,
.socials a:hover {
  color: var(--orange);
}

.social-copy:hover .discord-popover,
.social-copy:focus-visible .discord-popover,
.social-copy.copied .discord-popover {
  color: var(--orange);
  border-color: var(--orange);
}

.social-copy:hover .discord-popover::before,
.social-copy:focus-visible .discord-popover::before,
.social-copy.copied .discord-popover::before {
  border-color: var(--orange);
}

.project-preview {
  margin-top: clamp(5rem, 10vw, 9rem);
}

.project-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 3.3rem;
  padding-bottom: 0.8rem;
  border-bottom: 2px solid var(--ink);
}

.project-heading h2 {
  margin: 0;
}

.project-heading h2 {
  font-size: clamp(2rem, 4vw, 4rem);
  line-height: 0.9;
  letter-spacing: -0.07em;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2px;
  background: var(--ink);
  border: 2px solid var(--ink);
}

.project-card {
  --project-color: var(--blue);
  --project-ink: #fff;
  position: relative;
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  min-height: 15rem;
  padding: 1.2rem;
  background: var(--project-color);
  color: var(--project-ink);
  transition: filter 160ms ease;
}

.project-card:hover {
  filter: brightness(1.05);
}

.project-card:focus-visible {
  z-index: 2;
  outline: 3px solid #11100f;
  outline-offset: -6px;
  box-shadow: inset 0 0 0 6px #fff9ee;
}

.project-card.metrolist { --project-color: #7f52ff; }
.project-card.xtoolbox { --project-color: #54c5f8; --project-ink: #07131d; }
.project-card.metroserver { --project-color: #00add8; --project-ink: #07131d; }
.project-card.packer { --project-color: #3776ab; }

.project-meta {
  font-size: 0.58rem;
  font-weight: 800;
  text-transform: uppercase;
}

.project-card h3 {
  margin: 2.2rem 0 0;
  font-size: clamp(1.45rem, 2.6vw, 2.45rem);
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.project-card p {
  margin: 0.8rem 0 1.5rem;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 0.9rem;
  line-height: 1.45;
}

.project-card-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.7rem;
}

.project-card-stats {
  display: flex;
  gap: 0.4rem;
}

.project-card-stat {
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  gap: 0.02rem 0.3rem;
  min-width: 3.6rem;
  padding: 0.3rem 0.4rem;
  border: 1px solid currentColor;
}

.project-card-stat .app-icon {
  grid-row: 1 / 3;
  font-size: 0.9rem;
}

.project-card-stat b {
  font-size: 0.75rem;
  line-height: 1;
}

.project-card-stat small {
  font-size: 0.38rem;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
}

.project-card-footer > .app-icon {
  flex: 0 0 auto;
  font-size: 1rem;
}

.grave {
  position: absolute;
  z-index: 3;
  top: 0;
  right: 1.2rem;
  display: grid;
  width: 2.8rem;
  height: 3.4rem;
  place-items: center;
  border: 2px solid var(--ink);
  border-bottom-width: 0.55rem;
  border-radius: 1.4rem 1.4rem 0.2rem 0.2rem;
  background: var(--bg);
  color: var(--ink);
  font-size: 0.55rem;
  font-style: normal;
  transform: translateY(-68%);
}

.grave::after {
  position: absolute;
  right: -0.35rem;
  bottom: -0.65rem;
  left: -0.35rem;
  height: 0.35rem;
  content: '';
  background: var(--ink);
}

.grave-grass {
  position: absolute;
  z-index: 2;
  top: 0.2rem;
  right: 4.5rem;
  display: flex;
  align-items: flex-end;
  gap: 0.13rem;
  height: 1.15rem;
  color: var(--project-ink);
  pointer-events: none;
}

.grave-grass i {
  width: 0.12rem;
  height: 0.6rem;
  border-radius: 100% 100% 0 0;
  background: currentColor;
  transform-origin: bottom center;
}

.grave-grass i:nth-child(1) { height: 0.55rem; transform: rotate(-36deg); }
.grave-grass i:nth-child(2) { height: 0.9rem; transform: rotate(-23deg); }
.grave-grass i:nth-child(3) { height: 0.68rem; transform: rotate(-10deg); }
.grave-grass i:nth-child(4) { height: 1.05rem; }
.grave-grass i:nth-child(5) { height: 0.72rem; transform: rotate(11deg); }
.grave-grass i:nth-child(6) { height: 0.92rem; transform: rotate(24deg); }
.grave-grass i:nth-child(7) { height: 0.58rem; transform: rotate(38deg); }

@media (max-width: 1100px) {
  .intro {
    position: relative;
    right: auto;
    bottom: auto;
    width: min(36rem, 92%);
    margin-top: 3.5rem;
  }
}

@media (max-width: 920px) {
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .home-page {
    padding-top: 2.5rem;
  }

  h1 {
    width: 100%;
    font-size: clamp(3.45rem, 18vw, 5.5rem);
    line-height: 0.76;
    letter-spacing: -0.075em;
  }

  .useful-line {
    margin-left: 2%;
  }

  .things-wrap {
    margin-left: 5%;
  }

  .make-line small {
    top: auto;
    right: auto;
    bottom: 0.16em;
    left: calc(100% + 0.2em);
    transform: none;
  }

  .things-line {
    letter-spacing: -0.015em;
    -webkit-text-stroke-width: 1.5px;
  }

  .things-link > .app-icon {
    right: 0.01em;
    bottom: 0.52em;
  }

  .intro {
    margin-top: 3rem;
  }

  .project-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.8rem;
  }

  .project-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .project-card {
    min-height: 13rem;
  }

  .project-card.before-abandoned .project-card-footer > .app-icon {
    margin-right: 4.5rem;
  }
}

@media (max-width: 420px) {
  .identity-flags {
    grid-template-columns: minmax(0, 1fr);
  }

  .identity-flags .androsexual-identity {
    grid-column: auto;
  }
}
</style>
