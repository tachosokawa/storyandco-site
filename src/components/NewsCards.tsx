import Link from 'next/link'
import { CARD, CARD_PHOTO } from '@/lib/ui'
import { tagSlug, type NewsListItem } from '@/components/NewsList'

// インフォメーション一覧（/news）のカード（2026/12 修正依頼④ 9）
// 事例（写真が大きい縦長カード・3列）と見分けがつくよう、横長の行のカードを1列に並べる。
// 左に小さめの写真（PCは横200px）、右に日付・種類・タイトル・事業の目印。タイトルは途中で切らない。
// TOPのインフォメーションは文字だけの一覧（NewsList）のまま。

export type NewsCardItem = NewsListItem & { thumbnail?: { url: string } }

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`
}

function categoryLabel(c: NewsListItem['category']): string {
  return (Array.isArray(c) ? c : c ? [c] : []).map((x) => (x === 'お知らせ' ? 'インフォメーション' : x)).join('・')
}

export default function NewsCards({ items }: { items: NewsCardItem[] }) {
  return (
    <ul className="flex flex-col gap-[12px] md:gap-[16px] max-w-[960px]">
      {items.map((n) => (
        <li
          key={n.id}
          className={`group relative grid grid-cols-[112px_minmax(0,1fr)] md:grid-cols-[200px_minmax(0,1fr)] gap-x-[16px] md:gap-x-[28px] p-[14px] md:p-[20px] text-[#2d2a24] ${CARD}`}
        >
          <div className={`w-full aspect-[4/3] overflow-hidden bg-[#f2f0ea] ${CARD_PHOTO}`}>
            {n.thumbnail?.url && (
              <img src={`${n.thumbnail.url}?w=480&q=80`} alt={n.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            )}
          </div>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-3 font-sans font-normal text-[12px] md:text-[13px] leading-[1.6] tracking-[0.04em] text-[#777]">
              <span className="font-poppins">{formatDate(n.publishDate)}</span>
              {categoryLabel(n.category) && <span>{categoryLabel(n.category)}</span>}
            </p>
            <h3 className="mt-[6px] md:mt-[8px] font-sans font-medium text-[14px] md:text-[16px] leading-[1.9] tracking-[0.02em]">
              {/* カード全体を押せるよう、タイトルのリンクをカードいっぱいに広げる */}
              <Link
                href={`/news/${n.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 decoration-1 group-hover:underline after:absolute after:inset-0 after:content-['']"
              >
                {n.title}
              </Link>
            </h3>
            {n.tags && n.tags.length > 0 && (
              <div className="mt-[10px] flex flex-wrap gap-2">
                {n.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/news/category/${tagSlug(tag)}`}
                    className="relative z-10 border border-[#2d2a24] px-[8px] py-[4px] rounded-md font-poppins font-medium text-[11px] leading-[100%] tracking-[0.06em] text-[#2d2a24] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-white transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
