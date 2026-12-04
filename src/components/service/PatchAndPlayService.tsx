// PATCH&PLAY（/service/patchandplay）。企業向けの情報を上に置く（2026/12/4 修正依頼②）
// 並び：冒頭 → 法人・パートナーの方へ → 店舗 → お直しメニュー・料金 → よくあるご質問 → 写真2枚
// お直しメニュー・よくあるご質問の中身は microCMS の本文から、その見出しの部分だけを取り出して使う。
import Image from 'next/image'
import SectionHeading from '@/components/SectionHeading'
import CommonLink from '@/components/CommonLink'
import { processBodyHTML } from '@/lib/html-processor'
import { ServiceHero, splitBodySections, CardGrid, bodyText, cardTitle } from '@/components/service/ServiceParts'

const DESCRIPTION =
  '原宿と新宿にある、刺繍とお直しの店「PATCH&PLAY」。裾上げやデニムのお直しから、刺繍・ワッペンのカスタムまで手がけます。企業・ブランドとの取り組みも行っています。'

const BUSINESS_TEXT =
  'PATCH&PLAYは、原宿・新宿の2店舗で培った刺繍とお直しの技術を活かし、企業・ブランド・自治体の皆さまとの取り組みをつくっています。限定パッチや刺繍アイテムの共同制作、ブランドやイベントのテーマに合わせたデザインなど、世界観や素材を活かした企画を、目的に合わせてご提案します。NewMakeと連動し、クリエイターと一緒につくる企画も可能です。'

// 企業向けにできること（写真＋サービス名＋説明だけ。事例名・クライアント名やカードごとのリンクは入れない）
const SERVICES = [
  { title: '出張・POP-UP', text: '商業施設やブランドのPOP-UPに出向き、その場で刺繍・カスタムを提供。', image: '/images/service/pp-popup.webp' },
  { title: '常設・拠点出店', text: '施設やホテルの中に、お直しと刺繍の店を常設で出店。', image: '/images/service/pp-shinjuku.webp' },
  { title: '公式リペア・カスタム', text: 'ブランドの公式リペア・カスタムの受付・加工・発信を一式で。', image: '/images/service/pp-repair.webp' },
  { title: 'PATCH&PLAY for Work', text: '社員・家族向けのイベントや研修に、刺繍・ものづくりの体験を。', image: '/images/service/pp-for-work.webp' },
]

// 店舗（営業時間は書かない。営業時間・臨時休業はGoogleマップだけで管理する）
const STORES = [
  {
    name: 'PATCH&PLAY 原宿',
    text: 'ワッペンや刺繍アイテムが並ぶ旗艦店。お直しとカスタムのご相談を店頭で承ります。',
    address: '〒150-0001 東京都渋谷区神宮前6丁目6-2 原宿ベルピア 1F',
    access: '原宿駅 徒歩5分',
    map: 'https://share.google/Xc1W2xQNhRepS6TIV',
    image: '/images/service/pp-harajuku.webp',
  },
  {
    name: 'PATCH&PLAY 新宿',
    text: '東急ステイ新宿の1階にある店舗。お直しと刺繍のご相談を承ります。',
    address: '〒160-0022 東京都新宿区新宿3丁目7-1 東急ステイ新宿 1F',
    access: '新宿三丁目駅 C3出口 徒歩1分・JR新宿駅 徒歩8分',
    map: 'https://share.google/d1U2yjHM9XiClMEJK',
    image: '/images/service/pp-shinjuku.webp',
  },
]

function CardImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full aspect-[3/2] overflow-hidden rounded-lg">
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
    </div>
  )
}

export default function PatchAndPlayService({ service, sns }: { service: any; sns?: React.ReactNode }) {
  const sections = splitBodySections(service.body)
  const find = (word: string) => sections.find((s) => s.title.includes(word))
  const recruit = find('仲間を募集')
  // 無料お直し見積り（LINE）のボタンは、採用の欄からお直しメニューの欄へ移す
  const lineButton = recruit?.html.match(/<p[^>]*>(?:(?!<\/p>)[\s\S])*無料お直し見積り[\s\S]*?<\/p>/i)?.[0] || ''
  let menu = find('お直しメニュー')?.html || ''
  // 「元通りより、あなた通りに。」は冒頭のキャッチの1回だけにする
  menu = menu.replace(/“あなた通り”に仕立て直す/g, '自分らしく仕立て直す').replace(/"あなた通り"に仕立て直す/g, '自分らしく仕立て直す')
  menu = menu.replace('原宿のお店でお預かりします', '原宿・新宿のお店でお預かりします')
  // ダッシュは1本にする（「——」→「—」）
  menu = menu.replace(/——|ーー|――/g, '—')
  const faq = (find('よくあるご質問')?.html || '').replace(/——|ーー|――/g, '—')

  return (
    <>
      <ServiceHero
        category={service.category}
        logo={service.logo}
        title={service.title}
        description={DESCRIPTION}
        catchcopy="元通りより、あなた通りに。"
        image={{ src: '/images/service/pp-keyvisual.webp', width: 1024, height: 687 }}
        sns={sns}
      />

      {/* 法人・パートナーの方へ */}
      <section className="w-full border-b border-[#2d2a24]">
        <SectionHeading en="For Business" ja="法人・パートナーの方へ" />
        <p className={`${bodyText} px-[20px] md:px-[40px] lg:px-[80px] py-[32px] md:py-[48px] max-w-[1040px]`}>{BUSINESS_TEXT}</p>
        <div className="border-t border-[#2d2a24]">
          <CardGrid cols={4}>
            {SERVICES.map((s) => (
              <div key={s.title}>
                <CardImage src={s.image} alt={s.title} />
                <h3 className={`${cardTitle} mt-5 md:mt-6`}>{s.title}</h3>
                <p className={`${bodyText} mt-2`}>{s.text}</p>
              </div>
            ))}
          </CardGrid>
        </div>
        <CommonLink linkText="PATCH&PLAYの事例を見る" href={`/cases?business=${encodeURIComponent('PATCH&PLAY')}`} className="border-t border-[#2d2a24] text-[14px] md:text-[16px]" />
        <CommonLink linkText="お問い合わせ" href="/contact" className="border-t border-[#2d2a24] text-[14px] md:text-[16px]" />
      </section>

      {/* 店舗 */}
      <section className="w-full border-b border-[#2d2a24]">
        <SectionHeading en="Stores" ja="店舗" />
        <CardGrid cols={2}>
          {STORES.map((s) => (
            <div key={s.name}>
              <CardImage src={s.image} alt={s.name} />
              <h3 className={`${cardTitle} mt-5 md:mt-6`}>{s.name}</h3>
              <p className={`${bodyText} mt-2`}>{s.text}</p>
              <p className={`${bodyText} mt-4`}>
                {s.address}
                <br />
                {s.access}
              </p>
              <a
                href={s.map}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 font-sans font-bold text-[13px] md:text-[15px] leading-[2] tracking-[0.04em] text-[#2d2a24] underline underline-offset-4 hover:text-[#18bed7]"
              >
                営業時間・地図はGoogleマップで →
              </a>
            </div>
          ))}
        </CardGrid>
      </section>

      {/* お直しメニュー・料金 */}
      {menu && (
        <section className="w-full border-b border-[#2d2a24]">
          <SectionHeading en="Menu" ja="お直しメニュー・料金" />
          <div className="px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[64px] font-sans text-[#333] text-sm sm:text-base md:text-[16px] leading-[1.4]">
            <div id="detail_body" className="font-sans max-w-none" dangerouslySetInnerHTML={{ __html: processBodyHTML(menu + lineButton) }} />
          </div>
        </section>
      )}

      {/* よくあるご質問 */}
      {faq && (
        <section className="w-full border-b border-[#2d2a24]">
          <SectionHeading en="FAQ" ja="よくあるご質問" />
          <div className="px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[64px] font-sans text-[#333] text-sm sm:text-base md:text-[16px] leading-[1.4]">
            <div className="font-sans max-w-none detail-body" dangerouslySetInnerHTML={{ __html: processBodyHTML(faq) }} />
          </div>
        </section>
      )}

      {/* 写真2枚（NewMakeのページ末尾と同じ流れ） */}
      {(service.image1 || service.image2) && (
        <section className="w-full border-b border-[#2d2a24]">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {[service.image1, service.image2].filter(Boolean).map((img: any, i: number) => (
              <div key={i} className={`p-6 md:p-12 bg-[#FAF9F5] border-[#2d2a24] ${i === 0 ? 'border-b md:border-b-0 md:border-r' : ''}`}>
                {/* 画像の中の文字が切れないよう、元の比率のまま表示する */}
                <img src={`${img.url}?w=1200&q=85`} alt={img.alt || service.title} className="w-full h-auto" loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
