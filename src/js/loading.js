const statusEl = document.getElementById('statusText')
const fillEl = document.getElementById('progressFill')
const retryBtn = document.getElementById('retryBtn')
const winMinBtn = document.getElementById('winMinBtn')
const winCloseBtn = document.getElementById('winCloseBtn')
const screenEl = document.getElementById('screen')

function getDeviceUuid() {
  let uuid = localStorage.getItem('metaretry_uuid')
  if (!uuid) {
    uuid = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `metaretry-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`
    localStorage.setItem('metaretry_uuid', uuid)
  }
  return uuid
}

function getSavedSettings() {
  try {
    const scopedKey = `metaretry_settings::${getDeviceUuid()}`
    return JSON.parse(localStorage.getItem(scopedKey) || localStorage.getItem('metaretry_settings') || '{}')
  } catch {
    return {}
  }
}

function getSavedLanguage() {
  const settings = getSavedSettings()
  return ['en', 'fr'].includes(settings.lang) ? settings.lang : 'en'
}

const currentLang = getSavedLanguage()

const LOADING_COPY = {
  en: {
    initial: 'Initializing startup sequence...',
    checking: 'Checking application readiness...',
    ready: 'Workspace ready. Opening Metaretry...',
    missingBridge: 'Startup bridge is unavailable. Restart the app.',
    failed: 'Startup check failed. Fix the required item, then retry.',
    retry: 'Retry startup check',
    warnings: 'Ready with optional warnings.'
  },
  fr: {
    initial: 'Initialisation du demarrage...',
    checking: "Verification de l'application...",
    ready: 'Espace de travail pret. Ouverture de Metaretry...',
    missingBridge: "Le pont de demarrage est indisponible. Redemarrez l'application.",
    failed: 'Verification echouee. Corrigez l element requis, puis reessayez.',
    retry: 'Relancer la verification',
    warnings: 'Pret avec avertissements optionnels.'
  }
}

const copy = LOADING_COPY[currentLang] || LOADING_COPY.en
document.documentElement.lang = currentLang
if (retryBtn) retryBtn.textContent = copy.retry

function applySavedAppearance() {
  try {
    const settings = getSavedSettings()
    const dark = {
      bg: '#090a10', s1: '#0e0f18', s2: '#13141f', s3: '#181926',
      line: '#1d1f2e', line2: '#252739', blue: '#4f6ef7',
      on: '#eaecff', mid: '#5c6080', dim: '#30334a'
    }
    const light = {
      bg: '#f4f7ff', s1: '#ffffff', s2: '#eef3ff', s3: '#e2e9fb',
      line: '#d1dbf0', line2: '#bac8e4', blue: '#3f63d9',
      on: '#141c2d', mid: '#4c5f87', dim: '#6d7fa4'
    }
    let mode = settings.themeMode || 'dark'
    if (mode === 'auto' && window.matchMedia) {
      mode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    const base = mode === 'light' ? light : dark
    const accent = settings.accentColor && settings.accentColor !== 'gradient' ? settings.accentColor : base.blue
    const root = document.documentElement
    root.style.setProperty('--bg', settings.colorBg || base.bg)
    root.style.setProperty('--s1', settings.colorSurface || base.s1)
    root.style.setProperty('--s2', base.s2)
    root.style.setProperty('--s3', base.s3)
    root.style.setProperty('--line', base.line)
    root.style.setProperty('--line2', base.line2)
    root.style.setProperty('--on', base.on)
    root.style.setProperty('--mid', base.mid)
    root.style.setProperty('--dim', base.dim)
    root.style.setProperty('--blue', accent)
    root.style.setProperty('--accent', accent)
    root.style.setProperty('--surface', settings.colorSurface || base.s1)
    root.style.setProperty('--card', base.s2)
    root.style.setProperty('--app-font-size', `${Math.max(11, Math.min(17, Number(settings.fontSize || 13)))}px`)
    const fontFamily = settings.lang === 'fr' ? 'Geist' : (settings.fontFamily || 'Outfit')
    if (fontFamily) document.body.style.fontFamily = `'${fontFamily}', sans-serif`
    const zoomScale = Math.max(0.8, Math.min(1.3, Number(settings.uiZoom || 100) / 100))
    if (window.metaretry && typeof window.metaretry.setZoomFactor === 'function') {
      window.metaretry.setZoomFactor(zoomScale)
    }
  } catch {}
}

applySavedAppearance()

if (winMinBtn) {
  winMinBtn.addEventListener('click', () => {
    if (window.metaretry && typeof window.metaretry.minimize === 'function') window.metaretry.minimize()
  })
}

if (winCloseBtn) {
  winCloseBtn.addEventListener('click', () => {
    if (window.metaretry && typeof window.metaretry.navigate === 'function') {
      window.metaretry.navigate('client')
      return
    }
    if (window.metaretry && typeof window.metaretry.close === 'function') window.metaretry.close()
  })
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function setProgress(value, isError = false) {
  if (!fillEl) return
  fillEl.classList.toggle('error', Boolean(isError))
  fillEl.style.width = `${Math.max(0, Math.min(100, value))}%`
}

function changeStatus(text, isError = false) {
  if (!statusEl) return
  statusEl.classList.toggle('error', Boolean(isError))
  statusEl.classList.add('changing')
  setTimeout(() => {
    statusEl.textContent = text
    statusEl.classList.remove('changing')
  }, 140)
}

function summarizeFailedChecks(result) {
  const errors = Array.isArray(result?.errors) ? result.errors : []
  if (errors.length) return errors.slice(0, 2).join(' | ')
  const failed = (result?.checks || []).filter((item) => item.required && !item.ok)
  if (failed.length) return failed.slice(0, 2).map((item) => item.detail || item.label).join(' | ')
  return copy.failed
}

async function runStartupCheck() {
  if (retryBtn) retryBtn.hidden = true
  setProgress(4)
  changeStatus(copy.initial)
  await sleep(350)

  if (!window.metaretry || typeof window.metaretry.getStartupReadiness !== 'function') {
    setProgress(100, true)
    changeStatus(copy.missingBridge, true)
    if (retryBtn) retryBtn.hidden = false
    return
  }

  changeStatus(copy.checking)
  setProgress(12)
  await sleep(250)

  let result
  try {
    result = await window.metaretry.getStartupReadiness()
  } catch (err) {
    setProgress(100, true)
    changeStatus(`${copy.failed} ${err.message || err}`, true)
    if (retryBtn) retryBtn.hidden = false
    return
  }

  const checks = Array.isArray(result?.checks) ? result.checks : []
  const total = Math.max(checks.length, 1)

  for (let i = 0; i < checks.length; i += 1) {
    const check = checks[i]
    const prefix = check.ok ? 'OK' : (check.required ? 'ERROR' : 'WARN')
    changeStatus(`${prefix} - ${check.label}`)
    setProgress(12 + ((i + 1) / total) * 76, check.required && !check.ok)
    await sleep(check.ok ? 170 : 260)
  }

  if (!result?.ok) {
    setProgress(100, true)
    changeStatus(`${copy.failed} ${summarizeFailedChecks(result)}`, true)
    if (retryBtn) retryBtn.hidden = false
    return
  }

  const optionalWarnings = checks.some((item) => !item.required && !item.ok)
  changeStatus(optionalWarnings ? copy.warnings : copy.ready)
  setProgress(100)
  await sleep(optionalWarnings ? 700 : 450)

  if (screenEl) {
    screenEl.style.opacity = '0'
    screenEl.style.transition = 'opacity 0.3s ease'
  }
  await sleep(300)
  window.metaretry.navigate('app')
}

if (retryBtn) retryBtn.addEventListener('click', runStartupCheck)

runStartupCheck()
