import Image from 'next/image'
import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'
import { DIAGRAM_PC, DIAGRAM_SP } from '@/lib/business-diagram'
import MoreLink from '@/components/MoreLink'
import { CARD, SECTION_INNER, SECTION_RULE } from '@/lib/ui'

// TOP「B. 私たちの事業」。事業の一覧ページ（/service）は廃止し、ここを事業の入口にする。

const businesses = [
  {
    label: 'PATCH&PLAY',
    logo: { src: 'https://images.microcms-assets.io/assets/b7173caec40641b9b66105a1a9e7dc30/6d4125664d4942dea31391f598898daf/P%26P_emblem_rgb.png', width: 206, height: 227, className: 'w-[80px] md:w-[104px]' },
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
    <section id="business" className={`w-full scroll-mt-[80px] ${SECTION_RULE}`}>
      <div className={SECTION_INNER}>
        <SectionHeading variant="plain" en="Our Services" ja="私たちの事業" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-[32px] lg:gap-[48px]">
          <div className="col-span-1 lg:col-span-2">
            <div className="lg:sticky lg:top-[120px]">
              <Diagram />
            </div>
          </div>
          {/* 事業ごとに1枚のカード。カード全体を押せる */}
          <ul className="col-span-1 lg:col-span-3 flex flex-col gap-[12px]">
            {businesses.map((b) => {
              const external = b.href.startsWith('http')
              const inner = (
                <>
                  <div className="min-w-0 flex-1">
                    {b.label === 'PATCH&PLAY' ? (
                      <Image className={`${b.logo!.className} h-auto`} src={b.logo!.src} alt={b.label} width={b.logo!.width} height={b.logo!.height} />
                    ) : (
                      <div className="flex items-center min-h-[36px] md:min-h-[44px]">
                        {b.logo ? (
                          <Image className={`${b.logo.className} h-auto`} src={b.logo.src} alt={b.label} width={b.logo.width} height={b.logo.height} />
                        ) : (
                          <p className="font-sans text-[18px] md:text-xl lg:text-[22px] font-bold text-[#333] leading-[1.5]">{b.label}</p>
                        )}
                      </div>
                    )}
                    <p className="pt-3 md:pt-4 font-sans text-[14px] md:text-[15px] font-medium text-[#333] tracking-[0.02em]" style={{ lineHeight: '1.8' }}>{b.text}</p>
                  </div>
                  <img src="/images/clients/arrow-long-right.svg" alt="" aria-hidden="true" className="w-[16px] md:w-[20px] shrink-0 self-center transition-transform group-hover:translate-x-1" width={20} height={12} />
                </>
              )
              const cls = `group flex items-start justify-between gap-3 md:gap-6 px-[20px] py-[20px] md:px-[28px] md:py-[24px] ${CARD}`
              return (
                <li key={b.label}>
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
        <MoreLink linkText="会社についてもっと知る" href="/company" />
      </div>
    </section>
  )
}
