import { FaShieldHalved, FaBriefcase, FaGraduationCap, FaCode, FaCertificate, FaToolbox, FaGlobe } from '../lib/svgIcons'
import { useApp } from '../context/AppContext'
import { useDesktop } from '../context/DesktopContext'
import { BrandIcon } from '../lib/icons'

// Pura text na, prothom 1-2 ta sentence
const brief = (text = '', max = 190) => {
  const parts = text.match(/[^.!?]+[.!?]+/g) || [text]
  let out = ''
  for (const p of parts) { if ((out + p).length > max && out) break; out += p }
  return out.trim()
}

function Card({ tone, icon: Icon, title, onClick, wide, children }) {
  return (
    <button className={`bw-card tone-${tone}${wide ? ' wide' : ''}`} onClick={onClick}>
      <h3><Icon aria-hidden="true" /> {title}</h3>
      <div className="bw-card-body">{children}</div>
    </button>
  )
}

function IconChips({ names }) {
  return (
    <div className="bw-chips">
      {names.map((n) => <span key={n} className="bw-chip"><BrandIcon name={n} size={15} /> {n}</span>)}
    </div>
  )
}

// Browser window: visitor prothom ei eta dekhe. Card click korle porer app khule.
export default function Browser() {
  const { content: c } = useApp()
  const { openApp } = useDesktop()
  const p = c.profile
  const top = ['GitHub', 'LinkedIn', 'Facebook', 'TryHackMe']
  const topLinks = top.map((n) => c.accounts.find((a) => a.name.toLowerCase() === n.toLowerCase())).filter(Boolean)
  const projCount = c.projects.reduce((s, x) => s + x.items.length, 0)
  const certCount = c.certificates.reduce((s, x) => s + x.items.length, 0)
  const edu = c.education[0]

  return (
    <div className="bw">
      <div className="bw-url"><FaGlobe aria-hidden="true" /> {`https://${window.location.host}`}</div>
      <div className="bw-page">
        <div className="bw-head">
          <div className="bw-photo">{p.photo ? <img src={p.photo} alt={p.name} /> : <FaGlobe />}</div>
          <div>
            <h1>{p.name}</h1>
            <p className="bw-sub">{p.title}</p>
            <div className="bw-links">
              {topLinks.map((a, i) => (
                <a key={a.name} className={`bw-pill pill-${i % 4}`} href={a.url} target="_blank" rel="noreferrer noopener">
                  <BrandIcon name={a.name} size={14} /> {a.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="bw-grid">
          <Card tone="blue" icon={FaShieldHalved} title="About" onClick={() => openApp('editor', { doc: 'about' })}>
            {brief(c.about[0])}
          </Card>
          <Card tone="green" icon={FaBriefcase} title="Experience" onClick={() => openApp('editor', { doc: 'experience' })}>
            {c.experience.length ? c.experience.map((e) => e.role).join(' · ') : 'Open to opportunities.'}
          </Card>
          <Card tone="yellow" icon={FaGraduationCap} title="Education" onClick={() => openApp('editor', { doc: 'about' })}>
            {edu ? <>{edu.degree}{edu.lines[0] ? <><br /><b>{edu.lines[0]}</b></> : null}</> : '—'}
          </Card>
          <Card tone="mauve" icon={FaCode} title="Projects" onClick={() => openApp('editor', { doc: 'projects' })}>
            {projCount} projects: {c.projects.map((x) => x.category.replace(' Projects', '')).join(', ')}.
          </Card>
          <Card tone="orange" icon={FaCertificate} title="Certificates" onClick={() => openApp('editor', { doc: 'certificates' })}>
            {certCount} certificates from {c.certificates.map((x) => x.issuer).slice(0, 4).join(', ')}{c.certificates.length > 4 ? ' & more' : ''}.
          </Card>

          <Card tone="blue" icon={FaToolbox} title="Tools & Skills" wide onClick={() => openApp('editor', { doc: 'skills' })}>
            {c.skills.map((g) => (
              <div key={g.group} className="bw-group">
                <small>{g.group}</small>
                <IconChips names={g.items} />
              </div>
            ))}
          </Card>
        </div>

        <h2 className="bw-h2">Find me online</h2>
        <div className="bw-accounts">
          {c.accounts.map((a) => (
            <a key={a.name} className="bw-acc" href={a.url} target="_blank" rel="noreferrer noopener">
              <BrandIcon name={a.name} size={26} />
              <span>{a.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
