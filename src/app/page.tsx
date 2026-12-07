import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import ClientsSection from '@/components/ClientsSection'
import ServicesSection from '@/components/ServicesSection'
import IssuesSection from '@/components/IssuesSection'
import NewsSection from '@/components/NewsSection'
import ContactSection from '@/components/ContactSection'
import { getTopContent } from '@/lib/top-content'
import { SECTION_RULE } from '@/lib/ui'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'STORY & Co.', url: '/' },
}

// 並び：A 最初の画面＋主な実績 → B 私たちの事業 → C 課題×代表事例 → D インフォメーション → E お問い合わせ＋採用
export default async function HomePage() {
  const { issues, industries } = await getTopContent()
  return (
    <>
      {/* 最初の画面＋ロゴの帯で1つの欄。その下の Our Services との切れ目にだけ線を引く */}
      <div className={SECTION_RULE}>
        <HeroSection />
        <ClientsSection />
      </div>
      <ServicesSection />
      <IssuesSection issues={issues} industries={industries} />
      <NewsSection />
      <ContactSection />
    </>
  )
}
