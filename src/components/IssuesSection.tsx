import Link from 'next/link'
import CommonLink from '@/components/CommonLink'
import SectionHeading from '@/components/SectionHeading'
import { casesFilterHref, type TopIndustry, type TopIssue } from '@/lib/top-content'

// TOP「C. 課題×代表事例」。課題カード（タイトルだけ）と「業種から探す」。
// 課題カードのイラスト（白黒の線画）は、用意ができたら microCMS の topIssues に illustration（画像URL）を入れると表示される。

export default function IssuesSection({ issues, industries }: { issues: TopIssue[]; industries: TopIndustry[] }) {
  const topIndustries = industries.filter((i) => i.showOnTop)
  return (
    <section className="w-full">
      <SectionHeading en="Cases" ja="事例" />
      <p className="px-[20px] md:px-[40px] pt-[16px] md:pt-[20px] pb-[12px] md:pb-[16px] font-sans font-medium text-[12px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#333]">
        課題から探す
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[#2d2a24]">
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
                {/* 番号は「Pass it on.」と同じ枠付きの文字。中は6枚とも同じ水色（色が変わる動きは付けない） */}
                <p className="issue-number font-poppins font-semibold text-[40px] md:text-[56px] leading-[1] tracking-[-0.02em]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </p>
                {issue.illustration && (
                  <img src={issue.illustration} alt="" aria-hidden="true" className="mt-5 md:mt-6 w-full max-w-[200px] h-auto" loading="lazy" />
                )}
                <h3 className="mt-4 md:mt-6 font-sans font-bold text-[16px] md:text-[22px] leading-[1.8] tracking-[0.04em] group-hover:text-[#18bed7]">{issue.name}</h3>
              </Link>
            </li>
          )
        })}
      </ul>
      {topIndustries.length > 0 && (
        <div className="border-t border-[#2d2a24] md:flex md:items-stretch">
          <p className="px-[20px] md:px-[40px] pt-[16px] md:pt-[14px] md:pb-[14px] font-sans font-medium text-[12px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#333] shrink-0 md:self-center">
            業種から探す
          </p>
          <ul className="flex flex-wrap gap-2 md:gap-3 px-[20px] md:px-0 pt-[8px] pb-[20px] md:py-[20px] items-center">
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
