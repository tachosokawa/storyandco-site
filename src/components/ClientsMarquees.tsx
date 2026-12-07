'use client'

import { useEffect, useState } from 'react'
import { INNER_X } from '@/lib/ui'

// ロゴの帯3段をまとめて止める・動かすボタン。端末で「動きを減らす」設定の人には止まった状態で出す
export default function ClientsMarquees({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    if (mq.matches) setPaused(true)
  }, [])
  return (
    <div className={`clients-marquees flex flex-col gap-[4px] md:gap-[8px] ${paused ? 'is-paused' : ''}`}>
      {children}
      {!reduced && (
        <div className={`${INNER_X} w-full flex justify-end`}>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex items-center gap-2 min-h-[44px] font-sans font-medium text-[12px] md:text-[13px] tracking-[0.04em] text-[#555] hover:text-[#18bed7] transition-colors"
          >
            <span aria-hidden="true" className="inline-block w-[10px] text-center">{paused ? '▶' : 'II'}</span>
            {paused ? 'ロゴの帯を動かす' : 'ロゴの帯を止める'}
          </button>
        </div>
      )}
    </div>
  )
}
