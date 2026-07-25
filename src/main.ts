import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import App from './App.vue'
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
      path: '/projects',
      component: Projects,
      meta: { title: 'Work / Nyx', description: 'Software projects made and maintained by Nyx.' },
    },
    {
      path: '/friends',
      component: Friends,
      meta: { title: 'Friends / Nyx', description: 'People Nyx recommends checking out.' },
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFound,
      meta: { title: 'Not found / Nyx', description: 'This page does not exist.' },
    },
  ],
  scrollBehavior: (to, _from, savedPosition) => {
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
