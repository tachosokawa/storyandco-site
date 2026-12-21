import type { Metadata } from 'next'
import { OGP_IMAGE } from '@/lib/ogp'
import ContactSection from '@/components/ContactSection'
import Section from '@/components/Section'
import { CARD, ROW_RULE } from '@/lib/ui'
import { DIAGRAM_PC, DIAGRAM_SP } from '@/lib/business-diagram'

// 事業の欄の本文（2026/12 修正依頼 3-2）。1,600名以上（TOPの最初の画面の一言にそろえる）
const BUSINESS_TEXT = [
  '私たちは、人が手を動かし、人とつながり、自分らしさを表現できる「体験」を企画し、形にしています。',
  '原宿と新宿で刺繍とお直しの店「PATCH&PLAY」を、1,600名以上が参加するクリエイターコミュニティ「NewMake」を、自社で運営しています。店とコミュニティで日々生まれる体験と、そこで得た手応えを活かして、企業・自治体が伝えたいことを、生活者が主役になる体験に変え、企画から運営・発信まで一貫して担います。',
  '新しいファンを増やしたい。訪れた人の思い出に残る体験をつくりたい。廃材や在庫を活かしたい。社員の学びや交流の機会をつくりたい。私たちのもとには、こうしたご相談が寄せられています。',
  '1社だけでは届かないことも、企業・自治体・地域のつくり手を巻き込みながら形にしてきました。2016年の創業から、切り口は時代とともに変わっても、届けてきたのは「手触り」「つながり」「自己表現」のある体験です。',
]

export const metadata: Metadata = {
  title: '会社のこと',
  description: 'STORY&Co.の会社情報。ミッション・ビジョン・バリュー、代表メッセージ、メンバー紹介、会社概要。',
  alternates: { canonical: '/company' },
  openGraph: { type: 'website', siteName: 'STORY & Co.', url: '/company', images: [OGP_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OGP_IMAGE] },
}

type MemberItem = {
  id: string | number,
  name: string,
  position: string,
  profile: string,
  bio?: string,
  photo?: {
    url: string,
  },
  createdAt: string,
  updatedAt: string,
  publishedAt: string,
  revisedAt: string,
}

// 退職済みのメンバーは出さない（2026/12 修正依頼③ 11）
const RETIRED_MEMBERS = ['大和田洋子', '滝本かれん', '瀧本かれん']
const isRetired = (name: string) => RETIRED_MEMBERS.includes(String(name || '').replace(/[\s　]/g, ''))

async function getMembers(): Promise<MemberItem[]> {
  try {
    const { client } = await import('@/lib/microcms')
    const data = await client.get({
      endpoint: 'members',
      queries: { orders: 'publishedAt' },
      customRequestInit: {
        cache: 'no-store'
      }
    })
    return (data.contents as MemberItem[]).filter((m) => !isRetired(m.name))
  } catch {
    return []
  }
}

type CompanyItem = {
  createdAt: string,
  updatedAt: string,
  publishedAt: string,
  revisedAt: string,
  companyName: string,
  companyNameEn: string,
  established: string,
  address: string,
  ceo: string,
  capital: string,
  mission: string,
  founderStory: string,
  recruitMessage: string,
  wantedlyUrl: string,
  presidentPhoto: {
    url: string,
    height: number,
    width: number,
  },
  presidentMessage: string,
}

async function getCompany(): Promise<CompanyItem | null> {
  try {
    const { client } = await import('@/lib/microcms')
    const data = await client.get({
      endpoint: 'company',
      customRequestInit: {
        cache: 'no-store'
      }
    })
    return data
  } catch {
    return null
  }
}

export default async function CompanyPage() {
  const members = await getMembers();
  const company = await getCompany();
  return (
    <>
      {/* Page header */}
      <div className="pt-[180px] pb-[120px] sm:pt-24 md:pt-32 lg:pt-[200px] xl:pt-[296px] sm:pb-16 md:pb-24 lg:pb-[150px] xl:pb-[200px] text-center border-b-2 border-[#2d2a24] px-[20px] sm:px-6 md:px-8 lg:px-[40px]">
        <h1 className="font-poppins text-[72px] sm:text-[80px] md:text-8xl lg:text-[120px] xl:text-[160px] [-webkit-text-stroke:1px_#2d2a24] md:[-webkit-text-stroke:2px_#2d2a24] font-semibold leading-[100%] text-center">
          <span id="mv-colorful1" className="tracking-[-0.06em]">C</span>
          <span id="mv-colorful2" className="tracking-[-0.06em]">o</span>
          <span id="mv-colorful3" className="tracking-[-0.08em]">m</span>
          <span id="mv-colorful4" className="tracking-[-0.03em]">p</span>
          <span id="mv-colorful5" className="tracking-[-0.06em]">a</span>
          <span id="mv-colorful6" className="tracking-[-0.05em]">n</span>
          <span id="mv-colorful7" className="tracking-[-0.04em]">y</span>
        </h1>
        <p className="mt-5 text-[18px] sm:text-lg md:text-xl lg:text-[20px] font-sans font-bold text-[#2d2a24] tracking-[0.04em]" style={{ lineHeight: '2' }}>会社のこと</p>
      </div>

      {/* はじめに物語あり（文章だけの欄。線で囲まず余白で区切る） */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-9 gap-[24px] md:gap-[48px]">
          <div className="md:col-span-4 md:flex md:justify-center">
            <h2 className="font-sans font-bold text-[#2d2a24] tracking-[0.04em] text-[22px] md:text-[28px] lg:text-[32px] leading-[2]">はじめに物語あり</h2>
          </div>
          <div className="md:col-span-5 font-sans text-[14px] md:text-[18px] lg:text-[20px] tracking-[0.04em] font-medium text-[#2d2a24] leading-[2]">
            <p>どこに行けば良いとか、</p>
            <p>何をすれば良いとか、</p>
            <p>どんな風になれば良いとか、</p>
            <p>そんな地図がなくなった時代。</p>
            <br />
            <p>あなただけの物語を切り開くのは、</p>
            <p>あなたしかいないのだけれど、</p>
            <p>そんなふつうなことが、時々わからなくなる。</p>
            <br />
            <p>地図はないけど、コンパスなら持っている人たちがいる。</p>
            <p>自らの道で、困難に向き合い、越えてきた、そんな人たち。</p>
            <br />
            <p>そんな人たちとの出会いは、</p>
            <p>あなたの物語の行き先を、見つけだす手がかりとなる。</p>
            <br />
            <p>だれかにとって当たり前の日常は、</p>
            <p>あなたにとって特別な体験となる。</p>
            <br />
            <p>そんな出会いと体験が、</p>
            <p>あなたを次の物語へと導いてくれる。</p>
            <p>そしてその物語は、まだ見ぬ誰かの物語と繋がっている。</p>
            <br />
            <p>STORY&Co.</p>
          </div>
        </div>
      </Section>

      {/* Mission / Vision / Value（3列の文章の欄。線で囲まない） */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] md:gap-[40px] lg:gap-[56px]">
          {[
            { label: 'Mission', sub: 'ミッション', text: ['出会いと変化の物語を生み出し、暮らしを豊かにする'] },
            { label: 'Vision', sub: 'ビジョン', text: ['体験を通じて、人と人とが共感で繋がれる機会を紡ぐ', '個人がより幸せに、自己実現を図れる機会を提供する'] },
            { label: 'Value', sub: 'バリュー', text: ['その一歩を、より良いものにするためにわたしたちは挑戦しつづける。'] },
          ].map((item) => (
            <div key={item.label}>
              {/* 英語の見出しはTOPの課題カードの番号と同じ水色＋縁取り。本文は濃い色のまま（2026/12 修正依頼④ 11） */}
              <p className="issue-number font-poppins font-semibold leading-[1] text-[34px] md:text-[40px]">{item.label}</p>
              <p className="mt-2 font-sans font-medium text-[#2d2a24] text-[12px] md:text-[14px] leading-[2] tracking-[0.04em]">{item.sub}</p>
              <div className="mt-5 md:mt-6 space-y-3">
                {item.text.map((t) => (
                  <p key={t} className="font-sans font-medium text-[#2d2a24] text-[15px] md:text-[16px] leading-[2]">{t}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 事業の考え方＋全体図 */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-9 gap-[40px] lg:gap-[56px] items-center">
          <div className="lg:col-span-4">
            <h2 className="text-[20px] md:text-[26px] font-bold text-[#333] font-sans leading-[2]">手にした体験は、熱になる。<br />その熱が、次の誰かを動かす。<br />私たちは、そのバトンを生む会社です。</h2>
            <div className="mt-6 md:mt-8">
              {BUSINESS_TEXT.map((t, i) => (
                <p key={i} className={`${i > 0 ? 'mt-6' : ''} text-[14px] md:text-[16px] font-medium text-[#333] font-sans leading-[2]`}>{t}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="business-diagram w-full max-w-[640px] mx-auto">
              <div className="hidden md:block" dangerouslySetInnerHTML={{ __html: DIAGRAM_PC }} />
              <div className="md:hidden max-w-[360px] mx-auto" dangerouslySetInnerHTML={{ __html: DIAGRAM_SP }} />
            </div>
          </div>
        </div>
      </Section>

      {/* 代表メッセージ（左に写真、右に文） */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-9 gap-[32px] lg:gap-[56px]">
          <div className="lg:col-span-4 order-2 lg:order-1">
            <img src={company?.presidentPhoto?.url} alt="代表取締役 細川拓" className="w-full h-auto rounded-lg" />
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 text-[#2d2a24]">
            <h2 className="text-[22px] md:text-[28px] lg:text-[32px] font-bold text-[#333] font-sans leading-[2]">代表メッセージ</h2>
            <div className="mt-5 md:mt-8">
              {company?.presidentMessage ? company.presidentMessage.replace(/初めに物語あり/g, 'はじめに物語あり').replace(/\n\n/g, '\n\u00A0\n').split('\n').map((line, index) => (
                <p key={index} className="text-[14px] md:text-[16px] font-medium font-sans leading-[2]">{line}</p>
              )) : null}
              <div className="mt-8 text-right text-[14px] md:text-[16px] font-medium font-sans leading-[2]">
                <p>株式会社ストーリーアンドカンパニー</p>
                <p>代表取締役</p>
                <p>細川 拓</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* メンバー（カード。人数が変わっても崩れない） */}
      <Section en="Members" ja="メンバー紹介">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] md:gap-[16px]">
          {members.map((m) => (
            <li key={m.name} className={`${CARD} p-[16px] md:p-[20px]`}>
              <img src={m.photo?.url} alt={m.name} className="w-full h-auto rounded-[4px]" loading="lazy" />
              <p className="mt-4 font-sans font-bold text-[16px] md:text-[18px] text-[#2d2a24] leading-[1.8]">{m.name}</p>
              <p className="font-sans font-bold text-[12px] md:text-[13px] text-[#555] leading-[1.8]">{m.position}</p>
              <p className="mt-3 font-sans font-medium text-[13px] md:text-[14px] text-[#2d2a24] leading-[1.9]">{m.profile}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 会社概要（内側の線で区切る表） */}
      <Section en="Outline" ja="会社概要">
        <dl className="max-w-[760px]">
          {[
            { label: '企業名', value: '株式会社ストーリーアンドカンパニー' },
            { label: '設立', value: '2016年' },
            { label: '代表取締役', value: '細川 拓' },
            { label: '資本金', value: ['資本金3821万3586円', '資本準備金1515万1518円'] },
            { label: '本社', value: ['〒100-0005', '東京都千代田区丸の内一丁目1番3号', '日本生命丸の内ガーデンタワー3階'] },
          ].map((row, i) => (
            <div key={row.label} className={`grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-6 py-[16px] md:py-[20px] ${i > 0 ? `border-t ${ROW_RULE}` : 'pt-0 md:pt-0'}`}>
              <dt className="font-sans font-bold text-[14px] md:text-[16px] text-[#2d2a24] leading-[2]">{row.label}</dt>
              <dd className="font-sans font-medium text-[14px] md:text-[16px] text-[#2d2a24] leading-[2]">{Array.isArray(row.value) ? row.value.map((v, j) => <span key={j}>{v}<br /></span>) : row.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <ContactSection />
    </>
  )
}
