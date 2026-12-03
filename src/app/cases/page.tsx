import { client } from '@/lib/microcms'
import type { Metadata } from 'next'
import ContactSection from '@/components/ContactSection'
import RecruitSection from '@/components/RecruitSection'
import TabsSection from '@/components/TabsSection'
import Link from 'next/link'
import CommonLink from '@/components/CommonLink'
import { getTopContent } from '@/lib/top-content'


export const metadata: Metadata = {
  title: '事例のご紹介',
  description: 'STORY&Co.の事例紹介。コミュニティ開発・地域イベントプロデュース・SDGs推進支援などの実績をご紹介します。',
  alternates: { canonical: '/cases' },
  openGraph: { type: 'website', siteName: 'STORY & Co.', url: '/cases' },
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
      queries: { limit: 100, orders: '-publishDate' },
      customRequestInit: {
        next: { revalidate: 86400 }
      }
    })
    return data.contents
  } catch {
    return []
  }
}

const tabs = [{ id: 'all', label: 'すべて', category: null, minWidth: '86.6px' }]

// 事業の絞り込みの並び。事例に付いている事業の目印のうち、ここにないものは後ろに足す
const BUSINESS_ORDER = ['PATCH&PLAY', 'NewMake', '地域・イベントプロデュース', 'AND STORY']

const has = (list: string[] | undefined, v: string) => Array.isArray(list) && list.some((x) => String(x).trim() === v)

type FilterKey = 'issue' | 'industry' | 'business'

function filterHref(current: Record<FilterKey, string>, key: FilterKey, value: string) {
  const next = { ...current, [key]: current[key] === value ? '' : value }
  const q = (Object.keys(next) as FilterKey[]).filter((k) => next[k]).map((k) => `${k}=${encodeURIComponent(next[k])}`).join('&')
  return q ? `/cases?${q}` : '/cases'
}

// 絞り込み：課題・業種・事業の3つ（2026/12 修正依頼 4）。1つの事例に複数の目印を付けられる
function CaseFilters({ current, groups }: { current: Record<FilterKey, string>; groups: { key: FilterKey; label: string; options: string[] }[] }) {
  return (
    <div className="border-b border-[#2d2a24] px-[20px] md:px-[40px] py-[20px] md:py-[28px] space-y-3 md:space-y-4">
      {groups.filter((g) => g.options.length > 0).map((g) => (
        <div key={g.key} className="md:flex md:items-start md:gap-6">
          <p className="font-sans font-medium text-[12px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#333] md:w-[56px] shrink-0 md:pt-[3px]">{g.label}</p>
          <ul className="mt-1 md:mt-0 flex flex-wrap gap-2 md:gap-3">
            {g.options.map((o) => {
              const active = current[g.key] === o
              return (
                <li key={o}>
                  <Link
                    href={filterHref(current, g.key, o)}
                    scroll={false}
                    className={`inline-block border border-[#2d2a24] rounded-lg font-sans font-medium text-[12px] md:text-[14px] leading-[100%] tracking-[0.04em] px-[10px] md:px-[14px] pt-[7px] pb-[9px] transition-colors ${active ? 'bg-[#18bed7] text-[#fff] border-[#18bed7]' : 'hover:bg-[#18bed7] hover:text-[#fff]'}`}
                  >
                    {o}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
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
  const usedBusinesses = Array.from(new Set(allCases.flatMap((c) => (Array.isArray(c.businesses) ? c.businesses.map((v) => String(v).trim()) : []))))
  const groups = [
    { key: 'issue' as const, label: '課題', options: top.issues.map((i) => i.name) },
    // 業種の「その他」は事例の目印としてだけ使い、絞り込みには出さない
    { key: 'industry' as const, label: '業種', options: top.industries.filter((i) => i.showOnTop).map((i) => i.name) },
    { key: 'business' as const, label: '事業', options: [...BUSINESS_ORDER.filter((b) => usedBusinesses.includes(b)), ...usedBusinesses.filter((b) => !BUSINESS_ORDER.includes(b))] },
  ]
  const filterLabel = [current.issue && `課題：${current.issue}`, current.industry && `業種：${current.industry}`, current.business && `事業：${current.business}`].filter(Boolean).join('／')

  return (
    <>
      <div className="pt-[180px] pb-[120px] sm:pt-24 md:pt-32 lg:pt-[200px] xl:pt-[296px] sm:pb-16 md:pb-24 lg:pb-[150px] xl:pb-[200px] text-center border-b border-[#2d2a24] px-[20px] sm:px-6 md:px-8 lg:px-[40px]">
        <h1 className="font-poppins text-[56px] sm:text-6xl md:text-8xl lg:text-[120px] xl:text-[160px] [-webkit-text-stroke:1px_#2d2a24] md:[-webkit-text-stroke:2px_#2d2a24] font-semibold leading-[100%] text-center">
          <span id="mv-colorful1" className="tracking-[-0.04em]">C</span>
          <span id="mv-colorful2" className="tracking-[-0.03em]">a</span>
          <span id="mv-colorful3" className="tracking-[-0.04em]">s</span>
          <span id="mv-colorful4" className="tracking-[-0.04em]">e</span>
          <span id="mv-colorful5" className="tracking-[-0.06em]">s</span>
        </h1>
        <p className="mt-5 text-[18px] sm:text-lg md:text-xl lg:text-[20px] font-sans font-bold text-[#2d2a24] leading-[2] tracking-[0.04em]">事例のご紹介</p>
      </div>
      <CaseFilters current={current} groups={groups} />
      {filterLabel && (
        <div className="border-b border-[#2d2a24] px-[20px] md:px-[40px] pt-[12px] md:pt-[17px] pb-[16px] md:pb-[19px] flex flex-wrap items-center justify-between gap-2 font-sans text-[12px] md:text-[16px] font-medium leading-[2] tracking-[0.04em] text-[#333]">
          <p>{filterLabel}</p>
          <Link href="/cases" className="underline underline-offset-4 hover:text-[#18bed7]">すべての事例を見る</Link>
        </div>
      )}
      {filterLabel && cases.length === 0 ? (
        <div>
          <p className="px-[20px] md:px-[40px] py-[64px] md:py-[96px] text-center font-sans font-bold text-[14px] md:text-[18px] leading-[2] tracking-[0.04em] text-[#333]">
            事例を準備中です。お気軽にご相談ください。
          </p>
          <CommonLink linkText="お問い合わせ" href="/contact" className="border-t border-[#2d2a24] text-[14px] md:text-[16px]" />
        </div>
      ) : (
        <TabsSection key={filterLabel || 'all'} items={cases} tabs={tabs} itemLink={"cases"} hideTabs />
      )}
      <ContactSection />
      <RecruitSection />
    </>
  )
}
