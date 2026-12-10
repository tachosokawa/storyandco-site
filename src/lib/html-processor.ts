/**
 * Processes HTML content from microCMS rich editor.
 * Adds layout/typography classes while preserving microCMS's
 * inline styles (font-size, color, etc.) and existing classes.
 */
export function processBodyHTML(html: string, imgAlt?: string): string {
  if (!html) return html

  let processed = html

  // Helper: merge our classes with any existing classes from microCMS
  const processTag = (
    htmlString: string,
    tagName: string,
    className: string
  ) => {
    const regex = new RegExp(`<${tagName}(\\s[^>]*)?>`, 'gi')
    return htmlString.replace(regex, (match, attrs = '') => {
      const classMatch = attrs.match(/class=["']([^"']*)["']/i)
      if (classMatch) {
        // Merge: keep microCMS classes + append ours
        const existing = classMatch[1]
        const newAttrs = attrs.replace(
          /class=["'][^"']*["']/i,
          ` class="${existing} ${className}"`
        )
        return `<${tagName}${newAttrs}>`
      } else {
        return `<${tagName}${attrs} class="${className}">`
      }
    })
  }

  // Process each tag type (layout & spacing only, no font-size overrides)
  processed = processTag(
    processed,
    'a',
    'font-medium leading-[2] tracking-[0.08em] text-[#18bed7]'
  )

  processed = processTag(
    processed,
    'p',
    'font-medium leading-[2] tracking-[0.08em] mt-6 sm:mt-8 md:mt-[40px]'
  )

  processed = processTag(
    processed,
    'ul',
    'list-disc mt-6 sm:mt-8 md:mt-[40px] pl-4 sm:pl-5 md:pl-6'
  )

  processed = processTag(
    processed,
    'li',
    'font-sans font-medium text-[#2d2a24] leading-[2] tracking-[0.04em] text-left'
  )

  processed = processTag(
    processed,
    'h2',
    'font-bold leading-[2] tracking-[0.04em] mt-8 sm:mt-12 md:mt-[80px]'
  )

  processed = processTag(
    processed,
    'h3',
    'font-bold leading-[2] tracking-[0.04em] mt-8 sm:mt-12 md:mt-[80px]'
  )

  // 説明（alt）が空の画像に、記事のタイトルを入れる（2026/12 修正依頼⑤ 6）
  if (imgAlt) {
    const safe = imgAlt.replace(/"/g, '&quot;')
    processed = processed.replace(/<img(\s[^>]*)?>/gi, (match, attrs = '') => {
      if (/\balt=["'][^"']+["']/i.test(attrs)) return match
      const rest = attrs.replace(/\salt=["']["']/i, '')
      return `<img${rest} alt="${safe}">`.replace(/\s*\/>$/, '>')
    })
  }

  // Keep <strong> tags — microCMS bold formatting should be preserved

  return processed
}
