import Link from 'next/link'
import MoreLink from '@/components/MoreLink'
import { CARD, CARD_HOVER } from '@/lib/ui'
import Section from '@/components/Section'
import { casesFilterHref, type TopIndustry, type TopIssue } from '@/lib/top-content'

// TOP「C. 課題×代表事例」。課題カード（タイトルだけ）と「業種から探す」。

export default function IssuesSection({ issues, industries }: { issues: TopIssue[]; industries: TopIndustry[] }) {
  const topIndustries = industries.filter((i) => i.showOnTop)
  return (
    <Section en="Cases" ja="事例">
        {/* 課題ごとに1枚のカード。PCは同じ段のカードの高さをそろえる */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px]">
          {issues.map((issue, i) => (
            <li key={issue.name}>
              <Link
                href={issue.link || casesFilterHref('issue', issue.name)}
                className={`group flex h-full items-end justify-between gap-3 px-[20px] py-[20px] md:px-[24px] md:py-[24px] text-[#2d2a24] ${CARD} ${CARD_HOVER}`}
              >
                <div className="self-stretch">
                  {/* 番号は「Pass it on.」と同じ枠付きの文字。中は6枚とも同じ水色 */}
                  <p className="issue-number font-poppins font-semibold text-[36px] md:text-[44px] leading-[1] tracking-[-0.02em]" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-[12px] font-sans font-bold text-[15px] md:text-[17px] leading-[1.7] tracking-[0.04em] group-hover:text-[#18bed7]">{issue.name}</h3>
                </div>
                <span aria-hidden="true" className="shrink-0 mb-[4px] text-[18px] text-[#333] transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
        {topIndustries.length > 0 && (
          <div className="mt-[24px] md:mt-[32px]">
            <p className="font-sans font-medium text-[12px] md:text-[13px] leading-[2] tracking-[0.04em] text-[#333]">
              業種から探す
            </p>
            <ul className="flex flex-wrap gap-2 md:gap-3 mt-2 items-center">
              {topIndustries.map((ind) => (
                <li key={ind.name}>
                  <Link
                    href={casesFilterHref('industry', ind.name)}
                    className="inline-block border border-[#2d2a24] rounded-lg font-sans font-medium text-[12px] md:text-[14px] leading-[100%] tracking-[0.04em] px-[10px] md:px-[14px] pt-[7px] pb-[9px] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-[#FFF] transition-colors"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <MoreLink linkText="事例をもっとみる" href="/cases" />
    </Section>
  )
}
