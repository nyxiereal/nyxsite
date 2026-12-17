import { readFile, writeFile } from 'node:fs/promises'

interface RouteShell {
  file: string
  path: string
  title: string
  description: string
}

const routeShells: RouteShell[] = [
  {
    file: 'about.html',
    path: '/about',
    title: 'About / Nyx',
    description: 'About Nyx and where to find me.',
  },
  {
    file: 'projects.html',
    path: '/projects',
    title: 'Work / Nyx',
    description: 'Software projects made and maintained by Nyx.',
  },
  {
    file: 'friends.html',
    path: '/friends',
    title: 'Friends / Nyx',
    description: 'People Nyx recommends checking out.',
  },
  {
    file: '404.html',
    path: '/404',
    title: 'Not found / Nyx',
    description: 'This page does not exist.',
  },
]

const source = await readFile(new URL('./dist/index.html', import.meta.url), 'utf8')

for (const route of routeShells) {
  const url = `https://nyxsite.vercel.app${route.path}`
  const html = source
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${route.title}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${route.description}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${route.description}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${route.title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${route.description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)

  await writeFile(new URL(`./dist/${route.file}`, import.meta.url), html)
}
