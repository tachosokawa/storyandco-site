import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import ClientsSection from '@/components/ClientsSection'
import ServicesSection from '@/components/ServicesSection'
import IssuesSection from '@/components/IssuesSection'
import NewsSection from '@/components/NewsSection'
import ContactSection from '@/components/ContactSection'
import RecruitSection from '@/components/RecruitSection'
import AndStorySection from '@/components/AndStorySection'
import { getTopContent } from '@/lib/top-content'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'STORY & Co.', url: '/' },
}

// 並び：A 最初の画面＋主な実績 → B 私たちの事業 → C 課題×代表事例 → D インフォメーション → E お問い合わせ＋採用
export default async function HomePage() {
  const { issues, industries } = await getTopContent()
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <ServicesSection />
      <IssuesSection issues={issues} industries={industries} />
      <NewsSection />
      <ContactSection />
      <RecruitSection />
      <AndStorySection />
    </>
  )
}
