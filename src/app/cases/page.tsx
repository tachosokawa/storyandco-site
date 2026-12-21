import { client } from '@/lib/microcms'
import type { Metadata } from 'next'
import { OGP_IMAGE } from '@/lib/ogp'
import ContactSection from '@/components/ContactSection'
import CaseCards from '@/components/CaseCards'
import Section from '@/components/Section'
import Link from 'next/link'
import CaseSelectFilters from '@/components/CaseSelectFilters'
import { getTopContent } from '@/lib/top-content'


export const metadata: Metadata = {
  title: '事例のご紹介',
  description: 'STORY&Co.の事例紹介。PATCH&PLAY・NewMake・地域・イベントプロデュースの実績を、課題・業種から探せます。',
  alternates: { canonical: '/cases' },
  openGraph: { type: 'website', siteName: 'STORY & Co.', url: '/cases', images: [OGP_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OGP_IMAGE] },
}

type CaseItem = {
  id: string | number
  title: string
  category?: string[]
  serviceCategory?: string[]
  summary?: string
  tags?: string[]
  issues?: string[]
  industries?: string[]
  businesses?: string[] // 事業（複数選択）

  thumbnail?: {
    url: string
  }
}

async function getLatestCases(): Promise<CaseItem[]> {
  try {
    const { client } = await import('@/lib/microcms')
    const data = await client.getList({
      endpoint: 'cases',
      queries: { limit: 100, orders: '-publishDate', depth: 1 },
      customRequestInit: {
        next: { revalidate: 3600 }
      }
    })
    return data.contents
  } catch {
    return []
  }
}

// 事業の目印（2026/12/4 修正依頼②で3つに整理）。AND STORY・STORY&Co.・Crafcoの目印は使わない
const CASE_BUSINESSES = ['PATCH&PLAY', 'NewMake', '地域・イベントプロデュース']

const has = (list: string[] | undefined, v: string) => Array.isArray(list) && list.some((x) => String(x).trim() === v)

type FilterKey = 'issue' | 'industry' | 'business'

function tabHref(current: Record<FilterKey, string>, business: string) {
  const next = { ...current, business }
  const q = (['business', 'issue', 'industry'] as FilterKey[]).filter((k) => next[k]).map((k) => `${k}=${encodeURIComponent(next[k])}`).join('&')
  return q ? `/cases?${q}` : '/cases'
}

// 事業のタブ。左右に余白をとった幅に収め、角丸の枠で囲む（2026/12 修正依頼③）。スマホは2列×2段
function BusinessTabs({ current }: { current: Record<FilterKey, string> }) {
  const items = [{ label: 'すべて', value: '' }, ...CASE_BUSINESSES.map((b) => ({ label: b, value: b }))]
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-[8px]">
      {items.map((t) => {
        const active = current.business === t.value
        return (
          <Link
            key={t.label}
            href={tabHref(current, t.value)}
            scroll={false}
            className={`flex items-center justify-center text-center min-h-[48px] md:min-h-[56px] px-[8px] rounded-lg border text-[13px] md:text-[15px] font-sans font-medium leading-[1.5] tracking-[0.04em] transition-colors ${active ? 'bg-[#18bed7] border-[#18bed7] text-white' : 'border-[#2d2a24] text-[#333] hover:bg-[#f2f0ea]'}`}
          >
            {t.label}
          </Link>
        )
      })}
    </div>
  )
}

// 何で絞ったかの一行（例：『廃材・在庫を活かしたい』の事例 3件。2026/12 修正依頼④ 2）
function conditionLabel(current: Record<FilterKey, string>) {
  return (['business', 'issue', 'industry'] as FilterKey[])
    .filter((k) => current[k])
    .map((k) => `『${current[k]}』`)
    .join('×')
}

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

function firstParam(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v || '').trim()
}

export default async function CasesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const current: Record<FilterKey, string> = {
    issue: firstParam(params.issue),
    industry: firstParam(params.industry),
    business: firstParam(params.business),
  }
  const [allCases, top] = await Promise.all([getLatestCases(), getTopContent()])
  const cases = allCases.filter((c) => {
    if (current.issue && !has(c.issues, current.issue)) return false
    if (current.industry && !has(c.industries, current.industry)) return false
    if (current.business && !has(c.businesses, current.business)) return false
    return true
  })
  const issueOptions = top.issues.map((i) => i.name)
  // 業種の「その他」は事例の目印としてだけ使い、絞り込みには出さない
  const industryOptions = top.industries.filter((i) => i.showOnTop).map((i) => i.name)
  const hasCondition = Boolean(current.issue || current.industry || current.business)

  return (
    <>
      <div className="pt-[180px] pb-[120px] sm:pt-24 md:pt-32 lg:pt-[200px] xl:pt-[296px] sm:pb-16 md:pb-24 lg:pb-[150px] xl:pb-[200px] text-center border-b-2 border-[#2d2a24] px-[20px] sm:px-6 md:px-8 lg:px-[40px]">
        <h1 className="font-poppins text-[72px] sm:text-[80px] md:text-8xl lg:text-[120px] xl:text-[160px] [-webkit-text-stroke:1px_#2d2a24] md:[-webkit-text-stroke:2px_#2d2a24] font-semibold leading-[100%] text-center">
          <span id="mv-colorful1" className="tracking-[-0.04em]">C</span>
          <span id="mv-colorful2" className="tracking-[-0.03em]">a</span>
          <span id="mv-colorful3" className="tracking-[-0.04em]">s</span>
          <span id="mv-colorful4" className="tracking-[-0.04em]">e</span>
          <span id="mv-colorful5" className="tracking-[-0.06em]">s</span>
        </h1>
        <p className="mt-5 text-[18px] sm:text-lg md:text-xl lg:text-[20px] font-sans font-bold text-[#2d2a24] leading-[2] tracking-[0.04em]">事例のご紹介</p>
      </div>
      <Section>
        {/* 絞り込んだ一覧へ外から飛んできたときは、ここから表示する（ヘッダーの高さ分を空ける） */}
        <div id="filters" className="scroll-mt-[80px] md:scroll-mt-[112px]">
          {hasCondition && (
            <p className="mb-[16px] md:mb-[20px] font-sans font-bold text-[15px] md:text-[18px] leading-[1.8] tracking-[0.04em] text-[#2d2a24]" aria-live="polite">
              {conditionLabel(current)}の事例<span className="ml-[1em] font-poppins font-medium">{cases.length}</span>件
            </p>
          )}
          <BusinessTabs current={current} />
          <CaseSelectFilters current={current} issues={issueOptions} industries={industryOptions} />
        </div>
        {hasCondition && cases.length === 0 ? (
          <p className="py-[24px] font-sans font-medium text-[14px] md:text-[16px] leading-[2] tracking-[0.04em] text-[#333]">
            条件に合う事例はまだありません。
            <Link href="/cases" scroll={false} className="ml-3 underline underline-offset-4 hover:text-[#18bed7]">条件をクリア</Link>
          </p>
        ) : (
          <CaseCards key={`${current.business}|${current.issue}|${current.industry}`} items={cases} />
        )}
      </Section>
      <ContactSection />
    </>
  )
}
