// NewMake（/service/newmake）（2026/12/4 修正依頼②）
// 並び：冒頭（一文＋説明） → "参加"は、最強のブランド体験である → 事例 → リカちゃんのアップサイクルアトリエ → 法人・パートナーの方へ
import Image from 'next/image'
import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'
import { ServiceHero, ServiceCases, bodyText, type ServiceCase } from '@/components/service/ServiceParts'

const CATCH = '企業の余剰と、つくる人の手が出会う場所。'
const DESCRIPTION =
  'NewMakeは、企業の余剰在庫や廃材、眠っている資産と、クリエイター・生活者のクリエイティビティを掛け合わせ、一点物の作品や体験を生み出すコミュニティです。1,600名以上のコミュニティ会員とともに、ブランドとの共同制作やワークショップを企画・運営しています。'

const PARTICIPATION =
  'どれだけ美しい広告も、自分ごとにならなければ数日で忘れられます。一方、自分の手で素材に触れ、つくり、誰かと話した体験は、何年たっても記憶に残ります。NewMakeは、企業が伝えたいテーマを"遊び"に翻訳し、参加した人の手の中で完成させます。'

// 「企業・自治体・ブランドの方へ」の課題リスト（"場づくり"の項目は地域・イベントプロデュースのページに譲る）
const ISSUES = [
  '新しいブランド・新商品を、広告に頼らない方法で立ち上げたい',
  '製造・販売の過程で発生する端材・廃材・B品を、ネガティブなコストから、ポジティブなブランド資産に変えたい',
  '自社のサステナビリティ／CSR／パーパスの取り組みを、"押し付け"ではなく"共感"として生活者に届けたい',
  '長期的に生活者と関係を築けるコミュニティと組みたい',
]

const RECRUIT_TEXT =
  'NewMakeでは、企業とクリエイターが共に社会課題を解決する新たな価値創造の場を提供しています。初めてのコラボレーションでもご安心ください。私たちの専門チームが企画から実施までを全面的にサポートし、貴社のビジョンに最適なプランをご提案します。まずはお気軽にお問い合わせください。'

export default function NewMakeService({ service, cases, sns }: { service: any; cases: ServiceCase[]; sns?: React.ReactNode }) {
  return (
    <>
      <ServiceHero
        category={service.category}
        logo={service.logo}
        title={service.title}
        catchcopy={CATCH}
        description={DESCRIPTION}
        catchFirst
        image={service.mainImage ? { src: `${service.mainImage.url}?w=1200&q=80`, width: 1200, height: 675, contain: true } : undefined}
        sns={sns}
      />

      {/* "参加"は、最強のブランド体験である（考え方を語る文の見出しなので日本語のまま） */}
      <section className="w-full border-b border-[#2d2a24]">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="md:border-r border-b md:border-b-0 border-[#2d2a24] px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[64px] flex items-center">
            <h2 className="font-sans font-bold text-[22px] md:text-[28px] lg:text-[32px] text-[#2d2a24] leading-[1.8] tracking-[0.04em]">
              "参加"は、
              <br />
              最強のブランド体験である
            </h2>
          </div>
          <div className="px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[64px] flex items-center">
            <p className={bodyText}>{PARTICIPATION}</p>
          </div>
        </div>
      </section>

      <ServiceCases business="NewMake" cases={cases} />

      {/* リカちゃんのアップサイクルアトリエ（左に文、右に写真） */}
      <section className="w-full border-b border-[#2d2a24]">
        <SectionHeading en="Workshop Kit" ja="リカちゃんのアップサイクルアトリエ" />
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="md:border-r border-b md:border-b-0 border-[#2d2a24] px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[64px] flex flex-col justify-center">
            <p className="font-sans font-bold text-[16px] md:text-[20px] text-[#2d2a24] leading-[1.8] tracking-[0.04em]">
              ゼロから企画を立ち上げなくても、すぐに導入できるワークショップキットもご用意しています。
            </p>
            <p className={`${bodyText} mt-5`}>
              「リカちゃんのアップサイクルアトリエ」は、NewMakeが企画し、株式会社タカラトミーの監修のもと立ち上げたプログラムです。使われなくなった生地やリボンで、リカちゃんの服や小物をつくります。メニュー・キット・マニュアル・告知物・予約管理までをまとめてお渡しするので、店舗や施設のスタッフの方がそのまま開催できます。単発のイベント型と、継続して開催する常設型から選べます。
            </p>
            <p className="mt-5 font-sans text-[12px] md:text-[14px] font-medium text-[#555] leading-[2] tracking-[0.04em]">
              おもちゃ店・手芸店・学童保育・住宅会社・商業施設・行政イベントなどで開催されています。（例：
              <Link href="/cases/ximopdwqz7z" className="underline underline-offset-4 hover:text-[#18bed7]">遊びの創造ランド おもちゃ王国</Link>／
              <Link href="/cases/jdatk0z505" className="underline underline-offset-4 hover:text-[#18bed7]">中山学童保育なかよしの家</Link>／東京都環境局主催イベント）
            </p>
          </div>
          <div className="px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[64px] flex items-center justify-center">
            {/* タカラトミー様に確認済みの写真（リリースで使用）だけを使う。文字と © TOMY が入っているので切り抜かない */}
            <Image src="/images/service/licca-atelier.webp" alt="リカちゃんのアップサイクルアトリエ" width={1080} height={1350} className="w-full max-w-[360px] h-auto" />
          </div>
        </div>
      </section>

      {/* 法人・パートナーの方へ（左に写真、右に文。ボタンは置かず、下の共通のContactへつなげる） */}
      <section className="w-full border-b border-[#2d2a24]">
        <SectionHeading en="For Business" ja="法人・パートナーの方へ" />
        <div className="flex flex-col-reverse md:grid md:grid-cols-2 items-stretch">
          <div className="py-8 md:py-12 px-[20px] sm:px-6 md:px-[40px] md:border-r border-[#2d2a24]">
            <div className="relative aspect-[16/9] md:aspect-auto md:h-full min-h-[240px] overflow-hidden rounded-lg">
              <Image src="/newmake-collab.webp" alt="コラボレーション企業を募集中" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div className="px-[20px] py-[40px] sm:px-6 md:px-[80px] md:py-[64px] flex flex-col justify-center border-b md:border-b-0 border-[#2d2a24]">
            <p className="font-sans font-bold text-[18px] md:text-[22px] text-[#2d2a24] leading-[1.8] tracking-[0.04em]">コラボレーション企業を募集中！</p>
            <p className={`${bodyText} mt-4`}>以下のような課題をお持ちの担当者様は、ぜひ一度ご相談ください。</p>
            <ul className="mt-3 list-disc pl-5 space-y-1">
              {ISSUES.map((t) => (
                <li key={t} className={bodyText}>{t}</li>
              ))}
            </ul>
            <p className={`${bodyText} mt-5`}>{RECRUIT_TEXT}</p>
          </div>
        </div>
      </section>
    </>
  )
}
