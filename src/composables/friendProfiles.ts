export interface GithubUser {
  avatar_url: string
  html_url: string
  bio: string | null
  followers: number
  following: number
  public_repos: number
  location: string | null
}

const profileCache = new Map<string, GithubUser>()

export async function getGithubUser(username: string, signal: AbortSignal) {
  const cached = profileCache.get(username)
  if (cached) return cached

  const response = await fetch(`https://api.github.com/users/${username}`, { signal })
  if (!response.ok) throw new Error(`GitHub request failed with ${response.status}`)

  const profile = await response.json() as GithubUser
  profileCache.set(username, profile)
  return profile
}
