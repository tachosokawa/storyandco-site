import Section from '@/components/Section'
import MoreLink from '@/components/MoreLink'
import NewsList from '@/components/NewsList'
import type { NewsItem } from './NewsSection'

// TOPのインフォメーション。時系列で読む情報なのでカードにせず、内側の細い線で区切る一覧（最新3件）
export default function NewsSectionClient({ news }: { news: NewsItem[] }) {
  return (
    <Section en="News" ja="インフォメーション">
      {news.length > 0 && <NewsList items={news} />}
      <MoreLink linkText="お知らせをもっとみる" href="/news" />
    </Section>
  )
}
