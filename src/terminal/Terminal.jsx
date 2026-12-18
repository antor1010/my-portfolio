import { useEffect, useRef, useState } from 'react'
import Line from '../components/Line'
import { useApp } from '../context/AppContext'
import { useDesktop } from '../context/DesktopContext'
import { T } from '../lib/lines'
import { banner, complete, execute, promptPath } from './commands'

// Kali style 2-line prompt:  ┌──(antor㉿kali)-[~/projects]
function PromptHead({ user, host, cwd, root }) {
  return (
    <div className="t-line">
      <span className="c-dim">┌──(</span>
      <span className={(root ? 'c-red' : 'c-blue') + ' bold'}>{user}㉿{host}</span>
      <span className="c-dim">)-[</span>
      <span className="c-white bold">{promptPath(cwd)}</span>
      <span className="c-dim">]</span>
    </div>
  )
}
const Sigil = ({ root }) => (
  <>
    <span className="c-dim">└─</span>
    <span className={(root ? 'c-red' : 'c-blue') + ' bold'}>{root ? '# ' : '$ '}</span>
  </>
)

export default function Terminal({ winId }) {
  const { content, isRoot, login, logout } = useApp()
  const { openApp, closeWin, setTitle, powerOff, reboot } = useDesktop()
  const { handle, host } = content.profile
  const user = isRoot ? 'root' : handle

  const [entries, setEntries] = useState(() => [{ id: 0, kind: 'out', lines: banner(content) }])
  const [cwd, setCwd] = useState([])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const [cursor, setCursor] = useState(-1)
  const [auth, setAuth] = useState(null) // password mode: { tries }
  const [busy, setBusy] = useState(false)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)
  const startedAt = useRef(Date.now())
  const nextId = useRef(1)

  const push = (...items) => setEntries((e) => [...e, ...items.map((it) => ({ ...it, id: nextId.current++ }))])
  const out = (...lines) => push({ kind: 'out', lines })

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight }, [entries, auth])
  useEffect(() => { setTitle(winId, `${user}@${host}: ${promptPath(cwd)}`) }, [user, host, cwd, winId, setTitle])
  useEffect(() => { if (!busy) inputRef.current?.focus() }, [busy, auth])

  const run = (raw) => {
    const res = execute(raw, { cwd, history, startedAt: startedAt.current, content, isRoot })
    const cmdEntry = { kind: 'cmd', cwd, text: raw, user, root: isRoot }
    if (raw.trim()) setHistory((h) => [...h, raw.trim()])
    setCursor(-1)

    if (res.exit) {
      if (isRoot) {
        push(cmdEntry)
        logout().then(() => out('logout', ''))
      } else {
        closeWin(winId)
      }
      return
    }
    if (res.power || res.reboot) {
      push(cmdEntry, { kind: 'out', lines: res.out })
      setTimeout(res.power ? powerOff : reboot, 700)
      return
    }
    if (res.auth) { push(cmdEntry); setAuth({ tries: 0 }); return }
    if (res.clear) setEntries([])
    else push(cmdEntry, ...(res.out?.length ? [{ kind: 'out', lines: res.out }] : []))
    if (res.cwd) setCwd(res.cwd)
    if (res.app) openApp(res.app.type, res.app.props)
    if (res.url) window.open(res.url, '_blank', 'noopener')
  }

  const submitPassword = async () => {
    const pw = value
    setValue('')
    setBusy(true)
    const label = `[sudo] password for ${handle}: `
    try {
      if (await login(pw)) {
        setAuth(null)
        out(label, [T('root shell ready. ', 'c-green'), T('Type ', 'c-dim'), T('admin-panel', 'c-yellow'), T(' to open the admin panel, ', 'c-dim'), T('exit', 'c-yellow'), T(' to leave.', 'c-dim')], '')
        openApp('admin', { tab: 'about' })
      } else if (auth.tries + 1 >= 3) {
        setAuth(null)
        out(label, 'Sorry, try again.', 'sudo: 3 incorrect password attempts')
      } else {
        setAuth({ tries: auth.tries + 1 })
        out(label, 'Sorry, try again.')
      }
    } catch (e) {
      setAuth(null)
      out(label, `su: ${e.message}`)
    } finally {
      setBusy(false)
    }
  }

  const onKeyDown = (e) => {
    if (busy) return
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault()
      if (auth) { out(`[sudo] password for ${handle}: `, '^C'); setAuth(null) }
      else push({ kind: 'cmd', cwd, text: value + '^C', user, root: isRoot })
      setValue('')
      return
    }
    if (auth) {
      if (e.key === 'Enter') submitPassword()
      return
    }
    if (e.key === 'Enter') {
      run(value)
      setValue('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!history.length) return
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1)
      setCursor(next); setValue(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (cursor === -1) return
      const next = cursor + 1
      if (next >= history.length) { setCursor(-1); setValue('') } else { setCursor(next); setValue(history[next]) }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const { value: v, options } = complete(value, cwd, content, isRoot)
      setValue(v)
      if (options.length) push({ kind: 'cmd', cwd, text: value, user, root: isRoot }, { kind: 'out', lines: [options.flatMap((o) => [o, '   '])] })
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault()
      setEntries([])
    }
  }

  return (
    <div className="term-body" ref={bodyRef} onClick={() => { if (!window.getSelection()?.toString()) inputRef.current?.focus() }}>
      {entries.map((en) =>
        en.kind === 'out' ? (
          <div key={en.id} className="t-out">{en.lines.map((l, i) => <Line key={i} line={l} />)}</div>
        ) : (
          <div key={en.id}>
            <PromptHead user={en.user} host={host} cwd={en.cwd} root={en.root} />
            <div className="t-line"><Sigil root={en.root} /><span>{en.text}</span></div>
          </div>
        )
      )}

      {auth ? (
        <label className="t-line t-input-row">
          <span>{`[sudo] password for ${handle}: `}</span>
          <input
            ref={inputRef} className="t-input" type="password" value={value} readOnly={busy}
            onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown}
            autoComplete="off" aria-label="password"
          />
        </label>
      ) : (
        <>
          <PromptHead user={user} host={host} cwd={cwd} root={isRoot} />
          <label className="t-line t-input-row">
            <Sigil root={isRoot} />
            <input
              ref={inputRef} className="t-input" value={value} readOnly={busy}
              onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown}
              autoFocus spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off"
              aria-label="terminal input"
            />
          </label>
        </>
      )}
    </div>
  )
}
