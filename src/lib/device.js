// Mobile visitor ke alada (mobile-friendly) portfolio dekhabe.
// Test korte: URL er shesh e ?mobile=1 (mobile view) ba ?desktop=1 (desktop view) dao.
export function wantsMobile() {
  try {
    const q = new URLSearchParams(window.location.search)
    if (q.get('mobile') === '1') return true
    if (q.get('desktop') === '1') return false
    const v = sessionStorage.getItem('view')
    if (v === 'mobile') return true
    if (v === 'desktop') return false
  } catch { /* ignore */ }
  const ua = /Android|iPhone|iPod|Mobile|Windows Phone/i.test(navigator.userAgent)
  const small = window.matchMedia?.('(max-width: 700px)').matches && window.matchMedia?.('(pointer: coarse)').matches
  return Boolean(ua || small)
}

export function switchView(v) {
  try { sessionStorage.setItem('view', v) } catch { /* ignore */ }
  window.location.href = window.location.pathname
}
