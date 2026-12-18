// Admin panel / Firestore theke asha data te kono field na thakle default bosiye dey,
// jate page kokhono crash na kore.
export function normalize(c) {
  const out = JSON.parse(JSON.stringify(c))
  out.profile = { name: '', title: '', handle: 'antor', host: 'kali', photo: '', cv: '', email: '', location: '', ...(out.profile || {}) }
  for (const k of ['about', 'education', 'interests', 'skills', 'experience', 'certificates', 'projects', 'accounts']) {
    if (!Array.isArray(out[k])) out[k] = []
  }
  // null / string / bhanga entry thakle admin list e invisible item hoye thake, tai age filter
  const okObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
  for (const k of ['education', 'interests', 'skills', 'experience', 'certificates', 'accounts']) out[k] = out[k].filter(okObj)
  out.education.forEach((e) => { e.degree ??= ''; if (!Array.isArray(e.lines)) e.lines = [] })
  ;[...out.interests, ...out.skills].forEach((g) => { g.group ??= ''; if (!Array.isArray(g.items)) g.items = [] })
  out.experience.forEach((e) => { e.role ??= ''; if (!Array.isArray(e.details)) e.details = [] })
  out.certificates.forEach((c2) => {
    c2.issuer ??= ''
    if (!Array.isArray(c2.items)) c2.items = []
    c2.items.forEach((i) => { i.name ??= ''; i.url ??= '' })
  })
  const str = (v) => (typeof v === 'string' ? v : v == null || typeof v === 'object' ? '' : String(v))
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v)
  // projects: category -> items shape na hole thik kore nao (flat/old/bhanga data)
  out.projects = out.projects.filter(isObj)
  out.projects.forEach((cat) => {
    if (Array.isArray(cat.items)) cat.items = cat.items.filter(isObj)
    cat.category = str(cat.category)
    if (!Array.isArray(cat.items)) cat.items = []
    cat.items.forEach((p) => {
      p.title = str(p.title); p.website = str(p.website); p.github = str(p.github); p.description = str(p.description)
      p.collab = { name: '', url: '', ...(isObj(p.collab) ? p.collab : {}) }
      p.collab.name = str(p.collab.name); p.collab.url = str(p.collab.url)
      delete p.slug
    })
  })
  out.accounts.forEach((a) => { a.name ??= ''; a.url ??= '' })
  out.media = out.media || {}
  for (const k of ['albums', 'playlists']) {
    if (!Array.isArray(out.media[k])) out.media[k] = []
    out.media[k].forEach((l) => {
      l.title ??= ''
      if (!Array.isArray(l.items)) l.items = []
      l.items.forEach((i) => { i.src ??= ''; i.caption ??= '' })
    })
  }
  return out
}
