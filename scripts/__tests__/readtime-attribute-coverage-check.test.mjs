// scripts/__tests__/readtime-attribute-coverage-check.test.mjs
//
// Unit tests for scripts/readtime-attribute-coverage-check.mjs.
// Uses Node's built-in node:test runner — no devDeps required.

import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { __test } from '../readtime-attribute-coverage-check.mjs'

const { scanContents } = __test

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = join(__dirname, '..', '..')
const SCRIPT_PATH = join(__dirname, '..', 'readtime-attribute-coverage-check.mjs')

// ── scanContents — fixture cases ─────────────────────────────────────────────

describe('scanContents — clean fixture (no drift)', () => {
  test('returns no hits when components, allowlist, and readTime regex all agree', () => {
    const componentsContent = `
export const mdxComponents = {
  FixtureCallout,
  Mono,
} as const
`
    const allowlist = {
      FixtureCallout: {
        channel: 'attribute',
        channelProps: ['title'],
        knownStringProps: ['title'],
      },
      Mono: { channel: 'none' },
    }
    const readTimeContent = `
const ATTR_RE = /(?:title)="/
`
    const readComponentFile = (key) => {
      if (key === 'FixtureCallout') {
        return `
export type FixtureCalloutProps = {
  title: string
  type?: 'note' | 'warn'
}
`
      }
      return undefined
    }

    const flagged = scanContents(componentsContent, readTimeContent, readComponentFile, allowlist)
    assert.deepEqual(flagged, [])
  })
})

describe('scanContents — unreviewed component', () => {
  test('flags a live mdxComponents key missing from the allowlist', () => {
    const componentsContent = `
export const mdxComponents = {
  FixtureCallout,
  FixtureNewWidget,
} as const
`
    const allowlist = {
      FixtureCallout: {
        channel: 'attribute',
        channelProps: ['title'],
        knownStringProps: ['title'],
      },
    }
    const readTimeContent = `
const ATTR_RE = /(?:title)="/
`
    const readComponentFile = (key) => {
      if (key === 'FixtureCallout') {
        return `
export type FixtureCalloutProps = {
  title: string
}
`
      }
      return undefined
    }

    const flagged = scanContents(componentsContent, readTimeContent, readComponentFile, allowlist)
    const unreviewed = flagged.filter((h) => h.kind === 'unreviewed-component')
    assert.equal(unreviewed.length, 1)
    assert.equal(unreviewed[0].key, 'FixtureNewWidget')
  })
})

describe('scanContents — unreviewed prop', () => {
  test('flags a new string-typed prop on a channel-flagged component', () => {
    const componentsContent = `
export const mdxComponents = {
  FixtureCallout,
} as const
`
    const allowlist = {
      FixtureCallout: {
        channel: 'attribute',
        channelProps: ['title'],
        knownStringProps: ['title'],
      },
    }
    const readTimeContent = `
const ATTR_RE = /(?:title|subtitle)="/
`
    const readComponentFile = (key) => {
      if (key === 'FixtureCallout') {
        return `
export type FixtureCalloutProps = {
  title: string
  subtitle: string
}
`
      }
      return undefined
    }

    const flagged = scanContents(componentsContent, readTimeContent, readComponentFile, allowlist)
    const unreviewed = flagged.filter((h) => h.kind === 'unreviewed-prop')
    assert.equal(unreviewed.length, 1)
    assert.equal(unreviewed[0].key, 'FixtureCallout')
    assert.equal(unreviewed[0].prop, 'subtitle')
  })
})

describe('scanContents — regex/allowlist mismatch', () => {
  test('flags an allowlisted attribute-channel prop missing from readTime.ts\'s regex', () => {
    const componentsContent = `
export const mdxComponents = {
  FixtureCallout,
} as const
`
    const allowlist = {
      FixtureCallout: {
        channel: 'attribute',
        channelProps: ['title'],
        knownStringProps: ['title'],
      },
    }
    // readTime.ts's regex only knows about "caption" — "title" is missing.
    const readTimeContent = `
const ATTR_RE = /(?:caption)="/
`
    const readComponentFile = (key) => {
      if (key === 'FixtureCallout') {
        return `
export type FixtureCalloutProps = {
  title: string
}
`
      }
      return undefined
    }

    const flagged = scanContents(componentsContent, readTimeContent, readComponentFile, allowlist)
    const mismatches = flagged.filter((h) => h.kind === 'regex-mismatch')
    assert.equal(mismatches.length, 1)
    assert.equal(mismatches[0].prop, 'title')
  })
})

// ── gate mode — real corpus (A8) ─────────────────────────────────────────────

describe('gate mode — real corpus', () => {
  test('exits 0 against the current packages/content/src/mdx/components.tsx + readTime.ts (no live violations today)', () => {
    assert.doesNotThrow(() => {
      execFileSync('node', [SCRIPT_PATH], { cwd: REPO_ROOT, stdio: 'pipe' })
    })
  })
})
