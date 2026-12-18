// Video/image URL gulo thik kore: paste kora URL jeno player e cholte pare.

export function cleanUrl(raw = '') {
  let u = raw.trim().replace(/^["'<]+|["'>]+$/g, '')
  if (!u) return ''
  if (!/^(https?:)?\/\//i.test(u) && !u.startsWith('/')) u = 'https://' + u
  try {
    const x = new URL(u, window.location.origin)
    if (/instagram\.com$/i.test(x.hostname.replace(/^www\./, ''))) { x.search = ''; return x.origin + x.pathname } // igsh tracking soriye dey
    if (u.startsWith('/')) return u
  } catch { /* ignore */ }
  return u
}

const WEB_EXT = /\.(mp4|webm|ogv|ogg)(\?|#|$)/i

// { kind: 'file' | 'embed' | 'link', src }
export function videoSource(url = '') {
  const u = cleanUrl(url)
  if (!u) return { kind: 'link', src: '' }

  let m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)
  if (m) return { kind: 'embed', src: `https://www.youtube.com/embed/${m[1]}` }

  m = u.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/i)
  if (m) return { kind: 'embed', src: `https://www.instagram.com/${m[1] === 'reels' ? 'reel' : m[1]}/${m[2]}/embed` }

  m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (m) return { kind: 'embed', src: `https://player.vimeo.com/video/${m[1]}` }

  m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/)
  if (m) return { kind: 'embed', src: `https://drive.google.com/file/d/${m[1]}/preview` }

  m = u.match(/tiktok\.com\/@[\w.]+\/video\/(\d+)/)
  if (m) return { kind: 'embed', src: `https://www.tiktok.com/embed/v2/${m[1]}` }

  if (/facebook\.com\/(?:watch|reel|[\w.]+\/videos)|fb\.watch/i.test(u)) {
    return { kind: 'embed', src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false` }
  }

  // Cloudinary: .mov/.mkv/.avi ইত্যাদি browser e chole na -> .mp4 kore dey (Cloudinary nijei convert kore)
  if (/res\.cloudinary\.com\/.+\/video\/upload\//.test(u)) {
    const clean = u.split(/[?#]/)[0]
    return { kind: 'file', src: WEB_EXT.test(clean) ? clean : clean.replace(/\.\w+$/, '') + '.mp4' }
  }

  if (WEB_EXT.test(u) || u.startsWith('/')) return { kind: 'file', src: u }
  return { kind: 'link', src: u } // chena na, tai shudhu link
}

// Caption na thakle nijei ekta bhalo naam
export function labelFor(url = '') {
  const u = cleanUrl(url)
  if (!u) return 'Untitled'
  if (/instagram\.com/i.test(u)) return 'Instagram video'
  if (/youtu\.?be/i.test(u)) return 'YouTube video'
  if (/facebook\.com|fb\.watch/i.test(u)) return 'Facebook video'
  if (/vimeo\.com/i.test(u)) return 'Vimeo video'
  if (/tiktok\.com/i.test(u)) return 'TikTok video'
  try {
    const last = decodeURIComponent(new URL(u, window.location.origin).pathname.split('/').filter(Boolean).pop() || '')
    return last.replace(/\.\w+$/, '').replace(/[_-]+/g, ' ') || 'Video'
  } catch { return 'Video' }
}

// Cloudinary image URL hole transform (thumbnail / optimize) boshay, bakira jemon ache temon.
export const cld = (src = '', t = 'f_auto,q_auto') =>
  (src.includes('res.cloudinary.com') && src.includes('/image/upload/') ? src.replace('/image/upload/', `/image/upload/${t}/`) : src)
