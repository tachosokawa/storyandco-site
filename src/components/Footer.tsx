import Link from 'next/link'
import Image from 'next/image'
import { INNER_X } from '@/lib/ui'

const footerLinks = {
  main: [
    { label: 'トップページ', href: '/' },
    { label: '会社のこと', href: '/company' },
    { label: '事例のご紹介', href: '/cases' },
    { label: 'インフォメーション', href: '/news' },
    { label: '採用情報', href: 'https://www.wantedly.com/companies/storyandco' },
    { label: 'お問い合わせ', href: '/contact' },
    { label: 'プライバシーポリシー', href: '/privacy' },
    { label: 'English', href: '/en' },
  ],
  services: [
    { label: 'PATCH&PLAY', href: '/service/patchandplay' },
    { label: 'NewMake', href: '/service/newmake' },
    { label: '地域・イベントプロデュース', href: '/service/event' },
  ],
}

const linkCls = 'font-sans font-bold text-[12px] md:text-[14px] leading-[200%] tracking-[0.04em] text-[#2d2a24] hover:text-[#18bed7] transition-colors'

// フッター。上の線は欄の切れ目として残す。ロゴとメニューの間に縦線は引かず、余白で分ける（2026/12 修正依頼③）
export function Footer() {
  return (
    <footer className="border-t-2 border-[#2d2a24]">
      <div className={`${INNER_X} pt-[48px] md:pt-[80px] pb-[28px] md:pb-[32px]`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px] md:gap-[64px]">
          <div>
            <Image src="/images/clients/footer-logo.svg" alt="STORY&Co." width={352} height={40} className="w-[176px] md:w-[68%] max-w-[352px] h-auto" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <ul className="space-y-4">
              {footerLinks.main.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-4">
              {footerLinks.services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-[48px] md:mt-[72px] font-poppins font-medium text-[12px] leading-[100%] tracking-normal text-[#2d2a24]">© STORY&Co.</p>
      </div>
    </footer>
  )
}
