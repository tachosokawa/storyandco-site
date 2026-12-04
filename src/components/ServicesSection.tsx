import Image from 'next/image'
import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'
import { DIAGRAM_PC, DIAGRAM_SP } from '@/lib/business-diagram'
import CompanyLink from '@/components/CompanyLink'

// TOP「B. 私たちの事業」。事業の一覧ページ（/service）は廃止し、ここを事業の入口にする。

const businesses = [
  {
    label: 'PATCH&PLAY',
    logo: { src: 'https://images.microcms-assets.io/assets/b7173caec40641b9b66105a1a9e7dc30/6d4125664d4942dea31391f598898daf/P%26P_emblem_rgb.png', width: 206, height: 227, className: 'w-[96px] md:w-[140px]' },
    text: 'PATCH&PLAYは、"すき"の気持ちをきっかけに、身のまわりのモノを、もう一度遊ぶようにたのしむ「刺繍とお直しのお店」です。',
    href: '/service/patchandplay',
  },
  {
    label: 'NewMake',
    logo: { src: '/images/clients/newmake.svg', width: 300, height: 72, className: 'w-[150px] md:w-[240px]' },
    text: 'クリエイティブの力で社会課題を解決するコミュニティです。',
    href: '/service/newmake',
  },
  {
    label: '地域・イベントプロデュース',
    text: '地域資源を活かし、街と人が繋がる、その街ならではの唯一無二の出会いと交流の場を創出します。',
    href: '/service/event',
  },
  {
    label: 'AND STORY',
    logo: { src: '/images/clients/and_story.webp', width: 300, height: 72, className: 'w-[150px] md:w-[240px]' },
    text: '目には見えないけれど価値がある「体験」や「コミュニティ」と出会えるWebプラットフォームです。',
    href: 'https://www.andstory.co/',
  },
]

function Diagram() {
  return (
    <div className="business-diagram w-full max-w-[560px] mx-auto">
      <div className="hidden md:block" dangerouslySetInnerHTML={{ __html: DIAGRAM_PC }} />
      <div className="md:hidden max-w-[360px] mx-auto" dangerouslySetInnerHTML={{ __html: DIAGRAM_SP }} />
    </div>
  )
}

export default function ServicesSection() {
  return (
    <section id="business" className="w-full scroll-mt-[80px]">
      <SectionHeading en="Our Services" ja="私たちの事業" />
      <div className="grid grid-cols-1 lg:grid-cols-5 border-b border-[#2d2a24]">
        <div className="col-span-1 lg:col-span-2 border-b lg:border-b-0 lg:border-r border-[#2d2a24] py-[40px] md:py-[64px] px-[20px] md:px-[40px]">
          <div className="lg:sticky lg:top-[120px]">
            <Diagram />
          </div>
        </div>
        {/* 事業の欄全体を押せるようにする（「〜について知る →」の行はなくす）。各欄の上下に線 */}
        <ul className="col-span-1 lg:col-span-3">
          {businesses.map((b, i) => {
            const external = b.href.startsWith('http')
            const inner = (
              <>
                <div className="min-w-0 flex-1">
                  {/* ロゴ・見出しは同じ高さの枠に置き、上からの位置と紹介文の上の位置をそろえる。PATCH&PLAYだけ丸いロゴの大きさを保つ */}
                  {b.label === 'PATCH&PLAY' ? (
                    <Image className={`${b.logo!.className} h-auto`} src={b.logo!.src} alt={b.label} width={b.logo!.width} height={b.logo!.height} />
                  ) : (
                    <div className="flex items-center h-[40px] md:h-[48px] lg:h-[58px]">
                      {b.logo ? (
                        <Image className={`${b.logo.className} h-auto`} src={b.logo.src} alt={b.label} width={b.logo.width} height={b.logo.height} />
                      ) : (
                        <p className="font-sans text-[18px] md:text-xl lg:text-[24px] font-bold text-[#333] leading-[1.4]">{b.label}</p>
                      )}
                    </div>
                  )}
                  <p className={`${b.label === 'PATCH&PLAY' ? 'pt-3 md:pt-4' : 'pt-4 md:pt-5 min-h-[94px] md:min-h-[84px] lg:min-h-[92px]'} font-sans text-[13px] md:text-base lg:text-[18px] font-medium text-[#333]`} style={{ lineHeight: '2' }}>{b.text}</p>
                </div>
                {/* 押せる欄には右端に矢印（PC・スマホ共通） */}
                <img src="/images/clients/arrow-long-right.svg" alt="" aria-hidden="true" className="w-[16px] md:w-[20px] shrink-0 self-center" width={20} height={12} />
              </>
            )
            const cls = `flex items-start justify-between gap-4 px-[20px] md:px-12 lg:px-[80px] hover:bg-[#f2f0ea] transition-colors ${b.label === 'PATCH&PLAY' ? 'pt-[24px] pb-[28px] md:pt-7 md:pb-7' : 'pt-[32px] pb-[36px] md:pt-10 md:pb-10'}`
            return (
              <li key={b.label} className={`border-[#2d2a24] ${i < businesses.length - 1 ? 'border-b' : ''}`}>
                {external ? (
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${b.label}について知る`}>{inner}</a>
                ) : (
                  <Link href={b.href} className={cls} aria-label={`${b.label}について知る`}>{inner}</Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      <CompanyLink className="border-b border-[#2d2a24]" />
    </section>
  )
}
