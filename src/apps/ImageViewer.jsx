import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'
import { slugify } from '../lib/lines'

// Cloudinary URL hole chhoto thumbnail / optimized full image niye ashe, bakira jemon ache temon.
const cld = (src, t) => (src.includes('res.cloudinary.com') && src.includes('/image/upload/') ? src.replace('/image/upload/', `/image/upload/${t}/`) : src)

// Image viewer: left e album list, majhe thumbnails, click korle boro kore dekhay (arrow key diye next/prev).
export default function ImageViewer({ album }) {
  const { content } = useApp()
  const albums = content.media.albums
  const [sel, setSel] = useState(0)
  const [open, setOpen] = useState(null)
  const [broken, setBroken] = useState(() => new Set())
  const root = useRef(null)

  useEffect(() => {
    if (!album) return
    const i = albums.findIndex((a) => slugify(a.title).split('-')[0] === album)
    if (i >= 0) { setSel(i); setOpen(null) }
  }, [album]) // eslint-disable-line react-hooks/exhaustive-deps

  const current = albums[Math.min(sel, albums.length - 1)]
  const items = useMemo(() => (current ? current.items.filter((it) => it.src && !broken.has(it.src)) : []), [current, broken])
  const markBroken = (src) => setBroken((b) => new Set(b).add(src))

  const step = (d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length))
  const onKey = (e) => {
    if (open === null) return
    if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
    else if (e.key === 'Escape') setOpen(null)
  }
  useEffect(() => { if (open !== null) root.current?.focus() }, [open])

  if (!albums.length) return <div className="empty">No albums yet.</div>

  return (
    <div className="iv" tabIndex={-1} ref={root} onKeyDown={onKey}>
      <div className="iv-side">
        {albums.map((a, i) => (
          <button key={i} className={i === sel ? 'active' : ''} onClick={() => { setSel(i); setOpen(null) }}>
            {a.title || 'Untitled'} <small>({a.items.length})</small>
          </button>
        ))}
      </div>
      <div className="iv-main">
        {open === null ? (
          <div className="iv-grid">
            {items.map((it, i) => (
              <img key={it.src} src={cld(it.src, 'c_fill,w_300,h_220,f_auto,q_auto')} alt={it.caption || `${current.title} ${i + 1}`} loading="lazy" onClick={() => setOpen(i)} onError={() => markBroken(it.src)} />
            ))}
            {!items.length && <div className="empty">No images in this album.</div>}
          </div>
        ) : (
          <div className="iv-view">
            <div className="iv-bar">
              <button onClick={() => setOpen(null)}>← Back</button>
              <span>{items[open]?.caption || `${open + 1} / ${items.length}`}</span>
              <span>
                <button onClick={() => step(-1)}>◀</button>
                <button onClick={() => step(1)}>▶</button>
              </span>
            </div>
            <div className="iv-stage"><img src={cld(items[open]?.src || '', 'f_auto,q_auto,w_1800')} alt={items[open]?.caption || ''} /></div>
          </div>
        )}
      </div>
    </div>
  )
}
