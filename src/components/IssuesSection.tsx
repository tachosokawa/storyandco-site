import Link from 'next/link'
import CommonLink from '@/components/CommonLink'
import SectionHeading from '@/components/SectionHeading'
import { casesFilterHref, type TopIndustry, type TopIssue } from '@/lib/top-content'

// TOP「C. 課題×代表事例」。課題カード（タイトルだけ）と「業種から探す」。

export default function IssuesSection({ issues, industries }: { issues: TopIssue[]; industries: TopIndustry[] }) {
  const topIndustries = industries.filter((i) => i.showOnTop)
  return (
    <section className="w-full">
      <SectionHeading en="Cases" ja="事例" />
      {/* 見出しの下の線がカードの上の線を兼ねる */}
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
                className="group flex h-full items-end justify-between gap-4 px-[20px] pt-[20px] pb-[24px] md:p-8 lg:p-[40px] hover:bg-[#f2f0ea] text-[#2d2a24]"
              >
                <div className="self-stretch">
                {/* 番号は「Pass it on.」と同じ枠付きの文字。中は6枚とも同じ水色（色が変わる動きは付けない） */}
                <p className="issue-number font-poppins font-semibold text-[40px] md:text-[56px] leading-[1] tracking-[-0.02em]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 md:mt-6 font-sans font-bold text-[16px] md:text-[22px] leading-[1.8] tracking-[0.04em] group-hover:text-[#18bed7]">{issue.name}</h3>
                </div>
                {/* 押せる欄には右端に矢印（PC・スマホ共通） */}
                <img src="/images/clients/arrow-long-right.svg" alt="" aria-hidden="true" className="w-[16px] md:w-[20px] shrink-0 mb-[10px] md:mb-[14px]" width={20} height={12} />
              </Link>
            </li>
          )
        })}
      </ul>
      {topIndustries.length > 0 && (
        <div className="border-t border-[#2d2a24] px-[20px] md:px-[40px] pt-[16px] md:pt-[20px] pb-[20px] md:pb-[24px]">
          {/* ラベルはボタンの上の行に左寄せ。ラベルとボタンの間に線は引かない */}
          <p className="font-sans font-medium text-[12px] md:text-[14px] leading-[2] tracking-[0.04em] text-[#333]">
            業種から探す
          </p>
          <ul className="flex flex-wrap gap-2 md:gap-3 mt-2 md:mt-3 items-center">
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
