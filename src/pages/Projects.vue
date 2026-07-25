<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
import ExpressiveRail from '../components/ExpressiveRail.vue'
import { projectMetricLabel, useProjectStats } from '../composables/useProjectStats'

interface ProjectLink {
  label: string
  url: string
}

interface Project {
  title: string
  description: string
  language: string
  color: string
  ink?: string
  abandoned?: boolean
  repo?: string
  downloads?: boolean
  links: ProjectLink[]
}

const github = (repo: string): ProjectLink => ({
  label: 'Source',
  url: `https://github.com/${repo}`,
})

const website = (url: string): ProjectLink => ({ label: 'Visit', url })

const projects: Project[] = [
  {
    title: 'Metrolist',
    description: 'A YouTube Music client for Android, following Material 3 guidelines.',
    language: 'Kotlin',
    color: '#7f52ff',
    repo: 'MetrolistGroup/Metrolist',
    downloads: true,
    links: [website('https://metrolist.cc'), github('MetrolistGroup/Metrolist')],
  },
  {
    title: 'metroserver',
    description: "A high-performance WebSocket server for Metrolist's Listen Together feature.",
    language: 'Go',
    color: '#00add8',
    ink: '#07131d',
    repo: 'MetrolistGroup/metroserver',
    links: [github('MetrolistGroup/metroserver')],
  },
  {
    title: 'XToolBox',
    description: 'A retired Windows 10 and 11 optimization utility.',
    language: 'Dart',
    color: '#54c5f8',
    ink: '#07131d',
    abandoned: true,
    repo: 'nyxiereal/XToolbox',
    downloads: true,
    links: [github('nyxiereal/XToolbox')],
  },
  {
    title: 'ReVancedPacker',
    description: 'A retired Windows utility for repacking applications using ReVanced.',
    language: 'Python',
    color: '#3776ab',
    abandoned: true,
    repo: 'nyxiereal/ReVancedPacker',
    downloads: true,
    links: [github('nyxiereal/ReVancedPacker')],
  },
  {
    title: 'Docs',
    description: 'Documentation for my projects, alongside other resources and notes.',
    language: 'TypeScript',
    color: '#3178c6',
    repo: 'nyxiereal/docs',
    links: [website('https://docs.meowery.eu'), github('nyxiereal/docs')],
  },
  {
    title: 'userfiles',
    description: 'A collection of userscripts and userstyles I have made.',
    language: 'JavaScript',
    color: '#f7df1e',
    ink: '#11100f',
    repo: 'nyxiereal/userfiles',
    links: [website('https://greasyfork.org/en/users/1444359-nyxiereal'), github('nyxiereal/userfiles')],
  },
  {
    title: 'AliucordPlugins',
    description: 'A collection of plugins I have made for Aliucord.',
    language: 'Kotlin',
    color: '#7f52ff',
    repo: 'nyxiereal/AliucordPlugins',
    links: [github('nyxiereal/AliucordPlugins')],
  },
  {
    title: 'pekky',
    description: 'A retired alternative application for the PEKA system.',
    language: 'Dart',
    color: '#54c5f8',
    ink: '#07131d',
    abandoned: true,
    repo: 'nyxiereal/pekky',
    downloads: true,
    links: [github('nyxiereal/pekky')],
  },
  {
    title: 'Basalt',
    description: 'An alternative application for the eduVulcan system.',
    language: 'Kotlin',
    color: '#7f52ff',
    links: [website('https://docs.meowery.eu/projects/Basalt/Index.html')],
  },
]

const stats = useProjectStats(projects)
</script>

<template>
  <article class="work-page">
    <header class="work-heading">
      <p>01/WORK</p>
      <h1><span>PROJECTS.</span></h1>
      <p class="work-intro"><ExpressiveRail />Things I've shipped, maintained, and sometimes buried.</p>
    </header>

    <ol class="project-list" role="list">
      <li
        v-for="(project, index) in projects"
        :key="project.title"
        class="project-row"
        :class="{ abandoned: project.abandoned }"
        :style="{ '--project-color': project.color, '--project-ink': project.ink || '#fff' }"
      >
        <span v-if="project.abandoned" class="grave" aria-label="Abandoned project"><b>RIP</b></span>
        <span v-if="project.abandoned" class="grave-grass" aria-hidden="true">
          <i v-for="strand in 7" :key="strand"></i>
        </span>
        <div class="project-number">
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <b>{{ project.language }}</b>
        </div>
        <div class="project-copy">
          <h2>{{ project.title }}</h2>
          <p>{{ project.description }}</p>
        </div>
        <div class="project-footer">
          <div v-if="project.repo" class="project-stats">
            <span
              class="project-stat"
            >
              <span class="sr-only">{{ projectMetricLabel(stats[project.repo]?.stars, 'Stars') }}</span>
              <AppIcon name="star" />
              <strong aria-hidden="true">{{ stats[project.repo]?.stars.value }}</strong>
              <small aria-hidden="true">Stars</small>
            </span>
            <span
              v-if="project.downloads"
              class="project-stat"
            >
              <span class="sr-only">{{ projectMetricLabel(stats[project.repo]?.downloads, 'Downloads') }}</span>
              <AppIcon name="download" />
              <strong aria-hidden="true">{{ stats[project.repo]?.downloads?.value }}</strong>
              <small aria-hidden="true">Downloads</small>
            </span>
          </div>

          <div class="project-links">
            <a
              v-for="link in project.links"
              :key="link.url"
              :href="link.url"
              :aria-label="`${link.label} ${project.title} (opens in a new tab)`"
              target="_blank"
              rel="noreferrer"
            >
              {{ link.label }} <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </li>
    </ol>
  </article>
</template>

<style scoped>
.work-page {
  width: min(1320px, calc(100% - 2rem));
  max-width: 100%;
  margin-inline: auto;
  overflow-x: clip;
  padding: clamp(4rem, 9vw, 8rem) clamp(0rem, 2vw, 2rem) clamp(5rem, 9vw, 8rem);
}

.work-heading {
  position: relative;
  margin-bottom: clamp(5rem, 10vw, 9rem);
}

.work-heading > p:first-child {
  margin: 0 0 1.2rem;
  color: var(--orange);
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: uppercase;
}

.work-heading h1 {
  margin: 0;
  font-size: clamp(4rem, 10vw, 9rem);
  font-weight: 900;
  line-height: 0.7;
}

.work-heading h1 > span {
  display: block;
  width: max-content;
  font-kerning: normal;
}

.work-intro {
  position: absolute;
  right: 2%;
  bottom: 0;
  width: min(25rem, 32%);
  margin: 0;
  padding-left: 1.7rem;
  color: var(--muted);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1rem, 1.5vw, 1.25rem);
  line-height: 1.5;
}

.project-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2px;
  margin: 0;
  padding: 0;
  background: var(--ink);
  border: 2px solid var(--ink);
  list-style: none;
}

.project-row {
  position: relative;
  display: grid;
  grid-template-columns: 4rem 1fr;
  grid-template-rows: 1fr auto;
  min-width: 0;
  min-height: 18rem;
  padding: 1.35rem;
  background: var(--project-color);
  color: var(--project-ink);
}

.project-row:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.project-number {
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.58rem;
  font-weight: 800;
  text-transform: uppercase;
}

.project-number b {
  white-space: nowrap;
}

.project-copy h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 4.2rem);
  line-height: 0.9;
  letter-spacing: -0.075em;
  overflow-wrap: anywhere;
}

.project-copy p {
  max-width: 32rem;
  margin: 1rem 0 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1rem;
  line-height: 1.45;
}

.project-footer {
  grid-column: 2;
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  flex-wrap: wrap;
}

.project-stats,
.project-links {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.link-arrow {
  color: currentColor;
}

.project-stat {
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  gap: 0.05rem 0.35rem;
  min-width: 4.5rem;
  padding: 0.4rem 0.5rem;
  border: 1px solid currentColor;
}

.project-stat .app-icon {
  grid-row: 1 / 3;
  font-size: 1rem;
}

.project-stat strong {
  font-size: 0.9rem;
  line-height: 1;
}

.project-stat small {
  font-size: 0.45rem;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
}

.project-links {
  align-items: flex-end;
  gap: 1.2rem;
}

.project-links a {
  display: inline-flex;
  align-items: flex-end;
  font-size: 0.62rem;
  font-weight: 800;
  line-height: 1;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2rem;
  text-transform: uppercase;
}

.project-links a:focus-visible {
  outline: 3px solid #11100f;
  outline-offset: 2px;
  box-shadow: 0 0 0 5px #fff9ee;
}

.grave {
  position: absolute;
  z-index: 2;
  top: 0;
  right: 1.4rem;
  display: grid;
  width: 3rem;
  height: 3.7rem;
  place-items: center;
  border: 2px solid var(--ink);
  border-bottom-width: 0.6rem;
  border-radius: 1.5rem 1.5rem 0.2rem 0.2rem;
  background: var(--bg);
  color: var(--ink);
  font-size: 0.55rem;
  transform: translateY(-68%);
}

.grave::after {
  position: absolute;
  right: -0.35rem;
  bottom: -0.7rem;
  left: -0.35rem;
  height: 0.4rem;
  content: '';
  background: var(--ink);
}

.grave-grass {
  position: absolute;
  z-index: 2;
  top: 0.2rem;
  right: 4.8rem;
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

.project-row.abandoned .project-copy {
  padding-right: 5.5rem;
}

@media (max-width: 760px) {
  .work-intro {
    position: relative;
    right: auto;
    width: min(30rem, 90%);
    margin-top: 3rem;
  }

  .project-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .project-row.abandoned .project-copy {
    padding-top: 2.5rem;
    padding-right: 0;
  }

  .project-row:last-child:nth-child(odd) {
    grid-column: auto;
  }
}

@media (max-width: 460px) {
  .work-heading h1 {
    font-size: 16vw;
  }

  .project-row {
    grid-template-columns: 4.75rem minmax(0, 1fr);
    min-height: 16rem;
  }
}
</style>
