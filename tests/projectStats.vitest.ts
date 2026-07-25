import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { defineComponent } from 'vue'
import { useProjectStats, type ProjectStats } from '../src/composables/useProjectStats'

const harness = (repo: string) => defineComponent({
  setup() {
    return { stats: useProjectStats([{ repo, downloads: true }]) }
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
    expect(stats[repo].downloads?.status).toBe('error')
    wrapper.unmount()
  })
})
