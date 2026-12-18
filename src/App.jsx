import { useCallback, useState } from 'react'
import { AppProvider } from './context/AppContext'
import Desktop from './components/Desktop'
import LiveBackground from './components/LiveBackground'
import BootScreen, { SHUTDOWN_STEPS } from './components/BootScreen'
import MobileApp from './mobile/MobileApp'
import { wantsMobile } from './lib/device'

// phase: boot -> desktop -> (poweroff) shutdown -> off.  Refresh dile abar boot theke shuru.
// Mobile visitor hole desktop er bodle alada MobileApp dekhay.
export default function App() {
  const [phase, setPhase] = useState('boot')
  const [mobile] = useState(wantsMobile)
  const toDesktop = useCallback(() => setPhase('desktop'), [])
  const toOff = useCallback(() => setPhase('off'), [])
  const powerOff = useCallback(() => setPhase('shutdown'), [])
  const reboot = useCallback(() => setPhase('boot'), [])

  if (phase === 'off') {
    return (
      <div className="off-screen">
        <span>System halted. Refresh the page to power on.</span>
      </div>
    )
  }
  return (
    <AppProvider>
      {!mobile && <LiveBackground />}
      {phase === 'boot' && <BootScreen key="boot" onDone={toDesktop} />}
      {phase === 'shutdown' && <BootScreen key="down" steps={SHUTDOWN_STEPS} onDone={toOff} />}
      {phase === 'desktop' && (mobile ? <MobileApp /> : <Desktop onPowerOff={powerOff} onReboot={reboot} />)}
    </AppProvider>
  )
}
