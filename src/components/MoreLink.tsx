import Link from 'next/link'

// 「〜をもっとみる」などの補助の導線。欄の右下の文字リンク（→付き、下線なし）
export default function MoreLink({ linkText, href, className = '', external = false }: { linkText: string; href: string; className?: string; external?: boolean }) {
  const cls = 'group inline-flex items-center gap-2 min-h-[44px] font-sans font-semibold text-[14px] leading-[1] tracking-[0.04em] text-[#333] hover:text-[#18bed7] transition-colors'
  const inner = (
    <>
      <span>{linkText}</span>
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
    </>
  )
  return (
    <div className={`flex justify-end mt-[20px] md:mt-[24px] ${className}`}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
      ) : (
        <Link href={href} className={cls}>{inner}</Link>
      )}
    </div>
  )
}
