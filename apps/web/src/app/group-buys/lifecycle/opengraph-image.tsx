import { ImageResponse } from 'next/og'
import { getOgFonts } from '@/components/og/fonts-node'
import { siteConfig } from '@thock/seo'
import { PillarOGContent } from '@/components/og/PillarOG'

export const alt = `Group Buys · Lifecycle — ${siteConfig.name}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  return new ImageResponse(
    <PillarOGContent
      pillarLabel="Group Buys · Lifecycle"
      tagline="Every group buy, grouped by stage — announced to shipped."
    />,
    { ...size, fonts: await getOgFonts() },
  )
}
