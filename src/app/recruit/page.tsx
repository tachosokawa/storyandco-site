// 採用情報（/recruit）。Wantedlyへの転送をやめ、自社サイトから直接応募を受ける（2026/12）
// 並び：見出し → リード＋3つの関わり方の早見 → クリエイティブスタッフ → パートナー → インターン → 選考の流れ
// 募集の条件を変えるときは、下の ROLES と、リンク先の応募フォームの両方を直す
import type { Metadata } from 'next'
import Section from '@/components/Section'
import { OGP_IMAGE } from '@/lib/ogp'
import { BODY, CARD, CARD_HOVER, ROW_RULE } from '@/lib/ui'

const DESCRIPTION =
  'STORY&Co.の採用情報。原宿・新宿のワッペンとお直しのお店「PATCH&PLAY」のクリエイティブスタッフ、1日から参加できるパートナー、学生のインターンを募集しています。'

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

type Role = {
  id: string
  en: string
  ja: string
  short: string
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
    text: '「元通りより、あなた通りに。」を合言葉に、お客様と相談しながら、服や持ち物をもっと好きになる形に仕上げるお仕事です。海外からのお客様も多く、英語での接客やお直しの経験を活かせます。',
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
    text: 'イベントやポップアップなどの活動に、1日から参加できる制度です。活動ごとに内容・日時・報酬をご案内し、参加するかどうかをその都度お選びいただけます。本業や制作活動、子育てと両立しながら関わりたい方も歓迎します。当社で働いた経験は問いません。',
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
    text: 'お店での接客、イベントの企画・運営、地域の場づくり、SNSでの発信など、興味に合わせて実際のプロジェクトに参加します。企画が形になり、お客様に届くまでを、現場で学べます。',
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

export default function RecruitPage() {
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

      {/* リードと、3つの関わり方の早見（押すとそれぞれの欄へ） */}
      <Section>
        <h2 className="font-sans font-bold text-[22px] md:text-[28px] lg:text-[32px] text-[#2d2a24] leading-[1.8] tracking-[0.04em]">
          あなたの「好き」や「得意」を、<br className="sm:hidden" />誰かの体験に。
        </h2>
        <p className={`${BODY} mt-5 md:mt-6 max-w-[880px]`}>
          STORY&Co.は、原宿・新宿のワッペンとお直しのお店「PATCH&PLAY」や、1,600名以上のクリエイターが参加するコミュニティ「NewMake」を運営しています。お店で技術を活かす、都合の合う日に1日だけ参加する、学生のうちに現場を経験する。ご自身に合った関わり方をお選びください。
        </p>
        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-[12px] md:gap-[16px]">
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
            <p className={`${BODY} max-w-[880px]`}>{r.text}</p>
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
      </Section>
    </>
  )
}
