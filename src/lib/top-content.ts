// TOPページ「課題×代表事例」「業種から探す」のデータ
// 文言と並び順は microCMS の company API（繰り返しフィールド topIssues / topIndustries）で管理する。
// microCMS側が未設定・取得失敗のときだけ、下の初期値を使う。
// 課題名・業種名は、cases API の複数選択フィールド issues / industries の選択肢と同じ文字列にすること。

export type TopIssue = {
  name: string
  description: string
  example?: string
  link?: string // 絞り込み一覧ではなく別ページへ送るときだけ指定（例：05）
}

export type TopIndustry = {
  name: string
  showOnTop: boolean
}

export const DEFAULT_TOP_ISSUES: TopIssue[] = [
  { name: '新しいファンを増やしたい', description: 'ファンが主役になる参加型企画と、UGCが生まれる設計。', example: 'タカラトミー様「100 my Licca」' },
  { name: '訪れた人の思い出に残る体験をつくりたい', description: '館内や店頭で、その場で仕上がる刺繍・カスタム体験。海外のお客様にも。', example: '東急ステイ様' },
  { name: '廃材・在庫を活かしたい', description: 'クリエイターコミュニティによるアップサイクルの企画・制作・展示・販売。', example: 'MISSONI様' },
  { name: '人が集まる理由をつくりたい', description: '体験型POP-UP、テナントや地域と連携した企画、クリエイター公募。', example: '調布PARCO様' },
  { name: '自社製品を長く使ってもらいたい', description: '公式リペア・カスタムの受付・加工・発信を一式で。', example: '公式リペア導入ブランド様', link: '/service/patchandplay' },
  { name: '社員の学びや交流の機会をつくりたい', description: '福利厚生のイベントや研修に、ものづくりの体験を。企画から当日運営まで。', example: '大手企業様の社員・家族向けイベント' },
]

export const DEFAULT_TOP_INDUSTRIES: TopIndustry[] = [
  { name: '商業施設', showOnTop: true },
  { name: 'ホテル・宿泊', showOnTop: true },
  { name: 'ブランド・メーカー', showOnTop: true },
  { name: '企業（福利厚生・研修）', showOnTop: true },
  { name: '自治体・公的機関', showOnTop: true },
  { name: 'その他', showOnTop: false },
]

type CompanyTopFields = {
  topIssues?: { name?: string; description?: string; example?: string; link?: string }[]
  topIndustries?: { name?: string; showOnTop?: boolean }[]
}

export async function getTopContent(): Promise<{ issues: TopIssue[]; industries: TopIndustry[] }> {
  try {
    const { client } = await import('@/lib/microcms')
    const data = (await client.get({
      endpoint: 'company',
      queries: { fields: 'topIssues,topIndustries' },
      customRequestInit: { next: { revalidate: 86400 } },
    })) as CompanyTopFields
    const issues = (data.topIssues || [])
      .filter((i) => i.name)
      .map((i) => ({ name: i.name!.trim(), description: i.description || '', example: i.example || undefined, link: i.link || undefined }))
    const industries = (data.topIndustries || [])
      .filter((i) => i.name)
      .map((i) => ({ name: i.name!.trim(), showOnTop: i.showOnTop !== false }))
    return {
      issues: issues.length > 0 ? issues : DEFAULT_TOP_ISSUES,
      industries: industries.length > 0 ? industries : DEFAULT_TOP_INDUSTRIES,
    }
  } catch {
    return { issues: DEFAULT_TOP_ISSUES, industries: DEFAULT_TOP_INDUSTRIES }
  }
}

// 絞り込んだ事例一覧へ飛ぶときは、ページの一番上ではなく絞り込みの位置から表示する（2026/12 修正依頼④ 2）
// PATCH&PLAYの企業向けの相談：種別「PATCH&PLAYについて」を選んだ状態でお問い合わせを開く（2026/12 修正依頼⑤ 4）
export const CONTACT_PP_HREF = '/contact?type=patchandplay'

export const CASES_FILTER_HASH = '#filters'

export function casesBusinessHref(business: string): string {
  return `/cases?business=${encodeURIComponent(business)}${CASES_FILTER_HASH}`
}

export function casesFilterHref(kind: 'issue' | 'industry', name: string): string {
  return `/cases?${kind}=${encodeURIComponent(name)}${CASES_FILTER_HASH}`
}
