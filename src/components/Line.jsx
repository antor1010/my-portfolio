// Ekta "line" render kore (string ba segments array). Terminal + editor duitai use kore.
export default function Line({ line }) {
  if (typeof line === 'string') return <div className="t-line">{line || '\u00A0'}</div>
  return (
    <div className="t-line">
      {line.map((seg, i) => {
        if (typeof seg === 'string') return <span key={i}>{seg}</span>
        return seg.href ? (
          <a key={i} className={seg.c} href={seg.href} target="_blank" rel="noreferrer">{seg.t}</a>
        ) : (
          <span key={i} className={seg.c}>{seg.t}</span>
        )
      })}
      {line.length === 0 && '\u00A0'}
    </div>
  )
}
