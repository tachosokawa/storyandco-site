import SectionHeading from '@/components/SectionHeading'
import ClientsMarquees from '@/components/ClientsMarquees'
import { INNER_X } from '@/lib/ui'

// TOP「A. 最初の画面＋主な実績ロゴ」のロゴ欄
// ロゴはカラーのファイルのまま置き、表示のときに CSS の grayscale で白黒にする。
// brightness(0) などで塗りつぶさない（タカラトミーの白い文字が消えるため）。

type Logo = {
  name: string // 画像の説明（alt）
  src: string // 余白を切り落とした画像（public/images/clients/trim）
  ratio: number // 横÷縦
  className?: string // 白黒にしたときの濃さの個別調整
  scale?: number // 見た目の重さをそろえるための大きさの補正（1＝そのまま）
}

// 1段目：これまで固定表示だった8社（2026/10/20決定の並び順）。全社を同じ大きさで流す（2026/12 修正依頼③ TOP20）
const fixedLogos: Logo[] = [
  { name: '経済産業省', src: '/images/clients/trim/meti.png', ratio: 3.821 },
  { name: '東京都', src: '/images/clients/trim/tokyo.svg', ratio: 3.887, className: 'brightness-[0.55] contrast-[1.4]' },
  { name: '東急不動産', src: '/images/clients/trim/tokyu.svg', ratio: 1.362, scale: 1.3, className: 'brightness-[0.6] contrast-[1.3]' },
  { name: 'ブラザー販売', src: '/images/clients/trim/brother.svg', ratio: 2.636 },
  { name: 'タカラトミー', src: '/images/clients/trim/takaratomy.png', ratio: 1.825 },
  { name: 'メルカリ', src: '/images/clients/trim/mercari.svg', ratio: 4.964, className: 'opacity-75' },
  { name: '東急ステイ（東急リゾーツ＆ステイ）', src: '/images/clients/trim/tokyustay.svg', ratio: 5.338, scale: 1.1, className: 'brightness-[0.55] contrast-[1.4]' },
  { name: 'MINI（ビー・エム・ダブリュー）', src: '/images/clients/trim/mini.png', ratio: 2.279, className: 'opacity-75' },
]

// 2・3段目：「取引先ロゴ 掲載・許可管理」で継続掲載の残り32社（16社ずつ）
const flowingLogos: Logo[] = [
  { name: 'ルミネエスト新宿', src: '/images/clients/trim/lumineest.png', ratio: 4.152, className: 'brightness-[0.7] contrast-[1.3]' },
  { name: '調布PARCO', src: '/images/clients/trim/chofuparco.svg', ratio: 3.788 },
  { name: "ARC'TERYX", src: '/images/clients/trim/arcteryx.svg', ratio: 1.525 },
  { name: "BAYCREW'S", src: '/images/clients/trim/baycrews.png', ratio: 1.661 },
  { name: 'URBAN RESEARCH', src: '/images/clients/trim/urbanresearch.png', ratio: 2.733 },
  { name: 'Coachtopia', src: '/images/clients/trim/coachtopia.png', ratio: 5.48 },
  { name: 'MISSONI', src: '/images/clients/trim/missoni.png', ratio: 5.269 },
  { name: 'WHILL', src: '/images/clients/trim/whill.png', ratio: 1.692 },
  { name: '東京メトロ', src: '/images/clients/trim/tokyometro.svg', ratio: 2.038 },
  { name: 'YKK', src: '/images/clients/trim/ykk.svg', ratio: 3.219 },
  { name: '三井住友カード', src: '/images/clients/trim/smbc.svg', ratio: 7.512 },
  { name: '北海道ガス', src: '/images/clients/trim/kitagus.svg', ratio: 4.573 },
  { name: '丸紅', src: '/images/clients/trim/marubeni.svg', ratio: 9.74 },
  { name: 'adidas', src: '/images/clients/trim/adidas.svg', ratio: 1.481 },
  { name: 'DESCENTE', src: '/images/clients/trim/descant.svg', ratio: 6.604 },
  { name: 'NATURAL BEAUTY BASIC', src: '/images/clients/trim/naturalbasics.svg', ratio: 9.451 },
  { name: 'Coleman', src: '/images/clients/trim/coleman.svg', ratio: 3.171 },
  { name: 'Osaka Metro', src: '/images/clients/trim/osakametro.svg', ratio: 0.835 },
  { name: '旭川市', src: '/images/clients/trim/asahikawa.svg', ratio: 2.71 },
  { name: 'KEEN', src: '/images/clients/trim/keen.svg', ratio: 2.643 },
  { name: 'OLD ENGLAND', src: '/images/clients/trim/oldengland.svg', ratio: 1.979 },
  { name: 'minne', src: '/images/clients/trim/minne.svg', ratio: 2.951 },
  { name: 'New Balance', src: '/images/clients/trim/newbalance.svg', ratio: 2.079 },
  { name: 'MARGARET HOWELL', src: '/images/clients/trim/mh.svg', ratio: 4.032 },
  { name: 'ASICS', src: '/images/clients/trim/asics.svg', ratio: 2.564 },
  { name: 'allbirds', src: '/images/clients/trim/allbirds.svg', ratio: 3.141 },
  { name: 'le coq sportif', src: '/images/clients/trim/lecoq.svg', ratio: 3.646 },
  { name: 'Teva', src: '/images/clients/trim/teva.svg', ratio: 3.297 },
  { name: 'SUPER SPORTS XEBIO', src: '/images/clients/trim/xebio.svg', ratio: 4.373 },
  { name: 'WHOLE EARTH', src: '/images/clients/trim/wholeearth.svg', ratio: 1.446 },
  { name: 'ADORE', src: '/images/clients/trim/adore.svg', ratio: 8.108 },
  { name: 'kakimori', src: '/images/clients/trim/kakimori.svg', ratio: 2.613 },
]

// ロゴの大きさをそろえる（2026/12 修正依頼 TOPの1・2）
// 画像の余白は切り落としてあるので、縦横比から「見た目の面積」が同じになる大きさを出し、縦・横の上限で抑える。
function logoSize(ratio: number, area: number, maxH: number, maxW: number) {
  let h = Math.sqrt(area / ratio)
  if (h > maxH) h = maxH
  if (h * ratio > maxW) h = maxW / ratio
  return { height: Math.round(h), width: Math.round(h * ratio) }
}

function LogoImg({ logo, area, maxH, maxW, alt }: { logo: Logo; area: number; maxH: number; maxW: number; alt?: string }) {
  const k = logo.scale ?? 1
  const pc = logoSize(logo.ratio, area * k * k, maxH * k, maxW)
  return (
    <img
      src={logo.src}
      alt={alt ?? logo.name}
      loading="lazy"
      width={pc.width}
      height={pc.height}
      style={{ ['--w' as string]: `${pc.width}px`, ['--h' as string]: `${pc.height}px` }}
      className={`block max-w-none w-[calc(var(--w)*0.62)] h-[calc(var(--h)*0.62)] md:w-[var(--w)] md:h-[var(--h)] object-contain grayscale ${logo.className || ''}`}
    />
  )
}

// 1段を作る。帯の幅が画面より短いと継ぎ目が見えるので、少ない段は同じ並びを繰り返して長さを足す
function Row({ logos, repeat, duration, reverse, label }: { logos: Logo[]; repeat: number; duration: number; reverse?: boolean; label: string }) {
  const half = Array.from({ length: repeat }, () => logos).flat()
  return (
    <div className={`${INNER_X} w-full`}>
      <div className="clients-marquee clients-marquee-fade overflow-hidden" tabIndex={0} aria-label={label}>
      <ul
        className={`clients-marquee-track flex w-max items-center h-[72px] md:h-[96px] ${reverse ? 'is-reverse' : ''}`}
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
      >
        {[...half, ...half].map((logo, i) => (
          <li key={`${logo.name}-${i}`} className="shrink-0 flex items-center px-[20px] md:px-[32px]" aria-hidden={i >= logos.length}>
            <LogoImg logo={logo} area={5200} maxH={44} maxW={190} alt={i < logos.length ? logo.name : ''} />
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

// 「最初の画面＋ロゴの帯」で1つの欄。段の間に線は引かない
export default function ClientsSection() {
  return (
    <section className="pb-[40px] md:pb-[56px]">
      <div className={INNER_X}>
        <SectionHeading en="Our clients" ja="主な実績" />
      </div>
      {/* 帯も見出しと同じ左右の余白の内側に収め、左右の端はふわっと消す（2026/12 修正依頼④ 5） */}
      <ClientsMarquees>
        <Row logos={fixedLogos} repeat={3} duration={70} label="主な実績（1段目）" />
        <Row logos={flowingLogos.slice(0, 16)} repeat={1} duration={90} reverse label="主な実績（2段目）" />
        <Row logos={flowingLogos.slice(16)} repeat={1} duration={80} label="主な実績（3段目）" />
      </ClientsMarquees>
    </section>
  )
}
