import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FaExpand, FaCompress, FaGlobe, FaTerminal } from '../lib/svgIcons'
import { useApp } from '../context/AppContext'
import { DesktopCtx } from '../context/DesktopContext'
import { DOCS } from '../lib/docs'
import Terminal from '../terminal/Terminal'
import TextEditor from '../apps/TextEditor'
import ImageViewer from '../apps/ImageViewer'
import VideoPlayer from '../apps/VideoPlayer'
import Admin from '../apps/Admin'
import Browser from '../apps/Browser'
import CvViewer from '../apps/CvViewer'
import Win from './Win'
import Taskbar from './Taskbar'
import LockScreen from './LockScreen'

const PANEL_H = 0
const TASKBAR_H = 44
const APPS = {
  browser: { title: () => 'Browser', w: 900, h: 560, key: () => 'browser', center: true },
  terminal: { title: () => 'antor@kali: ~', w: 780, h: 480, key: () => 'terminal' },
  editor: { title: (p) => `${DOCS[p.doc]?.file || 'untitled'} - Mousepad`, w: 680, h: 500, key: (p) => 'editor:' + p.doc },
  images: { title: () => 'Image Viewer', w: 860, h: 540, key: () => 'images' },
  videos: { title: () => 'Video Player', w: 860, h: 540, key: () => 'videos' },
  cv: { title: () => 'CV.pdf - Document Viewer', w: 820, h: 600, key: () => 'cv' },
  admin: { title: () => 'root@kali: Admin Panel', w: 940, h: 600, key: () => 'admin' },
}

// Browser ar Terminal er nijossho icon; baki gulo folder icon-i thakbe.
const APP_ICON = { browser: FaGlobe, terminal: FaTerminal }

const ICONS_LEFT = [
  ['Browser', 'browser', {}],
  ['Terminal', 'terminal', {}],
  ['Biography', 'editor', { doc: 'about' }],
  ['Certificates', 'editor', { doc: 'certificates' }],
  ['Projects', 'editor', { doc: 'projects' }],
  ['Accounts', 'editor', { doc: 'accounts' }],
]
const ICONS_RIGHT = [
  ['Skills', 'editor', { doc: 'skills' }],
  ['Experience', 'editor', { doc: 'experience' }],
  ['Images', 'images', {}],
  ['Videos', 'videos', {}],
  ['CV', 'cv', {}],
]

export default function Desktop({ onPowerOff, onReboot }) {
  const { content, isRoot, logout } = useApp()
  const [locked, setLocked] = useState(false)
  const unlock = useCallback(() => setLocked(false), [])
  const zRef = useRef(10)
  const idRef = useRef(1)
  const [full, setFull] = useState(!!document.fullscreenElement)

  const make = useCallback((type, props, n) => {
    const d = APPS[type]
    const vw = window.innerWidth
    const w = Math.min(d.w, vw - 20)
    const vh = window.innerHeight
    const h = Math.min(d.h, vh - TASKBAR_H - 20)
    const x = d.center ? Math.max(10, (vw - w) / 2) : Math.min(140 + (n % 6) * 30, Math.max(10, vw - w - 10))
    const y = d.center ? Math.max(10, (vh - TASKBAR_H - h) / 2) : 60 + (n % 6) * 26
    return { id: idRef.current++, type, props, key: d.key(props), title: d.title(props), x, y, w, h, z: ++zRef.current, min: false, max: false }
  }, [])

  const [wins, setWins] = useState(() => [make('browser', {}, 0)])

  useEffect(() => {
    const on = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', on)
    return () => document.removeEventListener('fullscreenchange', on)
  }, [])
  const toggleFull = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(() => {}) }

  // root logout hole admin window bondho
  useEffect(() => { if (!isRoot) setWins((ws) => ws.filter((w) => w.type !== 'admin')) }, [isRoot])

  const bump = (ws, id) => {
    let z = ++zRef.current
    let out = ws.map((w) => (w.id === id ? { ...w, z, min: false } : w))
    if (z > 800) { // z-index panel er upore na jay
      const order = [...out].sort((a, b) => a.z - b.z)
      out = out.map((w) => ({ ...w, z: 10 + order.findIndex((o) => o.id === w.id) }))
      zRef.current = 10 + out.length
    }
    return out
  }

  const openApp = useCallback((type, props = {}) => {
    setWins((ws) => {
      const key = APPS[type].key(props)
      const existing = ws.find((w) => w.key === key)
      if (existing) return bump(ws, existing.id).map((w) => (w.id === existing.id ? { ...w, props: { ...w.props, ...props } } : w))
      return [...ws, make(type, props, ws.length)]
    })
  }, [make])

  const closeWin = useCallback((id) => setWins((ws) => ws.filter((w) => w.id !== id)), [])
  const focus = useCallback((id) => setWins((ws) => (ws.find((w) => w.id === id)?.z === zRef.current ? ws : bump(ws, id))), [])
  const minimize = useCallback((id) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, min: true } : w))), [])
  const toggleMax = useCallback((id) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, max: !w.max } : w))), [])
  const setTitle = useCallback((id, title) => setWins((ws) => (ws.find((w) => w.id === id)?.title === title ? ws : ws.map((w) => (w.id === id ? { ...w, title } : w)))), [])
  const move = useCallback((id, x, y) => {
    const maxX = window.innerWidth - 80
    const maxY = window.innerHeight - TASKBAR_H - 40
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, x: Math.min(Math.max(10, window.innerWidth - Math.min(w.w, window.innerWidth) - 10), Math.max(-(w.w - 120), x)), y: Math.min(maxY, Math.max(PANEL_H, y)) } : w)))
  }, [])

  const ctx = useMemo(() => ({ openApp, closeWin, setTitle, powerOff: onPowerOff, reboot: onReboot }), [openApp, closeWin, setTitle, onPowerOff, onReboot])
  const topZ = Math.max(0, ...wins.filter((w) => !w.min).map((w) => w.z))

  const body = (w) => {
    switch (w.type) {
      case 'browser': return <Browser />
      case 'cv': return <CvViewer />
      case 'terminal': return <Terminal winId={w.id} />
      case 'editor': return <TextEditor doc={w.props.doc} />
      case 'images': return <ImageViewer album={w.props.album} />
      case 'videos': return <VideoPlayer />
      case 'admin': return <Admin tab={w.props.tab} />
      default: return null
    }
  }

  const icon = ([label, type, props]) => (
    <button key={label} className="icon" onClick={() => openApp(type, props)}>
      {APP_ICON[type]
        ? (() => { const I = APP_ICON[type]; return <I className="app-svg" size={35} /> })()
        : <img src="/image/folder-icon.png" alt="" width="35" />}
      <span>{label}</span>
    </button>
  )

  return (
    <DesktopCtx.Provider value={ctx}>
      <div className="desktop">
        <div className="icons left">{ICONS_LEFT.map(icon)}</div>
        <div className="icons right">
          {ICONS_RIGHT.map(icon)}
          {isRoot && icon(['Admin Panel', 'admin', {}])}
        </div>

        <div className="top-actions">
          {document.documentElement.requestFullscreen && (
            <button className="fs-btn" onClick={toggleFull}>
              {full ? <FaCompress /> : <FaExpand />} {full ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            </button>
          )}
        </div>

        <Taskbar wins={wins} topZ={topZ} openApp={openApp} focus={focus} minimize={minimize} isRoot={isRoot} onLogout={logout} onLock={() => setLocked(true)}
          apps={[...ICONS_LEFT, ...ICONS_RIGHT, ...(isRoot ? [['Admin Panel', 'admin', {}]] : [])]} />
        {locked && <LockScreen onUnlock={unlock} />}

        {wins.map((w) => (
          <Win key={w.id} win={w} active={w.z === topZ && !w.min} onFocus={focus} onClose={closeWin} onMin={minimize} onMax={toggleMax} onMove={move}>
            {body(w)}
          </Win>
        ))}
      </div>
    </DesktopCtx.Provider>
  )
}
