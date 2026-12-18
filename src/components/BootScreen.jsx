import { useEffect, useState } from 'react'

export const BOOT_STEPS = [
  { text: 'Starting Kali Linux...', ok: false },
  { text: 'Initializing kernel modules...', ok: true },
  { text: 'Starting network manager...', ok: true },
  { text: 'Launching desktop environment...', ok: true },
  { text: 'Welcome, root@kali:~#', ok: true, welcome: true },
]

// Kali boot screen: line by line ashe, shesh e desktop e jay. Click ba key chaple skip.
export const SHUTDOWN_STEPS = [
  { text: 'Stopping desktop environment...', ok: false },
  { text: 'Stopped network manager.', ok: true },
  { text: 'Unmounted all file systems.', ok: true },
  { text: 'Reached target Power-Off.', ok: true },
  { text: 'System halted.', ok: false },
]

export default function BootScreen({ onDone, steps = BOOT_STEPS }) {
  const STEPS = steps
  const [n, setN] = useState(1)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (n < STEPS.length) {
      const t = setTimeout(() => setN((x) => x + 1), n === 1 ? 700 : 520)
      return () => clearTimeout(t)
    }
    const t1 = setTimeout(() => setLeaving(true), 800)
    const t2 = setTimeout(onDone, 1250)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [n, onDone])

  useEffect(() => {
    const skip = () => { setLeaving(true); setTimeout(onDone, 200) }
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [onDone])

  return (
    <div className={`boot${leaving ? ' leaving' : ''}`} onClick={() => { setLeaving(true); setTimeout(onDone, 200) }}>
      <div className="boot-box">
        {STEPS.slice(0, n).map((s, i) => (
          <div key={i} className="boot-line">
            {s.ok && <span>[ <b>OK</b> ] </span>}
            {s.text}
            {i === n - 1 && <span className="boot-cursor">█</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
