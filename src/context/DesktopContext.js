import { createContext, useContext } from 'react'

export const DesktopCtx = createContext(null)
export const useDesktop = () => useContext(DesktopCtx)
