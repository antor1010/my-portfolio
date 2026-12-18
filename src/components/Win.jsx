import { useRef } from 'react'

// Ekta draggable window: titlebar tene soraao, double-click = maximize, kon theke resize kora jay.
export default function Win({ win, active, onFocus, onClose, onMin, onMax, onMove, children }) {
  const drag = useRef(null)

  const down = (e) => {
    if (e.target.closest('button')) return
    onFocus(win.id)
    if (win.max || window.innerWidth <= 800) return
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e) => { if (drag.current) onMove(win.id, e.clientX - drag.current.dx, e.clientY - drag.current.dy) }
  const up = () => { drag.current = null }

  const style = win.max ? { zIndex: win.z } : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }
  return (
    <div className={`win win-${win.type}${win.type === 'terminal' || win.type === 'browser' ? ' glass' : ''}${active ? ' active' : ''}${win.max ? ' max' : ''}${win.min ? ' min' : ''}`} style={style} onPointerDown={() => onFocus(win.id)}>
      <div className="win-title" onPointerDown={down} onPointerMove={move} onPointerUp={up} onDoubleClick={() => onMax(win.id)}>
        <span className="win-name">{win.title}</span>
        <span className="win-btns">
          <button title="Minimize" onClick={() => onMin(win.id)}>&#8211;</button>
          <button title="Maximize" className="max-btn" onClick={() => onMax(win.id)}>&#9633;</button>
          <button title="Close" className="close-btn" onClick={() => onClose(win.id)}>&#10005;</button>
        </span>
      </div>
      <div className="win-body">{children}</div>
    </div>
  )
}
