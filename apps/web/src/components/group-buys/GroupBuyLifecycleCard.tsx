import Link from 'next/link'
import type { ReactElement } from 'react'
import type { GroupBuy, Vendor } from '@thock/data'
import { getArticleBySlug } from '@/lib/data-runtime'
import type { LifecycleStage } from '@/app/group-buys/lifecycle/helpers'

export type GroupBuyLifecycleCardProps = {
  groupBuy: GroupBuy
  vendor: Vendor | null
  stage: LifecycleStage
}

/**
 * Absolute (never relative/countdown) status-date verb per stage,
 * paired with which date field it reads — Spec 04's "absolute
 * phrasing" rule. `live`/`announced`/`delayed` read `startDate`;
 * `closed`/`shipped`/`cancelled` read `endDate`.
 */
const STAGE_DATE: Record<
  LifecycleStage,
  { field: 'startDate' | 'endDate'; verb: string }
> = {
  live: { field: 'startDate', verb: 'started' },
  announced: { field: 'startDate', verb: 'starts' },
  delayed: { field: 'startDate', verb: 'was due' },
  closed: { field: 'endDate', verb: 'closed' },
  shipped: { field: 'endDate', verb: 'shipped' },
  cancelled: { field: 'endDate', verb: 'cancelled' },
}

/**
 * Compact card for the `/group-buys/lifecycle` index — one row per
 * group buy inside a stage section. Deliberately not a reuse of
 * `<GroupBuyRow>`: that component's `variant` prop only models
 * `'live' | 'announced' | 'ended'` and renders countdown language
 * ("3d left", "opens in 5d"), which this page's six-stage, absolute-
 * date design explicitly bans (spec 16, Spec 04's "absolute
 * phrasing" sub-rule).
 */
export function GroupBuyLifecycleCard({
  groupBuy,
  vendor,
  stage,
}: GroupBuyLifecycleCardProps): ReactElement {
  const vendorName = vendor?.name ?? groupBuy.vendorSlug
  const { field, verb } = STAGE_DATE[stage]
  const statusDate = groupBuy[field]

  // Guards against a stale/typo'd relatedArticle slug leaking a dead
  // link into a live page — same defensive pattern as `GroupBuyRow`
  // and `/group-buys/page.tsx`.
  const relatedArticle = groupBuy.relatedArticle
    ? getArticleBySlug(groupBuy.relatedArticle)
    : null

  return (
    <article
      data-testid="group-buy-lifecycle-card"
      className="flex flex-col gap-2 border-t border-border py-4 first:border-t-0 first:pt-0"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-micro uppercase tracking-[0.08em] text-text-2">
        <span>
          via <span className="text-accent">{vendorName}</span>
        </span>
        <span>
          {verb} {statusDate}
        </span>
      </div>
      <h3 className="font-serif text-h3 text-text">{groupBuy.name}</h3>
      {relatedArticle ? (
        <Link
          data-testid="group-buy-lifecycle-card-link"
          href={`/article/${relatedArticle.slug}`}
          className="rounded-xs font-mono text-micro uppercase tracking-[0.08em] text-text-2 hover:text-text focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-mu"
        >
          read our coverage →
        </Link>
      ) : (
        <a
          data-testid="group-buy-lifecycle-card-link"
          href={groupBuy.url}
          rel="sponsored noopener"
          target="_blank"
          className="font-mono text-micro uppercase tracking-[0.08em] text-text-2 hover:text-text focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-mu"
        >
          view at vendor ↗
        </a>
      )}
    </article>
  )
}
