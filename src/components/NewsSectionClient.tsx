import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'
import MoreLink from '@/components/MoreLink'
import { ROW_RULE, SECTION_INNER } from '@/lib/ui'
import type { NewsItem } from './NewsSection'
function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const y = d.getUTCFullYear()
  const m = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${y}.${m}.${day}`
}

const tagSlug = (tag: string) =>
  tag === 'NewMake' ? 'newmake' : tag === 'STORY&Co' ? 'story' : tag === 'PATCH&PLAY' ? 'patchandplay' : tag === 'CRAFC' ? 'crafc' : tag === 'AND STORY' ? 'andstory' : tag

// TOPのインフォメーション。時系列で読む情報なのでカードにせず、中身の幅だけの薄い線で区切る一覧にする（2026/12 レギュレーション変更）
export default function NewsSectionClient({ news }: { news: NewsItem[] }) {
  return (
    <section className="w-full border-t border-[#2d2a24] overflow-hidden">
      <div className={SECTION_INNER}>
        <SectionHeading variant="plain" en="News" ja="インフォメーション" />
        {news.length > 0 && (
          <ul>
            {news.map((n: NewsItem, i) => (
              <li key={n.id} className={`py-[20px] md:py-[24px] text-[#333] ${i > 0 ? `border-t ${ROW_RULE}` : 'pt-0 md:pt-0'}`}>
                <div className="flex flex-row flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-poppins font-medium text-[12px] md:text-[13px] text-[#2d2a24] shrink-0">{formatDate(n.publishDate)}</span>
                  <span className="font-sans font-bold text-[12px] md:text-[13px] leading-[100%] tracking-[0.08em] shrink-0">
                    {n.category === 'お知らせ' ? 'インフォメーション' : (n.category || 'インフォメーション')}
                  </span>
                  {n.tags?.map((tag, tagIndex) => (
                    <Link
                      key={tagIndex}
                      href={`/news/category/${tagSlug(tag)}`}
                      className="border border-[#2d2a24] px-2 py-1 rounded-lg font-poppins font-medium text-[11px] md:text-[12px] leading-[100%] tracking-[0.08em] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-[#FFF] transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
                <Link href={`/news/${n.id}`} target="_blank" rel="noopener noreferrer" className="block mt-[10px] hover:text-[#18bed7] transition-colors">
                  <h3 className="font-sans font-bold text-[15px] md:text-[17px] lg:text-[18px] leading-[1.8] tracking-[0.04em]">{n.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <MoreLink linkText="お知らせをもっとみる" href="/news" />
      </div>
    </section>
  )
}
