// 地域・イベントプロデュース（/service/event）。事例中心にする（2026/12/4 修正依頼②）
// タイトル・メタ情報（「地域イベント」「地域活性化」の言葉）は microCMS のまま残す
import SectionHeading from '@/components/SectionHeading'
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

      <section className="w-full border-b border-[#2d2a24]">
        <SectionHeading en="Issues" ja="解決できる課題" />
        <ul className="grid grid-cols-1 md:grid-cols-3">
          {ISSUES.map((t, i) => (
            <li
              key={t}
              className={`px-[20px] py-[28px] md:p-8 lg:p-[40px] border-[#2d2a24] ${i < ISSUES.length - 1 ? 'border-b md:border-b-0 md:border-r' : ''}`}
            >
              <p className="issue-number font-poppins font-semibold text-[32px] md:text-[40px] leading-[1] tracking-[-0.02em]" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className={`${bodyText} mt-4 font-bold text-[#2d2a24]`}>{t}</p>
            </li>
          ))}
        </ul>
      </section>

      <ServiceCases business="地域・イベントプロデュース" cases={cases} />
    </>
  )
}
