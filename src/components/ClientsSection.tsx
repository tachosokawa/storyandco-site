// TOP「A. 最初の画面＋主な実績ロゴ」のロゴ欄
// ロゴはカラーのファイルのまま置き、表示のときに CSS の grayscale で白黒にする。
// brightness(0) などで塗りつぶさない（タカラトミーの白い文字が消えるため）。

type Logo = {
  name: string // 画像の説明（alt）
  src: string
  className?: string // 白黒にしたときの濃さ・大きさの個別調整
}

// 固定表示の8社（2026/10/20決定の並び順）
const fixedLogos: Logo[] = [
  { name: '経済産業省', src: '/images/clients/logos/meti.png' },
  { name: '東京都', src: '/images/clients/logos/tokyo.svg', className: 'brightness-[0.55] contrast-[1.4]' },
  { name: '東急不動産', src: '/images/clients/tokyu.svg' },
  { name: 'ブラザー販売', src: '/images/clients/brother.svg' },
  { name: 'タカラトミー', src: '/images/clients/logos/takaratomy.png' },
  { name: 'メルカリ', src: '/images/clients/logos/mercari.svg' },
  { name: '東急ステイ（東急リゾーツ＆ステイ）', src: '/images/clients/logos/tokyustay.svg' },
  { name: 'MINI（ビー・エム・ダブリュー）', src: '/images/clients/logos/mini.png' },
]

// 流れる帯（「取引先ロゴ 掲載・許可管理」で継続掲載の会社）
const flowingLogos: Logo[] = [
  { name: 'ルミネエスト新宿', src: '/images/clients/logos/lumineest.png', className: 'brightness-[0.7] contrast-[1.3]' },
  { name: '調布PARCO', src: '/images/clients/logos/chofuparco.svg' },
  { name: "ARC'TERYX", src: '/images/clients/logos/arcteryx.svg' },
  { name: "BAYCREW'S", src: '/images/clients/logos/baycrews.png' },
  { name: 'URBAN RESEARCH', src: '/images/clients/logos/urbanresearch.png' },
  { name: 'Coachtopia', src: '/images/clients/logos/coachtopia.png' },
  { name: 'MISSONI', src: '/images/clients/logos/missoni.png' },
  { name: 'WHILL', src: '/images/clients/logos/whill.png' },
  { name: '東京メトロ', src: '/images/clients/tokyometro.svg' },
  { name: 'YKK', src: '/images/clients/ykk.svg' },
  { name: '三井住友カード', src: '/images/clients/smbc.svg' },
  { name: '北海道ガス', src: '/images/clients/kitagus.svg' },
  { name: '丸紅', src: '/images/clients/marubeni.svg' },
  { name: 'adidas', src: '/images/clients/adidas.svg' },
  { name: 'DESCENTE', src: '/images/clients/descant.svg' },
  { name: 'NATURAL BEAUTY BASIC', src: '/images/clients/naturalbasics.svg' },
  { name: 'Coleman', src: '/images/clients/coleman.svg' },
  { name: 'Osaka Metro', src: '/images/clients/osakametro.svg' },
  { name: '旭川市', src: '/images/clients/asahikawa.svg' },
  { name: 'KEEN', src: '/images/clients/keen.svg' },
  { name: 'OLD ENGLAND', src: '/images/clients/oldengland.svg' },
  { name: 'minne', src: '/images/clients/minne.svg' },
  { name: 'New Balance', src: '/images/clients/newbalance.svg' },
  { name: 'MARGARET HOWELL', src: '/images/clients/mh.svg' },
  { name: 'ASICS', src: '/images/clients/asics.svg' },
  { name: 'allbirds', src: '/images/clients/allbirds.svg' },
  { name: 'le coq sportif', src: '/images/clients/lecoq.svg' },
  { name: 'Teva', src: '/images/clients/teva.svg' },
  { name: 'SUPER SPORTS XEBIO', src: '/images/clients/xebio.svg' },
  { name: 'WHOLE EARTH', src: '/images/clients/wholeearth.svg' },
  { name: 'ADORE', src: '/images/clients/adore.svg' },
  { name: 'kakimori', src: '/images/clients/kakimori.svg' },
]

// 旧サイトから引き継いだロゴ（/images/clients/*.svg）は 320×240 の余白付きの画像なので、大きめの枠で表示してそろえる
const isLegacy = (src: string) => !src.includes('/logos/')

export default function ClientsSection() {
  return (
    <section className="border-t border-b border-[#2d2a24]">
      <div className="border-b border-[#2d2a24] block md:flex items-center justify-between md:h-[96px]">
        <div className="px-[20px] md:px-[40px] pt-[20px] md:pt-0 flex items-center pr-[40px] md:border-r border-[#2d2a24] h-full">
          <h2 className="text-[36px] md:text-[40px] text-[#333] font-semibold font-poppins tracking-[-0.04em] leading-[1]">Our clients</h2>
        </div>
        <div className="px-[20px] md:px-[40px] pt-[12px] md:pt-0 pb-[16px] md:pb-0 flex items-center justify-start md:justify-end md:h-full">
          <p className="text-[12px] md:text-[16px] font-medium text-[#333] tracking-[0.04em] leading-[2] font-sans">主な実績</p>
        </div>
      </div>

      {/* 固定表示：PCは4列×2段、スマホは2列×4段 */}
      <ul className="grid grid-cols-2 md:grid-cols-4">
        {fixedLogos.map((logo, i) => (
          <li
            key={logo.name}
            className={`flex items-center justify-center overflow-hidden h-[96px] md:h-[140px] px-[20px] md:px-[40px] border-[#2d2a24] ${i < 6 ? 'border-b' : ''} ${i >= 4 ? 'md:border-b-0' : 'md:border-b'} ${i % 2 === 0 ? 'border-r' : ''} md:border-r ${i % 4 === 3 ? 'md:border-r-0' : ''}`}
          >
            <img
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              className={`${isLegacy(logo.src) ? 'h-[96px] md:h-[132px] max-w-none' : 'max-h-[40px] md:max-h-[56px] max-w-full'} w-auto object-contain grayscale ${logo.className || ''}`}
            />
          </li>
        ))}
      </ul>

      {/* 流れる帯：マウスを乗せる・タップすると止まる */}
      <div className="clients-marquee overflow-hidden border-t border-[#2d2a24]" tabIndex={0} aria-label="そのほかの主な実績">
        <ul className="clients-marquee-track flex w-max items-center gap-[40px] md:gap-[64px] h-[88px] md:h-[112px] px-[20px]">
          {[...flowingLogos, ...flowingLogos].map((logo, i) => (
            <li key={`${logo.name}-${i}`} className="shrink-0 flex items-center" aria-hidden={i >= flowingLogos.length}>
              <img
                src={logo.src}
                alt={i < flowingLogos.length ? logo.name : ''}
                loading="lazy"
                className={`${isLegacy(logo.src) ? 'h-[72px] md:h-[96px] max-w-none -mx-[24px] md:-mx-[32px]' : 'h-[28px] md:h-[36px] max-w-[140px]'} w-auto object-contain grayscale ${logo.className || ''}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
