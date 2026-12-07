'use client'

import { useMemo, useState } from 'react'
import NewsList, { type NewsListItem } from '@/components/NewsList'

// インフォメーション一覧（/news）。種類のタブは左右に余白をとった幅に収め、一覧はTOPと同じ形（2026/12 修正依頼③）
type Tab = { id: string; label: string; category: string | null }

export default function NewsIndexClient({ tabs, items, perPage = 12 }: { tabs: Tab[]; items: (NewsListItem & { category?: string[] | string })[]; perPage?: number }) {
  const [active, setActive] = useState(tabs[0]?.id || '')
  const [count, setCount] = useState(perPage)
  const cat = tabs.find((t) => t.id === active)?.category
  const filtered = useMemo(
    () => (cat ? items.filter((n) => (Array.isArray(n.category) ? n.category : [n.category]).some((c) => String(c || '').trim() === cat)) : items),
    [items, cat]
  )
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-[32px] md:mb-[40px]" role="tablist">
        {tabs.map((t) => {
          const on = t.id === active
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setActive(t.id)
                setCount(perPage)
              }}
              className={`min-h-[40px] px-[16px] rounded-full border font-sans font-medium text-[13px] md:text-[14px] tracking-[0.04em] transition-colors ${on ? 'bg-[#18bed7] border-[#18bed7] text-white' : 'border-[#2d2a24] text-[#333] hover:bg-[#f2f0ea]'}`}
            >
              {t.label}
            </button>
          )
        })}
      </div>
      <NewsList items={filtered.slice(0, count)} />
      {filtered.length > count && (
        <div className="flex justify-end mt-[24px]">
          <button
            type="button"
            onClick={() => setCount((c) => c + perPage)}
            className="group inline-flex items-center gap-2 min-h-[44px] font-sans font-semibold text-[14px] tracking-[0.04em] text-[#333] hover:text-[#18bed7] transition-colors"
          >
            もっと見る <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
          </button>
        </div>
      )}
    </>
  )
}
