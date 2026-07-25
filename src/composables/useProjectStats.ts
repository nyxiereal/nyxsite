import { onMounted, onScopeDispose, ref } from 'vue'

interface ProjectWithStats {
  repo?: string
  downloads?: boolean
}

export interface ProjectMetric {
  status: 'loading' | 'ready' | 'error'
  value: string
}

export interface ProjectStats {
  stars: ProjectMetric
  downloads: ProjectMetric | null
}

export function projectMetricLabel(metric: ProjectMetric | null | undefined, name: string) {
  if (!metric || metric.status === 'loading') return `${name} loading`
  if (metric.status === 'error') return `${name} unavailable`
  return `${metric.value} ${name.toLowerCase()}`
}

interface ShieldsResponse {
  message: string
}

const metricCache = new Map<string, string>()

const loadingMetric = (): ProjectMetric => ({ status: 'loading', value: '--' })

const fetchMetric = async (url: string, signal: AbortSignal) => {
  const cached = metricCache.get(url)
  if (cached) return cached

  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Metric request failed with ${response.status}`)

  const { message } = await response.json() as ShieldsResponse
  if (typeof message !== 'string' || !message.trim()) throw new Error('Metric response was invalid')

  metricCache.set(url, message)
  return message
}

export const useProjectStats = (projects: readonly ProjectWithStats[]) => {
  const stats = ref<Record<string, ProjectStats>>(
    Object.fromEntries(
      projects.flatMap((project) => project.repo
        ? [[project.repo, {
            stars: loadingMetric(),
            downloads: project.downloads ? loadingMetric() : null,
          }]]
        : []),
    ),
  )

  const controller = new AbortController()
  let timeout: ReturnType<typeof setTimeout> | null = null
  let disposed = false

  const loadMetric = async (repo: string, kind: 'stars' | 'downloads', url: string) => {
    try {
      const value = await fetchMetric(url, controller.signal)
      const project = stats.value[repo]
      if (project) project[kind] = { status: 'ready', value }
    } catch {
      if (disposed) return
      const project = stats.value[repo]
      if (project) project[kind] = { status: 'error', value: 'N/A' }
    }
  }

  onMounted(async () => {
    timeout = setTimeout(() => controller.abort(), 8000)

    await Promise.all(projects.flatMap((project) => {
      if (!project.repo) return []

      const requests = [
        loadMetric(
          project.repo,
          'stars',
          `https://img.shields.io/github/stars/${project.repo}.json`,
        ),
      ]

      if (project.downloads) {
        requests.push(loadMetric(
          project.repo,
          'downloads',
          `https://img.shields.io/github/downloads/${project.repo}/total.json`,
        ))
      }

      return requests
    }))

    if (timeout) clearTimeout(timeout)
    timeout = null
  })

  onScopeDispose(() => {
    disposed = true
    controller.abort()
    if (timeout) clearTimeout(timeout)
  })

  return stats
}
