import Link from 'next/link'
import { INNER_X } from '@/lib/ui'

// ページ下のお問い合わせ（全ページ共通）。行ごとの全幅の線はやめ、欄の中に
// お問い合わせの枠付きボタンと、採用情報（Wantedly）の文字リンクを置く（2026/12 修正依頼③）。上下の線は前後の欄・フッターの線が兼ねる
// 見出しと本文は、自社で事業を運営し実行まで担う会社としての言い方に（2026/12）
// href：PATCH&PLAYのページや事例から開くときは、種別を選んだ状態のお問い合わせへ（2026/12 修正依頼⑤ 4）
export default function ContactSection({ href = '/contact' }: { href?: string }) {
  return (
    <section className="w-full text-center">
      <div className={`${INNER_X} pt-[96px] pb-[80px] md:pt-[120px] md:pb-[96px] lg:pt-[144px] lg:pb-[112px]`}>
        <Link href={href} className="block">
          <h2 className="font-poppins text-[56px] sm:text-6xl md:text-8xl lg:text-[100px] xl:text-[160px] [-webkit-text-stroke:1px_#2d2a24] md:[-webkit-text-stroke:2px_#2d2a24] font-semibold leading-[100%] tracking-[-4%] text-center">
            <span id="contact-colorful1">C</span>
            <span id="contact-colorful2">o</span>
            <span id="contact-colorful3">n</span>
            <span id="contact-colorful4">t</span>
            <span id="contact-colorful5">a</span>
            <span id="contact-colorful6">c</span>
            <span id="contact-colorful7">t</span>
          </h2>
          <h2 className="font-sans font-bold text-[16px] md:text-lg lg:text-[20px] tracking-[0.04em] text-center mt-4 md:mt-5 text-[#333]" style={{ lineHeight: '2' }}>次の物語を、一緒につくりませんか。</h2>
          <p className="font-sans font-medium text-sm md:text-base lg:text-[16px] tracking-[0.04em] text-[#333] mt-4 md:mt-10 text-left md:mx-auto md:max-w-[700px]" style={{ lineHeight: '2' }}>
          企業や地域が持つ資産や魅力を、人の心を動かす体験へ。<br className="hidden md:inline" />
          企画から制作、現場での運営まで、自社でお店やコミュニティを営んできた私たちがご一緒します。<br className="hidden md:inline" />
          構想段階からでも、お気軽にご相談ください。
          </p>
        </Link>
        <div className="mt-10 md:mt-12 flex flex-col items-center gap-6">
          <Link
            href={href}
            className="inline-flex items-center justify-center gap-3 min-w-[260px] h-[56px] px-8 border border-[#2d2a24] rounded-lg font-sans font-bold text-[15px] tracking-[0.04em] text-[#2d2a24] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-white transition-colors"
          >
            お問い合わせ <span aria-hidden="true">→</span>
          </Link>
          <a
            href="https://www.wantedly.com/companies/storyandco"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 min-h-[44px] font-sans font-semibold text-[14px] tracking-[0.04em] text-[#333] hover:text-[#18bed7] transition-colors"
          >
            採用情報（Wantedly）<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
