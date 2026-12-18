import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'
import { BrandIcon } from '../lib/icons'
import { cld, labelFor, videoSource } from '../lib/media'
import { switchView } from '../lib/device'
import { experienceDetail } from '../lib/docs'
import Line from '../components/Line'
import {
  FaHouse, FaUser, FaCode, FaImages, FaEnvelope, FaFilePdf, FaDownload, FaArrowUpRightFromSquare, FaCertificate,
  FaBriefcase, FaGraduationCap, FaShieldHalved, FaToolbox, FaXmark, FaLocationDot, FaDesktop, FaChevronDown,
  FaPlay, FaVideo, FaChevronLeft, FaChevronRight, FaGithub,
} from '../lib/svgIcons'
import './mobile.css'

const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// "Cyber Security Engineer | Software Engineer" -> ek ek kore type hoy
function useTyped(words) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState(reduceMotion() ? words[0] || '' : '')
  const [del, setDel] = useState(false)
  useEffect(() => {
    if (reduceMotion() || !words.length) return
    const w = words[i % words.length]
    let t
    if (!del && txt === w) t = setTimeout(() => setDel(true), 1500)
    else if (del && txt === '') { setDel(false); setI((x) => x + 1) }
    else t = setTimeout(() => setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1)), del ? 30 : 65)
    return () => clearTimeout(t)
  }, [txt, del, i, words])
  return txt
}

// Scroll korle section dhire dhire ashe
function Section({ id, icon: Icon, title, children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section id={id} ref={ref} className={`m-sec${seen ? ' in' : ''}`}>
      <h2 className="m-h2"><Icon aria-hidden="true" /> <span>{title}</span></h2>
      {children}
    </section>
  )
}

function Clamp({ text, lines = 4 }) {
  const [open, setOpen] = useState(false)
  const long = text.length > 170
  return (
    <>
      <p className={`m-p${!open && long ? ' clamp' : ''}`} style={{ '--lines': lines }}>{text}</p>
      {long && <button className="m-more" onClick={() => setOpen(!open)}>{open ? 'Show less' : 'Read more'}</button>}
    </>
  )
}

function Lightbox({ view, onClose, setView }) {
  const touch = useRef(null)
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  if (!view) return null

  if (view.kind === 'video') {
    const v = videoSource(view.item.src)
    return (
      <div className="m-modal" onClick={onClose}>
        <button className="m-x" onClick={onClose} aria-label="Close"><FaXmark /></button>
        <div className="m-modal-body" onClick={(e) => e.stopPropagation()}>
          {v.kind === 'embed' ? (
            <iframe src={v.src} title={view.item.caption} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className={/instagram|tiktok/.test(v.src) ? 'tall' : 'wide'} />
          ) : v.kind === 'file' ? (
            <video src={v.src} controls autoPlay playsInline />
          ) : (
            <a className="m-btn primary" href={view.item.src} target="_blank" rel="noreferrer noopener">Open video <FaArrowUpRightFromSquare size={12} /></a>
          )}
          <div className="m-cap">{view.item.caption || labelFor(view.item.src)}</div>
        </div>
      </div>
    )
  }

  const { list, i } = view
  const go = (d) => setView({ ...view, i: (i + d + list.length) % list.length })
  return (
    <div className="m-modal" onClick={onClose}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - (touch.current ?? 0); if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1) }}>
      <button className="m-x" onClick={onClose} aria-label="Close"><FaXmark /></button>
      <img className="m-full" src={cld(list[i].src, 'f_auto,q_auto,w_1400')} alt={list[i].caption || ''} onClick={(e) => e.stopPropagation()} />
      <button className="m-nav-btn l" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous"><FaChevronLeft /></button>
      <button className="m-nav-btn r" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next"><FaChevronRight /></button>
      <div className="m-count">{i + 1} / {list.length}</div>
    </div>
  )
}

export default function MobileApp() {
  const { content: c } = useApp()
  const p = c.profile
  const rootRef = useRef(null)
  const [active, setActive] = useState('home')
  const [banner, setBanner] = useState(true)
  const [cat, setCat] = useState('All')
  const [album, setAlbum] = useState(0)
  const [showAll, setShowAll] = useState(false)
  const [broken, setBroken] = useState(() => new Set())
  const [openCert, setOpenCert] = useState(0)
  const [view, setView] = useState(null)

  const roles = useMemo(() => (p.title || '').split('|').map((x) => x.trim()).filter(Boolean), [p.title])
  const typed = useTyped(roles)

  useEffect(() => { const t = setTimeout(() => setBanner(false), 9000); return () => clearTimeout(t) }, [])

  // niche nav er active tab
  useEffect(() => {
    const root = rootRef.current
    const ids = ['home', 'about', 'work', 'media', 'contact']
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }), { root, rootMargin: '-40% 0px -55% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })

  const projCount = c.projects.reduce((s, x) => s + x.items.length, 0)
  const certCount = c.certificates.reduce((s, x) => s + x.items.length, 0)
  const toolCount = c.skills.reduce((s, x) => s + x.items.length, 0)
  const projects = c.projects.flatMap((x) => x.items.map((it) => ({ ...it, category: x.category })))
  const shown = cat === 'All' ? projects : projects.filter((x) => x.category === cat)
  const social = ['GitHub', 'LinkedIn', 'Facebook', 'Instagram', 'TryHackMe'].map((n) => c.accounts.find((a) => a.name.toLowerCase() === n.toLowerCase())).filter(Boolean)

  const albums = c.media.albums
  const cur = albums[Math.min(album, albums.length - 1)]
  const imgs = cur ? cur.items.filter((it) => it.src && !broken.has(it.src)) : []
  const videos = c.media.playlists.flatMap((pl) => pl.items.filter((it) => it.src))

  const nav = [['home', 'Home', FaHouse], ['about', 'About', FaUser], ['work', 'Work', FaCode], ['media', 'Media', FaImages], ['contact', 'Contact', FaEnvelope]]

  return (
    <div className="m-root" ref={rootRef}>
      <div className="m-bg" aria-hidden="true" />

      <header className="m-top">
        <span className="m-prompt"><b>{p.handle}</b>@{p.host}:~$</span>
        {p.cv && <a className="m-cvpill" href={p.cv} target="_blank" rel="noreferrer noopener"><FaFilePdf size={12} /> CV</a>}
      </header>

      {banner && (
        <div className="m-toast" role="status">
          <div>
            <b>📱 Mobile user detected</b>
            <span>This link opens a portfolio designed especially for phones.</span>
          </div>
          <button onClick={() => setBanner(false)} aria-label="Dismiss"><FaXmark size={14} /></button>
        </div>
      )}

      <main className="m-main">
        {/* HOME */}
        <section id="home" className="m-hero">
          <div className="m-photo">{p.photo && <img src={p.photo} alt={p.name} />}</div>
          <div className="m-whoami">root@kali:~# whoami</div>
          <h1>{p.name}</h1>
          <div className="m-typed" aria-label={p.title}>{typed}<i /></div>
          {p.location && <div className="m-loc"><FaLocationDot size={12} /> {p.location}</div>}
          <div className="m-cta">
            {p.cv && <a className="m-btn primary" href={p.cv} target="_blank" rel="noreferrer noopener"><FaFilePdf size={14} /> View CV</a>}
            <button className="m-btn" onClick={() => go('contact')}><FaEnvelope size={14} /> Contact</button>
          </div>
          <div className="m-social">
            {social.map((a) => (
              <a key={a.name} href={a.url} target="_blank" rel="noreferrer noopener" aria-label={a.name}><BrandIcon name={a.name} size={20} /></a>
            ))}
          </div>
          <div className="m-stats">
            <div><b>{projCount}</b><span>Projects</span></div>
            <div><b>{certCount}</b><span>Certificates</span></div>
            <div><b>{toolCount}</b><span>Skills</span></div>
          </div>
        </section>

        {/* ABOUT */}
        <Section id="about" icon={FaShieldHalved} title="About">
          {c.about.slice(0, 2).map((t, i) => <Clamp key={i} text={t} />)}
        </Section>

        <Section id="skills" icon={FaToolbox} title="Tools & Skills">
          {c.skills.map((g) => (
            <div key={g.group} className="m-group">
              <small>{g.group}</small>
              <div className="m-chips">
                {g.items.map((n) => <span key={n} className="m-chip"><BrandIcon name={n} size={14} /> {n}</span>)}
              </div>
            </div>
          ))}
        </Section>

        <Section id="exp" icon={FaBriefcase} title="Experience">
          <div className="m-timeline">
            {c.experience.map((e, i) => (
              <div key={i} className="m-tl">
                <i /><b>{e.role}</b>
                {e.details.map((d, k) => <div key={k} className="m-p"><Line line={experienceDetail(d)} /></div>)}
              </div>
            ))}
            {!c.experience.length && <p className="m-p">Coming soon.</p>}
          </div>
        </Section>

        <Section id="edu" icon={FaGraduationCap} title="Education">
          <div className="m-timeline">
            {c.education.map((e, i) => (
              <div key={i} className="m-tl"><i /><b>{e.degree}</b>{e.lines.map((d, k) => <p key={k} className="m-p">{d}</p>)}</div>
            ))}
          </div>
        </Section>

        {/* WORK */}
        <Section id="work" icon={FaCode} title="Projects">
          <div className="m-tabs">
            {['All', ...c.projects.map((x) => x.category)].map((k) => (
              <button key={k} className={cat === k ? 'on' : ''} onClick={() => setCat(k)}>{k}</button>
            ))}
          </div>
          <div className="m-cards">
            {shown.map((pr, i) => (
              <article key={pr.title + i} className="m-card">
                <span className="m-tag">{pr.category}</span>
                <h3>{pr.title}</h3>
                <Clamp text={pr.description} />
                {pr.collab?.name && <p className="m-p small">with <a href={pr.collab.url} target="_blank" rel="noreferrer noopener">{pr.collab.name}</a></p>}
                <div className="m-row">
                  {pr.website === 'here' ? <span className="m-btn sm ghost">You are here</span>
                    : pr.website ? <a className="m-btn sm primary" href={pr.website} target="_blank" rel="noreferrer noopener">Live <FaArrowUpRightFromSquare size={11} /></a> : null}
                  {pr.github && <a className="m-btn sm" href={pr.github} target="_blank" rel="noreferrer noopener"><FaGithub size={13} /> Code</a>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certs" icon={FaCertificate} title="Certificates">
          {c.certificates.map((g, i) => (
            <div key={g.issuer + i} className={`m-acc${openCert === i ? ' open' : ''}`}>
              <button onClick={() => setOpenCert(openCert === i ? -1 : i)}>
                <span>{g.issuer} <small>({g.items.length})</small></span><FaChevronDown size={13} />
              </button>
              {openCert === i && (
                <ul>
                  {g.items.map((it) => (
                    <li key={it.name}><a href={it.url} target="_blank" rel="noreferrer noopener">{it.name} <FaArrowUpRightFromSquare size={10} /></a></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>

        {/* MEDIA */}
        <Section id="media" icon={FaImages} title="Gallery">
          {albums.length > 1 && (
            <div className="m-tabs">
              {albums.map((a, i) => <button key={i} className={album === i ? 'on' : ''} onClick={() => { setAlbum(i); setShowAll(false) }}>{a.title || 'Album'}</button>)}
            </div>
          )}
          {cur && (
            <div className="m-grid">
              {(showAll ? imgs : imgs.slice(0, 9)).map((it, i) => (
                <button key={it.src} onClick={() => setView({ kind: 'img', list: imgs, i })}>
                  <img src={cld(it.src, 'c_fill,w_320,h_320,f_auto,q_auto')} alt={it.caption || `${cur.title} ${i + 1}`} loading="lazy" onError={() => setBroken((b) => new Set(b).add(it.src))} />
                </button>
              ))}
            </div>
          )}
          {!imgs.length && <p className="m-p dim">No photos yet.</p>}
          {imgs.length > 9 && !showAll && <button className="m-btn wide" onClick={() => setShowAll(true)}>Show all {imgs.length} photos</button>}

          {videos.length > 0 && (
            <>
              <h2 className="m-h2 sub"><FaVideo aria-hidden="true" /> <span>Videos</span></h2>
              <div className="m-vids">
                {videos.map((v, i) => (
                  <button key={v.src + i} onClick={() => setView({ kind: 'video', item: v })}>
                    <span className="m-play"><FaPlay size={14} /></span>
                    <span>{v.caption || labelFor(v.src)}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </Section>

        {/* CONTACT */}
        <Section id="contact" icon={FaEnvelope} title="Let's connect">
          {p.email && <a className="m-btn primary wide" href={`mailto:${p.email}`}><FaEnvelope size={14} /> {p.email}</a>}
          <div className="m-accts">
            {c.accounts.map((a) => (
              <a key={a.name} href={a.url} target="_blank" rel="noreferrer noopener">
                <BrandIcon name={a.name} size={24} /><span>{a.name}</span>
              </a>
            ))}
          </div>
          {p.cv && (
            <div className="m-row">
              <a className="m-btn" href={p.cv} target="_blank" rel="noreferrer noopener"><FaFilePdf size={14} /> Open CV</a>
              <a className="m-btn" href={p.cv} download><FaDownload size={13} /> Download</a>
            </div>
          )}
        </Section>

        <footer className="m-foot">
          <button onClick={() => switchView('desktop')}><FaDesktop size={13} /> Switch to desktop view</button>
          <span>© {new Date().getFullYear()} {p.name}</span>
        </footer>
      </main>

      <nav className="m-bottom" aria-label="Sections">
        {nav.map(([id, label, Icon]) => (
          <button key={id} className={active === id ? 'on' : ''} onClick={() => go(id)}>
            <Icon size={18} /><span>{label}</span>
          </button>
        ))}
      </nav>

      <Lightbox view={view} onClose={() => setView(null)} setView={setView} />
    </div>
  )
}
