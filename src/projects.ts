interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  title: string
  description: string
  language: string
  abandoned?: boolean
  repo?: string
  links: ProjectLink[]
}

const github = (repo: string): ProjectLink => ({
  label: 'Source',
  url: `https://github.com/${repo}`,
})

const website = (url: string): ProjectLink => ({ label: 'Visit', url })

export const projects: Project[] = [
  {
    title: 'Metrolist',
    description: 'A YouTube Music client for Android, following Material 3 guidelines.',
    language: 'Kotlin',
    repo: 'MetrolistGroup/Metrolist',
    links: [website('https://metrolist.cc'), github('MetrolistGroup/Metrolist')],
  },
  {
    title: 'metroserver',
    description: "A high-performance WebSocket server for Metrolist's Listen Together feature.",
    language: 'Go',
    repo: 'MetrolistGroup/metroserver',
    links: [github('MetrolistGroup/metroserver')],
  },
  {
    title: 'XToolBox',
    description: 'A retired Windows 10 and 11 optimization utility.',
    language: 'Dart',
    abandoned: true,
    repo: 'nyxiereal/XToolbox',
    links: [github('nyxiereal/XToolbox')],
  },
  {
    title: 'ReVancedPacker',
    description: 'A retired Windows utility for repacking applications using ReVanced.',
    language: 'Python',
    abandoned: true,
    repo: 'nyxiereal/ReVancedPacker',
    links: [github('nyxiereal/ReVancedPacker')],
  },
  {
    title: 'Docs',
    description: 'Documentation for my projects, alongside other resources and notes.',
    language: 'TypeScript',
    repo: 'nyxiereal/docs',
    links: [website('https://docs.meowery.eu'), github('nyxiereal/docs')],
  },
  {
    title: 'userfiles',
    description: 'A collection of userscripts and userstyles I have made.',
    language: 'JavaScript',
    repo: 'nyxiereal/userfiles',
    links: [website('https://greasyfork.org/en/users/1444359-nyxiereal'), github('nyxiereal/userfiles')],
  },
  {
    title: 'AliucordPlugins',
    description: 'A collection of plugins I have made for Aliucord.',
    language: 'Kotlin',
    repo: 'nyxiereal/AliucordPlugins',
    links: [github('nyxiereal/AliucordPlugins')],
  },
  {
    title: 'pekky',
    description: 'A retired alternative application for the PEKA system.',
    language: 'Dart',
    abandoned: true,
    repo: 'nyxiereal/pekky',
    links: [github('nyxiereal/pekky')],
  },
  {
    title: 'Basalt',
    description: 'An alternative application for the eduVulcan system.',
    language: 'Kotlin',
    links: [website('https://docs.meowery.eu/projects/Basalt/Index.html')],
  },
]
