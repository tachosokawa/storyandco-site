'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CARD, CARD_PHOTO } from '@/lib/ui'
import { casesBusinessHref } from '@/lib/top-content'

// 事例のカード（事例一覧・各事業ページで共通。2026/12 修正依頼③）
// 横に隙間を空けたカード。カード全体を押せる。一番下に事業の目印
// 写真とタイトルで押せると伝わるので→は付けない。マウスを重ねると写真が少し大きくなり、タイトルに下線（2026/12 修正依頼④ 8）
export type CaseCardItem = {
  id: string | number
  title: string
  publishDate?: string
  summary?: string
  excerpt?: string
  businesses?: string[]
  thumbnail?: { url: string }
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`
}

export default function CaseCards({ items, perPage = 9, loadMoreText = 'もっと事例を見る' }: { items: CaseCardItem[]; perPage?: number; loadMoreText?: string }) {
  const [count, setCount] = useState(perPage)
  return (
    <>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[16px]">
        {items.slice(0, count).map((item) => (
          <li key={item.id} className={`relative flex flex-col ${CARD} overflow-hidden`}>
            <Link href={`/cases/${item.id}`} target="_blank" rel="noopener noreferrer" className="group flex flex-col flex-1 p-[16px] md:p-[20px] text-[#2d2a24]">
              {item.thumbnail && (
                <div className={`w-full aspect-[16/10] overflow-hidden ${CARD_PHOTO}`}>
                  <img src={`${item.thumbnail.url}?w=800&q=80`} alt={item.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
              )}
              {item.publishDate && (
                <p className="mt-4 font-poppins font-normal text-[12px] md:text-[13px] tracking-[0.04em] text-[#777]">{formatDate(item.publishDate)}</p>
              )}
              <h3 className="mt-2 font-sans font-bold text-[15px] md:text-[17px] leading-[1.8] tracking-[0.02em] line-clamp-2 underline-offset-4 decoration-1 group-hover:underline">{item.title}</h3>
              {(item.excerpt || item.summary) && (
                <p className="mt-2 font-sans font-medium text-[13px] md:text-[14px] leading-[1.9] text-[#555] line-clamp-3">{item.excerpt || item.summary}</p>
              )}
            </Link>
            {Array.isArray(item.businesses) && item.businesses.length > 0 && (
              <div className="flex flex-wrap gap-2 px-[16px] md:px-[20px] pb-[16px] md:pb-[20px] -mt-[8px]">
                {item.businesses.map((b) => (
                  <Link
                    key={b}
                    href={casesBusinessHref(b)}
                    className="relative z-10 border border-[#2d2a24] rounded-md px-[8px] py-[4px] font-sans font-medium text-[11px] md:text-[12px] leading-[100%] tracking-[0.06em] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-white transition-colors"
                  >
                    {b}
                  </Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
      {items.length > count && (
        <div className="flex justify-end mt-[24px]">
          <button
            type="button"
            onClick={() => setCount((c) => c + perPage)}
            className="group inline-flex items-center gap-2 min-h-[44px] font-sans font-semibold text-[14px] tracking-[0.04em] text-[#333] hover:text-[#18bed7] transition-colors"
          >
            {loadMoreText} <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
          </button>
        </div>
      )}
    </>
  )
}
