import CommonLink from '@/components/CommonLink'

// TOP「E」の採用への入口（お問い合わせの下に小さく置く）
export default function RecruitSection() {
  return (
    <section className="w-full border-b border-[#2d2a24]">
      <div className="px-[20px] md:px-[40px] pt-[24px] md:pt-[32px] pb-[20px] md:pb-[28px] md:flex md:items-baseline md:gap-6">
        <h2 className="font-sans font-bold text-[14px] md:text-[16px] tracking-[0.04em] text-[#333] shrink-0" style={{ lineHeight: '2' }}>採用情報</h2>
        <p className="font-sans font-medium text-[12px] md:text-[14px] tracking-[0.04em] text-[#333]" style={{ lineHeight: '2' }}>
          体験やコミュニティのデザインを通じて、人の暮らしを良くしていくことに興味がある方からのご応募をお待ちしております。
        </p>
      </div>
      <CommonLink linkText="採用情報を見る（Wantedly）" href="https://www.wantedly.com/companies/storyandco" className="border-t border-[#2d2a24] text-[14px] md:text-[16px]" />
    </section>
  )
}
