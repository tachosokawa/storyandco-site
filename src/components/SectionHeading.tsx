// 欄の見出し：英語の大見出し＋日本語の小見出し（2026/12 修正依頼③）
// PC：英語のすぐ右に日本語（下端そろえ）／スマホ：英語の下に日本語。見出しの下に線は引かない

type Props = {
  en: string
  ja: string
  className?: string
  as?: 'h2' | 'h3'
}

export default function SectionHeading({ en, ja, className = '', as = 'h2' }: Props) {
  const Tag = as
  return (
    <div className={`md:flex md:items-baseline md:gap-4 mb-[28px] md:mb-[36px] ${className}`}>
      <Tag className="font-poppins font-semibold text-[34px] md:text-[44px] lg:text-[56px] leading-[100%] tracking-[-0.03em] text-[#333]">
        {en}
      </Tag>
      <p className="mt-[8px] md:mt-0 font-sans font-medium text-[12px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#333] shrink-0">
        {ja}
      </p>
    </div>
  )
}
