<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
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
    avatarUrl: 'https://avatars.githubusercontent.com/u/158360149?v=4',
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
  <article class="page friends-page">
    <header class="page-header">
      <p class="eyebrow">02/FRIENDS</p>
      <h1 class="page-title">Friends<span>.</span></h1>
    </header>

    <ul class="friend-list" role="list">
      <li v-for="(friend, index) in friends" :key="friend.username" class="friend-row">
        <div class="friend-portrait">
          <img
            :src="states[index].data?.avatar_url || friend.avatarUrl"
            :alt="`${friend.displayName}'s profile picture`"
          >
          <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
        </div>

        <div class="friend-details">
          <div class="friend-copy">
            <p class="friend-handle">@{{ friend.username }}</p>
            <h2>{{ friend.displayName }}</h2>
            <p>{{ states[index].data?.bio || friend.note }}</p>
          </div>

          <div class="friend-meta">
            <p v-if="states[index].loading" class="loading-line">Querying GitHub<span>...</span></p>
            <p v-else-if="states[index].error" class="error-line">{{ states[index].error }}</p>

            <dl v-else-if="states[index].data">
              <div>
                <dt>Followers</dt>
                <dd>{{ states[index].data?.followers }}</dd>
              </div>
              <div>
                <dt>Following</dt>
                <dd>{{ states[index].data?.following }}</dd>
              </div>
              <div>
                <dt>Repos</dt>
                <dd>{{ states[index].data?.public_repos }}</dd>
              </div>
              <div v-if="states[index].data?.location">
                <dt>Location</dt>
                <dd>{{ states[index].data?.location }}</dd>
              </div>
            </dl>

            <a
              class="friend-link"
              :href="states[index].data?.html_url || `https://github.com/${friend.username}`"
              :aria-label="`${friend.displayName}'s GitHub profile (opens in a new tab)`"
              target="_blank"
              rel="noreferrer"
            >
              <AppIcon name="github" />
              GitHub profile
              <span class="link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </li>
    </ul>
  </article>
</template>

<style scoped>
.friends-page {
  width: min(1320px, calc(100% - 2rem));
  max-width: 100%;
  margin-inline: auto;
  overflow-x: clip;
  padding: clamp(4rem, 9vw, 8rem) clamp(0rem, 2vw, 2rem) clamp(5rem, 9vw, 8rem);
}

.page-header {
  margin-bottom: clamp(5rem, 10vw, 9rem);
}

.eyebrow {
  margin: 0 0 1.2rem;
  color: var(--orange);
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: uppercase;
}

.page-title {
  margin: 0;
  font-size: clamp(4rem, 10vw, 9rem);
  font-weight: 900;
  line-height: 0.7;
  font-kerning: normal;
  text-transform: uppercase;
}

.page-title span {
  color: currentColor;
}

.friend-list {
  margin: 0;
  padding: 0;
  border: 2px solid var(--ink);
  list-style: none;
}

.friend-row {
  display: grid;
  grid-template-columns: minmax(17rem, 0.72fr) minmax(0, 1.28fr);
  gap: 2px;
  background: var(--ink);
}

.friend-portrait {
  position: relative;
  min-height: 26rem;
  overflow: hidden;
  background: var(--orange);
}

.friend-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.friend-portrait span {
  position: absolute;
  top: 1rem;
  left: 1rem;
  display: grid;
  width: 2.4rem;
  height: 2.4rem;
  place-items: center;
  background: var(--orange);
  color: #11100f;
  font-size: 0.65rem;
  font-weight: 800;
}

.friend-details {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(15rem, 0.8fr);
  gap: clamp(2rem, 5vw, 5rem);
  padding: clamp(2rem, 5vw, 4rem);
  background: var(--blue);
  color: var(--panel-ink);
}

.friend-handle {
  margin: 0 0 0.55rem !important;
  color: var(--panel-ink) !important;
  font-size: 0.65rem !important;
  font-weight: 800;
}

.friend-copy h2 {
  margin: 0;
  font-size: clamp(2.8rem, 7vw, 6rem);
  line-height: 0.9;
  letter-spacing: -0.08em;
  text-transform: uppercase;
}

.friend-copy > p:last-child {
  max-width: 500px;
  margin: 1.2rem 0 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1rem;
  line-height: 1.55;
}

.friend-meta {
  align-self: end;
}

.friend-meta dl {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2rem;
  margin: 0 0 2rem;
}

.friend-meta dl div:last-child:nth-child(4) {
  grid-column: 1 / -1;
}

.friend-meta dt {
  margin-bottom: 0.35rem;
  font-size: 0.55rem;
  font-weight: 800;
  text-transform: uppercase;
}

.friend-meta dd {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 0.9rem;
}

.loading-line,
.error-line {
  margin: 0 0 2rem;
  font-size: 0.67rem;
  font-weight: 800;
}

.friend-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  border-bottom: 1px solid currentColor;
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: uppercase;
}

.link-arrow {
  color: currentColor;
}

.friend-link:hover {
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}

.friend-link:focus-visible {
  outline-color: #fff9ee;
}

@media (max-width: 850px) {
  .friend-row {
    grid-template-columns: 1fr;
  }

  .friend-portrait {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }

  .friend-details {
    grid-template-columns: minmax(0, 1fr) minmax(13rem, 0.75fr);
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 16vw;
  }

  .friend-details {
    grid-template-columns: 1fr;
  }

  .friend-meta dl {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
