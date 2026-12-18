import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { cleanUrl, labelFor } from '../lib/media'
import { uploadEnabled, uploadFile } from '../lib/backend'

const TABS = [
  ['profile', 'Profile'], ['about', 'Biography'], ['education', 'Education'], ['interests', 'Interests'],
  ['skills', 'Skills'], ['experience', 'Experience'], ['certificates', 'Certificates'],
  ['projects', 'Projects'], ['accounts', 'Accounts'], ['cv', 'CV'], ['images', 'Images'], ['videos', 'Videos'],
]

// "+ Add" e notun item er blank template (path diye khuje)
const BLANKS = {
  education: { degree: '', lines: [] },
  interests: { group: '', items: [] },
  skills: { group: '', items: [] },
  experience: { role: '', details: [] },
  certificates: { issuer: '', items: [] },
  'certificates.items': { name: '', url: '' },
  projects: { category: '', items: [] },
  'projects.items': { title: '', website: '', github: '', description: '', collab: { name: '', url: '' } },
  accounts: { name: '', url: '' },
}
const human = (k) => String(k).replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
const clone = (v) => JSON.parse(JSON.stringify(v))

function Ctl({ i, n, move, remove }) {
  return (
    <span className="ad-ctl">
      <button title="Move up" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
      <button title="Move down" disabled={i === n - 1} onClick={() => move(i, 1)}>↓</button>
      <button title="Delete" className="del" onClick={() => remove(i)}>✕</button>
    </span>
  )
}

// Generic editor: string / list / object jai hok, data er shape dekhei form banay.
function Node({ value, onChange, path }) {
  const keys = path.filter((p) => typeof p === 'string')
  const name = keys[keys.length - 1] || ''
  const schema = keys.join('.')
  const isIndex = typeof path[path.length - 1] === 'number'

  if (Array.isArray(value)) {
    const blank = BLANKS[schema] ?? ''
    const set = (i, nv) => onChange(value.map((x, j) => (j === i ? nv : x)))
    const remove = (i) => onChange(value.filter((_, j) => j !== i))
    const move = (i, d) => {
      const j = i + d
      if (j < 0 || j >= value.length) return
      const c = [...value]
      ;[c[i], c[j]] = [c[j], c[i]]
      onChange(c)
    }
    return (
      <div className="ad-list">
        <div className="ad-list-title">{human(name)} <small>({value.length})</small></div>
        {value.map((item, i) =>
          typeof item === 'string' ? (
            <div className="ad-row" key={i}>
              {item.length > 70 || schema === 'about'
                ? <textarea rows={Math.min(8, Math.ceil(item.length / 80) + 1)} value={item} onChange={(e) => set(i, e.target.value)} />
                : <input value={item} onChange={(e) => set(i, e.target.value)} />}
              <Ctl i={i} n={value.length} move={move} remove={remove} />
            </div>
          ) : (
            <div className="ad-item" key={i}>
              <div className="ad-bar"><b>{human(name)} #{i + 1}</b><Ctl i={i} n={value.length} move={move} remove={remove} /></div>
              <Node value={item} path={[...path, i]} onChange={(nv) => set(i, nv)} />
            </div>
          )
        )}
        <button className="ad-add" onClick={() => onChange([...value, clone(blank)])}>+ Add {human(name).toLowerCase()}</button>
      </div>
    )
  }

  if (value && typeof value === 'object') {
    const body = Object.keys(value).map((k) => (
      <Node key={k} value={value[k]} path={[...path, k]} onChange={(nv) => onChange({ ...value, [k]: nv })} />
    ))
    return isIndex || !name ? <div className="ad-obj">{body}</div> : <fieldset className="ad-obj"><legend>{human(name)}</legend>{body}</fieldset>
  }

  const v = value ?? ''
  const area = name === 'description' || v.length > 70
  return (
    <label className="ad-field">
      <span>{human(name)}</span>
      {area
        ? <textarea rows={Math.min(8, Math.ceil(v.length / 80) + 1)} value={v} onChange={(e) => onChange(e.target.value)} />
        : <input value={v} onChange={(e) => onChange(e.target.value)} />}
    </label>
  )
}

// Images (albums) ar Videos (playlists) er editor: URL paste ba Cloudinary upload
function MediaEditor({ kind }) {
  const { content, setContent } = useApp()
  const isImg = kind === 'images'
  const key = isImg ? 'albums' : 'playlists'
  const lists = content.media[key]
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')
  const [urls, setUrls] = useState({})

  const update = (nl) => setContent({ ...content, media: { ...content.media, [key]: nl } })
  const setList = (i, l) => update(lists.map((x, j) => (j === i ? l : x)))
  const addSrcs = (i, srcs, auto = false) => setList(i, { ...lists[i], items: [...lists[i].items, ...srcs.map((src) => ({ src, caption: auto && !isImg ? labelFor(src) : '' }))] })
  const setItem = (i, k, patch) => setList(i, { ...lists[i], items: lists[i].items.map((it, j) => (j === k ? { ...it, ...patch } : it)) })
  const delItem = (i, k) => setList(i, { ...lists[i], items: lists[i].items.filter((_, j) => j !== k) })

  const onFiles = async (i, files) => {
    setErr('')
    setBusy(`Uploading ${files.length} file(s)...`)
    try {
      const srcs = []
      for (const f of files) srcs.push(await uploadFile(f))
      addSrcs(i, srcs)
    } catch (e) { setErr(e.message) } finally { setBusy('') }
  }

  return (
    <div>
      {err && <div className="ad-status err">{err}</div>}
      {busy && <div className="ad-status busy">{busy}</div>}
      {lists.map((l, i) => (
        <div className="ad-item" key={i}>
          <div className="ad-bar">
            <input className="ad-title" value={l.title} placeholder={isImg ? 'Album title' : 'Playlist title'} onChange={(e) => setList(i, { ...l, title: e.target.value })} />
            <button className="del" onClick={() => update(lists.filter((_, j) => j !== i))}>Delete {isImg ? 'album' : 'playlist'}</button>
          </div>
          {isImg ? (
            <div className="ad-thumbs">
              {l.items.map((it, k) => (
                <div className="ad-thumb" key={k}>
                  <img src={it.src} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.opacity = 0.2 }} />
                  <button className="del" title="Remove" onClick={() => delItem(i, k)}>✕</button>
                </div>
              ))}
            </div>
          ) : (
            l.items.map((it, k) => (
              <div className="ad-row" key={k}>
                <input value={it.caption} placeholder="Title" onChange={(e) => setItem(i, k, { caption: e.target.value })} />
                <input value={it.src} placeholder="Video URL (.mp4 / YouTube / Instagram)" onChange={(e) => setItem(i, k, { src: e.target.value })} onBlur={(e) => { const c = cleanUrl(e.target.value); if (c !== it.src) setItem(i, k, { src: c }) }} />
                <button className="del" onClick={() => delItem(i, k)}>✕</button>
              </div>
            ))
          )}
          <div className="ad-row">
            <input value={urls[i] || ''} placeholder={isImg ? 'Image URL or /image/... path' : 'Video URL (.mp4, YouTube, Instagram, Drive...)'} onChange={(e) => setUrls({ ...urls, [i]: e.target.value })} />
            <button onClick={() => { const u = cleanUrl(urls[i] || ''); if (u) { addSrcs(i, [u], true); setUrls({ ...urls, [i]: '' }) } }}>Add URL</button>
            {uploadEnabled ? (
              <label className="ad-upload">Upload<input type="file" multiple hidden accept={isImg ? 'image/*' : 'video/*'} onChange={(e) => { onFiles(i, [...e.target.files]); e.target.value = '' }} /></label>
            ) : null}
          </div>
          {!uploadEnabled && <small className="ad-hint">File upload off. URL paste koro, ba Cloudinary setup koro (README dekho).</small>}
        </div>
      ))}
      <button className="ad-add" onClick={() => update([...lists, { title: isImg ? 'New album' : 'New playlist', items: [] }])}>+ New {isImg ? 'album' : 'playlist'}</button>
    </div>
  )
}

function CvEditor() {
  const { content, setContent } = useApp()
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')
  const p = content.profile
  const set = (patch) => setContent({ ...content, profile: { ...p, ...patch } })
  const onFile = async (f) => {
    if (!f) return
    setErr(''); setBusy('Uploading CV...')
    try { set({ cv: await uploadFile(f) }) } catch (e) { setErr(e.message) } finally { setBusy('') }
  }
  return (
    <div>
      {err && <div className="ad-status err">{err}</div>}
      {busy && <div className="ad-status busy">{busy}</div>}
      <label className="ad-field"><span>CV (PDF) link</span>
        <input value={p.cv || ''} placeholder="/cv/Antor_Biswas_CV.pdf ba Cloudinary URL" onChange={(e) => set({ cv: e.target.value })} onBlur={(e) => set({ cv: cleanUrl(e.target.value) })} />
      </label>
      <div className="ad-row">
        {uploadEnabled && <label className="ad-upload">Upload PDF<input type="file" hidden accept="application/pdf" onChange={(e) => { onFile(e.target.files[0]); e.target.value = '' }} /></label>}
        <button onClick={() => set({ cv: '/cv/Antor_Biswas_CV.pdf' })}>Use default (public/cv)</button>
        <button className="del" onClick={() => set({ cv: '' })}>Remove CV</button>
        {p.cv && <a href={p.cv} target="_blank" rel="noreferrer noopener">Preview ↗</a>}
      </div>
      <small className="ad-hint">
        Shohoj upay: PDF ta <b>public/cv/</b> folder e rakho (naam Antor_Biswas_CV.pdf). Cloudinary te upload korle Cloudinary Settings -&gt; Security -&gt; "PDF and ZIP files delivery" ON kore nite hobe, na hole PDF khulbe na. Shesh e Publish chapo.
      </small>
    </div>
  )
}

export default function Admin({ tab: initialTab }) {
  const { content, setContent, dirty, publish, logout, backendMode } = useApp()
  const [tab, setTab] = useState(initialTab || 'about')
  const [status, setStatus] = useState(null)
  useEffect(() => { if (initialTab) setTab(initialTab) }, [initialTab])

  const doPublish = async () => {
    setStatus({ t: 'busy', m: 'Publishing...' })
    try {
      await publish()
      setStatus({ t: 'ok', m: backendMode === 'firebase' ? 'Published. Live for everyone.' : 'Saved in this browser only (local test mode).' })
    } catch (e) {
      setStatus({ t: 'err', m: e.code === 'permission-denied' ? 'Permission denied. Firestore rules check koro.' : e.message })
    }
  }

  return (
    <div className="admin">
      <div className="ad-side">
        {TABS.map(([id, label]) => (
          <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      <div className="ad-main">
        <div className="ad-content">
          {tab === 'images' || tab === 'videos' ? (
            <MediaEditor kind={tab} />
          ) : tab === 'cv' ? (
            <CvEditor />
          ) : (
            <Node value={content[tab]} path={[tab]} onChange={(nv) => setContent({ ...content, [tab]: nv })} />
          )}
        </div>
        <div className="ad-footer">
          <span className={dirty ? 'c-yellow' : 'c-dim'}>{dirty ? '● unpublished changes' : 'all changes published'}</span>
          {status && <span className={`ad-status ${status.t}`}>{status.m}</span>}
          <span className="grow" />
          <button className="primary" disabled={!dirty || status?.t === 'busy'} onClick={doPublish}>Publish</button>
          <button className="del" onClick={() => { logout(); }}>Logout root</button>
        </div>
      </div>
    </div>
  )
}
