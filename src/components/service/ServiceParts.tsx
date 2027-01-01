// 事業ページ（PATCH&PLAY・NewMake・地域・イベントプロデュース）で共通に使う部品（2026/12/4 修正依頼②）
import Image from 'next/image'
import Section from '@/components/Section'
import CaseCards from '@/components/CaseCards'
import MoreLink from '@/components/MoreLink'
import { CARD, INNER_X, SECTION_RULE } from '@/lib/ui'
import { client } from '@/lib/microcms'
import { casesBusinessHref } from '@/lib/top-content'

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
      queries: { limit: 100, orders: '-publishDate', depth: 1 },
      customRequestInit: { next: { revalidate: 3600 } },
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
    <Section en="Cases" ja="事例">
      <CaseCards items={cases.slice(0, 3)} />
      {cases.length > 3 && <MoreLink linkText={`${business}の事例をもっと見る`} href={casesBusinessHref(business)} />}
    </Section>
  )
}

// タイトルを言葉の切れ目で改行する（「地域・イベント／プロデュース」。2026/12 修正依頼③ 16）
function titleWithBreaks(title: string) {
  const i = title.indexOf('プロデュース')
  if (i > 0) return (<>{title.slice(0, i)}<br />{title.slice(i)}</>)
  return title
}

// ページの一番上（左に文、右に画像）。間に縦線は引かず、余白で分ける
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
    <p key="d" className={`${bodyText} ${catchFirst ? 'mt-4 md:mt-[20px]' : 'mt-6 md:mt-[40px]'}`}>{description}</p>
  ) : null
  return (
    <section className={`w-full mt-[63px] md:mt-[95px] ${SECTION_RULE}`}>
      <div className={`${INNER_X} py-[48px] md:py-[72px] lg:py-[96px] grid grid-cols-1 md:grid-cols-2 gap-[40px] md:gap-[56px] items-center`}>
        <div className="font-sans flex flex-col justify-center">
          {category && <p className="font-sans text-[12px] md:text-[14px] text-[#333] font-bold tracking-[0.08em] leading-[2]">{category}</p>}
          {logo ? (
            <h1 className="mt-6 md:mt-[40px]"><img src={logo.url} alt={title} className="max-w-[200px] md:max-w-[300px] h-auto" /></h1>
          ) : (
            <h1 className="font-sans font-bold text-[30px] md:text-[40px] lg:text-[48px] text-[#2d2a24] leading-[1.4] tracking-[0.04em] mt-6 md:mt-[40px]">{titleWithBreaks(title)}</h1>
          )}
          {catchFirst ? [catchEl, descEl] : [descEl, catchEl]}
          {sns}
        </div>
        <div className="flex items-center justify-center">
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

// カードを並べた欄（PCは列で並べ、スマホは縦1列。カードの間は隙間で分ける）
export function CardGrid({ cols, children }: { cols: 2 | 3 | 4; children: React.ReactNode[] }) {
  const grid = cols === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : cols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
  return (
    <div className={`grid grid-cols-1 ${grid} gap-[12px] md:gap-[16px]`}>
      {children.map((child, i) => (
        <div key={i} className={`${CARD} p-[16px] md:p-[20px]`}>
          {child}
        </div>
      ))}
    </div>
  )
}

export const bodyText = 'font-sans text-[14px] md:text-[16px] font-medium text-[#333] leading-[2]'
export const cardTitle = 'font-sans font-bold text-[16px] md:text-[18px] text-[#2d2a24] leading-[1.7] tracking-[0.02em]'
