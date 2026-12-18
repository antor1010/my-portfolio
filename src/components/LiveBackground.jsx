import { useEffect, useRef } from 'react'

// Live background:
//  - upor theke 1/0 porte thake (canvas)
//  - majher "A" logo mouse er sathe tilt + move kore (parallax). Mouse na nadale nijei dhire dhire dole.
//  - ring, grid, hexagon alada alada depth e ulto dike soray -> 3D feel
export default function LiveBackground() {
  const canvas = useRef(null)
  const root = useRef(null)
  const logo = useRef(null)
  const rings = useRef(null)
  const grid = useRef(null)
  const hex = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.current.getContext('2d')
    const FS = 16
    let w = 0, h = 0, cols = 0, drops = [], speeds = [], alive = []
    const pointer = { x: 0, y: 0, px: window.innerWidth / 2, py: window.innerHeight / 2, last: -1e9 }
    const cur = { x: 0, y: 0, sx: window.innerWidth / 2, sy: window.innerHeight / 2 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.current.width = w * dpr
      canvas.current.height = h * dpr
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.fillStyle = '#050a08'
        ctx.fillRect(0, 0, w, h)
      }
      cols = Math.ceil(w / FS)
      drops = Array.from({ length: cols }, () => Math.random() * -(h / FS))
      speeds = Array.from({ length: cols }, () => 0.35 + Math.random() * 0.7)
      alive = Array.from({ length: cols }, () => Math.random() < 0.75)
    }

    const rain = () => {
      if (!ctx) return
      ctx.fillStyle = 'rgba(5,10,8,0.085)' // purono char dhire dhire mushe jay = tail
      ctx.fillRect(0, 0, w, h)
      ctx.font = `${FS}px "Courier New", monospace`
      for (let i = 0; i < cols; i++) {
        if (!alive[i]) continue
        const x = i * FS
        const y = drops[i] * FS
        const near = Math.abs(x - pointer.px) < 110 // mouse er kache bright
        ctx.fillStyle = near ? 'rgba(220,255,240,0.95)' : 'rgba(110,255,185,0.85)'
        if (y > 0) ctx.fillText(Math.random() < 0.5 ? '1' : '0', x, y)
        drops[i] += speeds[i]
        if (y > h && Math.random() > 0.96) {
          drops[i] = 0
          speeds[i] = 0.35 + Math.random() * 0.7
          alive[i] = Math.random() < 0.8
        }
      }
    }

    const apply = () => {
      const { x, y } = cur
      const P = 'perspective(1000px)'
      if (logo.current) logo.current.style.transform = `${P} translate3d(${x * 38}px, ${y * 28}px, 0) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`
      if (rings.current) rings.current.style.transform = `${P} translate3d(${-x * 18}px, ${-y * 12}px, 0) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`
      if (grid.current) grid.current.style.transform = `translate3d(${-x * 12}px, ${-y * 9}px, 0)`
      if (hex.current) hex.current.style.transform = `translate3d(${-x * 55}px, ${-y * 40}px, 0)`
      root.current?.style.setProperty('--sx', cur.sx + 'px')
      root.current?.style.setProperty('--sy', cur.sy + 'px')
    }

    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
      pointer.px = e.clientX
      pointer.py = e.clientY
      pointer.last = performance.now()
    }

    resize()
    window.addEventListener('resize', resize)
    apply()
    if (reduce) return () => window.removeEventListener('resize', resize)

    window.addEventListener('pointermove', onMove)
    let raf
    let lastRain = 0
    const tick = (t) => {
      const idle = t - pointer.last > 2500 // mouse na nadale nijei dole
      const tx = idle ? Math.sin(t / 3200) * 0.35 : pointer.x
      const ty = idle ? Math.cos(t / 4100) * 0.25 : pointer.y
      cur.x += (tx - cur.x) * 0.06
      cur.y += (ty - cur.y) * 0.06
      cur.sx += ((idle ? w / 2 : pointer.px) - cur.sx) * 0.1
      cur.sy += ((idle ? h / 2 : pointer.py) - cur.sy) * 0.1
      apply()
      if (t - lastRain > 45) { rain(); lastRain = t }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="bg-live" ref={root} aria-hidden="true">
      <canvas ref={canvas} className="bg-rain" />
      <div className="bg-glow" />
      <div className="bg-grid" ref={grid} />

      <svg ref={hex} className="bg-hex" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="#00ff9c" strokeOpacity=".3" strokeWidth="1">
          <rect x="40" y="40" width="130" height="62" rx="4" />
          <text x="50" y="56" fontSize="7" fill="#00ff9c" fillOpacity=".6" stroke="none">root@system:~#</text>
          <path d="M50 68H140M50 78H135M50 88H110" />
          <polygon points="880,90 905,76 930,90 930,118 905,132 880,118" />
          <polygon points="930,30 955,16 980,30 980,58 955,72 930,58" />
          <circle cx="900" cy="190" r="32" />
          <rect x="888" y="186" width="24" height="18" rx="2" />
          <path d="M893 186v-7a7 7 0 0 1 14 0v7" />
          <polygon points="90,470 115,456 140,470 140,498 115,512 90,498" />
          <polygon points="140,520 165,506 190,520 190,548 165,562 140,548" />
        </g>
      </svg>

      <svg ref={rings} className="bg-ring" viewBox="0 0 800 800">
        <g fill="none" stroke="#00ff9c">
          <circle cx="400" cy="400" r="380" strokeOpacity=".22" />
          <circle cx="400" cy="400" r="320" strokeOpacity=".2" />
          <circle cx="400" cy="400" r="260" strokeOpacity=".2" />
          <circle cx="400" cy="400" r="200" strokeOpacity=".25" />
          <g className="spin-slow"><circle cx="400" cy="400" r="350" strokeOpacity=".5" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" /></g>
          <g className="spin-rev"><circle cx="400" cy="400" r="290" strokeOpacity=".5" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" /></g>
          <g className="spin-slow"><circle cx="400" cy="400" r="230" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="30 14 4 14" /></g>
          <path d="M400 20V120" strokeOpacity=".5" />
        </g>
      </svg>

      <svg ref={logo} className="bg-logo" viewBox="0 0 800 800">
        <defs>
          <filter id="neon" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g fill="none" stroke="#00ff9c" strokeLinejoin="miter">
          <path d="M270 561L400 243L529 561" strokeOpacity=".35" />
          <path d="M240 577L400 217L559 577" strokeOpacity=".55" />
          <path d="M134 432H210M590 432H666" strokeOpacity=".5" />
          <g filter="url(#neon)">
            <path d="M400 190L590 592H506L400 362L294 592H210Z" strokeWidth="3" fill="rgba(0,255,156,0.05)" />
          </g>
          <path d="M317 634H483" strokeOpacity=".5" />
        </g>
        <text x="400" y="617" textAnchor="middle" fontSize="13" letterSpacing="5" fill="#00ff9c" fillOpacity=".75" fontFamily="'Courier New', monospace">SYSTEM ACTIVE</text>
      </svg>

      <div className="bg-vignette" />
    </div>
  )
}
