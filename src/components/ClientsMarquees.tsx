import { INNER_X } from '@/lib/ui'

// ロゴの帯3段をまとめる枠。
// PCは3段をまとめて1枚のカード（白地・細い線・角丸）で囲み、ロゴはカードの内側の左右の端でぼかして出入りさせる。
// スマホはカードにせず、画面の端近くまで帯を流す（2026/12 修正依頼④ 16）
// 帯はPCはマウスを重ねると、スマホはタップすると止まるので、止める・動かすボタンは置かない（2026/12 修正依頼⑤ 2）。
// 端末で「動きを減らす」設定の人には、CSSで止まった状態で出す
export default function ClientsMarquees({ children }: { children: React.ReactNode }) {
  // CARD と同じ見た目をPCだけに付ける（Tailwindが読み取れるよう、クラス名は書き下す）
  const cardMd = 'md:bg-white md:border md:border-[#DDDCD6] md:rounded-[6px]'
  return (
    <div className={INNER_X}>
      <div className={`clients-marquees flex flex-col gap-[4px] md:gap-[8px] md:py-[16px] md:px-[8px] ${cardMd}`}>{children}</div>
    </div>
  )
}
