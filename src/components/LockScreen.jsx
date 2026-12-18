import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

// Lock screen: click ba kono key chaple unlock
export default function LockScreen({ onUnlock }) {
  const { content } = useApp()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t) }, [])
  useEffect(() => {
    window.addEventListener('keydown', onUnlock)
    return () => window.removeEventListener('keydown', onUnlock)
  }, [onUnlock])
  return (
    <div className="lock" onClick={onUnlock}>
      <div className="lock-time">{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
      <div className="lock-date">{now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}</div>
      {content.profile.photo && <img className="lock-avatar" src={content.profile.photo} alt="" />}
      <div className="lock-user">{content.profile.name}</div>
      <div className="lock-hint">Click or press any key to unlock</div>
    </div>
  )
}
