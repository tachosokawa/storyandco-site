import Image from 'next/image'
import CommonLink from '@/components/CommonLink'
import CompanyLink from '@/components/CompanyLink'

// TOP「B. 私たちの事業」。事業の一覧ページ（/service）は廃止し、ここを事業の入口にする。

const businesses = [
  {
    label: 'PATCH&PLAY',
    logo: { src: 'https://images.microcms-assets.io/assets/b7173caec40641b9b66105a1a9e7dc30/6d4125664d4942dea31391f598898daf/P%26P_emblem_rgb.png', width: 206, height: 227, className: 'w-[96px] md:w-[140px]' },
    text: 'PATCH&PLAYは、"すき"の気持ちをきっかけに、身のまわりのモノを、もう一度遊ぶようにたのしむ「ワッペンとお直しのお店」です。',
    linkText: 'PATCH&PLAYについて知る',
    href: '/service/patchandplay',
  },
  {
    label: 'NewMake',
    logo: { src: '/images/clients/newmake.svg', width: 300, height: 72, className: 'w-[150px] md:w-[240px]' },
    text: 'クリエイティブの力で社会課題を解決するコミュニティです。',
    linkText: 'NewMakeについて知る',
    href: '/service/newmake',
  },
  {
    label: '地域・イベントプロデュース',
    text: '地域資源を活かし、街と人が繋がる、その街ならではの唯一無二の出会いと交流の場を創出します。',
    linkText: '地域・イベントプロデュースについて知る',
    href: '/service/event',
  },
  {
    label: 'AND STORY',
    logo: { src: '/images/clients/and_story.webp', width: 300, height: 72, className: 'w-[150px] md:w-[240px]' },
    text: '目には見えないけれど価値がある「体験」や「コミュニティ」と出会えるWebプラットフォームです。',
    linkText: 'AND STORYについて知る',
    href: 'https://www.andstory.co/',
  },
]

const figures = [
  { value: '2016', unit: '年', label: '設立', note: '' },
  { value: '1,600', unit: '名以上', label: 'NewMakeのコミュニティ会員', note: '2026年9月時点' },
  { value: '約6', unit: '万人', label: 'NewMakeのInstagramフォロワー', note: '2アカウント計・2026年10月時点' },
  { value: '2', unit: '店舗', label: 'PATCH&PLAY（原宿・新宿）', note: '2026年12月時点' },
]

function Diagram() {
  const circle = 'flex items-center justify-center rounded-full border border-[#2d2a24] bg-[#fffdf7] text-center font-poppins font-semibold text-[#2d2a24]'
  return (
    <div className="w-full max-w-[520px] mx-auto font-sans text-[#2d2a24]" aria-label="事業の全体図">
      {/* 上の層：企業・自治体との取り組み */}
      <div className="rounded-full bg-[#18bed7] text-white text-center px-6 py-5 md:py-6">
        <p className="text-[11px] md:text-[12px] font-medium tracking-[0.08em]">企業・自治体との取り組み</p>
        <p className="mt-1 text-[15px] md:text-[18px] font-bold tracking-[0.04em]">地域・イベントプロデュース</p>
      </div>
      <p className="text-center text-[11px] md:text-[12px] font-medium tracking-[0.08em] py-3" aria-hidden="true">▲ ノウハウを活かす</p>
      {/* 中の層：自社で運営する事業 */}
      <div className="rounded-[32px] border border-dashed border-[#2d2a24] px-4 pt-4 pb-6">
        <p className="text-center text-[11px] md:text-[12px] font-medium tracking-[0.08em]">自社で運営する事業</p>
        <div className="mt-4 flex items-center justify-center gap-4 md:gap-8">
          <div className={`${circle} w-[120px] h-[120px] md:w-[168px] md:h-[168px] text-[14px] md:text-[18px]`}>PATCH&amp;PLAY</div>
          <div className={`${circle} w-[120px] h-[120px] md:w-[168px] md:h-[168px] text-[14px] md:text-[18px]`}>NewMake</div>
        </div>
      </div>
      <p className="text-center text-[11px] md:text-[12px] font-medium tracking-[0.08em] py-3" aria-hidden="true">▲ 支える</p>
      {/* 下の層：事業を支える層 */}
      <div className="rounded-full border border-[#2d2a24] text-center px-6 py-4">
        <p className="text-[11px] md:text-[12px] font-medium tracking-[0.08em]">体験とコミュニティのプラットフォーム</p>
        <p className="mt-1 font-poppins font-semibold text-[15px] md:text-[18px]">AND STORY</p>
      </div>
    </div>
  )
}

export default function ServicesSection() {
  return (
    <section id="business" className="w-full scroll-mt-[80px]">
      <div className="hidden md:block w-full border-t border-b border-[#2d2a24] overflow-hidden md:pt-8 lg:pt-[44px] md:pb-6 lg:pb-[36px]">
        <div className="flex gap-6 lg:gap-8 animate-marquee whitespace-nowrap" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-poppins font-semibold md:text-6xl lg:text-[96px] leading-[100%] tracking-[-4%] shrink-0 text-[#333]">Our Services ·</span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="col-span-1 lg:col-span-5 border-t md:border-t-0 border-b border-[#2d2a24] pt-3 md:pt-4 lg:pt-[17px] pb-3 md:pb-4 lg:pb-[19px] px-[20px] md:px-6 lg:px-[40px]">
          <h2 className="text-sm md:text-base lg:text-[16px] font-sans font-medium text-[#2d2a24]" style={{ lineHeight: '2' }}>私たちの事業</h2>
        </div>
        <div className="col-span-1 lg:col-span-2 border-b lg:border-r border-[#2d2a24] py-[48px] md:py-[64px] px-[20px] md:px-[40px]">
          <div className="lg:sticky lg:top-[120px]">
            <Diagram />
          </div>
        </div>
        <div className="col-span-1 lg:col-span-3 border-b border-[#2d2a24]">
          {businesses.map((b, i) => (
            <div key={b.label} className={i > 0 ? 'border-t border-[#2d2a24]' : ''}>
              <div className="pt-[32px] pb-[40px] px-[20px] md:px-12 lg:px-[80px] md:pt-10 md:pb-10 md:border-b border-[#2d2a24]">
                {b.logo ? (
                  <Image className={`${b.logo.className} h-auto`} src={b.logo.src} alt={b.label} width={b.logo.width} height={b.logo.height} />
                ) : (
                  <p className="font-sans text-[18px] md:text-xl lg:text-[24px] font-bold text-[#333]" style={{ lineHeight: '2' }}>{b.label}</p>
                )}
                <p className="pt-5 md:pt-6 font-sans text-[13px] md:text-base lg:text-[18px] font-medium text-[#333]" style={{ lineHeight: '2' }}>{b.text}</p>
              </div>
              <CommonLink linkText={b.linkText} href={b.href} />
            </div>
          ))}
        </div>
      </div>
      <ul className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#2d2a24]">
        {figures.map((f, i) => (
          <li
            key={f.label}
            className={`px-[20px] md:px-[40px] py-[28px] md:py-[40px] border-[#2d2a24] ${i % 2 === 0 ? 'border-r' : ''} lg:border-r ${i === 3 ? 'lg:border-r-0' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''}`}
          >
            <p className="font-poppins font-semibold text-[#2d2a24] leading-[1]">
              <span className="text-[36px] md:text-[56px] tracking-[-0.04em]">{f.value}</span>
              <span className="font-sans font-bold text-[14px] md:text-[18px] ml-1">{f.unit}</span>
            </p>
            <p className="mt-3 font-sans font-bold text-[12px] md:text-[14px] text-[#333] tracking-[0.04em]" style={{ lineHeight: '1.8' }}>{f.label}</p>
            {f.note && <p className="mt-1 font-sans text-[10px] md:text-[12px] text-[#666] tracking-[0.04em]">{f.note}</p>}
          </li>
        ))}
      </ul>
      <CompanyLink className="border-b border-[#2d2a24]" />
    </section>
  )
}
