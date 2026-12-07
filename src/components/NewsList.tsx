import Link from 'next/link'
import { ROW_RULE } from '@/lib/ui'

// インフォメーションの一覧（TOP・インフォメーション一覧で共通。2026/12 修正依頼③ TOP19）
// PC：左に日付・種類・目印の列（200px）、右にタイトル（全体の6〜7割まで）、右端に→
// スマホ：日付と種類の行、目印の行の下にタイトル。行の間は内側の細い線

export type NewsListItem = {
  id: number | string
  publishDate?: string
  category?: string | string[]
  title: string
  tags?: string[]
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const y = d.getUTCFullYear()
  const m = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${y}.${m}.${day}`
}

function categoryLabel(c: NewsListItem['category']): string {
  const list = (Array.isArray(c) ? c : c ? [c] : []).map((x) => (x === 'お知らせ' ? 'インフォメーション' : x))
  return list.join('・')
}

export const tagSlug = (tag: string) =>
  tag === 'NewMake' ? 'newmake' : tag === 'STORY&Co' ? 'story' : tag === 'PATCH&PLAY' ? 'patchandplay' : tag === 'CRAFC' ? 'crafc' : tag === 'AND STORY' ? 'andstory' : tag

export default function NewsList({ items }: { items: NewsListItem[] }) {
  return (
    <ul>
      {items.map((n, i) => (
        <li
          key={n.id}
          className={`grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-[40px] py-[28px] md:py-[36px] ${i > 0 ? `border-t ${ROW_RULE}` : 'pt-0 md:pt-[8px]'}`}
        >
          <div className="flex flex-col gap-[10px]">
            <p className="flex flex-wrap items-center gap-x-3 font-sans font-normal text-[12px] md:text-[13px] leading-[1.6] tracking-[0.04em] text-[#777]">
              <span className="font-poppins">{formatDate(n.publishDate)}</span>
              {categoryLabel(n.category) && <span>{categoryLabel(n.category)}</span>}
            </p>
            {n.tags && n.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {n.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/news/category/${tagSlug(tag)}`}
                    className="border border-[#2d2a24] px-[8px] py-[4px] rounded-md font-poppins font-medium text-[11px] leading-[100%] tracking-[0.06em] text-[#2d2a24] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-white transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            href={`/news/${n.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-[14px] md:mt-0 flex items-start justify-between gap-4 text-[#333] hover:text-[#18bed7] transition-colors"
          >
            <h3 className="max-w-[760px] font-sans font-medium text-[15px] md:text-[16px] leading-[1.9] tracking-[0.02em]">{n.title}</h3>
            <span aria-hidden="true" className="shrink-0 text-[18px] leading-[1.6] transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
