import type { ReactElement } from 'react'
import Link from 'next/link'
import { Container, Stack } from '@thock/ui'
import {
  buildBreadcrumbListJsonLd,
  buildCollectionPageJsonLd,
  buildItemListJsonLd,
  buildMetadata,
  canonicalUrl,
  JsonLd,
} from '@thock/seo'
import type { Vendor } from '@thock/data'
import {
  getAllGroupBuys,
  getAllVendors,
  getArticleBySlug,
} from '@/lib/data-runtime'
import { PageSectionKicker } from '@/components/ui/PageSectionKicker'
import { GroupBuyLifecycleCard } from '@/components/group-buys/GroupBuyLifecycleCard'
import {
  groupGroupBuysByLifecycleStage,
  LIFECYCLE_STAGES,
  type LifecycleStage,
} from './helpers'

const PATH = '/group-buys/lifecycle'
const TITLE = 'Group buy lifecycle'
const LEDE =
  'Every group buy, grouped by where it sits in the pipeline — announced, live, delayed, closed, shipped, or cancelled.'

const STAGE_LABEL: Record<LifecycleStage, string> = {
  live: 'Live',
  announced: 'Announced',
  delayed: 'Delayed',
  closed: 'Closed',
  shipped: 'Shipped',
  cancelled: 'Cancelled',
}

export const metadata = buildMetadata({
  title: TITLE,
  description: LEDE,
  path: PATH,
})

// Stage buckets are a pure re-partition of `status`, but the page
// still reads `data-runtime` at render time; revalidate hourly so a
// data edit (a buy flipping status) shows up without a full redeploy,
// matching the sibling /group-buys and /group-buys/past pages.
export const revalidate = 3600

export default function GroupBuyLifecyclePage(): ReactElement {
  const all = getAllGroupBuys()
  const buckets = groupGroupBuysByLifecycleStage(all)
  const vendors: Vendor[] = getAllVendors()
  const vendorBySlug = new Map<string, Vendor>(
    vendors.map((v) => [v.slug, v]),
  )

  const itemListItems = all.map((gb) => ({
    name: gb.name,
    url: gb.url,
    ...(gb.relatedArticle && getArticleBySlug(gb.relatedArticle)
      ? { sameAs: canonicalUrl(`/article/${gb.relatedArticle}`) }
      : {}),
  }))

  return (
    <main id="main" className="flex-1">
      <JsonLd
        graph={[
          buildCollectionPageJsonLd({
            name: TITLE,
            description: LEDE,
            path: PATH,
          }),
          buildBreadcrumbListJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Group buys', path: '/group-buys' },
            { name: 'Lifecycle', path: PATH },
          ]),
          buildItemListJsonLd({
            name: TITLE,
            items: itemListItems,
          }),
        ]}
      />

      <Container as="header" className="py-12 sm:py-16">
        <Stack gap={4}>
          <span className="font-mono uppercase tracking-[0.12em] text-micro text-accent">
            pipeline
          </span>
          <h1 className="font-serif italic text-h1 sm:text-display text-text">
            {TITLE}
          </h1>
          <p className="max-w-60ch font-serif text-h3 text-text-2">{LEDE}</p>
          <Link
            href="/group-buys"
            data-testid="group-buys-lifecycle-back-link"
            className="font-mono text-micro uppercase tracking-[0.08em] text-text-2 hover:text-text rounded-xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-mu"
          >
            ← back to live group buys
          </Link>
        </Stack>
      </Container>

      {LIFECYCLE_STAGES.map((stage) => {
        const items = buckets[stage]
        return (
          <Container
            key={stage}
            as="section"
            data-testid={`group-buy-lifecycle-section-${stage}`}
            className="pb-12 sm:pb-16"
          >
            <Stack gap={4}>
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="font-serif text-h2 text-text">
                  {STAGE_LABEL[stage]}
                </h2>
                <span className="font-mono text-small uppercase tracking-[0.08em] text-text-2">
                  {items.length}
                </span>
              </div>
              {items.length === 0 ? (
                <div>
                  <PageSectionKicker>{stage}</PageSectionKicker>
                  <p className="mt-2 max-w-60ch font-serif text-h3 text-text-2">
                    No {stage} group buys yet — check back soon.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col">
                  {items.map((gb) => (
                    <GroupBuyLifecycleCard
                      key={gb.slug}
                      groupBuy={gb}
                      vendor={vendorBySlug.get(gb.vendorSlug) ?? null}
                      stage={stage}
                    />
                  ))}
                </div>
              )}
            </Stack>
          </Container>
        )
      })}
    </main>
  )
}
