import NewsSectionClient from './NewsSectionClient'

interface NewsItem {
  id: number | string
  publishDate: string
  category?: string
  title: string
  tags?: string[]
}

async function getLatestNews() {
  try {
    const { client } = await import('@/lib/microcms')
    const data = await client.get({
      endpoint: 'news',
      // TOPページは最新3件のみ表示（2026/12 修正依頼③）。英語版の記事を除くため、少し多めに取ってから絞る
      queries: { limit: 12, orders: '-publishDate' },
      customRequestInit: {
        next: { revalidate: 86400 }
      }
    })
    // 英語版の記事（タイトルに日本語を含まないもの）はTOPに出さない。日本語版と同じ内容が並ぶため（2026/12 修正依頼 TOPの7）
    return (data.contents as NewsItem[]).filter((n) => /[\u3040-\u30ff\u4e00-\u9fff]/.test(n.title)).slice(0, 3)
  } catch {
    return []
  }
}

export default async function NewsSection() {
  const news = await getLatestNews()
  return <NewsSectionClient news={news} />
}

export type { NewsItem }
