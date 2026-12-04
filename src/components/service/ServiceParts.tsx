// 事業ページ（PATCH&PLAY・NewMake・地域・イベントプロデュース）で共通に使う部品（2026/12/4 修正依頼②）
import Image from 'next/image'
import SectionHeading from '@/components/SectionHeading'
import TabsSection from '@/components/TabsSection'
import CommonLink from '@/components/CommonLink'
import { client } from '@/lib/microcms'

export type ServiceCase = {
  id: string
  title: string
  publishDate?: string
  summary?: string
  excerpt?: string
  businesses?: string[]
  thumbnail?: { url: string }
}

// 事例一覧で、その事業の目印が付いた事例を新しい順に取る。excludeTitle を含む事例は出さない
export async function getCasesByBusiness(business: string, excludeTitle?: string): Promise<ServiceCase[]> {
  try {
    const data = await client.getList({
      endpoint: 'cases',
      queries: { limit: 100, orders: '-publishDate' },
      customRequestInit: { next: { revalidate: 86400 } },
    })
    return (data.contents as ServiceCase[]).filter(
      (c) =>
        Array.isArray(c.businesses) &&
        c.businesses.some((b) => String(b).trim() === business) &&
        !(excludeTitle && c.title.includes(excludeTitle))
    )
  } catch {
    return []
  }
}

// 事例カード。新しい順に最大3件。4件以上あれば「〜の事例をもっと見る →」。0件なら欄ごと出さない
export function ServiceCases({ business, cases }: { business: string; cases: ServiceCase[] }) {
  if (cases.length === 0) return null
  return (
    <section className="w-full border-b border-[#2d2a24]">
      <SectionHeading en="Cases" ja="事例" />
      <TabsSection items={cases.slice(0, 3)} tabs={[{ id: 'all', label: 'すべて', category: null, minWidth: '86.6px' }]} itemLink="cases" hideTabs />
      {cases.length > 3 && (
        <CommonLink
          linkText={`${business}の事例をもっと見る`}
          href={`/cases?business=${encodeURIComponent(business)}`}
          className="border-t border-[#2d2a24] text-[14px] md:text-[16px]"
        />
      )}
    </section>
  )
}

// ページの一番上（左に文、右に画像）
export function ServiceHero({
  category,
  logo,
  title,
  catchcopy,
  description,
  catchFirst = false,
  image,
  sns,
}: {
  category?: string
  logo?: { url: string }
  title: string
  catchcopy?: string
  description?: string
  catchFirst?: boolean // キャッチを説明文の前に置く（NewMake）
  image?: { src: string; width: number; height: number; contain?: boolean }
  sns?: React.ReactNode
}) {
  const catchEl = catchcopy ? (
    <p key="c" className={`font-sans font-bold text-[18px] md:text-[24px] text-[#2d2a24] leading-[1.8] tracking-[0.04em] ${catchFirst ? 'mt-6 md:mt-[32px]' : 'mt-4 md:mt-[20px]'}`}>{catchcopy}</p>
  ) : null
  const descEl = description ? (
    <p key="d" className={`font-sans text-[13px] md:text-[16px] font-medium text-[#333] leading-[2] tracking-[0.08em] ${catchFirst ? 'mt-4 md:mt-[20px]' : 'mt-6 md:mt-[40px]'}`}>{description}</p>
  ) : null
  return (
    <section className="w-full mt-[96px] sm:mt-[80px] md:mt-[96px]">
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#2d2a24]">
        <div className="md:border-r border-b md:border-b-0 border-[#2d2a24] px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[80px] font-sans flex flex-col justify-center">
          {category && <p className="font-sans text-[12px] md:text-[14px] text-[#333] font-bold tracking-[0.08em] leading-[2]">{category}</p>}
          {logo ? (
            <img src={logo.url} alt={title} className="mt-6 md:mt-[40px] max-w-[200px] md:max-w-[300px] h-auto" />
          ) : (
            <h2 className="font-sans font-bold text-[30px] md:text-[48px] text-[#2d2a24] leading-[1.4] tracking-[0.04em] mt-6 md:mt-[40px]">{title}</h2>
          )}
          {catchFirst ? [catchEl, descEl] : [descEl, catchEl]}
          {sns}
        </div>
        <div className="flex items-center justify-center p-8 md:p-12">
          {image && (
            <div className="relative w-full aspect-[16/9]">
              <Image src={image.src} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" priority className={image.contain ? 'object-contain' : 'object-cover rounded-lg'} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// microCMSの本文を見出し（h1）ごとに分ける。見出しの文字と、見出しを除いた中身を返す
export function splitBodySections(html: string | undefined): { title: string; html: string }[] {
  if (!html) return []
  const parts = html.split(/(?=<h1[\s>])/i)
  return parts
    .map((part) => {
      const m = part.match(/^<h1[^>]*>([\s\S]*?)<\/h1>/i)
      if (!m) return { title: '', html: part }
      return { title: m[1].replace(/<[^>]+>/g, '').trim(), html: part.slice(m[0].length) }
    })
    .filter((s) => s.html.trim() || s.title)
}

// カードを並べた欄（PCは列で並べ、スマホは縦1列。カードの間は線で仕切る）
export function CardGrid({ cols, children }: { cols: 2 | 4; children: React.ReactNode[] }) {
  const n = children.length
  return (
    <div className={`grid grid-cols-1 ${cols === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2'}`}>
      {children.map((child, i) => {
        const hasBelow = (c: number) => i + c < n
        const hasRight = (c: number) => i % c !== c - 1 && i + 1 < n
        const lg = cols === 4
        return (
          <div
            key={i}
            className={`border-[#2d2a24] px-[20px] pt-[24px] pb-[32px] md:p-8 lg:p-[40px] ${hasBelow(1) ? 'border-b' : ''} ${hasBelow(2) ? 'md:border-b' : 'md:border-b-0'} ${lg ? (hasBelow(4) ? 'lg:border-b' : 'lg:border-b-0') : ''} ${hasRight(2) ? 'md:border-r' : 'md:border-r-0'} ${lg ? (hasRight(4) ? 'lg:border-r' : 'lg:border-r-0') : ''}`}
          >
            {child}
          </div>
        )
      })}
    </div>
  )
}

export const bodyText = 'font-sans text-[13px] md:text-[16px] font-medium text-[#333] leading-[2] tracking-[0.08em]'
export const cardTitle = 'font-sans font-bold text-[16px] md:text-[20px] text-[#2d2a24] leading-[1.8] tracking-[0.04em]'
