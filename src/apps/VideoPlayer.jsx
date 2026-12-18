import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { labelFor, videoSource } from '../lib/media'

// Video player: left e playlist, majhe player. mp4/Cloudinary, YouTube, Instagram, Vimeo, Drive, Facebook, TikTok sob cholbe.
export default function VideoPlayer() {
  const { content } = useApp()
  const lists = content.media.playlists
  const [cur, setCur] = useState({ l: 0, i: 0 })
  const [failed, setFailed] = useState(() => new Set())
  const list = lists[Math.min(cur.l, lists.length - 1)]
  const item = list?.items[cur.i] || list?.items[0]
  const v = item?.src ? videoSource(item.src) : null
  const title = item ? item.caption || labelFor(item.src) : ''
  const broken = v && (v.kind === 'link' || failed.has(v.src))

  if (!lists.length) return <div className="empty">No videos yet.</div>
  return (
    <div className="vp">
      <div className="vp-side">
        {lists.map((pl, l) => (
          <div key={l}>
            <div className="vp-list">{pl.title || 'Playlist'}</div>
            {pl.items.map((it, i) => (
              <button key={i} className={cur.l === l && cur.i === i ? 'active' : ''} onClick={() => setCur({ l, i })}>
                ▶ {it.caption || labelFor(it.src)}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="vp-main">
        {!v ? (
          <div className="empty">Select a video.</div>
        ) : broken ? (
          <div className="vp-fail">
            <p>Ei video ekhane chalano jachhe na.</p>
            <a href={item.src} target="_blank" rel="noreferrer noopener">Open in new tab ↗</a>
          </div>
        ) : v.kind === 'embed' ? (
          <iframe key={v.src} src={v.src} title={title} allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <video key={v.src} controls autoPlay playsInline preload="metadata" src={v.src} onError={() => setFailed((f) => new Set(f).add(v.src))} />
        )}
        <div className="vp-title">{title}</div>
      </div>
    </div>
  )
}
