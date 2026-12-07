import Link from 'next/link'

// 「もっと見る」系の補助の導線。右寄せのテキストリンク（2026/12 レギュレーション変更）
// 文字14px・太さ600・矢印との間8px。マウスを乗せると下線。タップ領域は高さ44px以上
export default function MoreLink({ linkText, href, className = '' }: { linkText: string; href: string; className?: string }) {
  return (
    <div className={`flex justify-end mt-[24px] ${className}`}>
      <Link
        href={href}
        className="group inline-flex items-center gap-2 min-h-[44px] font-sans font-semibold text-[14px] leading-[1] tracking-[0.04em] text-[#333]"
      >
        <span className="underline-offset-4 group-hover:underline">{linkText}</span>
        <img src="/images/clients/arrow-long-right.svg" alt="" aria-hidden="true" className="w-[16px] transition-transform group-hover:translate-x-1" loading="lazy" width={20} height={12} />
      </Link>
    </div>
  )
}
