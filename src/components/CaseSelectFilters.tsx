'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'

// 事例一覧の「課題」「業種」のプルダウン（2026/12/4 修正依頼②）
// それぞれ1つずつ選び、上の事業のタブと組み合わせて絞り込む。選ぶとURLが変わり、一覧が絞り込まれる。

type Props = {
  current: { issue: string; industry: string; business: string }
  issues: string[]
  industries: string[]
}

function buildHref(next: Props['current']) {
  const q = (['business', 'issue', 'industry'] as const)
    .filter((k) => next[k])
    .map((k) => `${k}=${encodeURIComponent(next[k])}`)
    .join('&')
  return q ? `/cases?${q}` : '/cases'
}

function Select({ id, label, value, options, onChange }: { id: string; label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
      <label htmlFor={id} className="font-sans font-bold text-[14px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#2d2a24] shrink-0 w-[40px] md:w-auto">
        {label}
      </label>
      <div className="relative flex-1 md:flex-none md:w-[340px]">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-transparent border border-[#2d2a24] rounded-full pl-[20px] pr-[48px] py-[10px] md:py-[12px] font-sans font-medium text-[14px] md:text-[15px] leading-[1.6] tracking-[0.04em] text-[#2d2a24] cursor-pointer focus:outline-none focus:border-[#18bed7]"
        >
          <option value="">すべて</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-[20px] top-1/2 -translate-y-1/2" width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
          <path d="M1 1l6 6 6-6" stroke="#2d2a24" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  )
}

export default function CaseSelectFilters({ current, issues, industries }: Props) {
  const router = useRouter()
  const go = (patch: Partial<Props['current']>) => router.push(buildHref({ ...current, ...patch }), { scroll: false })
  const hasCondition = Boolean(current.issue || current.industry || current.business)
  return (
    <div className="border-b border-[#2d2a24] px-[20px] md:px-[40px] py-[20px] md:py-[24px] flex flex-col md:flex-row md:items-center gap-3 md:gap-8">
      <Select id="case-issue" label="課題" value={current.issue} options={issues} onChange={(v) => go({ issue: v })} />
      <Select id="case-industry" label="業種" value={current.industry} options={industries} onChange={(v) => go({ industry: v })} />
      {hasCondition && (
        <Link href="/cases" scroll={false} className="self-end md:self-auto md:ml-auto font-sans font-medium text-[13px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#555] underline underline-offset-4 hover:text-[#18bed7]">
          条件をクリア
        </Link>
      )}
    </div>
  )
}
