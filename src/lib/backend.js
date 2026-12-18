// Data kothay save/load hobe + root login kivabe hobe, shob ekhane.
//  - 'firebase': Firebase Auth (password Firebase e thake, code e na) + Firestore (public read, shudhu admin write)
//  - 'local'   : shudhu local test er jonno (.env.local e VITE_LOCAL_ADMIN_PASSWORD), data browser er localStorage e
//  - 'none'    : kono backend nei, login off
import { initializeApp } from 'firebase/app'
import { getAuth, inMemoryPersistence, setPersistence, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore'

const env = import.meta.env
const cfg = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}
const ADMIN_EMAIL = env.VITE_ADMIN_EMAIL || 'root@portfolio.dev'
const LOCAL_KEY = 'portfolio-content-local'

export const mode = cfg.apiKey && cfg.projectId ? 'firebase' : env.VITE_LOCAL_ADMIN_PASSWORD ? 'local' : 'none'

let fb = null
function firebase() {
  if (!fb) {
    const app = initializeApp(cfg)
    fb = { auth: getAuth(app), db: getFirestore(app) }
  }
  return fb
}
const contentRef = () => doc(firebase().db, 'portfolio', 'content')

export async function loadContent() {
  if (mode === 'firebase') {
    const snap = await getDoc(contentRef())
    return snap.exists() ? JSON.parse(snap.data().json) : null
  }
  if (mode === 'local') {
    const raw = localStorage.getItem(LOCAL_KEY)
    return raw ? JSON.parse(raw) : null
  }
  return null
}

// true = login hoyeche, false = password vul. Network/config error hole throw kore.
export async function login(password) {
  if (mode === 'local') return password === env.VITE_LOCAL_ADMIN_PASSWORD
  if (mode === 'none') throw new Error('authentication service is not configured')
  const { auth } = firebase()
  try {
    await setPersistence(auth, inMemoryPersistence) // reload dile abar logout
    await signInWithEmailAndPassword(auth, ADMIN_EMAIL, password)
    return true
  } catch (e) {
    if (['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email'].includes(e.code)) return false
    if (e.code === 'auth/too-many-requests') throw new Error('too many attempts, try again later')
    throw new Error(e.code || e.message)
  }
}

export async function logout() {
  if (mode === 'firebase') await signOut(firebase().auth)
}

export async function saveContent(content) {
  if (mode === 'firebase') {
    await setDoc(contentRef(), { json: JSON.stringify(content), updatedAt: Date.now() })
  } else if (mode === 'local') {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(content))
  } else throw new Error('no backend configured')
}

// Cloudinary te file upload (unsigned preset). Configure na thakle null.
export const uploadEnabled = Boolean(env.VITE_CLOUDINARY_CLOUD && env.VITE_CLOUDINARY_PRESET)
export async function uploadFile(file) {
  const body = new FormData()
  body.append('file', file)
  body.append('upload_preset', env.VITE_CLOUDINARY_PRESET)
  const res = await fetch(`https://api.cloudinary.com/v1_1/${env.VITE_CLOUDINARY_CLOUD}/auto/upload`, { method: 'POST', body })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error?.message || 'upload failed')
  return json.secure_url
}
