import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { PILLARS } from '@thock/seo'

export type CanonicalUrl = {
  /** Site-relative path the smoke walker hits, e.g. "/article/foo". */
  path: string
  /**
   * Pattern key used to look up assertions in `page-reads.ts`.
   * E.g. "/article/[slug]" or "/news".
   */
  pattern: string
  /**
   * Whether the response is HTML (asserts H1 + canonical) or
   * non-HTML (asserts content-type only).
   */
  kind: 'html' | 'xml' | 'text'
  /**
   * Overrides the expected `<link rel="canonical">` target when a
   * route intentionally canonicalizes to a different path than the
   * one it's served at (e.g. the latest trend-tracker week mirrors
   * the evergreen `/trends/tracker` page). Defaults to `path`.
   */
  canonicalPath?: string
}

const STATIC: CanonicalUrl[] = [
  { path: '/', pattern: '/', kind: 'html' },
  { path: '/news', pattern: '/news', kind: 'html' },
  { path: '/trends', pattern: '/trends', kind: 'html' },
  { path: '/trends/tracker', pattern: '/trends/tracker', kind: 'html' },
  { path: '/ideas', pattern: '/ideas', kind: 'html' },
  { path: '/deep-dives', pattern: '/deep-dives', kind: 'html' },
  { path: '/guides', pattern: '/guides', kind: 'html' },
  { path: '/group-buys', pattern: '/group-buys', kind: 'html' },
  { path: '/group-buys/past', pattern: '/group-buys/past', kind: 'html' },
  { path: '/group-buys/lifecycle', pattern: '/group-buys/lifecycle', kind: 'html' },
  { path: '/quiz/switch', pattern: '/quiz/switch', kind: 'html' },
  { path: '/quiz/keycap-set', pattern: '/quiz/keycap-set', kind: 'html' },
  { path: '/quiz/board', pattern: '/quiz/board', kind: 'html' },
  { path: '/about', pattern: '/about', kind: 'html' },
  { path: '/newsletter', pattern: '/newsletter', kind: 'html' },
  { path: '/search', pattern: '/search', kind: 'html' },
  { path: '/sources', pattern: '/sources', kind: 'html' },
  { path: '/archive', pattern: '/archive', kind: 'html' },
  { path: '/tags', pattern: '/tags', kind: 'html' },
  { path: '/parts', pattern: '/parts', kind: 'html' },
  { path: '/compare/switch', pattern: '/compare/switch', kind: 'html' },
  { path: '/compare/board', pattern: '/compare/board', kind: 'html' },
  { path: '/tools', pattern: '/tools', kind: 'html' },
  { path: '/vendors', pattern: '/vendors', kind: 'html' },
  { path: '/part/switch', pattern: '/part/[kind]', kind: 'html' },
  { path: '/part/keycap-set', pattern: '/part/[kind]', kind: 'html' },
  { path: '/part/board', pattern: '/part/[kind]', kind: 'html' },
  { path: '/sitemap.xml', pattern: '/sitemap.xml', kind: 'xml' },
  { path: '/robots.txt', pattern: '/robots.txt', kind: 'text' },
  { path: '/feed.xml', pattern: '/feed.xml', kind: 'xml' },
]

/**
 * Walk up from cwd to find the workspace root. We deliberately read
 * the filesystem directly here instead of going through @thock/content
 * / @thock/data — those packages use `import.meta.url`, which
 * Playwright's CJS test transformer rejects. The smoke walker only
 * needs slugs, not validated records.
 */
function findRepoRoot(): string {
  let dir = process.cwd()
  for (let i = 0; i < 10; i++) {
    if (existsSync(resolve(dir, 'pnpm-workspace.yaml'))) return dir
    const parent = dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  throw new Error(
    `[canonical-urls] could not find pnpm-workspace.yaml from ${process.cwd()}`,
  )
}

function listArticleSlugs(root: string): string[] {
  const dir = resolve(root, 'apps/web/src/content/articles')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
    .sort()
}

function getTagSlugsUsedInArticles(root: string): Set<string> {
  const dir = resolve(root, 'apps/web/src/content/articles')
  if (!existsSync(dir)) return new Set()
  const used = new Set<string>()
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
    const content = readFileSync(resolve(dir, f), 'utf-8')
    // Frontmatter tags are always inline YAML arrays: tags: [a, b, "c", ...]
    const m = content.match(/^tags:\s*\[([^\]]*)\]/m)
    if (m) {
      m[1]!
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean)
        .forEach((s) => used.add(s))
    }
  }
  return used
}

function listTagSlugs(root: string): string[] {
  const file = resolve(root, 'apps/web/src/content/tags.json')
  if (!existsSync(file)) return []
  const parsed = JSON.parse(readFileSync(file, 'utf-8')) as {
    tags: { slug: string }[]
  }
  // Only include tags that appear in at least one article — mirrors the
  // sitemap and /tags browse-surface filter so the smoke walker and
  // meta.spec.ts sitemap test stay in sync with what gets crawled.
  const used = getTagSlugsUsedInArticles(root)
  return parsed.tags
    .map((t) => t.slug)
    .filter((s) => used.has(s))
    .sort()
}

function listPartSlugs(
  root: string,
  kind: 'switches' | 'keycap-sets' | 'boards',
): string[] {
  const dir = resolve(root, `data/${kind}`)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
    .sort()
}

function listVendorSlugs(root: string): string[] {
  const dir = resolve(root, 'data/vendors')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
    .sort()
}

function listNewsletterSlugs(root: string): string[] {
  const dir = resolve(root, 'apps/web/src/content/newsletters')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
    .sort()
}

function listTrendWeeks(root: string): string[] {
  const dir = resolve(root, 'data/trends')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const raw = JSON.parse(
        readFileSync(resolve(dir, f), 'utf-8'),
      ) as { isoWeek?: string }
      return raw.isoWeek ?? ''
    })
    .filter(Boolean)
    .sort()
}

/**
 * Single source of truth for every URL the site serves. Static
 * landings + dynamic articles + tags + per-pillar feeds. Adding a
 * new article or tag in the source automatically extends the smoke
 * walker — no manual edit.
 */
export function getCanonicalUrls(): CanonicalUrl[] {
  const root = findRepoRoot()
  const dynamic: CanonicalUrl[] = []

  for (const slug of listArticleSlugs(root)) {
    dynamic.push({
      path: `/article/${slug}`,
      pattern: '/article/[slug]',
      kind: 'html',
    })
  }
  for (const slug of listTagSlugs(root)) {
    dynamic.push({
      path: `/tag/${slug}`,
      pattern: '/tag/[slug]',
      kind: 'html',
    })
  }
  for (const slug of listPartSlugs(root, 'switches')) {
    dynamic.push({
      path: `/part/switch/${slug}`,
      pattern: '/part/[kind]/[slug]',
      kind: 'html',
    })
  }
  for (const slug of listPartSlugs(root, 'keycap-sets')) {
    dynamic.push({
      path: `/part/keycap-set/${slug}`,
      pattern: '/part/[kind]/[slug]',
      kind: 'html',
    })
  }
  for (const slug of listPartSlugs(root, 'boards')) {
    dynamic.push({
      path: `/part/board/${slug}`,
      pattern: '/part/[kind]/[slug]',
      kind: 'html',
    })
  }
  for (const p of PILLARS) {
    dynamic.push({
      path: `/feed/${p.slug}.xml`,
      pattern: '/feed/[pillar].xml',
      kind: 'xml',
    })
  }
  const trendWeeks = listTrendWeeks(root)
  trendWeeks.forEach((week, i) => {
    dynamic.push({
      path: `/trends/tracker/${week}`,
      pattern: '/trends/tracker/[week]',
      kind: 'html',
      // Latest week (last after the ascending sort) canonicalizes
      // to the evergreen dashboard — see [week]/page.tsx generateMetadata.
      ...(i === trendWeeks.length - 1
        ? { canonicalPath: '/trends/tracker' }
        : {}),
    })
  })
  for (const slug of listVendorSlugs(root)) {
    dynamic.push({
      path: `/vendor/${slug}`,
      pattern: '/vendor/[slug]',
      kind: 'html',
    })
  }
  for (const slug of listNewsletterSlugs(root)) {
    dynamic.push({
      path: `/newsletter/${slug}`,
      pattern: '/newsletter/[slug]',
      kind: 'html',
    })
  }

  const seen = new Set<string>()
  const all = [...STATIC, ...dynamic].filter((u) => {
    if (seen.has(u.path)) return false
    seen.add(u.path)
    return true
  })
  all.sort((a, b) => a.path.localeCompare(b.path))
  return all
}
