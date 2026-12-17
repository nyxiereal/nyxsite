<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getGithubUser, type GithubUser } from '../composables/friendProfiles'

interface FriendConfig {
  username: string
  displayName: string
  note: string
  avatarUrl: string
}

interface FriendState {
  loading: boolean
  error: string | null
  data: GithubUser | null
}

const friends: FriendConfig[] = [
  {
    username: 'l6t9',
    displayName: 'Lamp',
    note: 'Cool person I know who builds awesome stuff.',
    avatarUrl: '/art/lamp.jpg',
  },
]

const states = ref<FriendState[]>(
  friends.map(() => ({ loading: true, error: null, data: null })),
)

const controller = new AbortController()
let requestTimeout: ReturnType<typeof setTimeout> | null = null
let disposed = false

onMounted(async () => {
  requestTimeout = setTimeout(() => controller.abort(), 8000)

  await Promise.all(
    friends.map(async (friend, index) => {
      try {
        const profile = await getGithubUser(friend.username, controller.signal)

        states.value[index] = {
          loading: false,
          error: null,
          data: profile,
        }
      } catch {
        if (disposed) return
        states.value[index] = {
          loading: false,
          error: 'Live GitHub data is currently unavailable.',
          data: null,
        }
      }
    }),
  )

  if (requestTimeout) clearTimeout(requestTimeout)
  requestTimeout = null
})

onBeforeUnmount(() => {
  disposed = true
  controller.abort()
  if (requestTimeout) clearTimeout(requestTimeout)
})
</script>

<template>
  <article v-for="(friend, index) in friends" :key="friend.username" class="profile">
    <img :src="states[index].data?.avatar_url || friend.avatarUrl" :alt="`${friend.displayName}'s profile picture`">
    <h3>{{ friend.displayName }}</h3>
    <small>@{{ friend.username }}</small>
    <p>{{ states[index].data?.bio || friend.note }}</p>
    <div v-if="states[index].loading" class="placeholder" aria-label="Loading GitHub details"></div>
    <small v-else-if="states[index].error">{{ states[index].error }}</small>
    <small v-else-if="states[index].data">
      {{ states[index].data.followers }} followers · {{ states[index].data.following }} following ·
      {{ states[index].data.public_repos }} repos
      <template v-if="states[index].data.location"> · {{ states[index].data.location }}</template>
    </small>
    <nav>
      <a :href="states[index].data?.html_url || `https://github.com/${friend.username}`" target="_blank" rel="noreferrer">
        GitHub profile ↗
      </a>
    </nav>
  </article>
</template>
