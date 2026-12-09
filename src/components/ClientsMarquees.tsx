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
  // PCは3段をまとめて1枚のカード（白地・細い線・角丸）で囲み、ロゴはカードの内側の左右の端でぼかして出入りさせる。
  // 「一時停止」はカードの内側の右下。スマホはカードにせず、画面の端近くまで帯を流す（2026/12 修正依頼④ 16）
  // CARD と同じ見た目をPCだけに付ける（Tailwindが読み取れるよう、クラス名は書き下す）
  const cardMd = 'md:bg-white md:border md:border-[#DDDCD6] md:rounded-[6px]'
  return (
    <div className={INNER_X}>
      <div className={`clients-marquees flex flex-col gap-[4px] md:gap-[8px] md:pt-[24px] md:pb-[8px] md:px-[8px] ${cardMd} ${paused ? 'is-paused' : ''}`}>
        {children}
        {!reduced && (
          <div className="w-full flex justify-end md:pr-[16px]">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex items-center gap-2 min-h-[44px] font-sans font-medium text-[12px] md:text-[13px] tracking-[0.04em] text-[#555] hover:text-[#18bed7] transition-colors"
            >
              {/* 2026/12 修正依頼④ 6 */}
              {paused ? '▶ 再生' : '⏸ 一時停止'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
