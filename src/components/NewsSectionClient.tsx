import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'
import CommonLink from '@/components/CommonLink'
import type { NewsItem } from './NewsSection'
function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const y = d.getUTCFullYear()
  const m = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${y}.${m}.${day}`
}

// TOPのインフォメーション。絞り込みのタブは一覧ページ（/news）にだけ置き、TOPでは新しい記事を数件並べる（2026/12 修正依頼 TOPの6）
export default function NewsSectionClient({ news }: { news: NewsItem[] }) {
  return (
    <section className="w-full border-t border-[#2d2a24] overflow-hidden">
      <SectionHeading en="News" ja="インフォメーション" />
      {/* News */}
      {news.length > 0 && (
        <div>
          {news.map((n: NewsItem) => (
            <div key={n.id} className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-9 border-b border-[#2d2a24] hover:bg-[#f2f0ea] text-[#333] px-[20px] md:px-0 pt-[28px] md:pt-0 pb-[38px] md:pb-0'>
              <div className='col-span-1 md:col-span-1 lg:col-span-3 border-r-0 md:border-r lg:border-r md:border-b md:border-b-0 lg:border-b-0 border-[#2d2a24] items-start justify-start flex flex-col md:flex-row gap-2 md:gap-0 md:px-6 lg:px-[40px] md:pt-10 lg:pt-[78px] md:pb-10 lg:pb-[82px]'>
                <div className='flex flex-row items-center gap-2 md:gap-0'>
                  <span className="font-poppins font-medium text-xs md:text-sm lg:text-[14px] text-[#2d2a24] shrink-0">
                    {formatDate(n.publishDate)}
                  </span>
                  <span className='block md:hidden'>&nbsp;|&nbsp;</span>
                  <span className="hidden md:inline">&emsp;|&emsp;</span>
                  <Link href={`/news/${n.id}`} target="_blank" rel="noopener noreferrer" className="font-sans font-bold text-xs md:text-sm lg:text-[14px] leading-[100%] tracking-[0.08em] py-0.5 shrink-0 h-fit hover:text-[#18bed7]">{n.category === 'お知らせ' ? 'インフォメーション' : (n.category || 'インフォメーション')}</Link>
                  <span className='block md:hidden'>&nbsp;|&nbsp;</span>
                </div>
                {n.tags && n.tags.length > 0 && (
                  <div className='flex flex-row items-center gap-2 md:gap-0 mt-1 md:mt-0'>
                    <span className="hidden md:inline">&emsp;|&emsp;</span>
                    {n.tags.map((tag, tagIndex) => (
                      <Link 
                        key={tagIndex}
                        href={`/news/category/${tag==="NewMake" ? "newmake" : tag ==="STORY&Co" ? "story" : tag==="PATCH&PLAY" ? "patchandplay" : tag==="CRAFC" ? "crafc" : tag==="AND STORY" ? "andstory" : tag}`} 
                        className='border border-[#2d2a24] px-2 md:px-[12px] py-1 md:py-[6px] rounded-lg font-poppins font-medium text-[12px] leading-[100%] tracking-[0.08em] hover:bg-[#18bed7] hover:text-[#FFF] transition-colors'
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link href={`/news/${n.id}`} target="_blank" rel="noopener noreferrer" className='col-span-1 md:col-span-2 lg:col-span-6 md:px-6 lg:px-[40px] md:pt-10 lg:pt-[78px] md:pb-10 lg:pb-[82px] mt-3'>
                <h3 className='font-sans font-bold text-[14px] md:text-xl lg:text-[24px] leading-[2] tracking-[0.04em]'>{n.title}</h3>
              </Link>
            </div>
          ))}
        </div>
      )}
      <CommonLink linkText='もっと見る' href="/news" className="text-[14px] md:text-[16px]" />
    </section>
  )
}
