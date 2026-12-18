import { useApp } from '../context/AppContext'
import { FaDownload, FaArrowUpRightFromSquare, FaFilePdf } from '../lib/svgIcons'

// CV window: PDF ta website er vitore-i dekha jay. Download / new tab button-o ache.
export default function CvViewer() {
  const { content, isRoot } = useApp()
  const cv = content.profile.cv
  const name = cv ? decodeURIComponent(cv.split('?')[0].split('/').pop() || 'CV.pdf') : 'CV.pdf'

  if (!cv) {
    return (
      <div className="empty">
        CV upload kora hoyni.{isRoot ? ' Admin Panel -> CV tab theke upload koro.' : ''}
      </div>
    )
  }
  return (
    <div className="cvv">
      <div className="cvv-bar">
        <span><FaFilePdf size={14} color="#ff8a84" /> {name}</span>
        <span className="cvv-actions">
          <a href={cv} target="_blank" rel="noreferrer noopener"><FaArrowUpRightFromSquare size={12} /> Open</a>
          <a href={cv} download><FaDownload size={12} /> Download</a>
        </span>
      </div>
      <iframe className="cvv-frame" src={`${cv}#view=FitH`} title="CV" />
    </div>
  )
}
