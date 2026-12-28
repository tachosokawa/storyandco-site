// PATCH&PLAY（/service/patchandplay）。企業向けの情報を上に置く（2026/12/4 修正依頼②）
// 並び：冒頭 → 法人・パートナーの方へ → 店舗 → お直しメニュー・料金 → よくあるご質問 → 写真2枚
// お直しメニュー・よくあるご質問の中身は microCMS の本文から、その見出しの部分だけを取り出して使う。
import Image from 'next/image'
import Section from '@/components/Section'
import MoreLink from '@/components/MoreLink'
import { ROW_RULE } from '@/lib/ui'
import { processBodyHTML } from '@/lib/html-processor'
import { casesBusinessHref, CONTACT_PP_HREF } from '@/lib/top-content'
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

// ページ下の写真2枚（Drive「PATCH&PLAYページ_画像」のページ下_写真1・2）
const BOTTOM_PHOTOS = [
  { src: '/images/service/pp-bottom-tshirt.webp', alt: 'PATCH&PLAYで刺繍のカスタムをしたTシャツ' },
  { src: '/images/service/pp-bottom-fullbody.webp', alt: 'PATCH&PLAYで刺繍のカスタムをした服の着こなし' },
]

// 住所とアクセスは patchandplay.jp の店舗ページの表記に合わせる（2026/12）
// 店舗（営業時間は書かない。営業時間・臨時休業はGoogleマップだけで管理する）。説明文は置かず、店名・住所とアクセス・地図の導線だけ（2026/12 修正依頼③ 13）
const STORES = [
  {
    name: 'PATCH&PLAY 原宿',
    address: '〒150-0001 東京都渋谷区神宮前6丁目6-2 原宿ベルピア104',
    access: '明治神宮前〈原宿〉駅から徒歩3分',
    map: 'https://share.google/Xc1W2xQNhRepS6TIV',
    image: '/images/service/pp-harajuku-sign.webp',
  },
  {
    name: 'PATCH&PLAY 新宿',
    address: '〒160-0022 東京都新宿区新宿3丁目7-1 東急ステイ新宿 1F',
    access: '新宿三丁目駅C3出口から徒歩1分',
    map: 'https://share.google/d1U2yjHM9XiClMEJK',
    image: '/images/service/pp-shinjuku.webp',
  },
]

// microCMSの本文（段落の並び）から、段落の中の文字だけを取り出す
function paragraphs(html: string): string[] {
  return [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => m[1].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim()).filter(Boolean)
}

// お直しメニュー：料金の行（「〜：¥〜」）は内側の細い線で区切った表にする
function MenuBody({ html }: { html: string }) {
  const ps = paragraphs(html)
  const rows = ps.map((t) => t.match(/^(.+?)[：:]\s*(¥[\d,]+.*)$/)).filter(Boolean) as RegExpMatchArray[]
  const firstRow = ps.findIndex((t) => /^(.+?)[：:]\s*¥[\d,]+/.test(t))
  const intro = ps.slice(0, Math.max(0, firstRow)).filter((t) => !/^お直し料金/.test(t))
  const label = ps.find((t) => /^お直し料金/.test(t))
  const notes = ps.filter((t) => /^※/.test(t))
  return (
    <div className="max-w-[880px]">
      {intro.map((t, i) => (
        <p key={i} className={`${bodyText} ${i > 0 ? 'mt-4' : ''}`}>{t}</p>
      ))}
      {label && <p className="mt-8 md:mt-10 font-sans font-bold text-[15px] md:text-[17px] text-[#2d2a24] tracking-[0.04em]">{label}</p>}
      <dl className="mt-3">
        {rows.map((m, i) => (
          <div key={i} className={`flex items-baseline justify-between gap-6 py-[14px] md:py-[16px] ${i > 0 ? `border-t ${ROW_RULE}` : ''}`}>
            <dt className={bodyText}>{m[1]}</dt>
            <dd className="font-sans font-bold text-[14px] md:text-[16px] text-[#2d2a24] shrink-0">{m[2]}</dd>
          </div>
        ))}
      </dl>
      {notes.map((t, i) => (
        <p key={i} className="mt-4 font-sans text-[12px] md:text-[13px] text-[#555] leading-[1.9]">{t}</p>
      ))}
    </div>
  )
}

// よくあるご質問：Q.とA.を1組にして、内側の細い線で区切る
function FaqBody({ html }: { html: string }) {
  const ps = paragraphs(html)
  const pairs: { q: string; a: string[] }[] = []
  for (const t of ps) {
    if (/^Q[.．]/.test(t)) pairs.push({ q: t.replace(/^Q[.．]\s*/, ''), a: [] })
    else if (pairs.length) pairs[pairs.length - 1].a.push(t.replace(/^A[.．]\s*/, ''))
  }
  return (
    <dl className="max-w-[880px]">
      {pairs.map((p, i) => (
        <div key={i} className={`py-[20px] md:py-[24px] ${i > 0 ? `border-t ${ROW_RULE}` : 'pt-0 md:pt-0'}`}>
          <dt className="flex gap-3 font-sans font-bold text-[15px] md:text-[17px] text-[#2d2a24] leading-[1.8]">
            <span className="font-poppins text-[#18bed7] shrink-0">Q.</span>
            <span>{p.q}</span>
          </dt>
          <dd className={`flex gap-3 mt-2 ${bodyText}`}>
            <span className="font-poppins font-bold text-[#2d2a24] shrink-0">A.</span>
            <span>{p.a.join(' ')}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function CardImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full aspect-[3/2] overflow-hidden rounded-[4px]">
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

      {/* 法人・パートナーの方へ（4枚のカード） */}
      <Section en="For Business" ja="法人・パートナーの方へ">
        <p className={`${bodyText} max-w-[880px] mb-[28px] md:mb-[36px]`}>{BUSINESS_TEXT}</p>
        <CardGrid cols={4}>
          {SERVICES.map((s) => (
            <div key={s.title}>
              <CardImage src={s.image} alt={s.title} />
              <h3 className={`${cardTitle} mt-4`}>{s.title}</h3>
              <p className={`${bodyText} mt-2`}>{s.text}</p>
            </div>
          ))}
        </CardGrid>
        <div className="flex flex-wrap justify-end gap-x-8">
          <MoreLink linkText="PATCH&PLAYの事例を見る" href={casesBusinessHref('PATCH&PLAY')} />
          <MoreLink linkText="お問い合わせ" href={CONTACT_PP_HREF} />
        </div>
      </Section>

      {/* 店舗（2枚のカード） */}
      <Section en="Stores" ja="店舗">
        <CardGrid cols={2}>
          {STORES.map((s) => (
            <div key={s.name}>
              <CardImage src={s.image} alt={s.name} />
              <h3 className={`${cardTitle} mt-4`}>{s.name}</h3>
              <p className={`${bodyText} mt-2`}>
                {s.address}
                <br />
                {s.access}
              </p>
              <a
                href={s.map}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 mt-3 min-h-[44px] font-sans font-semibold text-[14px] tracking-[0.04em] text-[#2d2a24] hover:text-[#18bed7] transition-colors"
              >
                {/* 住所と最寄り駅はカードにあるので、リンクは行き先だけ（2026/12 修正依頼④ 14） */}
                Googleマップで見る <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          ))}
        </CardGrid>
        {/* 検索で来た一般のお客様を店舗サイトへ送る（2026/12）。参照元が伝わるよう noreferrer は付けない（修正依頼⑤ 31） */}
        <div className="mt-8 md:mt-10">
          <a
            href="https://patchandplay.jp/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-3 min-w-[260px] h-[56px] px-8 border border-[#2d2a24] rounded-lg font-sans font-bold text-[15px] tracking-[0.04em] text-[#2d2a24] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-white transition-colors"
          >
            PATCH&amp;PLAY公式サイト <span aria-hidden="true">→</span>
          </a>
        </div>
      </Section>

      {/* お直しメニュー・料金（料金は内側の線で区切る） */}
      {menu && (
        <Section en="Menu" ja="お直しメニュー・料金">
          <MenuBody html={menu} />
          {lineButton && <div id="detail_body" className="mt-6 font-sans" dangerouslySetInnerHTML={{ __html: processBodyHTML(lineButton) }} />}
        </Section>
      )}

      {/* よくあるご質問（内側の線） */}
      {faq && (
        <Section en="FAQ" ja="よくあるご質問">
          <FaqBody html={faq} />
        </Section>
      )}

      {/* 写真2枚（刺繍のカスタムの仕上がりが分かる縦長のフィルム写真。同じ比率の枠で高さをそろえる。2026/12 修正依頼④ 12） */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] md:gap-[24px] max-w-[880px] mx-auto">
          {BOTTOM_PHOTOS.map((img) => (
            <div key={img.src} className="relative w-full aspect-[2/3] overflow-hidden rounded-md">
              <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 100vw, 440px" className="object-cover" />
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
