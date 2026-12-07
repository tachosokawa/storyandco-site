// ページの中の欄の見出し（2026/12 修正依頼 1-2）
// 「英語の大見出し（動かない）＋日本語の小見出し」の同じ形にそろえる。
// PC：左に英語、同じ行の右に日本語／スマホ：英語の下に日本語（どちらも左寄せ）。
// 線は見出しの下（見出しと中身の間）だけ。欄の区切りの上の線は、前の欄の下の線か className で付ける。
// 英語と日本語の間には線を引かない。

type Props = {
  en: string
  ja: string
  className?: string
  as?: 'h2' | 'h3'
  // plain：見出しの下に線を引かない形（2026/12 レギュレーション変更。全幅の線は欄の切れ目だけにする）
  variant?: 'rule' | 'plain'
}

export default function SectionHeading({ en, ja, className = '', as = 'h2', variant = 'rule' }: Props) {
  const Tag = as
  if (variant === 'plain') {
    // PC：英語のすぐ右に日本語（下端そろえ）／スマホ：英語の下に日本語。英語の大きさは保つ
    return (
      <div className={`md:flex md:items-baseline md:gap-4 lg:gap-5 mb-[24px] md:mb-[32px] ${className}`}>
        <Tag className="font-poppins font-semibold text-[48px] md:text-6xl lg:text-[80px] leading-[100%] tracking-[-0.04em] text-[#333]">
          {en}
        </Tag>
        <p className="mt-[8px] md:mt-0 font-sans font-medium text-[12px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#333] shrink-0">
          {ja}
        </p>
      </div>
    )
  }
  return (
    <div
      className={`border-b border-[#2d2a24] px-[20px] md:px-[40px] pt-[28px] md:pt-8 lg:pt-[44px] pb-[16px] md:pb-6 lg:pb-[36px] md:flex md:items-end md:justify-between md:gap-6 ${className}`}
    >
      <Tag className="font-poppins font-semibold text-[48px] md:text-6xl lg:text-[96px] leading-[100%] tracking-[-0.04em] text-[#333]">
        {en}
      </Tag>
      <p className="mt-[10px] md:mt-0 font-sans font-medium text-[12px] md:text-[16px] leading-[2] tracking-[0.04em] text-[#333] shrink-0">
        {ja}
      </p>
    </div>
  )
}
