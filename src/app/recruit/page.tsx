// 採用情報（/recruit）。Wantedlyへの転送をやめ、自社サイトから直接応募を受ける（2026/12）
// 並び：見出し → メインコピー＋リード → いま取り組んでいること（事例の写真つき） → 3つの関わり方の早見 → クリエイティブスタッフ → パートナー → インターン → 選考の流れ
// 募集の条件を変えるときは、下の ROLES と、リンク先の応募フォームの両方を直す
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Section from '@/components/Section'
import { OGP_IMAGE } from '@/lib/ogp'
import { client } from '@/lib/microcms'
import { BODY, CARD, CARD_HOVER, CARD_PHOTO, ROW_RULE } from '@/lib/ui'

const DESCRIPTION =
  '環境の問題をクリエイティブに解決する。地域と共に、次の商業施設のかたちをつくる。STORY&Co.では、クリエイティブスタッフ、1日から参加できるパートナー、学生のインターンを募集しています。'

export const metadata: Metadata = {
  title: '採用情報',
  description: DESCRIPTION,
  alternates: { canonical: '/recruit' },
  openGraph: { type: 'website', siteName: 'STORY & Co.', url: '/recruit', images: [OGP_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OGP_IMAGE] },
}

// 応募フォーム（Googleフォーム）。パートナーは登録が契約への同意を兼ねるため、入口はお問い合わせにする
const STAFF_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYVrx7fWFhzLtn9d7kPurEc04WjAnVTt5_qRPkKM43oAiJnA/viewform'
const INTERN_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSduiLvl7PDmh4A0bLu6njo8Rki8Vs1Zlgpbi6W5wTHZAud8gg/viewform'
const PARTNER_HREF = '/contact?type=recruit'

// いま取り組んでいること。写真は事例（microCMS）のものを使い、押すとその事例へ
const PROJECTS = [
  { caseId: 'nsgi4m7cqua', title: '環境の問題を、クリエイティブに解決する。', text: '役目を終えた交通広告を、参加者がミシンでスタッフサックに。1,600名以上のクリエイターが参加する「NewMake」と、企業の廃材や在庫を作品や体験に変えています。' },
  { caseId: 'e_tgdibbl7', title: '地域と共に、次の商業施設のかたちをつくる。', text: '千葉・蘇我で、炉をつくる会社の遊休地と倉庫を、地域の人と「炉の広場 ROIRO」に育てています。キックオフの2日間で約300名が来場しました。' },
  { caseId: 'c6w5u0sqaby', title: '廃校に、もう一度人が集まる理由をつくる。', text: '広島・東広島市で、直したいものがある人と、直せる人が出会う「福富リペアカフェ」を開きました。廃校を再生する地域拠点に向けた取り組みです。' },
  { caseId: 'qn-7g3d7tlz', title: '待ち時間を、服とあそぶ時間に変える。', text: 'コインランドリーに、洗濯を待つ間に服をカスタムできる場を。ホテルのロビーには、旅行者がその場でワッペンを付けられる店をつくりました。' },
]

async function getPhotos(): Promise<Record<string, string>> {
  try {
    const data = await client.getList({
      endpoint: 'cases',
      queries: { ids: PROJECTS.map((p) => p.caseId), fields: 'id,thumbnail', limit: 10 },
      customRequestInit: { next: { revalidate: 3600 } },
    })
    return Object.fromEntries((data.contents as { id: string; thumbnail?: { url: string } }[]).filter((c) => c.thumbnail?.url).map((c) => [c.id, c.thumbnail!.url]))
  } catch {
    return {}
  }
}

type Role = {
  id: string
  en: string
  ja: string
  short: string
  copy: string
  text: string
  rows: { label: string; value: string }[]
  button: string
  href: string
}

const ROLES: Role[] = [
  {
    id: 'staff',
    en: 'Staff',
    ja: 'クリエイティブスタッフ',
    short: 'お店で、接客とものづくりに携わる',
    copy: '原宿と新宿から、世界のお客様の「私の一着」をつくる。',
    text: 'お気に入りだったのに着られなくなった服。旅の思い出を残したいジャケット。お客様の話を聞きながら、ワッペンの位置や刺繍の色を一緒に決め、「元通りより、あなた通りに。」仕上げていきます。店頭には海外からのお客様も多く、英語での会話やお直しの経験が活きます。オリジナル商品の企画や制作にも携われます。',
    rows: [
      { label: 'お仕事', value: '接客、お直しや刺繍のご相談、お直し・リメイク・カスタマイズ、刺繍やワッペンの加工、オリジナル商品の企画・制作' },
      { label: '優遇', value: '英語で接客ができる方、お直し店での経験がある方' },
      { label: '勤務地', value: '原宿、新宿' },
      { label: '働き方', value: 'シフト制。日数や時間、業務委託などの働き方もご相談ください' },
      { label: '給与', value: '時給1,300円〜（経験・スキルに応じて決定）、交通費支給（上限あり）' },
    ],
    button: 'クリエイティブスタッフに応募する',
    href: STAFF_FORM,
  },
  {
    id: 'partner',
    en: 'Partner',
    ja: 'パートナー',
    short: '都合の合う日に、1日から参加する',
    copy: '1日だけ、まちの面白いことをつくる側になる。',
    text: 'ポップアップの店頭で、お客様の服にワッペンを付ける。イベントで、はじめての人にものづくりの楽しさを伝える。そんな1日に、都合の合うときだけ参加できる制度です。活動ごとに内容・日時・報酬をご案内し、参加するかどうかをその都度お選びいただけます。本業や制作活動、子育てをしながらの参加も歓迎します。当社で働いた経験は問いません。',
    rows: [
      { label: '参加までの流れ', value: 'お問い合わせ、ご登録、活動のご案内、参加' },
      { label: 'パートナー割引', value: 'PATCH&PLAYの商品やサービスを割引でご利用いただけます（一部商品を除く）' },
    ],
    button: 'パートナーについて問い合わせる',
    href: PARTNER_HREF,
  },
  {
    id: 'intern',
    en: 'Internship',
    ja: 'インターン',
    short: '学生のうちに、実際のプロジェクトを経験する',
    copy: '教室で考えたことを、まちで試す。',
    text: '原宿のお店に立つ。イベントを企画して、当日の運営まで担う。地域の人と一緒に場をつくる。その様子をSNSで届ける。興味に合わせて、実際に動いているプロジェクトに参加します。自分のアイデアに、目の前のお客様がどう反応するか。そこまで見て学べるインターンです。',
    rows: [
      { label: '対象', value: '学生の方（学部・専攻は問いません）' },
      { label: '待遇', value: '時給1,280円、交通費支給' },
    ],
    button: 'インターンに応募する',
    href: INTERN_FORM,
  },
]

const BUTTON =
  'inline-flex items-center justify-center gap-3 w-full sm:w-auto sm:min-w-[260px] min-h-[56px] px-6 md:px-8 border border-[#2d2a24] rounded-lg font-sans font-bold text-[15px] tracking-[0.04em] text-[#2d2a24] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-white transition-colors'

export default async function RecruitPage() {
  const photos = await getPhotos()
  return (
    <>
      {/* Page header */}
      <div className="pt-[180px] pb-[120px] sm:pt-24 md:pt-32 lg:pt-[200px] xl:pt-[296px] sm:pb-16 md:pb-24 lg:pb-[150px] xl:pb-[200px] text-center border-b-2 border-[#2d2a24] px-[20px] sm:px-6 md:px-8 lg:px-[40px]">
        <h1 className="font-poppins text-[72px] sm:text-[80px] md:text-8xl lg:text-[120px] xl:text-[160px] [-webkit-text-stroke:1px_#2d2a24] md:[-webkit-text-stroke:2px_#2d2a24] font-semibold leading-[100%] text-center">
          <span id="mv-colorful1" className="tracking-[-0.04em]">R</span>
          <span id="mv-colorful2" className="tracking-[-0.03em]">e</span>
          <span id="mv-colorful3" className="tracking-[-0.04em]">c</span>
          <span id="mv-colorful4" className="tracking-[-0.04em]">r</span>
          <span id="mv-colorful5" className="tracking-[-0.04em]">u</span>
          <span id="mv-colorful6" className="tracking-[-0.06em]">i</span>
          <span id="mv-colorful7" className="tracking-[-0.04em]">t</span>
        </h1>
        <p className="mt-5 text-[18px] sm:text-lg md:text-xl lg:text-[20px] font-sans font-bold text-[#2d2a24] tracking-[0.04em]" style={{ lineHeight: '2' }}>採用情報</p>
      </div>

      {/* メインコピーとリード */}
      <Section>
        <h2 className="font-sans font-bold text-[24px] md:text-[34px] lg:text-[42px] text-[#2d2a24] leading-[1.7] tracking-[0.04em]">
          <span className="inline-block">捨てるもの、</span><span className="inline-block">空いている場所、</span><span className="inline-block">待っている時間。</span><br />
          <span className="inline-block">ぜんぶ、</span><span className="inline-block">面白くできる。</span>
        </h2>
        <p className={`${BODY} mt-6 md:mt-8 max-w-[880px]`}>
          環境の問題を、我慢や正しさだけで終わらせず、クリエイティブに解決する。空き地や廃校を、地域の人と一緒に、人が集まる場所へ育てる。STORY&Co.は、原宿・新宿のワッペンとお直しのお店「PATCH&PLAY」と、1,600名以上のクリエイターが参加するコミュニティ「NewMake」を起点に、まちのあちこちで新しい体験をつくっています。次のアイデアを、一緒に形にする仲間を募集しています。
        </p>
      </Section>

      {/* いま取り組んでいること */}
      <Section en="Projects" ja="いま、取り組んでいること">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] md:gap-[16px]">
          {PROJECTS.map((p) => (
            <Link key={p.caseId} href={`/cases/${p.caseId}`} className={`${CARD} ${CARD_HOVER} flex flex-col p-[16px] md:p-[20px]`}>
              {photos[p.caseId] && (
                <span className={`relative block w-full aspect-[3/2] overflow-hidden ${CARD_PHOTO}`}>
                  <Image src={photos[p.caseId]} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </span>
              )}
              <span className="mt-4 font-sans font-bold text-[18px] md:text-[20px] text-[#2d2a24] leading-[1.7] tracking-[0.02em]">{p.title}</span>
              <span className={`${BODY} mt-2`}>{p.text}</span>
              <span className="mt-auto pt-3 font-sans font-semibold text-[14px] text-[#333] self-end">事例を見る <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 3つの関わり方の早見（押すとそれぞれの欄へ） */}
      <Section en="Join us" ja="3つの関わり方">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] md:gap-[16px]">
          {ROLES.map((r) => (
            <a key={r.id} href={`#${r.id}`} className={`${CARD} ${CARD_HOVER} flex flex-col p-[20px] md:p-[24px]`}>
              <span className="font-sans font-bold text-[18px] md:text-[20px] text-[#2d2a24] leading-[1.7] tracking-[0.02em]">{r.ja}</span>
              <span className={`${BODY} mt-1`}>{r.short}</span>
              <span className="mt-auto pt-3 font-sans font-semibold text-[14px] text-[#333] self-end">くわしく見る <span aria-hidden="true">↓</span></span>
            </a>
          ))}
        </div>
      </Section>

      {ROLES.map((r) => {
        const external = r.href.startsWith('https://')
        return (
          <Section key={r.id} id={r.id} en={r.en} ja={r.ja}>
            <h3 className="font-sans font-bold text-[20px] md:text-[26px] text-[#2d2a24] leading-[1.7] tracking-[0.04em]">{r.copy}</h3>
            <p className={`${BODY} mt-4 md:mt-5 max-w-[880px]`}>{r.text}</p>
            <dl className={`mt-8 max-w-[960px] border-t ${ROW_RULE}`}>
              {r.rows.map((row) => (
                <div key={row.label} className={`md:flex gap-8 py-4 border-b ${ROW_RULE}`}>
                  <dt className="md:w-[160px] shrink-0 font-sans font-bold text-[14px] md:text-[16px] text-[#2d2a24] leading-[2]">{row.label}</dt>
                  <dd className={BODY}>{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 md:mt-10">
              <a href={r.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={BUTTON}>
                {r.button} <span aria-hidden="true">→</span>
              </a>
            </div>
          </Section>
        )
      })}

      <Section en="Flow" ja="選考の流れ（クリエイティブスタッフ・インターン）" rule={false}>
        <p className={`${BODY} max-w-[880px]`}>
          ご応募、内容の確認、オンライン面接の順に進みます。面接をお願いする方には、1週間以内を目安にメールでご連絡します。
        </p>
        <p className="mt-10 md:mt-12 font-sans font-bold text-[18px] md:text-[22px] text-[#2d2a24] leading-[1.8] tracking-[0.04em] max-w-[880px]">
          「こんなことをやってみたい」も、ぜひ聞かせてください。次のプロジェクトは、そこから始まるかもしれません。
        </p>
      </Section>
    </>
  )
}
