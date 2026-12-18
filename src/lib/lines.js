// Terminal + text editor duitai ei "line" format e text dekhay:
// ekta line = plain string, ba segments er array [{ t: 'text', c: 'css-class', href }]
export const T = (t, c = '') => ({ t, c })
export const A = (t, href) => (href ? { t, c: 'c-blue link', href } : { t, c: '' })
export const slugify = (s = '') => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function uniqueSlugs(titles, fallback = 'item') {
  const seen = {}
  return titles.map((t) => {
    const s = slugify(t) || fallback
    seen[s] = (seen[s] || 0) + 1
    return seen[s] > 1 ? `${s}-${seen[s]}` : s
  })
}
