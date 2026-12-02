import Link from 'next/link'
import CommonLink from '@/components/CommonLink'
import { casesFilterHref, type TopIndustry, type TopIssue } from '@/lib/top-content'

// TOP「C. 課題×代表事例」。課題カード（目的）と「業種から探す」。

export default function IssuesSection({ issues, industries }: { issues: TopIssue[]; industries: TopIndustry[] }) {
  const topIndustries = industries.filter((i) => i.showOnTop)
  return (
    <section className="w-full">
      <div className="hidden md:block w-full overflow-hidden">
        <div className="flex gap-6 lg:gap-8 animate-marquee whitespace-nowrap md:pt-[44px] md:pb-[36px]" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-poppins font-semibold md:text-[96px] leading-[100%] tracking-[-4%] shrink-0 text-[#333]">Cases ·</span>
          ))}
        </div>
      </div>
      <h2 className="border-y border-[#2d2a24] px-[20px] md:px-[40px] pt-[12px] md:pt-[17px] pb-[16px] md:pb-[19px] font-sans font-medium text-[12px] md:text-[16px] leading-[2] tracking-[0.04em] text-[#333]">
        課題から事例を探す
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {issues.map((issue, i) => {
          const n = issues.length
          const lastRowMd = i >= n - (n % 2 || 2)
          const lastRowLg = i >= n - (n % 3 || 3)
          return (
            <li
              key={issue.name}
              className={`border-[#2d2a24] ${i < n - 1 ? 'border-b' : ''} ${lastRowMd ? 'md:border-b-0' : 'md:border-b'} ${lastRowLg ? 'lg:border-b-0' : 'lg:border-b'} ${i % 2 === 0 ? 'md:border-r' : 'md:border-r-0'} ${i % 3 === 2 ? 'lg:border-r-0' : 'lg:border-r'}`}
            >
              <Link
                href={issue.link || casesFilterHref('issue', issue.name)}
                className="group flex h-full flex-col px-[20px] pt-[20px] pb-[24px] md:p-8 lg:p-[40px] hover:bg-[#f2f0ea] text-[#2d2a24]"
              >
                <p className="font-poppins font-medium text-[12px] md:text-[14px] leading-[1]">( {String(i + 1).padStart(2, '0')} )</p>
                <h3 className="mt-3 md:mt-6 font-sans font-bold text-[16px] md:text-[22px] leading-[1.8] tracking-[0.04em] group-hover:text-[#18bed7]">{issue.name}</h3>
                {issue.description && (
                  <p className="hidden md:block mt-3 font-sans font-medium text-[14px] md:text-[16px] leading-[2] tracking-[0.04em] text-[#333]">{issue.description}</p>
                )}
                {issue.example && (
                  <p className="mt-2 md:mt-auto md:pt-6 font-sans font-bold text-[12px] md:text-[14px] tracking-[0.04em] text-[#333]">例：{issue.example}</p>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
      {topIndustries.length > 0 && (
        <div className="border-t border-[#2d2a24] md:flex md:items-stretch">
          <p className="px-[20px] md:px-[40px] pt-[12px] md:pt-[17px] pb-[12px] md:pb-[19px] md:border-r border-b md:border-b-0 border-[#2d2a24] font-sans font-medium text-[12px] md:text-[16px] leading-[2] tracking-[0.04em] text-[#333] shrink-0">
            業種から探す
          </p>
          <ul className="flex flex-wrap gap-2 md:gap-3 px-[20px] md:px-[40px] py-[16px] md:py-[14px] items-center">
            {topIndustries.map((ind) => (
              <li key={ind.name}>
                <Link
                  href={casesFilterHref('industry', ind.name)}
                  className="inline-block border border-[#2d2a24] rounded-lg font-sans font-medium text-[12px] md:text-[14px] leading-[100%] tracking-[0.04em] px-[10px] md:px-[14px] pt-[7px] pb-[9px] hover:bg-[#18bed7] hover:text-[#FFF] transition-colors"
                >
                  {ind.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <CommonLink linkText="事例をもっとみる" href="/cases" className="border-t border-[#2d2a24] text-[14px] md:text-[16px]" />
    </section>
  )
}
