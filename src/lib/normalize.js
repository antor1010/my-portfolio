// Admin panel / Firestore theke asha data te kono field na thakle default bosiye dey,
// jate page kokhono crash na kore.
export function normalize(c) {
  const out = JSON.parse(JSON.stringify(c))
  out.profile = { name: '', title: '', handle: 'antor', host: 'kali', photo: '', cv: '', email: '', location: '', ...(out.profile || {}) }
  for (const k of ['about', 'education', 'interests', 'skills', 'experience', 'certificates', 'projects', 'accounts']) {
    if (!Array.isArray(out[k])) out[k] = []
  }
  out.education.forEach((e) => { e.degree ??= ''; if (!Array.isArray(e.lines)) e.lines = [] })
  ;[...out.interests, ...out.skills].forEach((g) => { g.group ??= ''; if (!Array.isArray(g.items)) g.items = [] })
  out.experience.forEach((e) => { e.role ??= ''; if (!Array.isArray(e.details)) e.details = [] })
  out.certificates.forEach((c2) => {
    c2.issuer ??= ''
    if (!Array.isArray(c2.items)) c2.items = []
    c2.items.forEach((i) => { i.name ??= ''; i.url ??= '' })
  })
  out.projects.forEach((cat) => {
    cat.category ??= ''
    if (!Array.isArray(cat.items)) cat.items = []
    cat.items.forEach((p) => {
      p.title ??= ''; p.website ??= ''; p.github ??= ''; p.description ??= ''
      p.collab = { name: '', url: '', ...(p.collab || {}) }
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
