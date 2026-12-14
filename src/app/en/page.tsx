import type { Metadata } from 'next'
import SectionHeading from '@/components/SectionHeading'
import EnContactForm from '@/components/EnContactForm'
import { SECTION_RULE, SECTION_INNER, CARD, CARD_HOVER } from '@/lib/ui'

// 海外企業向けの英語の窓口ページ（2026/12）。サイト全体は英訳せず、この1ページだけ英語で置く
// Past Projects は英語の記事があるものだけ載せる。トイブランドの件は社名を伏せた表記にそろえ、英語リリースの公開後にリンクを足す

export const metadata: Metadata = {
  title: 'For Brands and Companies (English)',
  description:
    'Live embroidery and on-site customisation for brand activations, pop-ups and corporate events in Japan, by STORY&Co. and PATCH&PLAY, Tokyo.',
  alternates: { canonical: '/en' },
  openGraph: { type: 'website', siteName: 'STORY & Co.', url: '/en', locale: 'en_US' },
}

const SERVICES = [
  {
    title: 'Live Embroidery',
    body: 'Names, initials and short messages embroidered on site, on your products or gift items. We test on actual products in advance and match fonts and thread colours to your brand.',
  },
  {
    title: 'On-site Customisation',
    body: 'Guests choose patches, including original designs by our creators, and customise bags, caps and garments on the spot.',
  },
  {
    title: 'Corporate Events',
    body: 'Hands-on making sessions for employee events, family days and team training, at your venue or at our store in Harajuku.',
  },
  {
    title: 'Brand Activations',
    body: 'Customisation corners for pop-ups, product launches and customer events, planned and run as part of the whole event.',
  },
]

const PROJECTS: { title: string; meta: string; body: string; href?: string }[] = [
  {
    title: 'Able Carry “Carry the Future” POP-UP',
    meta: 'Tokyo, November 2026',
    body: 'On-site embroidery for the Tokyo pop-up of the Hong Kong backpack brand Able Carry. Initials were embroidered on gifts for backpack buyers and fans.',
    href: '/news/ovj29fdy9q',
  },
  {
    title: 'Plush-making session for a toy brand design team',
    meta: 'PATCH&PLAY Harajuku, December 2026',
    body: 'A design team from a global toy brand visited PATCH&PLAY Harajuku as part of their training and made plush outfits and plush dolls with our team.',
  },
]

export default function EnglishPage() {
  return (
    <div lang="en">
      <div className="pt-[160px] pb-[96px] sm:pt-24 md:pt-32 lg:pt-[200px] xl:pt-[256px] sm:pb-16 md:pb-24 lg:pb-[150px] xl:pb-[200px] text-center border-b-2 border-[#2d2a24] px-[20px] sm:px-6 md:px-8 lg:px-[40px]">
        <h1 className="font-poppins text-[40px] sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[120px] [-webkit-text-stroke:1px_#2d2a24] md:[-webkit-text-stroke:2px_#2d2a24] font-semibold leading-[100%] text-center">
          <span id="mv-colorful1" className="tracking-[-0.04em]">F</span>
          <span id="mv-colorful2" className="tracking-[-0.03em]">o</span>
          <span id="mv-colorful3" className="tracking-[-0.04em]">r</span>
          <span className="tracking-[-0.04em]"> </span>
          <span id="mv-colorful4" className="tracking-[-0.04em]">B</span>
          <span id="mv-colorful5" className="tracking-[-0.04em]">r</span>
          <span id="mv-colorful6" className="tracking-[-0.04em]">a</span>
          <span id="mv-colorful7" className="tracking-[-0.04em]">n</span>
          <span id="mv-colorful8" className="tracking-[-0.04em]">d</span>
          <span id="mv-colorful9" className="tracking-[-0.04em]">s</span>
        </h1>
        <p className="mt-4 text-[16px] md:text-xl lg:text-[20px] font-sans font-bold text-[#2d2a24] leading-[1.8] tracking-[0.02em]">
          Live embroidery and on-site customisation in Japan
        </p>
      </div>

      <section className={SECTION_RULE}>
        <div className={SECTION_INNER}>
          <div className="max-w-[760px] font-sans text-[15px] md:text-[17px] font-medium text-[#333] leading-[1.9]">
            <p>
              STORY&amp;Co. is an experience design company based in Tokyo. We run PATCH&amp;PLAY, an embroidery and
              repair store in Harajuku and Shinjuku, and NewMake, a creative community of more than 1,600 creators.
            </p>
            <p className="mt-6">
              For brands and companies planning events in Japan, we plan, prepare and run customisation experiences,
              from testing on your products to equipment and skilled staff on the day.
            </p>
          </div>
        </div>
      </section>

      <section className={SECTION_RULE}>
        <div className={SECTION_INNER}>
          <SectionHeading en="Services" ja="What we do" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {SERVICES.map((s) => (
              <div key={s.title} className={`${CARD} p-6 md:p-8`}>
                <h3 className="font-poppins font-semibold text-[20px] md:text-[24px] text-[#333]">{s.title}</h3>
                <p className="mt-3 font-sans text-[14px] md:text-[15px] font-medium text-[#333] leading-[1.9]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={SECTION_RULE}>
        <div className={SECTION_INNER}>
          <SectionHeading en="Past Projects" ja="Selected work" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {PROJECTS.map((p) => {
              const inner = (
                <>
                  <p className="font-sans text-[12px] md:text-[13px] font-medium text-[#666] tracking-[0.04em]">{p.meta}</p>
                  <h3 className="mt-2 font-sans font-bold text-[17px] md:text-[19px] text-[#333] leading-[1.5]">{p.title}</h3>
                  <p className="mt-3 font-sans text-[14px] md:text-[15px] font-medium text-[#333] leading-[1.9]">{p.body}</p>
                  {p.href && <p className="mt-4 font-sans font-semibold text-[14px] text-[#333]">Read more →</p>}
                </>
              )
              return p.href ? (
                <a key={p.title} href={p.href} className={`${CARD} ${CARD_HOVER} block p-6 md:p-8`}>
                  {inner}
                </a>
              ) : (
                <div key={p.title} className={`${CARD} p-6 md:p-8`}>
                  {inner}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className={SECTION_INNER}>
          <SectionHeading en="Contact" ja="Tell us about your project" />
          <p className="max-w-[760px] font-sans text-[15px] md:text-[16px] font-medium text-[#333] leading-[1.9]">
            Please share your event dates, location and what you have in mind.
          </p>
          <EnContactForm />
        </div>
      </section>
    </div>
  )
}
