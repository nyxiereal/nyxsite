import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import App from './App.vue'
import About from './pages/About.vue'
import Friends from './pages/Friends.vue'
import Home from './pages/Home.vue'
import NotFound from './pages/NotFound.vue'
import Projects from './pages/Projects.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Home,
      meta: { title: 'Nyx (real)', description: "Hey, I'm Nyx. I develop stuff that some people use." },
    },
    {
      name: 'about',
      path: '/about',
      components: { default: Home, dialog: About },
      meta: { heading: 'About me', title: 'About / Nyx', description: 'About Nyx and where to find me.' },
    },
    {
      name: 'projects',
      path: '/projects',
      components: { default: Home, dialog: Projects },
      meta: { heading: 'Projects', title: 'Work / Nyx', description: 'Software projects made and maintained by Nyx.' },
    },
    {
      path: '/friends',
      components: { default: Home, dialog: Friends },
      meta: { heading: 'Friends', title: 'Friends / Nyx', description: 'People Nyx recommends checking out.' },
    },
    {
      path: '/:pathMatch(.*)*',
      components: { default: Home, dialog: NotFound },
      meta: { heading: '404', title: 'Not found / Nyx', description: 'This page does not exist.' },
    },
  ],
  scrollBehavior: (to, _from, savedPosition) => {
    if (to.meta.heading) return false
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const title = String(to.meta.title)
  const description = String(to.meta.description)
  document.title = title
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', description)
  document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', title)
  document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', description)
  document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute('content', title)
  document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute('content', description)
  const canonicalUrl = new URL(to.path, window.location.origin).href
  document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', canonicalUrl)
  document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', canonicalUrl)
})

createApp(App).use(router).mount('#app')
