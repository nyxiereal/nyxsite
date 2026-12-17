import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { defineComponent } from 'vue'
import { parseMetric, rankProjects, useProjectStats, type ProjectStats } from '../src/composables/useProjectStats'

const harness = (repo: string) => defineComponent({
  setup() {
    return { stats: useProjectStats([{ repo }]) }
  },
  template: '<div />',
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('project statistics', () => {
  test('loads star and download values', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(
      JSON.stringify({ message: '42' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    )))

    const repo = 'example/success'
    const wrapper = mount(harness(repo))
    await flushPromises()

    const stats = wrapper.vm.stats as Record<string, ProjectStats>
    expect(stats[repo].stars).toEqual({ status: 'ready', value: '42' })
    expect(stats[repo].downloads).toEqual({ status: 'ready', value: '42' })
    wrapper.unmount()
  })

  test('exposes failed requests instead of leaving a loading placeholder', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 503 })))

    const repo = 'example/failure'
    const wrapper = mount(harness(repo))
    await flushPromises()

    const stats = wrapper.vm.stats as Record<string, ProjectStats>
    expect(stats[repo].stars).toEqual({ status: 'error', value: 'N/A' })
    expect(stats[repo].downloads).toEqual({ status: 'error', value: 'N/A' })
    wrapper.unmount()
  })

  test('aborts stalled requests after the timeout', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('fetch', vi.fn((_url: string, init?: RequestInit) => new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')))
    })))

    const repo = 'example/timeout'
    const wrapper = mount(harness(repo))
    await vi.advanceTimersByTimeAsync(8000)
    await flushPromises()

    const stats = wrapper.vm.stats as Record<string, ProjectStats>
    expect(stats[repo].stars.status).toBe('error')
    expect(stats[repo].downloads.status).toBe('error')
    wrapper.unmount()
  })
})

describe('Shields responses', () => {
  test('accepts compact counts and zero GitHub release downloads', () => {
    expect(parseMetric('stars', '0')).toBe('0')
    expect(parseMetric('stars', '16k')).toBe('16k')
    expect(parseMetric('downloads', '1.2M')).toBe('1.2M')
    expect(parseMetric('downloads', 'no releases found')).toBe('0')
  })

  test('rejects failures returned as successful badge responses', () => {
    expect(() => parseMetric('stars', 'no releases found')).toThrow()
    for (const message of [undefined, '', 'repo not found', 'inaccessible', '42 errors']) {
      expect(() => parseMetric('downloads', message)).toThrow()
    }
  })
})

describe('project rankings', () => {
  const ready = (value: string) => ({ status: 'ready', value } as const)
  const projects = [{ repo: 'a' }, { repo: 'b' }, { repo: 'c' }, { repo: 'd' }, { repo: 'e' }]
  const stats: Record<string, ProjectStats> = {
    a: { stars: ready('905'), downloads: ready('1.2M') },
    b: { stars: ready('2K'), downloads: ready('999k') },
    c: { stars: ready('2k'), downloads: ready('1.2m') },
    d: { stars: ready('9'), downloads: ready('1B') },
    e: { stars: ready('0'), downloads: ready('0') },
  }

  test('sorts by stars and breaks ties by downloads without changing the catalog', () => {
    const ranked = rankProjects(projects, stats, 'stars')
    expect(ranked?.map(p => p.repo)).toEqual(['c', 'b', 'a', 'd', 'e'])
    expect(projects[0].repo).toBe('a')
  })

  test('takes the top three by downloads across the full list and breaks ties by stars', () => {
    const ranked = rankProjects(projects, stats, 'downloads')
    expect(ranked?.slice(0, 3).map(p => p.repo)).toEqual(['d', 'c', 'a'])
  })

  test('waits for pending counts, then puts unavailable counts after zero and closed source last', () => {
    const all = [{ repo: undefined }, ...projects]
    const partial: Record<string, ProjectStats> = {
      ...stats, d: { ...stats.d, downloads: { status: 'loading', value: '' } },
    }
    expect(rankProjects(all, partial, 'downloads')).toBeNull()
    partial.d.downloads = { status: 'error', value: 'N/A' }
    expect(rankProjects(all, partial, 'downloads')?.slice(-3).map(p => p.repo)).toEqual(['e', 'd', undefined])
  })
})
