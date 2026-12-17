import { onMounted, onScopeDispose, ref } from 'vue'

export interface ProjectMetric {
  status: 'loading' | 'ready' | 'error'
  value: string
}

export interface ProjectStats {
  stars: ProjectMetric
  downloads: ProjectMetric
}

type Metric = keyof ProjectStats

const scales: Record<string, number> = { k: 1e3, m: 1e6, b: 1e9 }

function count(metric: ProjectMetric) {
  if (metric.status !== 'ready') return -1
  const suffix = metric.value.slice(-1).toLowerCase()
  return parseFloat(metric.value) * (scales[suffix] ?? 1)
}

export function rankProjects<T extends { repo?: string }>(
  projects: readonly T[], stats: Record<string, ProjectStats>, primary: Metric,
) {
  // Wait for the whole ranking so links don't move with each response.
  if (Object.values(stats).some(s => s.stars.status === 'loading' || s.downloads.status === 'loading')) {
    return null
  }
  const secondary = primary === 'stars' ? 'downloads' : 'stars'
  return [...projects].sort((a, b) => {
    if (!a.repo || !b.repo) return Number(!!b.repo) - Number(!!a.repo)
    const left = stats[a.repo]
    const right = stats[b.repo]
    return count(right[primary]) - count(left[primary]) || count(right[secondary]) - count(left[secondary])
  })
}

export function projectMetricLabel(metric: ProjectMetric, name: string) {
  if (metric.status === 'loading') return `${name} loading`
  if (metric.status === 'error') return `${name} unavailable`
  return `${metric.value} ${name}`
}

export function parseMetric(kind: Metric, message: unknown): string {
  // Shields returns a successful response with this message for repositories without releases.
  if (kind === 'downloads' && message === 'no releases found') return '0'
  if (typeof message !== 'string' || !/^\d+(?:\.\d+)?[kmb]?$/i.test(message)) {
    throw new Error('Invalid project count')
  }
  return message
}

const metricCache = new Map<string, string>()
const loadingMetric = (): ProjectMetric => ({ status: 'loading', value: '' })

export function useProjectStats(projects: readonly { repo?: string }[]) {
  const stats = ref<Record<string, ProjectStats>>({})
  for (const { repo } of projects) {
    if (repo) stats.value[repo] = { stars: loadingMetric(), downloads: loadingMetric() }
  }

  const controller = new AbortController()
  let timeout: ReturnType<typeof setTimeout> | undefined
  let disposed = false

  async function loadMetric(repo: string, kind: Metric) {
    const url = `https://img.shields.io/github/${kind}/${repo}${kind === 'downloads' ? '/total' : ''}.json`
    try {
      let value = metricCache.get(url)
      if (value === undefined) {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`Metric request failed with ${response.status}`)
        value = parseMetric(kind, (await response.json()).message)
        metricCache.set(url, value)
      }
      if (!disposed) stats.value[repo][kind] = { status: 'ready', value }
    } catch {
      if (!disposed) stats.value[repo][kind] = { status: 'error', value: 'N/A' }
    }
  }

  onMounted(async () => {
    timeout = setTimeout(() => controller.abort(), 8000)
    await Promise.all(Object.keys(stats.value).flatMap(repo => [
      loadMetric(repo, 'stars'),
      loadMetric(repo, 'downloads'),
    ]))
    clearTimeout(timeout)
  })

  onScopeDispose(() => {
    disposed = true
    clearTimeout(timeout)
    controller.abort()
  })

  return stats
}
