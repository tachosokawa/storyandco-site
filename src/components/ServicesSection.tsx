import Image from 'next/image'
import Link from 'next/link'
import Section from '@/components/Section'
import { DIAGRAM_PC, DIAGRAM_SP } from '@/lib/business-diagram'
import MoreLink from '@/components/MoreLink'
import { CARD, CARD_HOVER } from '@/lib/ui'

// TOP「B. 私たちの事業」。事業の一覧ページ（/service）は廃止し、ここを事業の入口にする。

// ロゴは見た目の高さがそろうよう、ファイルごとの余白に合わせて高さを決める（PATCH&PLAYは顔のマーク＋文字を横に並べたロゴ。2026/12 修正依頼③ TOP4）
const businesses = [
  {
    label: 'PATCH&PLAY',
    logo: { src: '/images/service/pp-logo-horizontal.png', width: 800, height: 149, className: 'h-[24px] md:h-[30px]' },
    text: 'PATCH&PLAYは、"すき"の気持ちをきっかけに、身のまわりのモノを、もう一度遊ぶようにたのしむ「刺繍とお直しのお店」です。',
    href: '/service/patchandplay',
  },
  {
    label: 'NewMake',
    logo: { src: '/images/clients/newmake.svg', width: 300, height: 72, className: 'h-[22px] md:h-[27px]' },
    text: 'NewMakeは、企業に眠る資産を、1,600名以上のクリエイターと共に、商品・イベント・PRに変える仕組みです。',
    href: '/service/newmake',
  },
  {
    label: '地域・イベントプロデュース',
    text: '地域資源を活かし、街と人が繋がる、その街ならではの唯一無二の出会いと交流の場を創出します。',
    href: '/service/event',
  },
  {
    label: 'AND STORY',
    logo: { src: '/images/clients/and_story.webp', width: 300, height: 72, className: 'h-[34px] md:h-[42px]' },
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
    <Section id="business" en="Our Services" ja="私たちの事業">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[32px] lg:gap-[48px]">
        <div className="col-span-1 lg:col-span-2">
          <div className="lg:sticky lg:top-[120px]">
            <Diagram />
          </div>
        </div>
        {/* 事業ごとに1枚のカード。4枚とも同じ高さ。カード全体を押せる */}
        <ul className="col-span-1 lg:col-span-3 grid grid-cols-1 auto-rows-fr gap-[12px]">
          {businesses.map((b) => {
            const external = b.href.startsWith('http')
            const inner = (
              <>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center h-[36px] md:h-[44px]">
                    {b.logo ? (
                      <Image className={`${b.logo.className} w-auto`} src={b.logo.src} alt={b.label} width={b.logo.width} height={b.logo.height} />
                    ) : (
                      <p className="font-sans text-[18px] md:text-[20px] lg:text-[22px] font-bold text-[#333] leading-[1.4]">{b.label}</p>
                    )}
                  </div>
                  <p className="pt-3 font-sans text-[14px] md:text-[15px] font-medium text-[#333]" style={{ lineHeight: '1.8' }}>{b.text}</p>
                </div>
                <span aria-hidden="true" className="shrink-0 self-center text-[18px] text-[#333] transition-transform group-hover:translate-x-1">→</span>
              </>
            )
            const cls = `group flex h-full items-start justify-between gap-3 md:gap-6 px-[20px] py-[20px] md:px-[28px] md:py-[24px] ${CARD} ${CARD_HOVER}`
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
    </Section>
  )
}
