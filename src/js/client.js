const root = document.getElementById('retryClient')
const tabs = document.querySelectorAll('.product-tab')
const titleEl = document.getElementById('productTitle')
const descEl = document.getElementById('productDesc')
const primaryAction = document.getElementById('primaryAction')
const detailsAction = document.getElementById('detailsAction')
const metaretryTabState = document.getElementById('metaretryTabState')
const stageScroll = document.getElementById('stageScroll')
const minBtn = document.getElementById('clientMinBtn')
const closeBtn = document.getElementById('clientCloseBtn')
const musicToggleBtn = document.getElementById('clientMusicToggle')
const audioSettingsBtn = document.getElementById('clientAudioSettingsBtn')
const audioPanel = document.getElementById('clientAudioPanel')
const audioSourceBtn = document.getElementById('clientAudioSourceBtn')
const audioSourceLabel = document.getElementById('clientAudioSourceLabel')
const audioSourceMenu = document.getElementById('clientAudioSourceMenu')
const audioSourceWrap = audioSourceBtn ? audioSourceBtn.closest('.audio-select-wrap') : null
const audioSourceOptions = Array.from(document.querySelectorAll('.audio-select-option'))
const startSoundToggleBtn = document.getElementById('clientStartSoundToggle')
const musicMainToggleBtn = document.getElementById('clientMusicMainToggle')
const musicVolDownBtn = document.getElementById('clientMusicVolDown')
const musicVolUpBtn = document.getElementById('clientMusicVolUp')
const musicVolValue = document.getElementById('clientMusicVolValue')

const CLIENT_SPLASH_SIGNAL_KEY = 'metaretry_client_open_sound'
const CLIENT_MUSIC_ENABLED_KEY = 'metaretry_client_music_enabled'
const CLIENT_START_SOUND_ENABLED_KEY = 'metaretry_client_start_sound_enabled'
const CLIENT_MUSIC_VOLUME_KEY = 'metaretry_client_music_volume'
const CLIENT_MUSIC_SOURCE_KEY = 'metaretry_client_music_source'
const INSTALL_KEY = 'retry_client_installed_products'
const CLIENT_MUSIC_SOURCE_OPTIONS = new Set(['music-client', 'music-client-2', 'music-client-3', 'music-client-4', 'music-client-5'])

const products = {
  metaretry: {
    title: 'METARETRY',
    desc: 'Clean metadata, convert media, compress files, download content, and keep privacy workflows in one desktop suite.',
    status: 'available'
  },
  retryguard: {
    title: 'RETRYGUARD',
    desc: 'A future protection layer for local file scanning, suspicious behavior review, and privacy risk detection.',
    status: 'soon'
  },
  retryflow: {
    title: 'RETRYFLOW',
    desc: 'A future automation workspace for repeatable file processing pipelines and batch presets.',
    status: 'soon'
  },
  retryscan: {
    title: 'RETRYSCAN',
    desc: 'A future smart scanner for deep inspection reports, reputation checks, and safety scoring.',
    status: 'soon'
  }
}

let selectedProduct = 'metaretry'
let clientMusicAudio = null
let clientMusicEnabled = true
let clientStartSoundEnabled = true
let clientMusicVolume = 1
let clientMusicSource = 'music-client'
let audioPanelOpen = false
let audioSourceMenuOpen = false
let lastHoverSoundAt = 0
const CLIENT_MUSIC_SOURCE_LABELS = {
  'music-client': 'Music Client',
  'music-client-2': 'Music Client 2',
  'music-client-3': 'Music Client 3',
  'music-client-4': 'Music Client 4',
  'music-client-5': 'Music Client 5'
}

function clampNumber(value, min, max, fallback) {
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return fallback
  return Math.max(min, Math.min(max, parsed))
}

function readBool(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === '1') return true
    if (raw === '0') return false
  } catch {}
  return fallback
}

function writeBool(key, value) {
  try { localStorage.setItem(key, value ? '1' : '0') } catch {}
}

function readNumber(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null || raw === '') return fallback
    const parsed = Number(raw)
    if (!Number.isFinite(parsed)) return fallback
    return parsed
  } catch {
    return fallback
  }
}

function writeNumber(key, value) {
  try { localStorage.setItem(key, String(value)) } catch {}
}

function readString(key, fallback) {
  try {
    const raw = String(localStorage.getItem(key) || '').trim()
    return raw || fallback
  } catch {
    return fallback
  }
}

function writeString(key, value) {
  try { localStorage.setItem(key, String(value || '')) } catch {}
}

function syncAudioControlsUI() {
  if (musicToggleBtn) {
    musicToggleBtn.classList.toggle('is-off', !clientMusicEnabled)
    musicToggleBtn.classList.toggle('is-on', clientMusicEnabled)
    musicToggleBtn.setAttribute('aria-pressed', clientMusicEnabled ? 'true' : 'false')
    musicToggleBtn.setAttribute('title', clientMusicEnabled ? 'Client music on' : 'Client music off')
  }

  if (musicMainToggleBtn) {
    musicMainToggleBtn.textContent = clientMusicEnabled ? 'On' : 'Off'
    musicMainToggleBtn.classList.toggle('is-off', !clientMusicEnabled)
  }

  if (startSoundToggleBtn) {
    startSoundToggleBtn.textContent = clientStartSoundEnabled ? 'On' : 'Off'
    startSoundToggleBtn.classList.toggle('is-off', !clientStartSoundEnabled)
  }

  if (musicVolValue) {
    musicVolValue.textContent = `${Math.round(clientMusicVolume * 100)}%`
  }

  if (audioSourceLabel) {
    audioSourceLabel.textContent = CLIENT_MUSIC_SOURCE_LABELS[clientMusicSource] || 'Music Client'
  }
  for (const option of audioSourceOptions) {
    const isActive = option.dataset.value === clientMusicSource
    option.classList.toggle('is-active', isActive)
    option.setAttribute('aria-selected', isActive ? 'true' : 'false')
  }
}

function setAudioPanelOpen(open) {
  audioPanelOpen = Boolean(open)
  if (audioSettingsBtn) audioSettingsBtn.classList.toggle('is-open', audioPanelOpen)
  if (audioPanel) {
    audioPanel.classList.toggle('is-open', audioPanelOpen)
    audioPanel.setAttribute('aria-hidden', audioPanelOpen ? 'false' : 'true')
  }
  if (!audioPanelOpen && audioSourceMenuOpen) {
    setAudioSourceMenuOpen(false)
  }
}

function toggleAudioPanel() {
  setAudioPanelOpen(!audioPanelOpen)
}

function setAudioSourceMenuOpen(open) {
  audioSourceMenuOpen = Boolean(open)
  if (audioSourceWrap) audioSourceWrap.classList.toggle('is-open', audioSourceMenuOpen)
  if (audioSourceBtn) audioSourceBtn.setAttribute('aria-expanded', audioSourceMenuOpen ? 'true' : 'false')
  if (audioSourceMenu) audioSourceMenu.setAttribute('aria-hidden', audioSourceMenuOpen ? 'false' : 'true')
}

function consumeSplashSignal() {
  let signal = null
  try {
    const raw = sessionStorage.getItem(CLIENT_SPLASH_SIGNAL_KEY)
    if (raw) signal = JSON.parse(raw)
  } catch {}
  try { sessionStorage.removeItem(CLIENT_SPLASH_SIGNAL_KEY) } catch {}
  if (!signal || typeof signal !== 'object') return false
  const ageMs = Math.max(0, Date.now() - Number(signal.when || 0))
  return ageMs <= 30000
}

function fadeAudioTo(audio, targetVolume, durationMs) {
  return new Promise((resolve) => {
    if (!audio) return resolve()
    const startVolume = clampNumber(audio.volume, 0, 1, 0)
    const endVolume = clampNumber(targetVolume, 0, 1, 0)
    const startTime = performance.now()
    const duration = Math.max(1, Number(durationMs || 0))

    const step = () => {
      const elapsed = performance.now() - startTime
      const t = Math.max(0, Math.min(1, elapsed / duration))
      audio.volume = startVolume + ((endVolume - startVolume) * t)
      if (t < 1) requestAnimationFrame(step)
      else resolve()
    }

    requestAnimationFrame(step)
  })
}

async function resolveClientStartSoundSource() {
  try {
    if (window.metaretry && typeof window.metaretry.getClientOpenSound === 'function') {
      const result = await window.metaretry.getClientOpenSound()
      if (result && result.ok && result.url) return String(result.url)
    }
  } catch {}
  return '../../Client Sound/Start Client Sound.mp3'
}

async function resolveClientClickSoundSource() {
  try {
    if (window.metaretry && typeof window.metaretry.getClientClickSound === 'function') {
      const result = await window.metaretry.getClientClickSound()
      if (result && result.ok && result.url) return String(result.url)
    }
  } catch {}
  return '../../Client Sound/Client Click Sound.mp3'
}

async function resolveClientHoverSoundSource() {
  try {
    if (window.metaretry && typeof window.metaretry.getClientHoverSound === 'function') {
      const result = await window.metaretry.getClientHoverSound()
      if (result && result.ok && result.url) return String(result.url)
    }
  } catch {}
  return '../../Client Sound/Client Slide Mouse Sound.mp3'
}

async function resolveClientMusicSource() {
  const safeSource = CLIENT_MUSIC_SOURCE_OPTIONS.has(clientMusicSource) ? clientMusicSource : 'music-client'
  try {
    if (window.metaretry && typeof window.metaretry.getClientMusicSource === 'function') {
      const result = await window.metaretry.getClientMusicSource({ source: safeSource })
      if (result && result.ok && result.url) return String(result.url)
    }
  } catch {}
  if (safeSource === 'music-client-2') return '../../Client Sound/Music Client 2.mp3'
  if (safeSource === 'music-client-3') return '../../Client Sound/Music Client 3.mp3'
  if (safeSource === 'music-client-4') return '../../Client Sound/Msuic Client 4.mp3'
  if (safeSource === 'music-client-5') return '../../Client Sound/Music Client 5.mp3'
  return '../../Client Sound/Music Client.mp3'
}

async function playStartupSoundAfterSplash(openedFromSplash) {
  if (!openedFromSplash || !clientStartSoundEnabled) return
  const source = await resolveClientStartSoundSource()
  if (!source) return

  await new Promise((resolve) => {
    try {
      const audio = new Audio(source)
      audio.preload = 'auto'
      audio.volume = 1
      let done = false
      const finish = () => {
        if (done) return
        done = true
        resolve()
      }
      const timer = setTimeout(finish, 12000)
      audio.addEventListener('ended', () => {
        clearTimeout(timer)
        finish()
      }, { once: true })
      audio.addEventListener('error', () => {
        clearTimeout(timer)
        finish()
      }, { once: true })
      const playPromise = audio.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {
          clearTimeout(timer)
          finish()
        })
      }
    } catch {
      resolve()
    }
  })
}

function playClientClickSound() {
  resolveClientClickSoundSource().then((source) => {
    try {
      const audio = new Audio(source)
      audio.preload = 'auto'
      audio.volume = 1
      audio.currentTime = 0
      const playPromise = audio.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {})
      }
    } catch {}
  }).catch(() => {})
}

function playClientHoverSound() {
  const now = Date.now()
  if (now - lastHoverSoundAt < 110) return
  lastHoverSoundAt = now
  resolveClientHoverSoundSource().then((source) => {
    try {
      const audio = new Audio(source)
      audio.preload = 'auto'
      audio.volume = 0.95
      audio.currentTime = 0
      const playPromise = audio.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {})
      }
    } catch {}
  }).catch(() => {})
}

async function ensureClientMusicPlayer() {
  if (clientMusicAudio) return clientMusicAudio
  const source = await resolveClientMusicSource()
  if (!source) return null
  const audio = new Audio(source)
  audio.preload = 'auto'
  audio.loop = true
  audio.volume = 0
  clientMusicAudio = audio
  return audio
}

async function startClientMusic() {
  const audio = await ensureClientMusicPlayer()
  if (!audio) return
  try {
    const playResult = audio.play()
    if (playResult && typeof playResult.then === 'function') await playResult
  } catch {
    return
  }
  await fadeAudioTo(audio, clientMusicVolume, 520)
}

async function stopClientMusic(reset = true) {
  const audio = clientMusicAudio
  if (!audio) return
  await fadeAudioTo(audio, 0, 360)
  try {
    audio.pause()
    if (reset) audio.currentTime = 0
  } catch {}
}

async function setClientMusicEnabled(enabled) {
  const next = Boolean(enabled)
  clientMusicEnabled = next
  writeBool(CLIENT_MUSIC_ENABLED_KEY, next)
  syncAudioControlsUI()
  if (next) await startClientMusic()
  else await stopClientMusic(true)
}

async function setClientStartSoundEnabled(enabled) {
  clientStartSoundEnabled = Boolean(enabled)
  writeBool(CLIENT_START_SOUND_ENABLED_KEY, clientStartSoundEnabled)
  syncAudioControlsUI()
}

async function setClientMusicVolume(nextVolume) {
  clientMusicVolume = clampNumber(nextVolume, 0, 1, clientMusicVolume)
  writeNumber(CLIENT_MUSIC_VOLUME_KEY, clientMusicVolume)
  if (clientMusicAudio && !clientMusicAudio.paused && clientMusicEnabled) {
    clientMusicAudio.volume = clientMusicVolume
  }
  syncAudioControlsUI()
}

async function setClientMusicSource(nextSource) {
  const value = CLIENT_MUSIC_SOURCE_OPTIONS.has(String(nextSource || '')) ? String(nextSource) : 'music-client'
  if (value === clientMusicSource) return
  const wasPlaying = clientMusicEnabled && clientMusicAudio && !clientMusicAudio.paused
  await stopClientMusic(false)
  clientMusicSource = value
  writeString(CLIENT_MUSIC_SOURCE_KEY, clientMusicSource)
  clientMusicAudio = null
  if (wasPlaying && clientMusicEnabled) {
    await startClientMusic()
  }
  syncAudioControlsUI()
}

function readInstalled() {
  try {
    return JSON.parse(localStorage.getItem(INSTALL_KEY) || '{}')
  } catch {
    return {}
  }
}

function writeInstalled(value) {
  localStorage.setItem(INSTALL_KEY, JSON.stringify(value || {}))
}

function isInstalled(productId) {
  const installed = readInstalled()
  return Boolean(installed[productId])
}

function setInstalled(productId) {
  const installed = readInstalled()
  installed[productId] = {
    installedAt: new Date().toISOString(),
    version: '1.0.0'
  }
  writeInstalled(installed)
}

function updatePrimaryButton() {
  const product = products[selectedProduct]
  if (!primaryAction || !product) return
  primaryAction.classList.remove('is-installing', 'is-install')
  if (product.status === 'soon') {
    primaryAction.innerHTML = '<span>Coming Soon</span>'
    primaryAction.disabled = true
    return
  }
  const installed = isInstalled(selectedProduct)
  primaryAction.disabled = false
  primaryAction.classList.toggle('is-install', !installed)
  primaryAction.innerHTML = `<span>${installed ? 'Start' : 'Install'}</span>`
  if (metaretryTabState) {
    metaretryTabState.textContent = isInstalled('metaretry') ? 'READY' : 'INSTALL'
  }
}

function selectProduct(productId) {
  if (!products[productId]) return
  if (selectedProduct === productId) return
  selectedProduct = productId
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.product === productId))
  const product = products[productId]
  if (titleEl) titleEl.textContent = product.title
  if (descEl) descEl.textContent = product.desc
  if (root) {
    root.classList.remove('is-switching')
    void root.offsetWidth
    root.classList.add('is-switching')
  }
  updatePrimaryButton()
}

async function installSelectedProduct() {
  if (!primaryAction) return
  primaryAction.disabled = true
  primaryAction.classList.add('is-installing')
  primaryAction.innerHTML = '<span>Installing 0%</span>'
  const steps = [18, 34, 52, 73, 91, 100]
  for (const step of steps) {
    await new Promise((resolve) => setTimeout(resolve, 180))
    primaryAction.innerHTML = `<span>Installing ${step}%</span>`
  }
  setInstalled(selectedProduct)
  primaryAction.classList.remove('is-installing')
  primaryAction.disabled = false
  updatePrimaryButton()
}

function startSelectedProduct() {
  if (window.metaretry && typeof window.metaretry.navigate === 'function') {
    if (root) {
      root.style.opacity = '0'
      root.style.transform = 'translateY(8px)'
      root.style.transition = 'opacity 0.28s ease, transform 0.28s ease'
    }
    setTimeout(() => window.metaretry.navigate('loading'), 280)
  }
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    if (tab.disabled || tab.classList.contains('is-soon')) return
    selectProduct(tab.dataset.product)
  })
})

document.querySelectorAll('.release-card').forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
    card.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
  })
})

primaryAction?.addEventListener('click', async () => {
  const product = products[selectedProduct]
  if (!product || product.status === 'soon') return
  if (!isInstalled(selectedProduct)) {
    await installSelectedProduct()
    return
  }
  playClientClickSound()
  startSelectedProduct()
})

primaryAction?.addEventListener('mouseenter', () => {
  playClientHoverSound()
})

detailsAction?.addEventListener('click', () => {
  const target = document.querySelector('.info-grid')
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
})

detailsAction?.addEventListener('mouseenter', () => {
  playClientHoverSound()
})

minBtn?.addEventListener('click', () => {
  if (window.metaretry && typeof window.metaretry.minimize === 'function') window.metaretry.minimize()
})

closeBtn?.addEventListener('click', () => {
  if (window.metaretry && typeof window.metaretry.close === 'function') window.metaretry.close()
})

musicToggleBtn?.addEventListener('click', async () => {
  await setClientMusicEnabled(!clientMusicEnabled)
})

audioSettingsBtn?.addEventListener('click', (event) => {
  event.stopPropagation()
  toggleAudioPanel()
})

audioPanel?.addEventListener('click', (event) => {
  event.stopPropagation()
})

document.addEventListener('click', () => {
  if (audioSourceMenuOpen) setAudioSourceMenuOpen(false)
  if (audioPanelOpen) setAudioPanelOpen(false)
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (audioSourceMenuOpen) {
    setAudioSourceMenuOpen(false)
    return
  }
  if (audioPanelOpen) setAudioPanelOpen(false)
})

startSoundToggleBtn?.addEventListener('click', async () => {
  await setClientStartSoundEnabled(!clientStartSoundEnabled)
})

musicMainToggleBtn?.addEventListener('click', async () => {
  await setClientMusicEnabled(!clientMusicEnabled)
})

musicVolDownBtn?.addEventListener('click', async () => {
  await setClientMusicVolume(clientMusicVolume - 0.1)
})

musicVolUpBtn?.addEventListener('click', async () => {
  await setClientMusicVolume(clientMusicVolume + 0.1)
})

audioSourceBtn?.addEventListener('click', (event) => {
  event.stopPropagation()
  setAudioSourceMenuOpen(!audioSourceMenuOpen)
})

audioSourceMenu?.addEventListener('click', (event) => {
  event.stopPropagation()
})

for (const option of audioSourceOptions) {
  option.addEventListener('click', async () => {
    const value = String(option.dataset.value || '').trim()
    if (!value) return
    await setClientMusicSource(value)
    setAudioSourceMenuOpen(false)
  })
}

audioSourceBtn?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    setAudioSourceMenuOpen(!audioSourceMenuOpen)
  }
})

async function initClientAudioFlow() {
  clientMusicEnabled = readBool(CLIENT_MUSIC_ENABLED_KEY, true)
  clientStartSoundEnabled = readBool(CLIENT_START_SOUND_ENABLED_KEY, true)
  clientMusicVolume = clampNumber(readNumber(CLIENT_MUSIC_VOLUME_KEY, 1), 0, 1, 1)
  clientMusicSource = readString(CLIENT_MUSIC_SOURCE_KEY, 'music-client')
  if (!CLIENT_MUSIC_SOURCE_OPTIONS.has(clientMusicSource)) {
    clientMusicSource = 'music-client'
  }

  syncAudioControlsUI()

  const openedFromSplash = consumeSplashSignal()
  if (openedFromSplash) {
    await playStartupSoundAfterSplash(true)
    if (clientMusicEnabled) await startClientMusic()
    return
  }

  if (clientMusicEnabled) {
    setTimeout(() => {
      setClientMusicEnabled(true)
    }, 120)
  }
}

if (!localStorage.getItem(INSTALL_KEY)) {
  writeInstalled({})
}

selectedProduct = ''
selectProduct('metaretry')
if (stageScroll) stageScroll.scrollTop = 0
setTimeout(() => {
  initClientAudioFlow()
}, 40)
