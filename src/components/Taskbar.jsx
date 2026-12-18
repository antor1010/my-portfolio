import { useEffect, useState } from 'react'
import { SiKalilinux, FaWifi, FaVolumeHigh, FaVolumeXmark, FaBatteryFull, FaBatteryHalf, FaBatteryQuarter, FaBolt, FaLock, FaTriangleExclamation, FaPowerOff, FaMobileScreen } from '../lib/svgIcons'
import { switchView } from '../lib/device'

// Niche Linux style taskbar: start menu | open window gulo | wifi, volume, battery, lock, clock
export default function Taskbar({ wins, topZ, apps, openApp, focus, minimize, onLock, isRoot, onLogout }) {
  const [now, setNow] = useState(() => new Date())
  const [menu, setMenu] = useState(false)
  const [popup, setPopup] = useState(null) // 'wifi' | null
  const [online, setOnline] = useState(() => navigator.onLine)
  const [muted, setMuted] = useState(false)
  const [bat, setBat] = useState(null) // { level, charging }

  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(t) }, [])
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false)
    window.addEventListener('online', on); window.addEventListener('offline', off)
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])
  useEffect(() => {
    let b, dead = false
    const upd = () => b && !dead && setBat({ level: Math.round(b.level * 100), charging: b.charging })
    navigator.getBattery?.().then((x) => { b = x; upd(); x.addEventListener('levelchange', upd); x.addEventListener('chargingchange', upd) }).catch(() => {})
    return () => { dead = true; if (b) { b.removeEventListener('levelchange', upd); b.removeEventListener('chargingchange', upd) } }
  }, [])

  const BatIcon = !bat || bat.level > 60 ? FaBatteryFull : bat.level > 25 ? FaBatteryHalf : FaBatteryQuarter
  const closeAll = () => { setMenu(false); setPopup(null) }

  return (
    <>
      {(menu || popup) && <div className="tb-shield" onClick={closeAll} />}

      {menu && (
        <div className="start-menu">
          <div className="sm-head"><SiKalilinux size={18} color="#4aa3df" /> Applications</div>
          <div className="sm-list">
            {apps.map(([label, type, props]) => (
              <button key={label} onClick={() => { openApp(type, props); setMenu(false) }}>{label}</button>
            ))}
          </div>
          <div className="sm-foot">
            <button onClick={() => { setMenu(false); onLock() }}><FaLock size={13} /> Lock</button>
            <button onClick={() => switchView('mobile')}><FaMobileScreen size={13} /> Mobile view</button>
            {isRoot && <button onClick={() => { setMenu(false); onLogout() }}><FaPowerOff size={13} /> Logout root</button>}
          </div>
        </div>
      )}

      {popup === 'wifi' && (
        <div className="tray-pop">
          <b>Wi-Fi</b>
          <div>{online ? 'Connected' : 'Disconnected'}</div>
          <small>{online ? 'Internet access available' : 'No internet connection'}</small>
        </div>
      )}

      <div className="taskbar">
        <button className={`tb-start${menu ? ' on' : ''}`} title="Applications" onClick={() => { setPopup(null); setMenu((m) => !m) }}>
          <SiKalilinux size={22} color="#4aa3df" />
        </button>

        <div className="tb-wins">
          {wins.map((w) => {
            const active = w.z === topZ && !w.min
            return (
              <button key={w.id} className={`tb-win${active ? ' active' : ''}${w.min ? ' min' : ''}`} onClick={() => (active ? minimize(w.id) : focus(w.id))}>
                {w.title}
              </button>
            )
          })}
        </div>

        <div className="tb-tray">
          {isRoot && <span className="root-badge">ROOT</span>}
          <button title={online ? 'Wi-Fi: connected' : 'Wi-Fi: disconnected'} onClick={() => { setMenu(false); setPopup(popup === 'wifi' ? null : 'wifi') }}>
            {online ? <FaWifi size={15} /> : <FaTriangleExclamation size={15} color="#ffd866" />}
          </button>
          <button title={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((m) => !m)}>
            {muted ? <FaVolumeXmark size={15} /> : <FaVolumeHigh size={15} />}
          </button>
          <span className="tb-bat" title={bat ? `Battery ${bat.level}%${bat.charging ? ' (charging)' : ''}` : 'Battery'}>
            <BatIcon size={17} />{bat?.charging && <FaBolt size={9} color="#ffd866" />}
            {bat && <small>{bat.level}%</small>}
          </span>
          <button title="Lock screen" onClick={onLock}><FaLock size={14} /></button>
          <span className="tb-clock">
            {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            <small>{now.toLocaleDateString([], { day: '2-digit', month: 'short' })}</small>
          </span>
        </div>
      </div>
    </>
  )
}
