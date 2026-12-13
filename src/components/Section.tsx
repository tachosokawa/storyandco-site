import SectionHeading from '@/components/SectionHeading'
import { SECTION_INNER, SECTION_RULE } from '@/lib/ui'

// 1つの欄。下に欄の切れ目の線（2px）を引き、中は左右に余白をとる
export default function Section({
  en,
  ja,
  id,
  rule = true,
  className = '',
  children,
}: {
  en?: string
  ja?: string
  id?: string
  rule?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`w-full ${rule ? SECTION_RULE : ''} ${id ? 'scroll-mt-[80px] md:scroll-mt-[112px]' : ''} ${className}`}>
      <div className={SECTION_INNER}>
        {en && ja && <SectionHeading en={en} ja={ja} />}
        {children}
      </div>
    </section>
  )
}
