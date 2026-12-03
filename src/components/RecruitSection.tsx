// ページ下の採用への入口（お問い合わせの下に小さく置く）
// 「採用情報」と「採用情報を見る（Wantedly）」を1行にまとめ、行全体を押すとWantedlyへ飛ぶ（2026/12 修正依頼 1-4）
export default function RecruitSection() {
  return (
    <section className="w-full border-b border-[#2d2a24]">
      <a
        href="https://www.wantedly.com/companies/storyandco"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex w-full items-center justify-between gap-4 px-[20px] md:px-[40px] pt-[24px] md:pt-[28px] pb-[25px] md:pb-[30px] hover:bg-[#18bed7] text-[#333] hover:text-[#fff] transition-colors"
      >
        <span className="md:flex md:items-baseline md:gap-6">
          <span className="block font-sans font-bold text-[14px] md:text-[16px] tracking-[0.04em] shrink-0" style={{ lineHeight: '2' }}>採用情報（Wantedly）</span>
          <span className="block mt-1 md:mt-0 font-sans font-medium text-[12px] md:text-[14px] tracking-[0.04em]" style={{ lineHeight: '2' }}>
            体験やコミュニティのデザインを通じて、人の暮らしを良くしていくことに興味がある方からのご応募をお待ちしております。
          </span>
        </span>
        <img src="/images/clients/arrow-long-right.svg" alt="" className="w-[16px] md:w-[20px] shrink-0 group-hover:hidden" loading="lazy" width={20} height={12} />
        <img src="/images/clients/arrow-long-right-white.svg" alt="" className="w-[16px] md:w-[20px] shrink-0 hidden group-hover:block" loading="lazy" width={20} height={12} />
      </a>
    </section>
  )
}
