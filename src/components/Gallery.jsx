import { useEffect, useState } from 'react'

// Photo grid + click korle boro kore dekhano (lightbox). Esc diye bondho.
export default function Gallery({ folder, files, label }) {
  const [open, setOpen] = useState(null)
  const [hidden, setHidden] = useState({}) // file na thakle hide korbe

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % files.length)
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + files.length) % files.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, files.length])

  return (
    <>
      <div className="gallery">
        {files.map((f, i) =>
          hidden[f] ? null : (
            <img
              key={f}
              src={`${folder}/${f}`}
              alt={`${label} ${i + 1}`}
              loading="lazy"
              onClick={() => setOpen(i)}
              onError={() => setHidden((h) => ({ ...h, [f]: true }))}
            />
          )
        )}
      </div>
      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <img src={`${folder}/${files[open]}`} alt={`${label} ${open + 1}`} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}
