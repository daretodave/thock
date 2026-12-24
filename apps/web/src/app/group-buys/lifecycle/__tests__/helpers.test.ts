import { describe, expect, it } from 'vitest'
import type { GroupBuy } from '@thock/data'
import { groupGroupBuysByLifecycleStage, LIFECYCLE_STAGES } from '../helpers'

function makeGroupBuy(overrides: Partial<GroupBuy> & { slug: string; status: GroupBuy['status']; startDate: string; endDate: string }): GroupBuy {
  return {
    name: overrides.slug,
    vendorSlug: 'vendor',
    productSlug: null,
    productKind: 'board',
    region: 'global',
    url: 'https://example.com',
    heroImage: null,
    heroImageAlt: null,
    description: 'A test group buy for unit testing purposes only.',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  }
}

describe('groupGroupBuysByLifecycleStage', () => {
  it('returns all six stage keys, even with no input', () => {
    const buckets = groupGroupBuysByLifecycleStage([])
    expect(Object.keys(buckets).sort()).toEqual([...LIFECYCLE_STAGES].sort())
    for (const stage of LIFECYCLE_STAGES) {
      expect(buckets[stage]).toEqual([])
    }
  })

  it('routes each status to its own bucket, not a derived live/announced/ended partition', () => {
    const gbs: GroupBuy[] = [
      makeGroupBuy({ slug: 'a', status: 'live', startDate: '2026-05-01', endDate: '2026-05-20' }),
      makeGroupBuy({ slug: 'b', status: 'announced', startDate: '2026-06-01', endDate: '2026-06-30' }),
      makeGroupBuy({ slug: 'c', status: 'delayed', startDate: '2026-04-01', endDate: '2026-04-30' }),
      makeGroupBuy({ slug: 'd', status: 'closed', startDate: '2026-03-01', endDate: '2026-03-31' }),
      makeGroupBuy({ slug: 'e', status: 'shipped', startDate: '2026-02-01', endDate: '2026-02-28' }),
      makeGroupBuy({ slug: 'f', status: 'cancelled', startDate: '2026-01-01', endDate: '2026-01-31' }),
    ]
    const buckets = groupGroupBuysByLifecycleStage(gbs)
    expect(buckets.live.map((g) => g.slug)).toEqual(['a'])
    expect(buckets.announced.map((g) => g.slug)).toEqual(['b'])
    expect(buckets.delayed.map((g) => g.slug)).toEqual(['c'])
    expect(buckets.closed.map((g) => g.slug)).toEqual(['d'])
    expect(buckets.shipped.map((g) => g.slug)).toEqual(['e'])
    expect(buckets.cancelled.map((g) => g.slug)).toEqual(['f'])
  })

  it('keeps a delayed-but-expired buy in the delayed bucket, unlike the main partition', () => {
    // `../helpers.ts`'s `partitionGroupBuys` treats every `delayed`
    // record as "live" regardless of `endDate` (active-but-late).
    // This page's whole point is to surface `delayed` as its own
    // group instead, so an expired delayed buy must NOT leak into
    // `live`.
    const gb = makeGroupBuy({ slug: 'expired-delay', status: 'delayed', startDate: '2026-01-01', endDate: '2026-01-31' })
    const buckets = groupGroupBuysByLifecycleStage([gb])
    expect(buckets.delayed.map((g) => g.slug)).toEqual(['expired-delay'])
    expect(buckets.live).toEqual([])
  })

  it('sorts live/announced/delayed buckets by startDate asc, name asc tie-break', () => {
    const gbs: GroupBuy[] = [
      makeGroupBuy({ slug: 'z-later', name: 'z-later', status: 'live', startDate: '2026-05-20', endDate: '2026-06-01' }),
      makeGroupBuy({ slug: 'a-sooner', name: 'a-sooner', status: 'live', startDate: '2026-05-01', endDate: '2026-06-01' }),
      makeGroupBuy({ slug: 'm-same', name: 'm-same', status: 'live', startDate: '2026-05-20', endDate: '2026-06-01' }),
    ]
    const { live } = groupGroupBuysByLifecycleStage(gbs)
    expect(live.map((g) => g.slug)).toEqual(['a-sooner', 'm-same', 'z-later'])
  })

  it('sorts closed/shipped/cancelled buckets by endDate desc, name asc tie-break', () => {
    const gbs: GroupBuy[] = [
      makeGroupBuy({ slug: 'older', name: 'older', status: 'closed', startDate: '2026-03-01', endDate: '2026-03-31' }),
      makeGroupBuy({ slug: 'newer', name: 'newer', status: 'closed', startDate: '2026-04-01', endDate: '2026-04-30' }),
      makeGroupBuy({ slug: 'z-tie', name: 'z-tie', status: 'closed', startDate: '2026-04-01', endDate: '2026-04-30' }),
    ]
    const { closed } = groupGroupBuysByLifecycleStage(gbs)
    expect(closed.map((g) => g.slug)).toEqual(['newer', 'z-tie', 'older'])
  })

  it('does not cap any bucket (unlike the main index\'s 6-item ended cap)', () => {
    const gbs: GroupBuy[] = Array.from({ length: 8 }, (_, i) =>
      makeGroupBuy({ slug: `closed-${i}`, status: 'closed', startDate: '2026-03-01', endDate: `2026-03-${String(i + 1).padStart(2, '0')}` }),
    )
    const { closed } = groupGroupBuysByLifecycleStage(gbs)
    expect(closed).toHaveLength(8)
  })
})
