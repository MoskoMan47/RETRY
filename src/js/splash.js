const canvas = document.getElementById('particleCanvas')
const ctx = canvas ? canvas.getContext('2d') : null
const loadingText = document.getElementById('loadingText')
const root = document.getElementById('splashRoot')

const SPLASH_DURATION_MS = 8000
const MESSAGE_INTERVAL_MS = 600
const messages = [
  'Initializing secure core',
  'Loading privacy engine',
  'Mounting file modules',
  'Scanning metadata layers',
  'Verifying integrity',
  'Ready to protect'
]

let width = 0
let height = 0
let particles = []
let rafId = 0
function readSplashSettings() {
  const defaults = {
    notifSound: true,
    notifVolume: 70,
    selectedSound: 'pulse'
  }
  try {
    const uuid = localStorage.getItem('metaretry_uuid')
    const scopedKey = uuid ? `metaretry_settings::${uuid}` : ''
    const scoped = scopedKey ? JSON.parse(localStorage.getItem(scopedKey) || '{}') : {}
    const legacy = JSON.parse(localStorage.getItem('metaretry_settings') || '{}')
    return { ...defaults, ...legacy, ...scoped }
  } catch {
    return defaults
  }
}

function resizeCanvas() {
  if (!canvas || !ctx) return
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
  width = window.innerWidth
  height = window.innerHeight
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  buildParticles()
}

function buildParticles() {
  particles = Array.from({ length: 90 }, (_, index) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.55 + Math.random() * 1.65,
    vx: -0.08 + Math.random() * 0.16,
    vy: -0.04 + Math.random() * 0.12,
    phase: Math.random() * Math.PI * 2,
    speed: 0.012 + Math.random() * 0.026,
    color: index % 3 === 0 ? '80,200,255' : '167,139,250'
  }))
}

function drawParticles() {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
  for (const p of particles) {
    p.x += p.vx
    p.y += p.vy
    p.phase += p.speed
    if (p.x < -8) p.x = width + 8
    if (p.x > width + 8) p.x = -8
    if (p.y < -8) p.y = height + 8
    if (p.y > height + 8) p.y = -8
    const alpha = 0.18 + Math.abs(Math.sin(p.phase)) * 0.68
    ctx.beginPath()
    ctx.fillStyle = `rgba(${p.color},${alpha})`
    ctx.shadowColor = `rgba(${p.color},0.7)`
    ctx.shadowBlur = 8
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.shadowBlur = 0
  rafId = requestAnimationFrame(drawParticles)
}

function cycleMessages() {
  let index = 0
  setInterval(() => {
    index = (index + 1) % messages.length
    if (!loadingText) return
    loadingText.classList.add('is-changing')
    setTimeout(() => {
      loadingText.textContent = messages[index]
      loadingText.classList.remove('is-changing')
    }, 150)
  }, MESSAGE_INTERVAL_MS)
}

function leaveSplash() {
  if (root) root.classList.add('leaving')
  setTimeout(() => {
    cancelAnimationFrame(rafId)
    try {
      const settings = readSplashSettings()
      sessionStorage.setItem('metaretry_client_open_sound', JSON.stringify({
        when: Date.now(),
        notifSound: settings.notifSound !== false,
        notifVolume: Number(settings.notifVolume || 70),
        selectedSound: String(settings.selectedSound || 'pulse').toLowerCase()
      }))
    } catch {}
    if (window.metaretry && typeof window.metaretry.navigate === 'function') {
      setTimeout(() => window.metaretry.navigate('client'), 120)
    }
  }, 430)
}

window.addEventListener('resize', resizeCanvas)
resizeCanvas()
drawParticles()
cycleMessages()
setTimeout(leaveSplash, SPLASH_DURATION_MS)
