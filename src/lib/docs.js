import { T, A, uniqueSlugs } from './lines'

const bullets = (items) => items.map((i) => '  - ' + i)
const head = (t, level = 1) => [T('#'.repeat(level) + ' ' + t, level === 1 ? 'c-blue bold' : 'c-green bold')]

export const aboutLines = (c) => c.about.flatMap((p) => [p, ''])
export const eduLines = (c) => c.education.flatMap((e) => [[T(e.degree, 'c-green bold')], ...e.lines, ''])
export const interestLines = (c) => c.interests.flatMap((g) => [[T(g.group, 'c-green bold')], ...bullets(g.items), ''])
export const skillLines = (c) => c.skills.flatMap((g) => [[T(g.group, 'c-green bold')], ...bullets(g.items), ''])
const experienceCertificate = /(https:\/\/drive\.google\.com\/file\/d\/1lXNqPVm13GDY7U1PJRI7proqD6n2m_5E\/view(?:\?[^\s<>"']*)?)(?=$|[\s<>"')])/g

export function experienceDetail(detail) {
  const segments = detail.split(experienceCertificate)
  return segments.length === 1
    ? detail
    : segments.map((segment, index) => index % 2 === 0 ? segment : A('Click Photo', segment))
}

export const expLines = (c) => c.experience.flatMap((e) => [[T(e.role, 'c-green bold')], ...e.details.map(experienceDetail), ''])
export const accountLines = (c) => c.accounts.map((a) => [T(a.name.padEnd(12), 'c-green'), A(a.url, a.url)])

export function projectLines(p, category) {
  const lines = [[T(p.title, 'c-green bold')], [T('Category : ', 'c-dim'), category]]
  if (p.website === 'here') lines.push([T('Website  : ', 'c-dim'), 'You are Here'])
  else if (p.website) lines.push([T('Website  : ', 'c-dim'), A(p.website, p.website)])
  if (p.github) lines.push([T('GitHub   : ', 'c-dim'), A(p.github, p.github)])
  lines.push('')
  lines.push(p.collab?.name ? [p.description + ' ', A(p.collab.name, p.collab.url), '.'] : p.description)
  lines.push('')
  return lines
}

export function projectEntries(c) {
  const flat = c.projects.flatMap((cat) => cat.items.map((p) => ({ p, category: cat.category })))
  const slugs = uniqueSlugs(flat.map((f) => f.p.title), 'project')
  return flat.map((f, i) => ({ slug: slugs[i], title: f.p.title, lines: projectLines(f.p, f.category) }))
}

const certLines = (cert) => [
  [T(cert.issuer, 'c-green bold')],
  ...cert.items.flatMap((i) => [[T('- ' + i.name, '')], ['  ', A(i.url, i.url)]]),
  '',
]
export function certEntries(c) {
  const slugs = uniqueSlugs(c.certificates.map((x) => x.issuer), 'issuer')
  return c.certificates.map((cert, i) => ({ slug: slugs[i], lines: certLines(cert) }))
}

// ---- Text editor window e ja dekhabe ----
export const DOCS = {
  about: { file: 'biography.txt', label: 'Biography' },
  certificates: { file: 'certificates.txt', label: 'Certificates' },
  projects: { file: 'projects.txt', label: 'Projects' },
  accounts: { file: 'accounts.txt', label: 'Accounts' },
  skills: { file: 'skills.txt', label: 'Skills' },
  experience: { file: 'experience.txt', label: 'Experience' },
}

export function docLines(c, key) {
  switch (key) {
    case 'about':
      return [head('About Me'), '', ...aboutLines(c), head('Education'), '', ...eduLines(c), head('Interests'), '', ...interestLines(c)]
    case 'skills':
      return [head('Skills'), '', ...skillLines(c)]
    case 'experience':
      return [head('Experience'), '', ...expLines(c)]
    case 'accounts':
      return [head('Accounts'), '', ...accountLines(c)]
    case 'certificates':
      return [head('Certificates'), '', ...c.certificates.flatMap(certLines)]
    case 'projects':
      return [head('Projects'), '', ...c.projects.flatMap((cat) => [head(cat.category, 2), '', ...cat.items.flatMap((p) => projectLines(p, cat.category))])]
    default:
      return ['(empty)']
  }
}

// ---- Terminal er virtual filesystem ----
const file = (lines) => ({ type: 'file', lines })
const dir = (children) => ({ type: 'dir', children })

export function buildFs(c) {
  const projects = {}
  projectEntries(c).forEach((e) => { projects[e.slug + '.txt'] = file(e.lines) })
  const certs = {}
  certEntries(c).forEach((e) => { certs[e.slug + '.txt'] = file(e.lines) })
  return dir({
    'about.txt': file(aboutLines(c)),
    'education.txt': file(eduLines(c)),
    'interests.txt': file(interestLines(c)),
    'skills.txt': file(skillLines(c)),
    'experience.txt': file(expLines(c)),
    'accounts.txt': file(accountLines(c)),
    certificates: dir(certs),
    projects: dir(projects),
    '.flag.txt': file([[T('FLAG{hidden_files_are_not_that_hidden}', 'c-yellow bold')], 'Nice one! You really know your way around a shell :)']),
  })
}
