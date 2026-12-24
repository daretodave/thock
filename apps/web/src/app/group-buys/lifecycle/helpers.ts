import type { GroupBuy } from '@thock/data'

/** Fixed editorial order for the six-stage lifecycle index. */
export const LIFECYCLE_STAGES = [
  'live',
  'announced',
  'delayed',
  'closed',
  'shipped',
  'cancelled',
] as const

export type LifecycleStage = (typeof LIFECYCLE_STAGES)[number]

export type GroupBuyLifecycleBuckets = Record<LifecycleStage, GroupBuy[]>

/**
 * `live` / `announced` / `delayed` sort by `startDate` asc (next to
 * start first); `closed` / `shipped` / `cancelled` sort by `endDate`
 * desc (most recently ended first). Both tie-break on `name` asc.
 * Mirrors the sort-field choice spelled out in spec 16's Design.
 */
const STAGE_SORT_FIELD: Record<LifecycleStage, 'startDate' | 'endDate'> = {
  live: 'startDate',
  announced: 'startDate',
  delayed: 'startDate',
  closed: 'endDate',
  shipped: 'endDate',
  cancelled: 'endDate',
}

function emptyBuckets(): GroupBuyLifecycleBuckets {
  return {
    live: [],
    announced: [],
    delayed: [],
    closed: [],
    shipped: [],
    cancelled: [],
  }
}

/**
 * Group every group buy into its six raw `status` buckets — not the
 * derived live/announced/ended partition `../helpers.ts` computes for
 * the canonical `/group-buys` index. `delayed` and `cancelled` get
 * their own buckets here (spec 16's entire point); nothing is folded
 * or capped. Pure helper extracted out of `page.tsx` to satisfy
 * Next.js's route-typing rule and for unit testing.
 */
export function groupGroupBuysByLifecycleStage(
  groupBuys: GroupBuy[],
): GroupBuyLifecycleBuckets {
  const buckets = emptyBuckets()

  for (const gb of groupBuys) {
    buckets[gb.status].push(gb)
  }

  for (const stage of LIFECYCLE_STAGES) {
    const field = STAGE_SORT_FIELD[stage]
    const ascending = field === 'startDate'
    buckets[stage].sort((a, b) => {
      const cmp = a[field].localeCompare(b[field])
      const dateCmp = ascending ? cmp : -cmp
      if (dateCmp !== 0) return dateCmp
      return a.name.localeCompare(b.name)
    })
  }

  return buckets
}
