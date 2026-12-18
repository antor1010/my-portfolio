import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import defaultContent from '../data/content'
import { normalize } from '../lib/normalize'
import * as backend from '../lib/backend'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

export function AppProvider({ children }) {
  const [content, setContentRaw] = useState(() => normalize(defaultContent))
  const [dirty, setDirty] = useState(false)
  const [isRoot, setIsRoot] = useState(false)
  const saved = useRef(content) // last published/loaded version
  const dirtyRef = useRef(false)
  dirtyRef.current = dirty

  useEffect(() => {
    backend.loadContent().then((remote) => {
      if (!remote) return
      const merged = normalize({ ...defaultContent, ...remote })
      saved.current = merged
      if (!dirtyRef.current) setContentRaw(merged) // edit cholar somoy remote load eshe edit mushe dibe na
    }).catch((e) => console.warn('content load failed, using defaults:', e))
  }, [])

  useEffect(() => {
    const warn = (e) => { if (dirty) e.preventDefault() }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  // function dileo cholbe: setContent((prev) => next). Tate dhorapora click e purono state diye overwrite hobe na.
  const setContent = useCallback((c) => { setContentRaw((prev) => (typeof c === 'function' ? c(prev) : c)); setDirty(true) }, [])

  const login = useCallback(async (pw) => {
    const ok = await backend.login(pw)
    if (ok) setIsRoot(true)
    return ok
  }, [])

  const logout = useCallback(async () => {
    try { await backend.logout() } catch { /* ignore */ }
    setIsRoot(false)
    setContentRaw(saved.current) // unpublished edit gulo discard
    setDirty(false)
  }, [])

  const publish = useCallback(async () => {
    if (!isRoot) throw new Error('permission denied')
    await backend.saveContent(content)
    saved.current = content
    setDirty(false)
  }, [content, isRoot])

  const value = useMemo(
    () => ({ content, setContent, dirty, isRoot, login, logout, publish, backendMode: backend.mode }),
    [content, setContent, dirty, isRoot, login, logout, publish]
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
