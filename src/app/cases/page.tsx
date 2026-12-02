import { client } from '@/lib/microcms'
import type { Metadata } from 'next'
import ContactSection from '@/components/ContactSection'
import RecruitSection from '@/components/RecruitSection'
import AndStorySection from '@/components/AndStorySection'
import TabsSection from '@/components/TabsSection'
import Link from 'next/link'
import CommonLink from '@/components/CommonLink'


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

const tabs = [
  { id: 'all', label: 'すべて', category: null, minWidth: '86.6px' },
  { id: 'community', label: 'コミュニティ開発', category: 'コミュニティ開発', minWidth: '152px' },
  { id: 'regional', label: '地域・イベントプロデュース', category: '地域・イベント', minWidth: '217px' },
  { id: 'sdgs', label: 'SDGs推進支援', category: 'SDGs推進支援', minWidth: '134.5px' },
]

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

function firstParam(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v || '').trim()
}

export default async function CasesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const issue = firstParam(params.issue)
  const industry = firstParam(params.industry)
  const allCases = await getLatestCases()
  // TOPの課題カード・「業種から探す」からの絞り込み
  const cases = allCases.filter((c) => {
    if (issue && !(Array.isArray(c.issues) && c.issues.some((v) => String(v).trim() === issue))) return false
    if (industry && !(Array.isArray(c.industries) && c.industries.some((v) => String(v).trim() === industry))) return false
    return true
  })
  const filterLabel = issue ? `課題：${issue}` : industry ? `業種：${industry}` : ''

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
        <TabsSection key={filterLabel || 'all'} items={cases} tabs={tabs} itemLink={"cases"} />
      )}
      <ContactSection />
      <RecruitSection />
      <AndStorySection />
    </>
  )
}
