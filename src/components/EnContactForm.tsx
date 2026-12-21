'use client'

import { useEffect, useRef, useState } from 'react'

// 英語ページ（/en）のお問い合わせフォーム。フリガナは聞かない。送信先は日本語のフォームと同じ /api/contact（lang: 'en'）
const FIELD = 'w-full border border-[#2d2a24] rounded-[6px] bg-white px-4 py-3 font-sans text-[15px] text-[#333] focus:outline-none focus:border-[#18bed7]'
const LABEL = 'block font-sans font-bold text-[14px] text-[#333] mb-2'

export default function EnContactForm() {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const openedAt = useRef(0)
  useEffect(() => {
    openedAt.current = Date.now()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    setError('')
    const f = new FormData(e.currentTarget)
    const data: Record<string, string> = {
      lang: 'en',
      name: String(f.get('name') || ''),
      email: String(f.get('email') || ''),
      company: String(f.get('company') || ''),
      country: String(f.get('country') || ''),
      category: 'Business inquiry (English page)',
      message: String(f.get('message') || ''),
    }
    const honeypot = String(f.get('website') || '')
    if (honeypot) data.website = honeypot
    data.elapsed = String(openedAt.current ? Date.now() - openedAt.current : 0)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      const result = await res.json().catch(() => ({}))
      setSent(true)
      if (result?.delivered === true && typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', 'generate_lead', { inquiry_category: data.category })
      }
    } catch {
      setError('Sorry, your message could not be sent. Please try again or email us at support@storyandco.co.')
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <p className="mt-10 max-w-[760px] font-sans text-[16px] font-medium text-[#333] leading-[1.9]">
        Thank you for your message. We will get back to you soon.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-[760px] space-y-6">
      <div>
        <label htmlFor="en-name" className={LABEL}>Name <span className="text-[#EF4444] text-[12px]">required</span></label>
        <input id="en-name" name="name" required autoComplete="name" className={FIELD} />
      </div>
      <div>
        <label htmlFor="en-company" className={LABEL}>Company</label>
        <input id="en-company" name="company" autoComplete="organization" className={FIELD} />
      </div>
      <div>
        <label htmlFor="en-email" className={LABEL}>Email <span className="text-[#EF4444] text-[12px]">required</span></label>
        <input id="en-email" name="email" type="email" required autoComplete="email" className={FIELD} />
      </div>
      <div>
        <label htmlFor="en-country" className={LABEL}>Country / Region</label>
        <input id="en-country" name="country" autoComplete="country-name" className={FIELD} />
      </div>
      <div>
        <label htmlFor="en-message" className={LABEL}>Message <span className="text-[#EF4444] text-[12px]">required</span></label>
        <textarea id="en-message" name="message" required rows={7} className={FIELD} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <p className="font-sans text-[13px] text-[#666] leading-[1.8]">
        By sending this form, you agree to our <a href="/privacy" className="underline">privacy policy</a>.
      </p>
      {error && <p className="font-sans text-[14px] text-[#EF4444]">{error}</p>}
      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center justify-center gap-3 min-w-[220px] h-[56px] px-8 border border-[#2d2a24] rounded-lg font-sans font-bold text-[15px] text-[#2d2a24] hover:bg-[#18bed7] hover:border-[#18bed7] hover:text-white transition-colors disabled:opacity-50"
      >
        {sending ? 'Sending…' : 'Send'} <span aria-hidden="true">→</span>
      </button>
    </form>
  )
}
