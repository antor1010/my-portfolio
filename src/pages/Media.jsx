import { Link } from 'react-router-dom'
import Gallery from '../components/Gallery.jsx'
import { travelPhotos, guitarPhotos, guitarVideos } from '../data/media'

export function MediaIndex() {
  return (
    <>
      <h2>Photo Gallery</h2>
      <ul>
        <li><Link to="/travel">Travel Photos</Link></li>
        <li><Link to="/guitar">Guitar Moments</Link></li>
      </ul>
    </>
  )
}

export function VideosIndex() {
  return (
    <>
      <h2>Video Gallery</h2>
      <ul>
        <li><Link to="/guitar-videos">Guitar Videos</Link></li>
      </ul>
    </>
  )
}

export function Travel() {
  return (
    <>
      <h2>Travel Photos</h2>
      <Gallery folder="/image/travel" files={travelPhotos} label="Travel photo" />
    </>
  )
}

export function Guitar() {
  return (
    <>
      <h2>Guitar Moments</h2>
      <Gallery folder="/image/guitar" files={guitarPhotos} label="Guitar photo" />
    </>
  )
}

export function GuitarVideos() {
  return (
    <>
      <h2>Guitar Moments</h2>
      <div className="gallery video-gallery">
        {guitarVideos.map((v) => (
          <video key={v} controls preload="metadata" src={`/video/${v}`} />
        ))}
      </div>
    </>
  )
}
