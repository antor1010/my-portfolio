import Line from '../components/Line'
import { useApp } from '../context/AppContext'
import { useDesktop } from '../context/DesktopContext'
import { docLines } from '../lib/docs'

// Mousepad/gedit jemon text editor look. Visitor ra shudhu pore, root hole "Edit in Admin" button ashe.
export default function TextEditor({ doc }) {
  const { content, isRoot } = useApp()
  const { openApp } = useDesktop()
  const lines = docLines(content, doc)
  return (
    <div className="editor">
      <div className="ed-menu">
        {['File', 'Edit', 'Search', 'View', 'Document', 'Help'].map((m) => <span key={m}>{m}</span>)}
        {isRoot && <button className="ed-edit" onClick={() => openApp('admin', { tab: doc })}>✎ Edit in Admin Panel</button>}
      </div>
      <div className="ed-body">
        {lines.map((l, i) => (
          <div className="ed-row" key={i}>
            <span className="ed-ln">{i + 1}</span>
            <div className="ed-txt"><Line line={l} /></div>
          </div>
        ))}
      </div>
      <div className="ed-status">
        <span>{isRoot ? 'Read-only view (edit from Admin Panel)' : 'Read-only'}</span>
        <span>Plain Text &nbsp;|&nbsp; UTF-8 &nbsp;|&nbsp; {lines.length} lines</span>
      </div>
    </div>
  )
}
