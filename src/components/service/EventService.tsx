// 地域・イベントプロデュース（/service/event）。事例中心にする（2026/12/4 修正依頼②）
// タイトル・メタ情報（「地域イベント」「地域活性化」の言葉）は microCMS のまま残す
import Image from 'next/image'
import Section from '@/components/Section'
import { CARD } from '@/lib/ui'
import { ServiceHero, ServiceCases, bodyText, type ServiceCase } from '@/components/service/ServiceParts'

const DESCRIPTION =
  'その土地で大切にされてきたものと、新しく集まる人をつなぐ場をつくります。企業・自治体・地域のつくり手と組み、企画から運営・発信まで一貫して担います。'

const ISSUES = [
  '地域に人が集まる理由をつくりたい',
  '施設や広場を、買い物だけでなく過ごす場所にしたい',
  '自治体の取り組みを、住民が参加できる形で伝えたい',
]

export default function EventService({ service, cases }: { service: any; cases: ServiceCase[] }) {
  return (
    <>
      <ServiceHero
        category={service.category}
        logo={service.logo}
        title={service.title}
        description={DESCRIPTION}
        image={service.mainImage ? { src: `${service.mainImage.url}?w=1200&q=80`, width: 1200, height: 675, contain: true } : undefined}
      />

      {/* 解決できる課題（3枚のカード） */}
      <Section en="Issues" ja="解決できる課題">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-[12px] md:gap-[16px]">
          {ISSUES.map((t, i) => (
            <li key={t} className={`${CARD} px-[20px] py-[20px] md:px-[24px] md:py-[24px]`}>
              <p className="issue-number font-poppins font-semibold text-[32px] md:text-[40px] leading-[1] tracking-[-0.02em]" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className={`${bodyText} mt-3 font-bold text-[#2d2a24]`}>{t}</p>
            </li>
          ))}
        </ul>
      </Section>

      <ServiceCases business="地域・イベントプロデュース" cases={cases} />

      {/* 法人・パートナーの方へ（左に写真、右に文。ボタンは置かず、下の共通のContactへつなげる。2026/12 修正依頼③ 17） */}
      <Section en="For Business" ja="法人・パートナーの方へ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px] md:gap-[56px] items-center">
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
            <Image src="/images/service/event-for-business.webp" alt="リボンの装飾" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <p className={bodyText}>
            地域でのイベントや場づくり、遊休不動産の活用をご検討中の、企業・自治体・商業施設のご担当者さまへ。目的や場所、予算に合わせて、企画の段階からご一緒に考えます。まずはお気軽にご相談ください。
          </p>
        </div>
      </Section>
    </>
  )
}
