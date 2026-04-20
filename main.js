const { app, BrowserWindow, ipcMain, shell, dialog, Tray, Menu } = require('electron')
const path = require('path')
const fs = require('fs')
const os = require('os')
const crypto = require('crypto')
const { pathToFileURL } = require('url')
const dns = require('dns').promises
const { spawn, execFile } = require('child_process')
const { autoUpdater } = require('electron-updater')

let mainWindow
let appTray = null
let isQuitRequested = false
let autoUpdateReady = false
let autoUpdateState = {
  enabled: false,
  channel: '',
  provider: '',
  currentVersion: app.getVersion(),
  checking: false,
  available: false,
  downloaded: false,
  downloadProgress: 0,
  lastError: '',
  message: ''
}
const FFMPEG_TIMEOUT_MS = 15 * 60 * 1000
let activeProcessHandle = null
let convertCapabilitiesCache = null
const WINDOW_SIZE = {
  splash: { width: 600, height: 580 },
  client: { width: 1220, height: 770 },
  app: { width: 1280, height: 800 }
}
const IMAGE_FORMAT_ENCODERS = {
  jpg: ['mjpeg'],
  png: ['png'],
  psd: ['psd'],
  tiff: ['tiff'],
  webp: ['libwebp', 'webp'],
  bmp: ['bmp'],
  gif: ['gif'],
  heic: ['libx265', 'hevc_nvenc', 'hevc_qsv', 'hevc_amf'],
  heif: ['libx265', 'hevc_nvenc', 'hevc_qsv', 'hevc_amf'],
  jp2: ['jpeg2000', 'libopenjpeg'],
  hdr: ['hdr'],
  dds: ['dds'],
  exr: ['exr'],
  fts: ['fits'],
  jfif: ['mjpeg'],
  jpe: ['mjpeg'],
  jps: ['mjpeg'],
  mng: ['png'],
  pam: ['pam'],
  pbm: ['pbm'],
  pcd: [],
  pcx: ['pcx'],
  pes: [],
  pfm: ['pfm'],
  pgm: ['pgm'],
  picon: [],
  pict: [],
  pnm: ['ppm', 'pgm', 'pbm'],
  ppm: ['ppm'],
  sgi: ['sgi'],
  tga: ['targa'],
  wbmp: [],
  xbm: ['xbm'],
  xpm: ['xpm'],
  xwd: ['xwd']
}

const VIDEO_EXTS = new Set([
  '.mp4', '.mkv', '.mov', '.avi', '.webm', '.flv', '.wmv', '.m4v', '.ts', '.mts', '.m2ts', '.3gp', '.mpg', '.mpeg'
])
const AUDIO_EXTS = new Set([
  '.mp3', '.wav', '.aac', '.m4a', '.flac', '.ogg', '.opus', '.wma'
])
const IMAGE_EXTS = new Set([
  '.jpg', '.jpeg', '.jpe', '.jfif', '.png', '.webp', '.bmp', '.tif', '.tiff', '.gif', '.heic', '.heif', '.jp2',
  '.hdr', '.dds', '.exr', '.fts', '.jps', '.mng', '.pam', '.pbm', '.pcd', '.pcx', '.pes', '.pfm', '.pgm',
  '.picon', '.pict', '.pnm', '.ppm', '.psd', '.sgi', '.tga', '.wbmp', '.xbm', '.xpm', '.xwd'
])
const PDF_EXTS = new Set(['.pdf'])
const SUPPORTED_INPUT_EXTS = new Set([...VIDEO_EXTS, ...AUDIO_EXTS, ...IMAGE_EXTS, ...PDF_EXTS])

const ALLOWED_PRESETS = new Set(['ultrafast', 'superfast', 'veryfast', 'faster', 'fast', 'medium', 'slow', 'slower', 'veryslow'])
const ALLOWED_AUDIO_BITRATES = new Set(['96k', '128k', '160k', '192k', '256k', '320k'])
const ALLOWED_MP3_BITRATES = ALLOWED_AUDIO_BITRATES
const AUDIO_OUTPUT_FORMATS = new Set(['mp3', 'wav', 'm4a', 'm4r', 'flac', 'ogg', 'mp2', 'amr'])
const VIDEO_OUTPUT_FORMATS = new Set(['mp4', 'mov', 'mkv', 'webm', 'avi', 'm4v'])
const IMAGE_OUTPUT_FORMATS = new Set(['jpg', 'png', 'psd', 'tiff', 'webp', 'bmp', 'gif', 'heic', 'jp2', 'hdr', 'dds', 'exr', 'fts', 'heif', 'jfif', 'jpe', 'jps', 'mng', 'pam', 'pbm', 'pcd', 'pcx', 'pes', 'pfm', 'pgm', 'picon', 'pict', 'pnm', 'ppm', 'sgi', 'tga', 'wbmp', 'xbm', 'xpm', 'xwd'])
const CLEAN_PC_TARGETS = new Set(['temporary-files', 'cache-folders', 'ram-cache', 'browser-traces', 'system-logs', 'recycle-traces'])
const CLEAN_PC_MAX_TARGETS = 3
const TIKTOK_BATCH_LIMIT = 10
const CLEAN_PC_BUSY_APPS = [
  { exe: 'chrome.exe', label: 'Google Chrome' },
  { exe: 'msedge.exe', label: 'Microsoft Edge' },
  { exe: 'firefox.exe', label: 'Firefox' },
  { exe: 'discord.exe', label: 'Discord' },
  { exe: 'whatsapp.exe', label: 'WhatsApp' },
  { exe: 'adspower.exe', label: 'AdsPower' },
  { exe: 'adspower_global.exe', label: 'AdsPower' },
  { exe: 'capcut.exe', label: 'CapCut' },
  { exe: 'premiere.exe', label: 'Adobe Premiere' },
  { exe: 'photoshop.exe', label: 'Adobe Photoshop' },
  { exe: 'telegram.exe', label: 'Telegram' },
  { exe: 'slack.exe', label: 'Slack' }
]

function resolveToolPath(fileName) {
  const candidates = [
    path.join(__dirname, 'tools', fileName),
    path.join(process.cwd(), 'tools', fileName)
  ]
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate
  }
  return null
}

function resolveAnyToolPath(candidates = []) {
  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) return candidate
  }
  return null
}

function resolveAppIconPath() {
  return resolveAnyToolPath([
    path.join(__dirname, 'assets', 'app-icon.ico'),
    path.join(__dirname, 'assets', 'app-icon.png'),
    path.join(process.cwd(), 'assets', 'app-icon.ico'),
    path.join(process.cwd(), 'assets', 'app-icon.png')
  ])
}

function resolveClientOpenSoundPath() {
  return resolveAnyToolPath([
    path.join(__dirname, 'Client Sound', 'Start Client Sound.mp3'),
    path.join(process.cwd(), 'Client Sound', 'Start Client Sound.mp3'),
    path.join(__dirname, 'Client Sound', '4.mp3'),
    path.join(process.cwd(), 'Client Sound', '4.mp3'),
    path.join(__dirname, 'Client Sound', '4.mp4'),
    path.join(process.cwd(), 'Client Sound', '4.mp4'),
    path.join(__dirname, 'assets', 'sounds', '4.mp3'),
    path.join(process.cwd(), 'assets', 'sounds', '4.mp3')
  ])
}

function resolveClientBackgroundMusicPath(source = 'music-client') {
  const normalized = String(source || 'music-client').toLowerCase()
  if (normalized === 'music-client-2') {
    return resolveAnyToolPath([
      path.join(__dirname, 'Client Sound', 'Music Client 2.mp3'),
      path.join(process.cwd(), 'Client Sound', 'Music Client 2.mp3')
    ])
  }
  if (normalized === 'music-client-3') {
    return resolveAnyToolPath([
      path.join(__dirname, 'Client Sound', 'Music Client 3.mp3'),
      path.join(process.cwd(), 'Client Sound', 'Music Client 3.mp3')
    ])
  }
  if (normalized === 'music-client-4') {
    return resolveAnyToolPath([
      path.join(__dirname, 'Client Sound', 'Music Client 4.mp3'),
      path.join(process.cwd(), 'Client Sound', 'Music Client 4.mp3'),
      path.join(__dirname, 'Client Sound', 'Msuic Client 4.mp3'),
      path.join(process.cwd(), 'Client Sound', 'Msuic Client 4.mp3')
    ])
  }
  if (normalized === 'music-client-5') {
    return resolveAnyToolPath([
      path.join(__dirname, 'Client Sound', 'Music Client 5.mp3'),
      path.join(process.cwd(), 'Client Sound', 'Music Client 5.mp3')
    ])
  }
  return resolveAnyToolPath([
    path.join(__dirname, 'Client Sound', 'Music Client.mp3'),
    path.join(process.cwd(), 'Client Sound', 'Music Client.mp3')
  ])
}

function resolveClientClickSoundPath() {
  return resolveAnyToolPath([
    path.join(__dirname, 'Client Sound', 'Client Click Sound.mp3'),
    path.join(process.cwd(), 'Client Sound', 'Client Click Sound.mp3'),
    path.join(__dirname, 'Client Sound', 'Client Click Sound.wav'),
    path.join(process.cwd(), 'Client Sound', 'Client Click Sound.wav')
  ])
}

function resolveClientHoverSoundPath() {
  return resolveAnyToolPath([
    path.join(__dirname, 'Client Sound', 'Client Slide Mouse Sound.mp3'),
    path.join(process.cwd(), 'Client Sound', 'Client Slide Mouse Sound.mp3'),
    path.join(__dirname, 'Client Sound', 'Client Slide Mouse Sound.wav'),
    path.join(process.cwd(), 'Client Sound', 'Client Slide Mouse Sound.wav')
  ])
}

function resolveGhostscriptPath() {
  const fromTools = resolveAnyToolPath([
    path.join(__dirname, 'tools', 'gswin64c.exe'),
    path.join(__dirname, 'tools', 'gswin32c.exe'),
    path.join(process.cwd(), 'tools', 'gswin64c.exe'),
    path.join(process.cwd(), 'tools', 'gswin32c.exe')
  ])
  if (fromTools) return fromTools

  const commonRoots = [
    process.env['ProgramFiles'],
    process.env['ProgramFiles(x86)']
  ].filter(Boolean)

  for (const root of commonRoots) {
    const gsBase = path.join(root, 'gs')
    if (!fs.existsSync(gsBase)) continue
    const versions = fs.readdirSync(gsBase, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort()
      .reverse()
    for (const version of versions) {
      const exe = resolveAnyToolPath([
        path.join(gsBase, version, 'bin', 'gswin64c.exe'),
        path.join(gsBase, version, 'bin', 'gswin32c.exe')
      ])
      if (exe) return exe
    }
  }

  return null
}

function resolveExifToolPath() {
  return resolveAnyToolPath([
    path.join(__dirname, 'tools', 'exiftool.exe'),
    path.join(__dirname, 'tools', 'exiftool(-k).exe'),
    path.join(process.cwd(), 'tools', 'exiftool.exe'),
    path.join(process.cwd(), 'tools', 'exiftool(-k).exe')
  ])
}

function resolveYtDlpPath() {
  return resolveAnyToolPath([
    path.join(__dirname, 'tools', 'yt-dlp.exe'),
    path.join(process.cwd(), 'tools', 'yt-dlp.exe')
  ])
}

function resolveSevenZipPath() {
  return resolveAnyToolPath([
    path.join(__dirname, 'tools', '7z.exe'),
    path.join(__dirname, 'tools', '7-Zip', '7z.exe'),
    path.join(process.cwd(), 'tools', '7z.exe'),
    path.join(process.cwd(), 'tools', '7-Zip', '7z.exe')
  ])
}

function resolveFfmpegLocation() {
  const ffmpegPath = resolveToolPath('ffmpeg.exe')
  return ffmpegPath ? path.dirname(ffmpegPath) : ''
}

function getInputKind(filePath) {
  const ext = path.extname(filePath || '').toLowerCase()
  if (VIDEO_EXTS.has(ext)) return 'video'
  if (AUDIO_EXTS.has(ext)) return 'audio'
  if (IMAGE_EXTS.has(ext)) return 'image'
  if (PDF_EXTS.has(ext)) return 'pdf'
  return 'file'
}

function ensureUniquePath(filePath) {
  if (!fs.existsSync(filePath)) return filePath
  const parsed = path.parse(filePath)
  let index = 1
  while (true) {
    const candidate = path.join(parsed.dir, `${parsed.name}_${index}${parsed.ext}`)
    if (!fs.existsSync(candidate)) return candidate
    index += 1
  }
}

function sanitizeFolderName(name) {
  const value = String(name || '').trim()
  if (!value) return ''
  return value.replace(/[<>:"/\\|?*\x00-\x1F]/g, '_').slice(0, 120)
}

function runProcess(binPath, args, timeoutMs = FFMPEG_TIMEOUT_MS) {
  return new Promise((resolve) => {
    let stdout = ''
    let stderr = ''
    let done = false
    const child = spawn(binPath, args, { windowsHide: true })
    const handle = { child, cancelled: false, done: false }
    activeProcessHandle = handle
    const finish = (payload) => {
      if (done) return
      done = true
      handle.done = true
      clearTimeout(timer)
      if (activeProcessHandle === handle) activeProcessHandle = null
      resolve(payload)
    }
    const timer = setTimeout(() => {
      if (done) return
      handle.done = true
      try {
        child.kill('SIGKILL')
      } catch {}
      finish({ success: false, code: -1, stdout, stderr: `${stderr}\nProcess timed out.`.trim() })
    }, timeoutMs)

    child.stdout.on('data', (chunk) => { stdout += String(chunk || '') })
    child.stderr.on('data', (chunk) => { stderr += String(chunk || '') })
    child.on('error', (err) => {
      finish({ success: false, code: -1, stdout, stderr: err.message || String(err), canceled: handle.cancelled })
    })
    child.on('close', (code) => {
      finish({
        success: code === 0 && !handle.cancelled,
        code: Number(code || 0),
        stdout,
        stderr: handle.cancelled ? `${stderr}\nProcess cancelled by user.`.trim() : stderr,
        canceled: handle.cancelled
      })
    })
  })
}

function runToolProbe(binPath, args, timeoutMs = 10000) {
  return new Promise((resolve) => {
    let stdout = ''
    let stderr = ''
    let done = false
    const child = spawn(binPath, args, { windowsHide: true })
    const finish = (payload) => {
      if (done) return
      done = true
      clearTimeout(timer)
      resolve(payload)
    }
    const timer = setTimeout(() => {
      try {
        child.kill('SIGKILL')
      } catch {}
      finish({ success: false, stdout, stderr: `${stderr}\nProbe timed out.`.trim() })
    }, timeoutMs)

    child.stdout.on('data', (chunk) => { stdout += String(chunk || '') })
    child.stderr.on('data', (chunk) => { stderr += String(chunk || '') })
    child.on('error', (err) => finish({ success: false, stdout, stderr: err.message || String(err) }))
    child.on('close', (code) => finish({ success: code === 0, stdout, stderr }))
  })
}

function runExec(file, args = [], timeoutMs = 30000) {
  return new Promise((resolve) => {
    execFile(file, args, { windowsHide: true, timeout: timeoutMs, maxBuffer: 1024 * 1024 * 8 }, (error, stdout, stderr) => {
      resolve({
        ok: !error,
        code: error?.code || 0,
        error: error ? (error.message || String(error)) : '',
        stdout: String(stdout || ''),
        stderr: String(stderr || '')
      })
    })
  })
}

function isSafeCleanDir(dirPath) {
  if (!dirPath || typeof dirPath !== 'string') return false
  const resolved = path.resolve(dirPath)
  const roots = [
    process.env.TEMP,
    process.env.TMP,
    os.tmpdir(),
    path.join(process.env.LOCALAPPDATA || '', 'Temp'),
    path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Windows', 'INetCache'),
    path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Windows', 'Explorer'),
    path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'User Data'),
    path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Edge', 'User Data'),
    path.join(process.env.LOCALAPPDATA || '', 'CrashDumps'),
    path.join(process.env.PROGRAMDATA || '', 'Microsoft', 'Windows', 'WER'),
    path.join(process.env.WINDIR || 'C:\\Windows', 'Temp')
  ].filter(Boolean).map((item) => path.resolve(item).toLowerCase())
  const lower = resolved.toLowerCase()
  const firefoxProfiles = path.resolve(path.join(process.env.APPDATA || '', 'Mozilla', 'Firefox', 'Profiles')).toLowerCase()
  const isFirefoxCache = lower.startsWith(`${firefoxProfiles}${path.sep}`)
    && (lower.includes(`${path.sep}cache2`) || lower.includes(`${path.sep}startupcache`))
  return isFirefoxCache || roots.some((root) => root && (lower === root || lower.startsWith(`${root}${path.sep}`)))
}

function getDirSizeSafe(targetPath) {
  let total = 0
  try {
    const stat = fs.lstatSync(targetPath)
    if (stat.isFile() || stat.isSymbolicLink()) return stat.size
    if (!stat.isDirectory()) return 0
    for (const child of fs.readdirSync(targetPath)) {
      total += getDirSizeSafe(path.join(targetPath, child))
    }
  } catch {}
  return total
}

async function cleanChildrenOfDir(dirPath) {
  const result = { files: 0, bytes: 0, issues: 0, skipped: 0 }
  if (!dirPath || !fs.existsSync(dirPath) || !isSafeCleanDir(dirPath)) return result
  let children = []
  try {
    children = fs.readdirSync(dirPath)
  } catch {
    result.skipped += 1
    return result
  }
  for (const child of children) {
    const childPath = path.join(dirPath, child)
    try {
      const bytes = getDirSizeSafe(childPath)
      await fs.promises.rm(childPath, { recursive: true, force: true, maxRetries: 1, retryDelay: 80 })
      result.files += 1
      result.bytes += bytes
      result.issues += 1
    } catch {
      result.skipped += 1
    }
  }
  return result
}

function mergeCleanStats(total, next) {
  total.files += Number(next.files || 0)
  total.bytes += Number(next.bytes || 0)
  total.issues += Number(next.issues || 0)
  total.skipped += Number(next.skipped || 0)
  return total
}

function cleanPathCandidatesForTarget(target) {
  const local = process.env.LOCALAPPDATA || ''
  const appData = process.env.APPDATA || ''
  const windir = process.env.WINDIR || 'C:\\Windows'
  const programData = process.env.PROGRAMDATA || ''
  if (target === 'temporary-files') {
    return [process.env.TEMP, process.env.TMP, os.tmpdir(), path.join(local, 'Temp'), path.join(windir, 'Temp')]
  }
  if (target === 'cache-folders') {
    const firefoxProfileRoot = path.join(appData, 'Mozilla', 'Firefox', 'Profiles')
    const firefoxCaches = []
    try {
      for (const entry of fs.readdirSync(firefoxProfileRoot, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue
        firefoxCaches.push(path.join(firefoxProfileRoot, entry.name, 'cache2'))
        firefoxCaches.push(path.join(firefoxProfileRoot, entry.name, 'startupCache'))
      }
    } catch {}
    return [
      path.join(local, 'Microsoft', 'Windows', 'Explorer'),
      path.join(local, 'Microsoft', 'Windows', 'INetCache'),
      path.join(local, 'Google', 'Chrome', 'User Data', 'Default', 'Cache'),
      path.join(local, 'Microsoft', 'Edge', 'User Data', 'Default', 'Cache'),
      ...firefoxCaches
    ]
  }
  if (target === 'browser-traces') {
    return [
      path.join(local, 'Google', 'Chrome', 'User Data', 'Default', 'Code Cache'),
      path.join(local, 'Google', 'Chrome', 'User Data', 'Default', 'GPUCache'),
      path.join(local, 'Microsoft', 'Edge', 'User Data', 'Default', 'Code Cache'),
      path.join(local, 'Microsoft', 'Edge', 'User Data', 'Default', 'GPUCache')
    ]
  }
  if (target === 'system-logs') {
    return [
      path.join(local, 'CrashDumps'),
      path.join(programData, 'Microsoft', 'Windows', 'WER', 'ReportArchive'),
      path.join(programData, 'Microsoft', 'Windows', 'WER', 'ReportQueue')
    ]
  }
  return []
}

async function cleanPcTarget(target) {
  const stats = { files: 0, bytes: 0, issues: 0, skipped: 0, notes: [] }
  if (target === 'ram-cache') {
    const before = Math.max(0, Math.round((os.totalmem() - os.freemem()) / 1024 / 1024))
    if (global.gc) {
      try { global.gc() } catch {}
    }
    stats.issues += 1
    stats.notes.push(`Memory inspected. Active usage before scan: ${before} MB.`)
    return stats
  }
  if (target === 'recycle-traces') {
    const ps = await runExec('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', 'Clear-RecycleBin -Force -ErrorAction SilentlyContinue'], 30000)
    stats.issues += ps.ok ? 1 : 0
    stats.skipped += ps.ok ? 0 : 1
    stats.notes.push(ps.ok ? 'Recycle Bin cleanup command completed.' : 'Recycle Bin cleanup skipped or denied.')
    return stats
  }
  for (const dirPath of cleanPathCandidatesForTarget(target)) {
    mergeCleanStats(stats, await cleanChildrenOfDir(dirPath))
  }
  return stats
}

async function getCleanPcBusyApps() {
  const tasklist = await runExec('tasklist.exe', ['/FO', 'CSV', '/NH'], 15000)
  if (!tasklist.ok) return { ok: false, apps: [], error: tasklist.stderr || tasklist.error || 'Unable to read running processes.' }
  const rows = tasklist.stdout.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  const running = new Set(rows.map((line) => {
    const match = line.match(/^"([^"]+)"/)
    return (match ? match[1] : line.split(',')[0] || '').toLowerCase()
  }))
  const apps = CLEAN_PC_BUSY_APPS.filter((appInfo) => running.has(appInfo.exe.toLowerCase()))
  return { ok: true, apps }
}

async function closeCleanPcBusyApps() {
  const busy = await getCleanPcBusyApps()
  if (!busy.ok) return busy
  const closed = []
  const failed = []
  for (const appInfo of busy.apps) {
    const res = await runExec('taskkill.exe', ['/IM', appInfo.exe, '/T', '/F'], 15000)
    if (res.ok) closed.push(appInfo)
    else failed.push({ ...appInfo, error: res.stderr || res.error })
  }
  return { ok: true, closed, failed }
}

async function runCleanPcTask(payload = {}) {
  const targets = Array.isArray(payload.targets) ? payload.targets.map((item) => String(item || '')) : []
  const uniqueTargets = [...new Set(targets)].filter((target) => CLEAN_PC_TARGETS.has(target))
  if (uniqueTargets.length === 0) return { ok: false, error: 'No cleanup targets selected.' }
  if (uniqueTargets.length > CLEAN_PC_MAX_TARGETS) return { ok: false, error: `Select up to ${CLEAN_PC_MAX_TARGETS} cleanup targets only.` }

  const total = { files: 0, bytes: 0, issues: 0, skipped: 0, notes: [], targets: [] }
  for (const target of uniqueTargets) {
    const targetStats = await cleanPcTarget(target)
    total.targets.push({ id: target, ...targetStats })
    total.files += targetStats.files
    total.bytes += targetStats.bytes
    total.issues += targetStats.issues
    total.skipped += targetStats.skipped
    total.notes.push(...targetStats.notes)
  }
  return {
    ok: true,
    files: total.files,
    bytes: total.bytes,
    mb: Number((total.bytes / 1024 / 1024).toFixed(1)),
    issues: total.issues,
    skipped: total.skipped,
    targets: total.targets,
    notes: total.notes
  }
}

async function hasInternetConnection() {
  try {
    await Promise.race([
      dns.lookup('www.tiktok.com'),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Internet probe timed out.')), 5000))
    ])
    return true
  } catch {
    try {
      await Promise.race([
        dns.lookup('github.com'),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Internet probe timed out.')), 5000))
      ])
      return true
    } catch {
      return false
    }
  }
}

async function getDownloadStatus() {
  const ytDlpPath = resolveYtDlpPath()
  const online = await hasInternetConnection()
  return {
    ok: Boolean(ytDlpPath) && online,
    online,
    toolReady: Boolean(ytDlpPath),
    toolPath: ytDlpPath || '',
    error: !online
      ? 'Internet connection is required for Download.'
      : (!ytDlpPath ? 'yt-dlp.exe is missing in tools folder.' : '')
  }
}

function sanitizeDownloadFormat(value) {
  const format = String(value || 'mp4').toLowerCase()
  return ['mp4', 'm4a', 'mp3'].includes(format) ? format : 'mp4'
}

function sanitizeDownloadQuality(value) {
  const quality = String(value || 'best').toLowerCase()
  if (['best', '1080', '720', 'audio'].includes(quality)) return quality
  const exactHeight = quality.match(/^h(\d{3,4})$/)
  if (exactHeight) {
    const height = Math.max(144, Math.min(4320, Number(exactHeight[1])))
    return `h${height}`
  }
  return 'best'
}

function sanitizeDownloadFilenameMode(value) {
  const mode = String(value || 'title').toLowerCase()
  return ['title', 'id', 'date'].includes(mode) ? mode : 'title'
}

function sanitizeDownloadVideoCodec(value) {
  const codec = String(value || 'auto').toLowerCase()
  return ['auto', 'h264', 'vp9', 'av1'].includes(codec) ? codec : 'auto'
}

function sanitizeYouTubePlaylistMode(value) {
  const mode = String(value || 'single').toLowerCase()
  return ['single', 'playlist'].includes(mode) ? mode : 'single'
}

function sanitizeYouTubePlaylistLimit(value) {
  const parsed = Number.parseInt(String(value || '0'), 10)
  if (!Number.isFinite(parsed)) return 0
  return Math.max(0, Math.min(999, parsed))
}

function getDownloadOutputTemplate(mode) {
  if (mode === 'id') return '%(id)s.%(ext)s'
  if (mode === 'date') return '%(upload_date>%Y-%m-%d)s - %(title).160B [%(id)s].%(ext)s'
  return '%(title).180B [%(id)s].%(ext)s'
}

function getTikTokNoWatermarkFormatSelector(quality) {
  const normalized = sanitizeDownloadQuality(quality)
  const exactHeightMatch = normalized.match(/^h(\d{3,4})$/)
  if (exactHeightMatch) {
    const height = Number(exactHeightMatch[1])
    const exact = `[height=${height}]`
    const clean = '[format_note!*=watermarked][format_id!*=download]'
    return `bv*${clean}${exact}+ba/b${clean}${exact}/best${clean}${exact}/bv*${exact}+ba/b${exact}/best${exact}`
  }
  const clean = '[format_note!*=watermarked][format_id!*=download]'
  if (normalized === '1080') {
    return `bv*${clean}[height<=1080]+ba/b${clean}[height<=1080]/best${clean}[height<=1080]/best${clean}/bv*[height<=1080]+ba/b[height<=1080]/best`
  }
  if (normalized === '720') {
    return `bv*${clean}[height<=720]+ba/b${clean}[height<=720]/best${clean}[height<=720]/best${clean}/bv*[height<=720]+ba/b[height<=720]/best`
  }
  return `bv*${clean}+ba/b${clean}/best${clean}/bv*+ba/best`
}

function getInstagramFormatSelector(quality) {
  const normalized = sanitizeDownloadQuality(quality)
  const exactHeightMatch = normalized.match(/^h(\d{3,4})$/)
  if (exactHeightMatch) {
    const height = Number(exactHeightMatch[1])
    return `bestvideo[height=${height}]+bestaudio/best[height=${height}]/bestvideo[height=${height}]/best[height=${height}]`
  }
  if (normalized === '1080') return 'bestvideo[height<=1080]+bestaudio/best[height<=1080]/best'
  if (normalized === '720') return 'bestvideo[height<=720]+bestaudio/best[height<=720]/best'
  return 'bestvideo+bestaudio/best'
}

function getFacebookFormatSelector(quality) {
  const normalized = sanitizeDownloadQuality(quality)
  const exactHeightMatch = normalized.match(/^h(\d{3,4})$/)
  if (exactHeightMatch) {
    const height = Number(exactHeightMatch[1])
    return `bestvideo[height=${height}]+bestaudio/best[height=${height}]/bestvideo[height=${height}]/best[height=${height}]`
  }
  if (normalized === '1080') return 'bestvideo[height<=1080]+bestaudio/best[height<=1080]/best'
  if (normalized === '720') return 'bestvideo[height<=720]+bestaudio/best[height<=720]/best'
  return 'bestvideo+bestaudio/best'
}

function getYouTubeFormatSelector(quality) {
  const normalized = sanitizeDownloadQuality(quality)
  const exactHeightMatch = normalized.match(/^h(\d{3,4})$/)
  if (exactHeightMatch) {
    const height = Number(exactHeightMatch[1])
    return `bestvideo[height=${height}]+bestaudio/best[height=${height}]/bestvideo[height=${height}]/best[height=${height}]`
  }
  if (normalized === '1080') return 'bestvideo[height<=1080]+bestaudio/best[height<=1080]/best'
  if (normalized === '720') return 'bestvideo[height<=720]+bestaudio/best[height<=720]/best'
  return 'bestvideo+bestaudio/best'
}

function getPinterestFormatSelector(quality) {
  const normalized = sanitizeDownloadQuality(quality)
  const exactHeightMatch = normalized.match(/^h(\d{3,4})$/)
  if (exactHeightMatch) {
    const height = Number(exactHeightMatch[1])
    return `bestvideo[height=${height}]+bestaudio/best[height=${height}]/bestvideo[height=${height}]/best[height=${height}]`
  }
  if (normalized === '1080') return 'bestvideo[height<=1080]+bestaudio/best[height<=1080]/best'
  if (normalized === '720') return 'bestvideo[height<=720]+bestaudio/best[height<=720]/best'
  return 'bestvideo+bestaudio/best'
}

function getVideoCodecFilter(codec = 'auto') {
  const normalized = sanitizeDownloadVideoCodec(codec)
  if (normalized === 'h264') return "[vcodec~='^(avc1|h264)']"
  if (normalized === 'vp9') return "[vcodec*=vp9]"
  if (normalized === 'av1') return "[vcodec~='(av01|av1)']"
  return ''
}

function applyCodecPreferenceToFormatSelector(selector = '', codec = 'auto') {
  const filter = getVideoCodecFilter(codec)
  if (!filter) return selector
  const text = String(selector || '')
  return text
    .replace(/bestvideo\*/g, `bestvideo*${filter}`)
    .replace(/bestvideo/g, `bestvideo${filter}`)
    .replace(/bv\*/g, `bv*${filter}`)
}

function sanitizeDownloadPlatform(value) {
  const platform = String(value || 'tiktok').toLowerCase()
  return ['tiktok', 'instagram', 'facebook', 'youtube', 'pinterest'].includes(platform) ? platform : 'tiktok'
}

function sanitizeFacebookContentType(value) {
  const contentType = String(value || 'auto').toLowerCase()
  return ['auto', 'reels', 'videos', 'posts', 'images'].includes(contentType) ? contentType : 'auto'
}

function sanitizeFacebookPostMedia(value) {
  const mode = String(value || 'first').toLowerCase()
  return ['first', 'all'].includes(mode) ? mode : 'first'
}

function sanitizeBrowserCookies(value) {
  const browser = String(value || 'none').toLowerCase()
  return ['none', 'chrome', 'edge', 'firefox'].includes(browser) ? browser : 'none'
}

function normalizeDownloadSettingsForPlatform(settings = {}, platform = 'tiktok') {
  const safePlatform = sanitizeDownloadPlatform(platform)
  const next = {
    quality: sanitizeDownloadQuality(settings.quality),
    format: sanitizeDownloadFormat(settings.format),
    videoCodec: sanitizeDownloadVideoCodec(settings.videoCodec),
    filename: sanitizeDownloadFilenameMode(settings.filename),
    saveMetadata: settings.saveMetadata !== false,
    batchUrls: Boolean(settings.batchUrls),
    fbContentType: sanitizeFacebookContentType(settings.fbContentType),
    fbPostMedia: sanitizeFacebookPostMedia(settings.fbPostMedia),
    fbCookiesBrowser: sanitizeBrowserCookies(settings.fbCookiesBrowser),
    fbWriteThumbnail: Boolean(settings.fbWriteThumbnail),
    fbWriteDescription: Boolean(settings.fbWriteDescription),
    ytPlaylistMode: sanitizeYouTubePlaylistMode(settings.ytPlaylistMode),
    ytPlaylistLimit: sanitizeYouTubePlaylistLimit(settings.ytPlaylistLimit)
  }

  // Keep downloader behavior deterministic for audio mode.
  if (next.quality === 'audio' || next.format === 'mp3') {
    next.quality = 'audio'
    next.format = 'mp3'
    next.videoCodec = 'auto'
  }

  if (safePlatform === 'facebook') {
    if (next.fbContentType === 'images') {
      // Image-post mode: video/audio settings are not applicable.
      next.quality = 'best'
      next.format = 'mp4'
      next.videoCodec = 'auto'
      next.fbWriteThumbnail = false
      next.fbWriteDescription = false
    } else if (next.fbContentType === 'reels' || next.fbContentType === 'videos') {
      // Single-video links do not need post media scope.
      next.fbPostMedia = 'first'
    }
  }

  return next
}

function getPlatformLabel(platform = 'tiktok') {
  if (platform === 'instagram') return 'Instagram'
  if (platform === 'facebook') return 'Facebook'
  if (platform === 'youtube') return 'YouTube'
  if (platform === 'pinterest') return 'Pinterest'
  return 'TikTok'
}

function shouldKeepDownloadedFile(filePath, platform = 'tiktok', settings = {}) {
  if (platform !== 'facebook') return true
  const fbContentType = sanitizeFacebookContentType(settings.fbContentType)
  if (fbContentType === 'auto' || fbContentType === 'posts') return true
  const ext = path.extname(String(filePath || '')).toLowerCase()
  if (fbContentType === 'images') return IMAGE_EXTS.has(ext)
  if (fbContentType === 'reels' || fbContentType === 'videos') return VIDEO_EXTS.has(ext)
  return true
}

function applyDownloadedFileFilter(files = [], platform = 'tiktok', settings = {}) {
  const keep = []
  for (const filePath of files) {
    if (shouldKeepDownloadedFile(filePath, platform, settings)) keep.push(filePath)
    else {
      try { fs.rmSync(filePath, { force: true }) } catch {}
    }
  }
  if (platform === 'facebook' && sanitizeFacebookPostMedia(settings.fbPostMedia) === 'first' && keep.length > 1) {
    keep.sort((a, b) => {
      try {
        return fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs
      } catch {
        return 0
      }
    })
    const [first, ...rest] = keep
    for (const filePath of rest) {
      try { fs.rmSync(filePath, { force: true }) } catch {}
    }
    return first ? [first] : []
  }
  return keep
}

function getRelaxedFormatSelector(quality) {
  const normalized = sanitizeDownloadQuality(quality)
  const exactHeightMatch = normalized.match(/^h(\d{3,4})$/)
  if (exactHeightMatch) {
    const height = Number(exactHeightMatch[1])
    return `bestvideo[height=${height}]+bestaudio/best[height=${height}]/bestvideo[height=${height}]/best[height=${height}]`
  }
  if (normalized === '1080') return 'best[height<=1080]/best'
  if (normalized === '720') return 'best[height<=720]/best'
  return 'best'
}

function buildDownloadArgs({ platform = 'tiktok', url, outputDir, settings = {}, attempt = {} }) {
  const safePlatform = sanitizeDownloadPlatform(platform)
  const normalizedSettings = normalizeDownloadSettingsForPlatform(settings, safePlatform)
  const format = normalizedSettings.format
  const quality = normalizedSettings.quality
  const codec = normalizedSettings.videoCodec
  const filename = normalizedSettings.filename
  const fbContentType = normalizedSettings.fbContentType
  const fbPostMedia = normalizedSettings.fbPostMedia
  const ytPlaylistMode = normalizedSettings.ytPlaylistMode
  const ytPlaylistLimit = normalizedSettings.ytPlaylistLimit
  const relaxedFormat = attempt.relaxedFormat === true
  const attemptCookieBrowser = sanitizeBrowserCookies(attempt.cookieBrowser || normalizedSettings.fbCookiesBrowser)
  const allowPlaylist = (safePlatform === 'facebook' && fbPostMedia === 'all')
    || (safePlatform === 'youtube' && ytPlaylistMode === 'playlist')
  const args = [
    '--newline',
    '--restrict-filenames',
    '--windows-filenames',
    '--trim-filenames', '180',
    '--extractor-retries', String(attempt.extractorRetries || 3),
    '--retry-sleep', 'http:2:8',
    '--retries', String(attempt.retries || 5),
    '--fragment-retries', String(attempt.fragmentRetries || 8),
    '--socket-timeout', String(attempt.socketTimeout || 20),
    '--paths', outputDir,
    '-o', getDownloadOutputTemplate(filename)
  ]
  if (!allowPlaylist) args.push('--no-playlist')
  if (safePlatform === 'youtube' && allowPlaylist && ytPlaylistLimit > 0) {
    args.push('--playlist-items', `1-${ytPlaylistLimit}`)
  }

  const ffmpegLocation = resolveFfmpegLocation()
  if (ffmpegLocation) args.push('--ffmpeg-location', ffmpegLocation)
  if (safePlatform === 'facebook') {
    if (attemptCookieBrowser !== 'none') args.push('--cookies-from-browser', attemptCookieBrowser)
    if (normalizedSettings.fbWriteThumbnail) args.push('--write-thumbnail')
    if (normalizedSettings.fbWriteDescription) args.push('--write-description')
  } else if (safePlatform === 'instagram') {
    if (attemptCookieBrowser !== 'none') args.push('--cookies-from-browser', attemptCookieBrowser)
  }

  if (safePlatform === 'facebook' && fbContentType === 'images') {
    args.push('-f', relaxedFormat ? 'best' : 'best[ext=jpg]/best[ext=jpeg]/best[ext=png]/best')
    args.push('--check-formats')
  } else if (format === 'mp3' || format === 'm4a' || quality === 'audio') {
    args.push('-x', '--audio-format', format === 'mp4' ? 'mp3' : format, '--audio-quality', '0')
  } else {
    let selector = getTikTokNoWatermarkFormatSelector(quality)
    if (relaxedFormat) selector = getRelaxedFormatSelector(quality)
    else if (safePlatform === 'instagram') selector = getInstagramFormatSelector(quality)
    else if (safePlatform === 'facebook') selector = getFacebookFormatSelector(quality)
    else if (safePlatform === 'youtube') selector = getYouTubeFormatSelector(quality)
    else if (safePlatform === 'pinterest') selector = getPinterestFormatSelector(quality)
    const finalSelector = applyCodecPreferenceToFormatSelector(selector, codec)
    args.push('-f', finalSelector)
    args.push('--check-formats')
    args.push('--merge-output-format', 'mp4')
  }

  if (!normalizedSettings.saveMetadata) args.push('--no-write-info-json')
  args.push(url)
  return args
}

function listFilesFlat(dirPath) {
  try {
    return new Map(fs.readdirSync(dirPath, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => {
        const filePath = path.join(dirPath, entry.name)
        let mtimeMs = 0
        let size = 0
        try {
          const stat = fs.statSync(filePath)
          mtimeMs = stat.mtimeMs
          size = stat.size
        } catch {}
        return [filePath, { filePath, mtimeMs, size }]
      }))
  } catch {
    return new Map()
  }
}

function getCreatedDownloadFiles(beforeMap, outputDir) {
  const afterMap = listFilesFlat(outputDir)
  const created = []
  for (const [filePath, stat] of afterMap.entries()) {
    const before = beforeMap.get(filePath)
    if (!before || before.size !== stat.size || before.mtimeMs !== stat.mtimeMs) {
      created.push(stat)
    }
  }
  created.sort((a, b) => b.mtimeMs - a.mtimeMs)
  return created.map((item) => item.filePath)
}

function getDownloadStoreDir() {
  const dir = path.join(app.getPath('userData'), 'DownloadStore')
  ensureDir(dir)
  return dir
}

function getResizeStoreDir() {
  const dir = path.join(app.getPath('userData'), 'ResizeStore')
  ensureDir(dir)
  return dir
}

function copyFileToDownloadStore(filePath) {
  if (!filePath || !fs.existsSync(filePath)) return null
  const storeDir = getDownloadStoreDir()
  const parsed = path.parse(filePath)
  const safeBase = sanitizeFolderName(parsed.name) || 'download'
  const safeExt = parsed.ext || '.mp4'
  const candidate = ensureUniquePath(path.join(storeDir, `${Date.now()}_${safeBase}${safeExt}`))
  fs.copyFileSync(filePath, candidate)
  const stat = fs.statSync(candidate)
  return {
    filePath,
    storePath: candidate,
    name: path.basename(filePath),
    size: stat.size
  }
}

function restoreDownloadFromStore(storePath, outputDir, fileName = '') {
  const source = String(storePath || '')
  if (!source || !fs.existsSync(source)) return { ok: false, error: 'Stored video copy was not found.' }
  const finalOutputDir = outputDir && fs.existsSync(outputDir)
    ? outputDir
    : path.join(app.getPath('downloads'), 'Metaretry')
  ensureDir(finalOutputDir)
  const safeName = sanitizeFolderName(path.parse(fileName || path.basename(source)).name) || path.parse(source).name
  const ext = path.extname(fileName || source) || path.extname(source) || '.mp4'
  const target = ensureUniquePath(path.join(finalOutputDir, `${safeName}${ext}`))
  fs.copyFileSync(source, target)
  return { ok: true, path: target, outputDir: finalOutputDir }
}

function parseYtDlpProgress(line) {
  const text = String(line || '')
  const percentMatch = text.match(/(\d{1,3}(?:\.\d+)?)%/)
  const speedMatch = text.match(/at\s+([^\s]+\/s)/i)
  const etaMatch = text.match(/ETA\s+([^\s]+)/i)
  return {
    percent: percentMatch ? Math.max(0, Math.min(100, Number(percentMatch[1]))) : null,
    speed: speedMatch ? speedMatch[1] : '',
    eta: etaMatch ? etaMatch[1] : ''
  }
}

function buildDownloadAttemptPlan(platform = 'tiktok', settings = {}) {
  const safePlatform = sanitizeDownloadPlatform(platform)
  const plan = [
    { id: 'default', label: 'Default' }
  ]
  plan.push({
    id: 'relaxed-format',
    label: 'Safe format fallback',
    relaxedFormat: true,
    retries: 7,
    fragmentRetries: 12,
    socketTimeout: 30
  })

  const selectedCookie = sanitizeBrowserCookies(settings.fbCookiesBrowser)
  const autoCookies = safePlatform === 'facebook' || safePlatform === 'instagram'
    ? ['chrome', 'edge', 'firefox']
    : []
  const cookieList = selectedCookie === 'none'
    ? autoCookies
    : [selectedCookie, ...autoCookies.filter((browser) => browser !== selectedCookie)]

  for (const browser of cookieList) {
    plan.push({
      id: `cookies-${browser}`,
      label: `Cookie fallback (${browser})`,
      relaxedFormat: true,
      cookieBrowser: browser,
      retries: 8,
      fragmentRetries: 14,
      socketTimeout: 35
    })
  }

  return plan.slice(0, 5)
}

function isNonRetryableDownloadError(stderr = '', stdout = '') {
  const text = `${String(stderr || '')}\n${String(stdout || '')}`.toLowerCase()
  if (!text.trim()) return false
  return /unsupported url|not a valid url|invalid url|unknown url type|no such file or directory/.test(text)
}

function parseProbeJsonRecord(stdout = '') {
  const text = String(stdout || '').trim()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {}
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i]
    if (!line.startsWith('{') || !line.endsWith('}')) continue
    try {
      return JSON.parse(line)
    } catch {}
  }
  return null
}

function getProbeQualityOptions(record = {}) {
  const formats = Array.isArray(record.formats) ? record.formats : []
  const heights = Array.from(new Set(formats
    .filter((format) => String(format?.vcodec || '').toLowerCase() !== 'none')
    .map((format) => Number(format?.height || 0))
    .filter((height) => Number.isFinite(height) && height >= 144 && height <= 4320)))
    .sort((a, b) => b - a)
  const hasAudioTrack = formats.some((format) => String(format?.acodec || '').toLowerCase() !== 'none')
  const hasAudioOnly = formats.some((format) =>
    String(format?.vcodec || '').toLowerCase() === 'none'
    && String(format?.acodec || '').toLowerCase() !== 'none')
  const options = [{ value: 'best', label: heights[0] ? `Best available (up to ${heights[0]}p)` : 'Best available' }]
  for (const height of heights) {
    options.push({ value: `h${height}`, label: `${height}p (exact)` })
  }
  if (hasAudioTrack || hasAudioOnly) {
    options.push({ value: 'audio', label: 'Audio only' })
  }
  return {
    options,
    maxHeight: heights[0] || 0,
    hasAudio: hasAudioTrack || hasAudioOnly
  }
}

async function probeDownloadSource(payload = {}) {
  const platform = sanitizeDownloadPlatform(payload.platform)
  const url = String(payload.url || '').trim()
  if (!url) return { ok: false, error: 'URL is required for quality probe.' }
  if (!isValidDownloadUrl(url, platform)) return { ok: false, error: `Invalid ${getPlatformLabel(platform)} URL.` }
  const status = await getDownloadStatus()
  if (!status.ok) return { ok: false, error: status.error, online: status.online, toolReady: status.toolReady }

  const settings = normalizeDownloadSettingsForPlatform(
    payload.settings && typeof payload.settings === 'object' ? payload.settings : {},
    platform
  )
  const args = [
    '--dump-single-json',
    '--skip-download',
    '--no-playlist',
    '--no-warnings',
    '--socket-timeout', '25',
    '--extractor-retries', '2'
  ]
  if (platform === 'facebook' || platform === 'instagram') {
    const cookieBrowser = sanitizeBrowserCookies(settings.fbCookiesBrowser)
    if (cookieBrowser !== 'none') args.push('--cookies-from-browser', cookieBrowser)
  }
  args.push(url)

  const result = await runExec(status.toolPath, args, 120000)
  if (!result.ok) {
    return {
      ok: false,
      error: (result.stderr || result.error || 'Could not probe this URL.').split(/\r?\n/).filter(Boolean).slice(-2).join(' ')
    }
  }
  const parsed = parseProbeJsonRecord(result.stdout)
  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Probe succeeded but quality metadata could not be parsed.' }
  }
  let record = parsed
  if (parsed._type === 'playlist' && Array.isArray(parsed.entries)) {
    const first = parsed.entries.find((entry) => entry && typeof entry === 'object')
    if (first) record = first
  }
  const qualityData = getProbeQualityOptions(record)
  return {
    ok: true,
    platform,
    url,
    title: String(record.title || ''),
    duration: Number(record.duration || 0),
    isLive: Boolean(record.is_live),
    maxHeight: qualityData.maxHeight,
    hasAudio: qualityData.hasAudio,
    qualityOptions: qualityData.options
  }
}

function executeYtDlpAttempt({
  event,
  ytDlpPath,
  url,
  outputDir,
  settings,
  index,
  total,
  platform,
  beforeFiles,
  attempt,
  attemptIndex,
  totalAttempts
}) {
  return new Promise((resolve) => {
    const args = buildDownloadArgs({ platform, url, outputDir, settings, attempt })
    let stdout = ''
    let stderr = ''
    let lastProgress = 0
    let watermarkFallbackWarned = false
    let done = false
    const child = spawn(ytDlpPath, args, { windowsHide: true })
    const handle = { child, cancelled: false, done: false }
    activeProcessHandle = handle

    const send = (payload) => {
      try {
        event.sender.send('download:progress', {
          platform,
          attempt: attemptIndex + 1,
          attempts: totalAttempts,
          ...payload
        })
      } catch {}
    }

    send({
      type: 'log',
      index,
      total,
      url,
      line: `Attempt ${attemptIndex + 1}/${totalAttempts}: ${attempt.label || 'Running download strategy'}`
    })

    const finish = (payload) => {
      if (done) return
      done = true
      handle.done = true
      clearTimeout(timer)
      if (activeProcessHandle === handle) activeProcessHandle = null
      resolve(payload)
    }

    const timer = setTimeout(() => {
      handle.cancelled = true
      try { child.kill('SIGKILL') } catch {}
      finish({
        ok: false,
        timedOut: true,
        canceled: true,
        url,
        error: `${getPlatformLabel(platform)} download timed out.`,
        stdout,
        stderr
      })
    }, 180 * 60 * 1000)

    const onChunk = (chunk) => {
      const text = String(chunk || '')
      stdout += text
      for (const line of text.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)) {
        const progress = parseYtDlpProgress(line)
        if (progress.percent !== null) {
          lastProgress = progress.percent
          const aggregate = ((index / total) * 100) + (progress.percent / total)
          send({
            type: 'progress',
            index,
            total,
            url,
            percent: Math.round(aggregate),
            itemPercent: Math.round(progress.percent),
            speed: progress.speed,
            eta: progress.eta,
            line
          })
        } else if (/Downloading webpage|Extracting URL|Downloading API JSON|Downloading video|Destination|Merging/i.test(line)) {
          send({
            type: 'log',
            index,
            total,
            url,
            line,
            percent: Math.round((index / total) * 100 + (lastProgress / total))
          })
        }
        if (platform === 'tiktok' && !watermarkFallbackWarned && /watermark|download/i.test(line) && /format|Destination|Downloading/i.test(line)) {
          watermarkFallbackWarned = true
          send({
            type: 'warn',
            index,
            total,
            url,
            line: 'A watermark-free source was preferred, but TikTok may only provide a watermarked copy for this video. Download will continue with the available source.',
            percent: Math.round((index / total) * 100 + (lastProgress / total))
          })
        }
      }
    }

    child.stdout.on('data', onChunk)
    child.stderr.on('data', (chunk) => {
      const text = String(chunk || '')
      stderr += text
      onChunk(chunk)
    })
    child.on('error', (err) => {
      finish({ ok: false, url, error: err.message || String(err), stdout, stderr, canceled: handle.cancelled })
    })
    child.on('close', (code) => {
      const files = applyDownloadedFileFilter(getCreatedDownloadFiles(beforeFiles, outputDir), platform, settings)
      finish({
        ok: code === 0 && !handle.cancelled && files.length > 0,
        url,
        code,
        files,
        watermarkFallback: watermarkFallbackWarned,
        stdout,
        stderr: handle.cancelled ? `${stderr}\nProcess cancelled by user.`.trim() : stderr,
        canceled: handle.cancelled,
        error: code === 0 && files.length === 0
          ? 'Download completed but no output file was found.'
          : (code === 0 ? '' : (stderr || stdout || 'yt-dlp failed.').split(/\r?\n/).filter(Boolean).slice(-2).join(' '))
      })
    })
  })
}

async function runYtDlpForUrl({ event, ytDlpPath, url, outputDir, settings, index, total, platform = 'tiktok' }) {
  const beforeFiles = listFilesFlat(outputDir)
  const attempts = buildDownloadAttemptPlan(platform, settings)
  let lastResult = null

  for (let attemptIndex = 0; attemptIndex < attempts.length; attemptIndex += 1) {
    const attempt = attempts[attemptIndex]
    const result = await executeYtDlpAttempt({
      event,
      ytDlpPath,
      url,
      outputDir,
      settings,
      index,
      total,
      platform,
      beforeFiles,
      attempt,
      attemptIndex,
      totalAttempts: attempts.length
    })
    lastResult = result
    if (result.ok) {
      return {
        ...result,
        attemptsUsed: attemptIndex + 1,
        fallbackUsed: attemptIndex > 0
      }
    }
    if (result.canceled) return result
    if (isNonRetryableDownloadError(result.stderr, result.stdout)) break
  }

  return {
    ...(lastResult || { ok: false, url, error: `${getPlatformLabel(platform)} download failed.` }),
    attemptsUsed: attempts.length,
    fallbackUsed: true
  }
}

function isValidDownloadUrl(url, platform = 'tiktok') {
  if (platform === 'youtube') {
    return /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtube\.com\/shorts\/|youtu\.be\/)/i.test(url)
  }
  if (platform === 'pinterest') {
    return /^https?:\/\/(?:www\.)?pinterest\.[a-z.]+\/pin\/\d+/i.test(url)
      || /^https?:\/\/pin\.it\//i.test(url)
      || /^https?:\/\/(?:www\.)?pinterest\.[a-z.]+\/.+\/.+/i.test(url)
  }
  if (platform === 'facebook') {
    return /^https?:\/\/(?:www\.)?facebook\.com\/(?:reel|watch|share\/r|[^/]+\/videos|[^/]+\/posts|photo\/|story\.php|permalink\.php)/i.test(url)
      || /^https?:\/\/(?:www\.)?fb\.watch\//i.test(url)
  }
  if (platform === 'instagram') {
    return /^https?:\/\/(?:www\.)?instagram\.com\/(?:reel|reels|p|tv|stories)\//i.test(url)
      || /^https?:\/\/(?:www\.)?instagr\.am\//i.test(url)
  }
  return /^https?:\/\/(?:www\.|vm\.|vt\.)?tiktok\.com\//i.test(url)
}

async function runMediaDownload(payload = {}, event) {
  const platform = sanitizeDownloadPlatform(payload.platform)
  const status = await getDownloadStatus()
  if (!status.ok) return { ok: false, error: status.error, online: status.online, toolReady: status.toolReady }
  const settings = normalizeDownloadSettingsForPlatform(
    payload.settings && typeof payload.settings === 'object' ? payload.settings : {},
    platform
  )

  const urls = Array.isArray(payload.urls)
    ? payload.urls.map((url) => String(url || '').trim()).filter(Boolean)
    : [String(payload.url || '').trim()].filter(Boolean)
  const uniqueUrls = [...new Set(urls)]
  const platformLabel = getPlatformLabel(platform)
  if (!uniqueUrls.length) return { ok: false, error: `No ${platformLabel} URLs provided.` }
  if (uniqueUrls.length > TIKTOK_BATCH_LIMIT) return { ok: false, error: `Batch limit is ${TIKTOK_BATCH_LIMIT} ${platformLabel} URLs.` }
  if (platform === 'facebook') {
    const fbContentType = sanitizeFacebookContentType(settings.fbContentType)
    if (fbContentType === 'reels') {
      const nonReels = uniqueUrls.filter((url) => !/(facebook\.com\/reel\/|fb\.watch\/)/i.test(url))
      if (nonReels.length) return { ok: false, error: `${nonReels.length} URL(s) are not Facebook Reels.` }
    }
    if (fbContentType === 'videos') {
      const nonVideos = uniqueUrls.filter((url) => !/(facebook\.com\/[^/]+\/videos\/|facebook\.com\/watch\/|fb\.watch\/)/i.test(url))
      if (nonVideos.length) return { ok: false, error: `${nonVideos.length} URL(s) are not Facebook video links.` }
    }
    if (fbContentType === 'posts' || fbContentType === 'images') {
      const nonPosts = uniqueUrls.filter((url) => !/(facebook\.com\/[^/]+\/posts\/|facebook\.com\/photo\/|facebook\.com\/permalink\.php|facebook\.com\/story\.php)/i.test(url))
      if (nonPosts.length) return { ok: false, error: `${nonPosts.length} URL(s) are not Facebook post links.` }
    }
  }
  const invalid = uniqueUrls.filter((url) => !isValidDownloadUrl(url, platform))
  if (invalid.length) return { ok: false, error: `${invalid.length} invalid ${platformLabel} URL(s).` }

  const requestedOutput = String(payload.outputDir || '').trim()
  const outputDir = requestedOutput && fs.existsSync(requestedOutput)
    ? requestedOutput
    : path.join(app.getPath('downloads'), 'Metaretry')
  ensureDir(outputDir)
  const results = []
  for (let index = 0; index < uniqueUrls.length; index += 1) {
    const url = uniqueUrls[index]
    try {
      event.sender.send('download:progress', {
        platform,
        type: 'start',
        index,
        total: uniqueUrls.length,
        url,
        percent: Math.round((index / uniqueUrls.length) * 100)
      })
    } catch {}
    const result = await runYtDlpForUrl({
      event,
      ytDlpPath: status.toolPath,
      url,
      outputDir,
      settings,
      index,
      total: uniqueUrls.length,
      platform
    })
    results.push(result)
    if (!result.ok) return { ok: false, error: result.error || `${platformLabel} download failed.`, results, outputDir }
    result.storedFiles = []
    for (const filePath of result.files || []) {
      const stored = copyFileToDownloadStore(filePath)
      if (stored) result.storedFiles.push(stored)
    }
  }

  try {
    event.sender.send('download:progress', { platform, type: 'complete', total: uniqueUrls.length, percent: 100 })
  } catch {}

  return { ok: true, outputDir, results }
}

async function getConvertCapabilities() {
  if (convertCapabilitiesCache) return convertCapabilitiesCache

  const ffmpegPath = resolveToolPath('ffmpeg.exe')
  const base = {
    ok: Boolean(ffmpegPath),
    formats: {
      mp3: true,
      wav: true,
      m4a: true,
      m4r: true,
      flac: true,
      ogg: true,
      mp2: true,
      amr: false,
      mp4: true,
      mov: true,
      mkv: true,
      webm: false,
      avi: true,
      m4v: true,
      images: Object.fromEntries([...IMAGE_OUTPUT_FORMATS].map((format) => [format, false]))
    },
    reasons: {}
  }

  if (!ffmpegPath) {
    base.reasons.amr = 'ffmpeg.exe is missing.'
    convertCapabilitiesCache = base
    return base
  }

  const probe = await runToolProbe(ffmpegPath, ['-hide_banner', '-encoders'])
  const encoders = `${probe.stdout || ''}\n${probe.stderr || ''}`
  const has = (name) => new RegExp(`(^|\\s)${name}(\\s|$)`, 'm').test(encoders)

  base.formats.ogg = has('libvorbis') || has('vorbis')
  base.formats.amr = has('libopencore_amrnb')
  base.formats.webm = (has('libvpx-vp9') || has('libvpx')) && (has('libopus') || has('libvorbis') || has('vorbis'))
  if (!base.formats.ogg) base.reasons.ogg = 'The current FFmpeg build does not include a Vorbis encoder.'
  if (!base.formats.amr) base.reasons.amr = 'The current FFmpeg build does not include libopencore_amrnb.'
  if (!base.formats.webm) base.reasons.webm = 'The current FFmpeg build does not include the required WebM encoders.'
  for (const format of IMAGE_OUTPUT_FORMATS) {
    const required = IMAGE_FORMAT_ENCODERS[format] || []
    base.formats.images[format] = required.length > 0 && required.some((encoder) => has(encoder))
    if (!base.formats.images[format]) {
      base.reasons[`image:${format}`] = `The current FFmpeg build does not include an encoder for ${format.toUpperCase()}.`
    }
  }

  convertCapabilitiesCache = base
  return base
}

function stopActiveProcess() {
  if (!activeProcessHandle || activeProcessHandle.done || !activeProcessHandle.child) {
    return { ok: false, error: 'No active processing task to stop.' }
  }
  activeProcessHandle.cancelled = true
  try {
    const pid = activeProcessHandle.child.pid
    if (process.platform === 'win32' && pid) {
      const killer = spawn('taskkill', ['/pid', String(pid), '/t', '/f'], { windowsHide: true })
      killer.on('error', () => {
        try {
          activeProcessHandle?.child?.kill('SIGKILL')
        } catch {}
      })
    } else {
      activeProcessHandle.child.kill('SIGTERM')
    }
    return { ok: true }
  } catch (error) {
    return { ok: false, error: `Failed to stop active process: ${error.message || String(error)}` }
  }
}

function normalizeMetadataFamilies(settings = {}) {
  const source = settings.metadataFamilies || {}
  const families = {
    document: source.document !== false,
    exif: source.exif !== false,
    gps: source.gps !== false,
    iptc: source.iptc !== false,
    xmp: source.xmp !== false
  }
  if (!Object.values(families).some(Boolean)) {
    families.document = true
  }
  return families
}

function getMetadataFamilyExifArgs(settings = {}, kind = 'file') {
  const families = normalizeMetadataFamilies(settings)
  const args = []
  if (families.document) {
    args.push(
      '-Title=', '-Author=', '-Creator=', '-Producer=', '-Subject=', '-Description=', '-Keywords=', '-Comment=',
      '-Software=', '-Application=', '-CreatorTool=', '-History:All=', '-PDF:All=', '-XML:All='
    )
  }
  if (families.exif) {
    args.push('-EXIF:All=', '-MakerNotes:All=', '-JFIF:All=', '-Photoshop:All=', '-ICC_Profile:All=')
  }
  if (families.gps) {
    args.push('-GPS:All=', '-Composite:GPS*=',
      '-Location=', '-LocationCreated=', '-LocationShown=', '-City=', '-State=', '-Province=', '-Country=')
  }
  if (families.iptc) {
    args.push('-IPTC:All=')
  }
  if (families.xmp) {
    args.push('-XMP:All=')
  }
  if (kind === 'video') {
    args.push('-QuickTime:All=', '-Keys:All=', '-UserData:All=', '-ItemList:All=')
  }
  if (kind === 'audio') {
    args.push('-ID3:All=')
  }
  return args
}

function shouldStripAllMetadata(settings = {}) {
  const families = normalizeMetadataFamilies(settings)
  return Object.values(families).every(Boolean)
}

async function stripMetadataWithExifTool(targetPath, kind = 'file', settings = {}) {
  const exifToolPath = resolveExifToolPath()
  if (!exifToolPath) return { ok: true, skipped: true }
  const familyArgs = getMetadataFamilyExifArgs(settings, kind)
  const args = [
    '-charset', 'filename=UTF8',
    '-api', 'RequestAll=3',
    ...(shouldStripAllMetadata(settings) ? ['-all='] : familyArgs),
    '-overwrite_original',
    '-q', '-q'
  ]
  if (kind === 'audio') {
    args.push('-id3v2_version=0', '-id3v1=0')
  }
  args.push(targetPath)
  const result = await runProcess(exifToolPath, args)
  if (!result.success) {
    const errText = (result.stderr || result.stdout || '').slice(-4000)
    return {
      ok: false,
      error: 'ExifTool metadata strip failed.',
      stderr: errText,
      unsupportedWrite: /not yet supported/i.test(errText)
    }
  }
  return { ok: true }
}

function resetFileDatesForOutput(targetPath) {
  try {
    const now = new Date()
    fs.utimesSync(targetPath, now, now)
    return { ok: true }
  } catch (error) {
    return { ok: false, error: `Failed to reset export timestamps: ${error.message || String(error)}` }
  }
}

async function verifyCleanedOutput(targetPath) {
  const scan = await scanMetadataWithExifTool(targetPath)
  if (!scan.ok) {
    return { ok: false, error: scan.error || 'Verification scan failed.', stderr: scan.stderr }
  }
  const actionableFields = (scan.fields || []).filter((field) => !isBenignVerificationField(field.group, field.name))
  if (actionableFields.length > 0) {
    const sample = actionableFields.slice(0, 5).map((field) => `${field.group}:${field.name}`).join(', ')
    return {
      ok: false,
      error: `Output verification failed. Some metadata is still present after cleaning${sample ? `: ${sample}` : '.'} To ensure a full clean, please try again with Deep mode and stricter options enabled.`,
      scan: {
        ...scan,
        fields: actionableFields,
        fieldsFound: actionableFields.length
      }
    }
  }
  return {
    ok: true,
    scan: {
      ...scan,
      fields: actionableFields,
      fieldsFound: 0,
      riskScore: 0,
      riskLevel: 'Clean'
    }
  }
}

function summarizeMetadataGroups(scan) {
  const groups = Array.from(new Set((scan?.fields || []).map((field) => String(field.group || '').trim()).filter(Boolean)))
  return groups.length ? groups.join(', ') : 'No removable metadata groups detected'
}

function buildCleanProfileLabel(kind, settings = {}) {
  const parts = []
  const families = normalizeMetadataFamilies(settings)
  const familyText = Object.entries(families)
    .filter(([, enabled]) => enabled)
    .map(([name]) => name.toUpperCase())
    .join('+')
  if (settings.mode === 'deep') parts.push('Deep clean')
  if (settings.mode === 'quick') parts.push('Quick clean')
  if (familyText) parts.push(`Families ${familyText}`)
  if (settings.tiktokProfile) parts.push('Aggressive TikTok profile')
  if (settings.antiFingerprint) parts.push('Anti-fingerprint')
  if (settings.verifyOutput !== false) parts.push('Verified output')
  if (settings.resetFileDates !== false) parts.push('Reset timestamps')
  if (settings.sizeOptimized) parts.push('Size optimized')
  if ((kind === 'video' || kind === 'audio') && settings.tiktokProfile && settings.tiktokNormalizeAudio) parts.push('Normalized audio')
  if (kind === 'video' && settings.tiktokProfile && settings.tiktokNormalizeFps) parts.push('Normalized 30 FPS')
  if (kind === 'video' && settings.tiktokProfile && settings.tiktokRebuildContainer) parts.push('Rebuilt container')
  return parts.join(' | ')
}

function buildVerificationReport({ sourceScan, verifyScan, profile }) {
  return {
    beforeFields: Number(sourceScan?.fieldsFound || 0),
    afterFields: Number(verifyScan?.fieldsFound || 0),
    beforeRisk: Number(sourceScan?.riskScore || 0),
    afterRisk: Number(verifyScan?.riskScore || 0),
    removedGroups: summarizeMetadataGroups(sourceScan),
    profile
  }
}

function detectSourceFingerprints(scan) {
  const text = (scan?.fields || [])
    .flatMap((field) => [field.group, field.name, field.value])
    .filter(Boolean)
    .join(' || ')
    .toLowerCase()

  const hints = new Set()
  if (/(capcut|bytedance pte\. ltd\.|jianying)/i.test(text)) hints.add('CapCut')
  if (/(adobe premiere|premiere pro|ame|media encoder)/i.test(text)) hints.add('Premiere')
  if (/(iphone|apple|ios|heic|quicktime:make|quicktime:model)/i.test(text)) hints.add('iPhone')
  if (/(canva)/i.test(text)) hints.add('Canva')
  if (/(photoshop|adobe photoshop|adobe imaging)/i.test(text)) hints.add('Photoshop')
  if (/(lightroom|adobe lightroom)/i.test(text)) hints.add('Lightroom')
  if (/(final cut|fcpx)/i.test(text)) hints.add('Final Cut')
  if (/(davinci|resolve)/i.test(text)) hints.add('DaVinci Resolve')
  if (/(tiktok|douyin)/i.test(text)) hints.add('TikTok')
  if (/(instagram|meta platforms|facebook|whatsapp)/i.test(text)) hints.add('Meta Apps')
  return Array.from(hints)
}

const BENIGN_METADATA_NAMES = new Set([
  'filename',
  'basename',
  'directory',
  'filepath',
  'filesize',
  'filepermissions',
  'fileattributes',
  'filedevicenumber',
  'fileinodenumber',
  'fileinodechangedate',
  'filehardlinks',
  'fileuserid',
  'filegroupid',
  'filemodifydate',
  'fileaccessdate',
  'filecreatedate',
  'filetype',
  'filetypeextension',
  'mimetype',
  'sourcefile'
])

const BENIGN_VERIFICATION_FIELDS = new Set([
  'quicktime:majorbrand',
  'quicktime:minorversion',
  'quicktime:compatiblebrands',
  'quicktime:movieheaderversion',
  'quicktime:preferredrate',
  'quicktime:preferredvolume',
  'quicktime:previewtime',
  'quicktime:previewduration',
  'quicktime:postertime',
  'quicktime:mediadatastart',
  'quicktime:mediadatasize',
  'quicktime:handlerclass',
  'quicktime:handlertype',
  'quicktime:handlerdescription',
  'quicktime:graphicsmode',
  'quicktime:opcolor',
  'quicktime:matrixstructure',
  'quicktime:timescale',
  'quicktime:duration',
  'quicktime:createdate',
  'quicktime:modifydate',
  'png:imagewidth',
  'png:imageheight',
  'png:bitdepth',
  'png:colortype',
  'png:compression',
  'png:filter',
  'png:interlace',
  'png:srgbrendering',
  'png:whitepointx',
  'png:whitepointy',
  'png:redx',
  'png:redy',
  'png:greenx',
  'png:greeny',
  'png:bluex',
  'png:bluey',
  'png:gamma',
  'png:pixelspermeterx',
  'png:pixelspermetery'
])

const IMAGE_STRUCTURAL_GROUPS = new Set([
  'png',
  'jfif',
  'jpg',
  'jpeg',
  'gif',
  'bmp',
  'icc_profile'
])

const IMAGE_STRUCTURAL_NAME_PATTERNS = [
  /^(imagewidth|imageheight|exifimagewidth|exifimageheight|megapixels)$/i,
  /^(bitdepth|bitsper(sample|pixel)|samplesperpixel|numberofcomponents|colorcomponents|colortype)$/i,
  /^(compression|compressiontype|filter|interlace|encodingprocess)$/i,
  /^(xresolution|yresolution|resolutionunit|pixelspermeterx|pixelspermetery|densityunits)$/i,
  /^(whitepointx|whitepointy|redx|redy|greenx|greeny|bluex|bluey|gamma|srgbrendering)$/i,
  /^(subsampling|ycbcrsubsampling|componentconfiguration|component[1-4])$/i
]

const AUDIO_STRUCTURAL_GROUPS = new Set([
  'audio',
  'mpeg'
])

const AUDIO_STRUCTURAL_NAME_PATTERNS = [
  /^(duration|sample(rate)?|samplingrate|channels|audiochannels|channelmode)$/i,
  /^(bitrate|avgbitrate|nominalbitrate|maxbitrate|minbitrate|vbr|cbr)$/i,
  /^(mpeg(audio)?version|layer|modeextension|emphasis)$/i,
  /^(frames|samples|encoderdelay|padding|layout)$/i,
  /^(copyrightflag|originalmedia|privatebit|copyrighted)$/i
]

const PDF_STRUCTURAL_GROUPS = new Set([
  'pdf'
])

const PDF_STRUCTURAL_NAME_PATTERNS = [
  /^(pdfversion|linearized|pagecount|page(size|layout)|hasxfa|taggedpdf)$/i,
  /^(objectcount|streamcount|xrefsize|formfields|instanceid)$/i,
  /^(creatorversion|producerversion)$/i
]

const SENSITIVE_METADATA_GROUP_PATTERNS = [
  /^(xmp(-|$)|iptc(-|$)|exif(-|$)|id3(-|$)|photoshop|xml|pdf|keys|userdata|itemlist|makernotes?|composite)$/i
]

const SENSITIVE_METADATA_NAME_PATTERNS = [
  /^(author|creator|artist|ownername|copyright|comment|description|caption|title|subject|keywords|rating|software|creatortool|producer)$/i,
  /^(createdate|modifydate|datetimeoriginal|datecreated|timecreated|metadata(date)?|digitalcreationdate)$/i,
  /^(gps|gpslatitude|gpslongitude|gpsposition|location|country|city|state|address)$/i,
  /^(documentid|instanceid|originaldocumentid|historyid|uuid|guid|deviceid|serialnumber)$/i
]

function isBenignMetadataField(group, name) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  if (normalizedGroup === 'file' || normalizedGroup === 'system') return true
  return BENIGN_METADATA_NAMES.has(normalizedName)
}

function isBenignImageStructuralField(group, name) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  if (!IMAGE_STRUCTURAL_GROUPS.has(normalizedGroup)) return false
  if (normalizedGroup === 'icc_profile') return true
  return IMAGE_STRUCTURAL_NAME_PATTERNS.some((pattern) => pattern.test(normalizedName))
}

function copyFileToResizeStore(filePath) {
  if (!filePath || !fs.existsSync(filePath)) return null
  const storeDir = getResizeStoreDir()
  const parsed = path.parse(filePath)
  const safeBase = sanitizeFolderName(parsed.name) || 'resize'
  const safeExt = parsed.ext || '.mp4'
  const candidate = ensureUniquePath(path.join(storeDir, `${Date.now()}_${safeBase}${safeExt}`))
  fs.copyFileSync(filePath, candidate)
  const stat = fs.statSync(candidate)
  return {
    storePath: candidate,
    size: stat.size
  }
}

function restoreResizeFromStore(storePath, outputDir, fileName = '') {
  return restoreDownloadFromStore(storePath, outputDir, fileName)
}

function isBenignAudioStructuralField(group, name) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  if (!AUDIO_STRUCTURAL_GROUPS.has(normalizedGroup)) return false
  return AUDIO_STRUCTURAL_NAME_PATTERNS.some((pattern) => pattern.test(normalizedName))
}

function isBenignPdfStructuralField(group, name) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  if (!PDF_STRUCTURAL_GROUPS.has(normalizedGroup)) return false
  return PDF_STRUCTURAL_NAME_PATTERNS.some((pattern) => pattern.test(normalizedName))
}

function isSensitiveMetadataCarrier(group, name, value) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  const normalizedValue = String(value || '').toLowerCase()
  if (isKnownToolGeneratedTechnicalField(group, name, value)) return false
  if (SENSITIVE_METADATA_GROUP_PATTERNS.some((pattern) => pattern.test(normalizedGroup))) return true
  if (SENSITIVE_METADATA_NAME_PATTERNS.some((pattern) => pattern.test(normalizedName))) return true
  if (/(adobe|photoshop|lightroom|premiere|capcut|canva|iphone|apple|android|tiktok|meta)/i.test(normalizedValue)) return true
  return false
}

function isKnownToolGeneratedTechnicalField(group, name, value) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  const normalizedValue = String(value || '').toLowerCase()
  const toolValue = /(ffmpeg|lavf|libav|libx264|libx265|libmp3lame|libvorbis|libvpx|libwebp|ghostscript|metaretry)/i.test(normalizedValue)
  if (!toolValue) return false
  if (/(encoder|encodedby|writinglibrary|encodingtool|handlerdescription|software|application|producer|creator)/i.test(normalizedName)) return true
  if (['quicktime', 'audio', 'mpeg', 'png', 'jfif', 'pdf'].includes(normalizedGroup) && /(encoder|producer|software|application)/i.test(normalizedName)) return true
  return false
}

function isBenignVerificationField(group, name) {
  if (isBenignMetadataField(group, name)) return true
  if (isBenignImageStructuralField(group, name)) return true
  if (isBenignAudioStructuralField(group, name)) return true
  if (isBenignPdfStructuralField(group, name)) return true
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  if (normalizedGroup === 'quicktime') return true
  if (/^track\d+$/.test(normalizedGroup)) return true
  return BENIGN_VERIFICATION_FIELDS.has(`${normalizedGroup}:${normalizedName}`)
}

function isStructuralContainerField(group, name) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  if (/^track\d+$/.test(normalizedGroup)) return true
  if (isBenignImageStructuralField(group, name)) return true
  if (isBenignAudioStructuralField(group, name)) return true
  if (isBenignPdfStructuralField(group, name)) return true
  if (normalizedGroup === 'quicktime' && BENIGN_VERIFICATION_FIELDS.has(`${normalizedGroup}:${normalizedName}`)) return true
  if (normalizedGroup === 'png' && BENIGN_VERIFICATION_FIELDS.has(`${normalizedGroup}:${normalizedName}`)) return true
  return false
}

function classifyMetadataField(group, name, value) {
  const normalizedGroup = String(group || '').toLowerCase()
  const normalizedName = String(name || '').toLowerCase()
  const normalizedValue = String(value || '').toLowerCase()
  const target = `${normalizedGroup}:${normalizedName}:${normalizedValue}`

  if (/(gps|latitude|longitude|altitude|location|country|city|state|address|geotag|geolocation)/i.test(target)) {
    return { category: 'location', severity: 'critical', reason: 'Location metadata can reveal where the file was created.' }
  }
  if (/(serialnumber|bodyserialnumber|cameraserialnumber|internalserialnumber|deviceid|androidid|uuid|guid|documentid|instanceid|originaldocumentid|historyid|lensserialnumber)/i.test(target)) {
    return { category: 'identity', severity: 'critical', reason: 'Unique identifiers can link this file back to a specific device or export session.' }
  }
  if (/(make|model|lensmodel|camera|device|firmware|hardware|computer|hostcomputer)/i.test(target)) {
    return { category: 'device', severity: 'high', reason: 'Device metadata may expose the exact camera, phone, or workstation used.' }
  }
  if (/(author|creator|artist|ownername|copyright|by-line|credit|username|operator|publisher|company|manager)/i.test(target)) {
    return { category: 'identity', severity: 'high', reason: 'Authorship fields may expose the person, company, or account that handled the file.' }
  }
  if (/(software|creatortool|application|encoder|writingapplication|historysoftwareagent|editstatus|derivedfrom|lastmodifier|producer)/i.test(target)) {
    return { category: 'software', severity: 'high', reason: 'Software history can reveal the editing stack and export workflow.' }
  }
  if (/(createdate|modifydate|datetimeoriginal|trackcreate|mediacreate|filemodifydate|metadataDate|digitalcreationdate|datecreated|timecreated|historywhen)/i.test(target)) {
    return { category: 'timestamps', severity: 'medium', reason: 'Timestamp metadata can expose creation chronology and editing history.' }
  }
  if (/(keywords|subject|description|comment|caption|title|headline|instructions|category|label|rating)/i.test(target)) {
    return { category: 'content', severity: 'medium', reason: 'Descriptive metadata can reveal internal labels, campaign notes, or editorial context.' }
  }
  if (/(xmp|iptc|icc_profile|photoshop|pdf|xml|makernotes|makernotes|composite)/i.test(target)) {
    return { category: 'embedded', severity: 'medium', reason: 'Embedded metadata blocks often carry hidden application or processing history.' }
  }
  return { category: 'generic', severity: 'low', reason: 'Metadata is present, but it is less directly identifying.' }
}

function isActionableMetadataFinding(finding) {
  if (!finding) return false
  if (!(finding.category === 'generic' && finding.severity === 'low')) return true
  return isSensitiveMetadataCarrier(finding.group, finding.name, finding.value)
}

function scoreMetadataSeverity(summary) {
  return (
    (summary.critical || 0) * 20 +
    (summary.high || 0) * 11 +
    (summary.medium || 0) * 5 +
    (summary.low || 0) * 2
  )
}

function rankMetadataCategories(categorySummary = {}) {
  return Object.entries(categorySummary)
    .sort((a, b) => b[1] - a[1])
    .map(([category, count]) => ({ category, count }))
}

async function scanMetadataWithExifTool(filePath) {
  const exifToolPath = resolveExifToolPath()
  if (!exifToolPath) {
    return { ok: false, error: 'ExifTool is not installed. Metadata scanning requires exiftool.exe.' }
  }
  const args = ['-charset', 'filename=UTF8', '-j', '-a', '-ee3', '-u', '-U', '-api', 'RequestAll=3', '-G1', '-s', filePath]
  const result = await runProcess(exifToolPath, args)
  if (!result.success) {
    return { ok: false, error: 'Metadata scan failed.', stderr: (result.stderr || result.stdout || '').slice(-4000) }
  }
  let json
  try {
    json = JSON.parse(result.stdout || '[]')
  } catch {
    return { ok: false, error: 'Failed to parse metadata output.' }
  }
  const record = Array.isArray(json) ? json[0] || {} : {}
  const IGNORE_GROUPS = new Set(['File', 'ExifTool', 'Composite'])
  let fileType = ''
  const findings = []

  Object.entries(record).forEach(([key, raw]) => {
    if (!key || key === 'SourceFile') return
    const parts = key.split(':')
    const group = parts.length > 1 ? parts[0] : ''
    const name = parts.length > 1 ? parts.slice(1).join(':') : key
    if (group && IGNORE_GROUPS.has(group)) {
      if (group === 'File' && name.toLowerCase() === 'filetype') {
        fileType = String(raw || '')
      }
      return
    }
    if (isBenignMetadataField(group, name)) return
    if (isStructuralContainerField(group, name)) return
    if (isKnownToolGeneratedTechnicalField(group, name, raw)) return
    if (raw === null || raw === undefined || raw === '') return
    const value = Array.isArray(raw) ? raw.join(', ') : String(raw)
    if (!value.trim()) return
    const finding = classifyMetadataField(group || 'Unknown', name, value)
    findings.push({
      group: group || 'Unknown',
      name,
      value,
      category: finding.category,
      severity: finding.severity,
      reason: finding.reason
    })
  })

  const actionableFindings = findings.filter((item) => isActionableMetadataFinding(item))
  const severitySummary = { critical: 0, high: 0, medium: 0, low: 0 }
  const categorySummary = {}
  actionableFindings.forEach((item) => {
    severitySummary[item.severity] = (severitySummary[item.severity] || 0) + 1
    categorySummary[item.category] = (categorySummary[item.category] || 0) + 1
  })

  const fieldsFound = actionableFindings.length
  const totalChecked = fieldsFound
  const weightedScore = scoreMetadataSeverity(severitySummary)
  const categorySpreadBonus = Math.min(18, Math.max(0, Object.keys(categorySummary).length - 1) * 3)
  const rawRiskScore = Math.min(100, weightedScore + categorySpreadBonus)
  const hasSensitiveSeverity = (severitySummary.critical || 0) > 0 || (severitySummary.high || 0) > 0 || (severitySummary.medium || 0) > 0
  const isTinyNonSensitiveSignal = rawRiskScore <= 5 && !hasSensitiveSeverity
  const riskScore = isTinyNonSensitiveSignal ? 0 : rawRiskScore
  const riskLevel = riskScore >= 75 ? 'High' : riskScore >= 40 ? 'Medium' : riskScore > 0 ? 'Low' : 'Clean'
  const coverage = Math.min(100, Math.round((fieldsFound / 12) * 100))
  const rankedCategories = rankMetadataCategories(categorySummary)
  const dominantCategory = rankedCategories[0]?.category || 'clean'
  const primaryIssue = actionableFindings.find((item) => item.category === dominantCategory)?.reason || 'No critical metadata issues detected.'
  const headline = fieldsFound === 0
    ? (findings.length > 0 ? 'No sensitive metadata detected.' : 'No metadata detected.')
    : `Detected ${fieldsFound} metadata field${fieldsFound === 1 ? '' : 's'} across ${rankedCategories.length} risk area${rankedCategories.length === 1 ? '' : 's'}.`

  return {
    ok: true,
    fieldsFound,
    totalChecked,
    riskScore,
    riskLevel,
    coverage,
    fileType: fileType || path.extname(filePath || '').replace('.', '').toUpperCase() || 'FILE',
    fileName: path.basename(filePath || ''),
    fields: actionableFindings.slice(0, 60),
    ignoredInformationalFields: Math.max(0, findings.length - actionableFindings.length) + (isTinyNonSensitiveSignal ? actionableFindings.length : 0),
    lowRiskInformationalFields: isTinyNonSensitiveSignal ? actionableFindings.length : 0,
    severitySummary,
    categorySummary,
    rankedCategories,
    dominantCategory,
    primaryIssue,
    headline
  }
}

function ensureDir(dirPath) {
  try {
    fs.mkdirSync(dirPath, { recursive: true })
  } catch (error) {
    console.error(`Failed to create directory ${dirPath}: ${error.message}`)
  }
}

function buildOutputLocation(outputDir, outputSubdir) {
  const finalOutputDir = outputSubdir ? path.join(outputDir, outputSubdir) : outputDir
  ensureDir(finalOutputDir)
  return finalOutputDir
}

async function runConvertTask({ mode, inputPath, finalOutputDir, settings = {} }) {
  const inputKind = getInputKind(inputPath)
  if (mode === 'image' && inputKind !== 'image') {
    return { ok: false, error: 'Unsupported input file. Convert Image accepts image files only.' }
  }
  if (mode === 'mp4' && inputKind !== 'video') {
    return { ok: false, error: 'Unsupported input file. Convert mp4 accepts video files only.' }
  }
  if (mode !== 'image' && !(inputKind === 'video' || inputKind === 'audio')) {
    return { ok: false, error: 'Unsupported input file. Only video/audio files are allowed.' }
  }

  const ffmpegPath = resolveToolPath('ffmpeg.exe')
  if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

  const stripMetadata = true
  const allowedHeights = new Set([0, 2160, 1440, 1080, 720, 480])
  const allowedFps = new Set([0, 60, 30, 24])

  function clampInt(value, min, max, fallback) {
    const parsed = Number.parseInt(String(value || ''), 10)
    if (!Number.isFinite(parsed)) return fallback
    return Math.max(min, Math.min(max, parsed))
  }

  function sanitizePreset(value, fallback) {
    const preset = String(value || '').toLowerCase()
    return ALLOWED_PRESETS.has(preset) ? preset : fallback
  }

  function sanitizeAudioBitrate(value, fallback) {
    const bitrate = String(value || '').toLowerCase()
    return ALLOWED_AUDIO_BITRATES.has(bitrate) ? bitrate : fallback
  }

  function sanitizeMp3Bitrate(value, fallback) {
    const bitrate = String(value || '').toLowerCase()
    return ALLOWED_MP3_BITRATES.has(bitrate) ? bitrate : fallback
  }

  function sanitizeAudioOutputFormat(value) {
    const format = String(value || 'empty').toLowerCase()
    return AUDIO_OUTPUT_FORMATS.has(format) ? format : 'empty'
  }

  function sanitizeVideoOutputFormat(value) {
    const format = String(value || 'empty').toLowerCase()
    return VIDEO_OUTPUT_FORMATS.has(format) ? format : 'empty'
  }

  function sanitizeImageOutputFormat(value) {
    const format = String(value || 'empty').toLowerCase()
    return IMAGE_OUTPUT_FORMATS.has(format) ? format : 'empty'
  }

  function buildAudioOutputArgs(format, bitrate) {
    if (format === 'mp3') return ['-c:a', 'libmp3lame', '-b:a', bitrate]
    if (format === 'wav') return ['-c:a', 'pcm_s16le']
    if (format === 'm4a') return ['-c:a', 'aac', '-b:a', bitrate, '-movflags', '+faststart']
    if (format === 'm4r') return ['-c:a', 'aac', '-b:a', '128k', '-t', '30', '-f', 'ipod']
    if (format === 'flac') return ['-c:a', 'flac']
    if (format === 'ogg') return ['-c:a', 'libvorbis', '-q:a', '5']
    if (format === 'mp2') return ['-c:a', 'mp2', '-b:a', bitrate]
    if (format === 'amr') return ['-ar', '8000', '-ac', '1', '-c:a', 'libopencore_amrnb', '-b:a', '12.2k']
    return []
  }

  function buildVideoOutputArgs(format, { crf, preset, audioBitrate, faststart }) {
    if (format === 'webm') {
      return ['-c:v', 'libvpx-vp9', '-crf', crf, '-b:v', '0', '-c:a', 'libopus', '-b:a', audioBitrate]
    }
    if (format === 'avi') {
      return ['-c:v', 'mpeg4', '-q:v', '4', '-c:a', 'libmp3lame', '-b:a', audioBitrate]
    }
    return [
      '-c:v', 'libx264',
      '-preset', preset,
      '-crf', crf,
      '-c:a', 'aac',
      '-b:a', audioBitrate,
      ...(faststart && ['mp4', 'mov', 'm4v'].includes(format) ? ['-movflags', '+faststart'] : [])
    ]
  }

  function sanitizeHeight(value) {
    const num = Number(value || 0)
    return allowedHeights.has(num) ? num : 0
  }

  function sanitizeFps(value) {
    const num = Number(value || 0)
    return allowedFps.has(num) ? num : 0
  }

  const parsed = path.parse(inputPath)
  const outputFormat = mode === 'mp3'
    ? sanitizeAudioOutputFormat(settings.outputFormat)
    : mode === 'image'
      ? sanitizeImageOutputFormat(settings.outputFormat)
      : sanitizeVideoOutputFormat(settings.outputFormat)
  if (mode === 'mp3' && outputFormat === 'empty') {
    return { ok: false, error: 'No audio output format selected. Open Convert Settings and choose a format first.' }
  }
  if (mode === 'mp4' && outputFormat === 'empty') {
    return { ok: false, error: 'No video output format selected. Open Convert Settings and choose a format first.' }
  }
  if (mode === 'image' && outputFormat === 'empty') {
    return { ok: false, error: 'No image output format selected. Open Convert Settings and choose a format first.' }
  }
  const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_convert.${outputFormat}`))
  const commonOutputArgs = stripMetadata ? ['-map_metadata', '-1', '-map_chapters', '-1'] : []
  let args = []

  if (mode === 'image') {
    if (inputKind !== 'image') return { ok: false, error: 'Unsupported input file. Convert Image accepts image files only.' }
    const quality = String(settings.quality || 'balanced').toLowerCase()
    const maxWidth = clampInt(settings.maxWidth, 0, 12000, 0)
    const filters = maxWidth > 0 ? ['-vf', `scale='min(${maxWidth},iw)':-2`] : []
    const q = quality === 'high' ? '2' : quality === 'small' ? '12' : '6'
    const webpQ = quality === 'high' ? '92' : quality === 'small' ? '62' : '78'
    args = ['-y', '-i', inputPath, ...commonOutputArgs, ...filters, '-frames:v', '1']
    if (['jpg', 'jpe', 'jfif'].includes(outputFormat)) args.push('-q:v', q)
    if (outputFormat === 'png') args.push('-compression_level', quality === 'high' ? '3' : '9')
    if (outputFormat === 'webp') args.push('-c:v', 'libwebp', '-q:v', webpQ)
    args.push(outputPath)
  } else if (mode === 'mp3') {
    const bitrate = sanitizeMp3Bitrate(settings.bitrate, '192k')
    const channels = String(settings.channels || 'auto').toLowerCase()
    const sampleRate = String(settings.sampleRate || 'auto')
    const normalize = Boolean(settings.normalize)
    const audioArgs = buildAudioOutputArgs(outputFormat, bitrate)
    if (!audioArgs.length) return { ok: false, error: `Unsupported audio output format: ${outputFormat}` }

    args = ['-y', '-i', inputPath, '-vn', ...commonOutputArgs]
    if (channels === 'mono' && outputFormat !== 'amr') args.push('-ac', '1')
    if (channels === 'stereo' && outputFormat !== 'amr') args.push('-ac', '2')
    if ((sampleRate === '44100' || sampleRate === '48000') && outputFormat !== 'amr') args.push('-ar', sampleRate)
    if (normalize) {
      args.push('-af', 'loudnorm=I=-16:TP=-1.5:LRA=11')
    }
    args.push(...audioArgs, outputPath)
  } else if (inputKind === 'video') {
    const crf = String(clampInt(settings.crf, 16, 35, 23))
    const preset = sanitizePreset(settings.preset, 'medium')
    const audioBitrate = sanitizeAudioBitrate(settings.audioBitrate, '192k')
    const maxHeight = sanitizeHeight(settings.maxHeight)
    const fps = sanitizeFps(settings.fps)
    const faststart = settings.faststart !== false

    const filters = []
    if (maxHeight > 0) filters.push(`scale=-2:'min(${maxHeight},ih)'`)
    if (fps > 0) filters.push(`fps=${fps}`)

    const videoOutputArgs = buildVideoOutputArgs(outputFormat, { crf, preset, audioBitrate, faststart })

    args = [
      '-y', '-i', inputPath,
      ...commonOutputArgs,
      ...(filters.length ? ['-vf', filters.join(',')] : []),
      ...videoOutputArgs,
      outputPath
    ]
  } else {
    const crf = String(clampInt(settings.crf, 16, 35, 23))
    const preset = sanitizePreset(settings.preset, 'veryfast')
    const audioBitrate = sanitizeAudioBitrate(settings.audioBitrate, '192k')
    const fps = sanitizeFps(settings.fps) || 30
    const faststart = settings.faststart !== false

    const videoOutputArgs = buildVideoOutputArgs(outputFormat, { crf, preset, audioBitrate, faststart })

    args = [
      '-y',
      '-f', 'lavfi',
      '-i', `color=c=black:s=1280x720:r=${fps}`,
      '-i', inputPath,
      '-shortest',
      ...commonOutputArgs,
      '-pix_fmt', 'yuv420p',
      ...videoOutputArgs,
      outputPath
    ]
  }

  const result = await runProcess(ffmpegPath, args)
  if (!result.success) {
    const stderr = String(result.stderr || '').slice(-4000)
    let error = `Convert to ${String(outputFormat || mode).toUpperCase()} failed.`
    if (/Unknown encoder|Encoder .* not found|not recognized/i.test(stderr)) {
      error = `Convert to ${String(outputFormat || mode).toUpperCase()} failed because this FFmpeg build does not include the required encoder.`
    }
    return { ok: false, error, stderr }
  }
  if (!fs.existsSync(outputPath)) return { ok: false, error: 'Convert finished but output file is missing.' }
  return { ok: true, outputPath }
}

async function runArchiveTask({ inputPath, finalOutputDir, settings = {} }) {
  const sevenZipPath = resolveAnyToolPath([
    resolveToolPath('7z.exe'),
    path.join(__dirname, 'tools', '7-Zip', '7z.exe'),
    path.join(process.cwd(), 'tools', '7-Zip', '7z.exe')
  ])
  if (!sevenZipPath) return { ok: false, error: '7z.exe is missing in tools folder.' }

  const format = String(settings.format || 'zip').toLowerCase() === '7z' ? '7z' : 'zip'
  const dictionarySize = String(settings.dictionarySize || '32')
  const parsed = path.parse(inputPath)
  const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_compressed.${format}`))
  const args = ['a', '-y', `-t${format}`, `-mx=${format === '7z' ? '7' : '5'}`, `-md=${dictionarySize}m`, outputPath, inputPath]
  const result = await runProcess(sevenZipPath, args)
  if (!result.success) return { ok: false, error: 'Archive compression failed.', stderr: (result.stderr || result.stdout || '').slice(-4000) }
  if (!fs.existsSync(outputPath)) return { ok: false, error: 'Archive completed but output file is missing.' }
  return { ok: true, outputPath }
}

async function runImageTask({ inputPath, finalOutputDir, settings = {} }) {
  if (getInputKind(inputPath) !== 'image') return { ok: false, error: 'Unsupported input file. Only image files are allowed.' }
  const ffmpegPath = resolveToolPath('ffmpeg.exe')
  if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

  const preset = String(settings.preset || 'normal')
  const preserveQuality = Boolean(settings.preserveQuality)
  const requestedFormat = String(settings.format || 'jpg').toLowerCase()
  const format = ['jpg', 'webp', 'png'].includes(requestedFormat) ? requestedFormat : 'jpg'
  const maxWidth = Number(settings.maxWidth || 0)
  const qualityMap = { light: '4', normal: '8', strong: '16' }
  const webpQualityMap = { light: '82', normal: '68', strong: '52' }
  const parsed = path.parse(inputPath)
  const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_compressed.${format}`))
  const scale = maxWidth > 0 ? `scale='min(${maxWidth},iw)':-2` : 'scale=iw:ih'
  const args = ['-y', '-i', inputPath, '-map_metadata', '-1', '-map_chapters', '-1']

  if (format === 'jpg') {
    args.push('-vf', scale, '-q:v', preserveQuality ? '1' : (qualityMap[preset] || qualityMap.normal), outputPath)
  } else if (format === 'png') {
    args.push('-vf', scale, '-compression_level', preserveQuality ? '3' : '9', outputPath)
  } else {
    args.push(
      '-vf', scale,
      '-c:v', 'libwebp',
      '-compression_level', preserveQuality ? '3' : '6',
      ...(preserveQuality ? ['-lossless', '1'] : ['-q:v', webpQualityMap[preset] || webpQualityMap.normal]),
      outputPath
    )
  }

  const result = await runProcess(ffmpegPath, args)
  if (!result.success) return { ok: false, error: 'Image compression failed.', stderr: (result.stderr || '').slice(-4000) }
  if (!fs.existsSync(outputPath)) return { ok: false, error: 'Image compression finished but output file is missing.' }
  return { ok: true, outputPath }
}

async function runPdfTask({ inputPath, finalOutputDir, settings = {} }) {
  if (getInputKind(inputPath) !== 'pdf') return { ok: false, error: 'Unsupported input file. Only PDF files are allowed.' }
  const gsPath = resolveGhostscriptPath()
  if (!gsPath) return { ok: false, error: 'Ghostscript is not installed. PDF compression requires gswin64c.exe.' }

  const profile = String(settings.profile || 'ebook')
  const resolution = String(settings.resolution || '110')
  const parsed = path.parse(inputPath)
  const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_compressed.pdf`))
  const args = [
    '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.4', '-dNOPAUSE', '-dQUIET', '-dBATCH',
    `-dPDFSETTINGS=/${profile}`, `-dColorImageResolution=${resolution}`, `-dGrayImageResolution=${resolution}`,
    `-sOutputFile=${outputPath}`, inputPath
  ]
  const result = await runProcess(gsPath, args)
  if (!result.success) return { ok: false, error: 'PDF compression failed.', stderr: (result.stderr || result.stdout || '').slice(-4000) }
  if (!fs.existsSync(outputPath)) return { ok: false, error: 'PDF compression finished but output file is missing.' }
  const exifResult = await stripMetadataWithExifTool(outputPath, 'pdf', {})
  if (!exifResult.ok) return { ok: false, error: exifResult.error || 'ExifTool metadata strip failed.', stderr: exifResult.stderr }
  return { ok: true, outputPath }
}

async function runCleanMetadataTask({ inputPath, finalOutputDir, settings = {} }) {
  const kind = getInputKind(inputPath)
  const parsed = path.parse(inputPath)

  const mode = String(settings.mode || 'deep')
  const antiFingerprint = Boolean(settings.antiFingerprint)
  const videoQuality = String(settings.videoQuality || 'balanced')
  const videoPreset = String(settings.videoPreset || 'medium')
  const audioBitrate = String(settings.audioBitrate || '192k')
  const imageFormat = String(settings.imageFormat || 'keep')
  const imageMaxWidth = Number(settings.imageMaxWidth || 0)
  const verifyOutput = settings.verifyOutput !== false
  const resetFileDates = settings.resetFileDates !== false
  const sizeOptimized = Boolean(settings.sizeOptimized)
  const tiktokProfile = settings.tiktokProfile !== false
  const tiktokNormalizeFps = settings.tiktokNormalizeFps !== false
  const tiktokNormalizeAudio = settings.tiktokNormalizeAudio !== false
  const tiktokRebuildContainer = settings.tiktokRebuildContainer !== false
  const stripAllMetadata = shouldStripAllMetadata(settings)
  const ffmpegMetadataArgs = stripAllMetadata ? ['-map_metadata', '-1'] : ['-map_metadata', '0']
  const sourceScan = await scanMetadataWithExifTool(inputPath)
  const sourceHints = sourceScan.ok ? detectSourceFingerprints(sourceScan) : []
  const sourceHardening = sourceHints.length > 0

  const crfMap = { high: '18', balanced: '22', small: '28' }
  const privacyCrf = crfMap[videoQuality] || '22'
  const safeCrf = sizeOptimized ? String(Math.max(Number(privacyCrf), 27)) : privacyCrf
  const safePreset = ALLOWED_PRESETS.has(videoPreset) ? videoPreset : 'medium'
  const requestedAudioBitrate = ALLOWED_AUDIO_BITRATES.has(audioBitrate) ? audioBitrate : '192k'
  const safeAudioBitrate = sizeOptimized && Number.parseInt(requestedAudioBitrate, 10) > 160 ? '160k' : requestedAudioBitrate
  const effectiveMode = (mode === 'quick' && sourceHardening) ? 'deep' : mode

  const ffmpegPath = resolveToolPath('ffmpeg.exe')

  // ── VIDEO ──────────────────────────────────────────────────────────────────
  if (kind === 'video') {
    if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

    const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_clean.mp4`))

    let args
    if (effectiveMode === 'quick') {
      // Strip container metadata only, copy primary media streams (fast)
      args = [
        '-y', '-i', inputPath,
        '-map', '0:v?',
        '-map', '0:a?',
        ...ffmpegMetadataArgs,
        '-map_chapters', '-1',
        '-dn',
        '-sn',
        '-c', 'copy',
        ...(tiktokRebuildContainer ? ['-movflags', '+faststart'] : []),
        outputPath
      ]
    } else {
      // Deep: full re-encode — kills embedded metadata, fingerprints, UUIDs, and hidden side data
      const vfFilters = ['scale=trunc(iw/2)*2:trunc(ih/2)*2', 'setsar=1']
      const afFilters = []
      if (tiktokProfile && tiktokNormalizeFps) {
        vfFilters.push('fps=30')
      }
      if (sourceHardening && (sourceHints.includes('CapCut') || sourceHints.includes('Premiere') || sourceHints.includes('TikTok') || sourceHints.includes('Meta Apps'))) {
        vfFilters.push('format=yuv420p')
      }
      if (antiFingerprint) {
        // Tiny imperceptible change to break perceptual hash for duplicate detection systems.
        vfFilters.push('eq=brightness=0.00015:saturation=1.0002:gamma=1.0001')
      }
      if (tiktokProfile && tiktokNormalizeAudio) {
        afFilters.push('aresample=48000')
      }
      if (sourceHardening && (sourceHints.includes('iPhone') || sourceHints.includes('CapCut') || sourceHints.includes('Premiere'))) {
        afFilters.push('aformat=channel_layouts=stereo')
      }
      args = [
        '-y', '-i', inputPath,
        '-fflags', '+bitexact',
        '-map', '0:v:0?',
        '-map', '0:a:0?',
        ...ffmpegMetadataArgs,
        '-map_chapters', '-1',
        '-dn',
        '-sn',
        ...(vfFilters.length ? ['-vf', vfFilters.join(',')] : []),
        ...(afFilters.length ? ['-af', afFilters.join(',')] : []),
        '-c:v', 'libx264',
        '-crf', safeCrf,
        '-preset', sizeOptimized ? 'medium' : (sourceHardening ? 'slow' : safePreset),
        '-profile:v', 'high',
        '-level', '4.1',
        '-pix_fmt', 'yuv420p',
        '-c:a', 'aac',
        '-b:a', safeAudioBitrate,
        ...(tiktokProfile && tiktokNormalizeAudio ? ['-ac', '2', '-ar', '48000'] : []),
        ...(tiktokProfile && tiktokNormalizeFps ? ['-r', '30'] : []),
        ...(tiktokRebuildContainer ? ['-movflags', '+faststart'] : []),
        outputPath
      ]
    }

    const result = await runProcess(ffmpegPath, args)
    if (!result.success) return { ok: false, error: 'Video metadata cleaning failed.', stderr: (result.stderr || '').slice(-4000) }
    if (!fs.existsSync(outputPath)) return { ok: false, error: 'Clean completed but output file is missing.' }
    const exifResult = await stripMetadataWithExifTool(outputPath, 'video', settings)
    if (!exifResult.ok) return { ok: false, error: exifResult.error || 'ExifTool metadata strip failed.', stderr: exifResult.stderr }
    if (resetFileDates) {
      const stampResult = resetFileDatesForOutput(outputPath)
      if (!stampResult.ok) return stampResult
    }
    let verificationReport = null
    if (verifyOutput) {
      const verifyResult = await verifyCleanedOutput(outputPath)
      if (!verifyResult.ok) return verifyResult
      verificationReport = buildVerificationReport({
        sourceScan: sourceScan.ok ? sourceScan : null,
        verifyScan: verifyResult.scan,
        profile: `${buildCleanProfileLabel('video', { ...settings, mode: effectiveMode, antiFingerprint, verifyOutput, resetFileDates, sizeOptimized, tiktokProfile, tiktokNormalizeFps, tiktokNormalizeAudio, tiktokRebuildContainer })}${sourceHints.length ? ` | Source hardening: ${sourceHints.join(', ')}` : ''}`
      })
    }
    return { ok: true, outputPath, verificationReport }
  }

  // ── AUDIO ──────────────────────────────────────────────────────────────────
  if (kind === 'audio') {
    if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

    const inputExt = parsed.ext.toLowerCase()
    const outputExt = effectiveMode === 'quick' ? inputExt : '.mp3'
    const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_clean${outputExt}`))
    let args
    if (effectiveMode === 'quick') {
      args = ['-y', '-i', inputPath, '-map', '0:a?', ...ffmpegMetadataArgs, '-dn', '-sn', '-c', 'copy', outputPath]
    } else {
      args = [
        '-y', '-i', inputPath,
        '-fflags', '+bitexact',
        '-map', '0:a:0?',
        ...ffmpegMetadataArgs,
        '-dn', '-sn',
        '-c:a', 'libmp3lame',
        '-b:a', safeAudioBitrate,
        '-write_id3v1', '0',
        '-id3v2_version', '0',
        ...(sourceHardening ? ['-ar', '48000', '-ac', '2'] : []),
        outputPath
      ]
    }

    const result = await runProcess(ffmpegPath, args)
    if (!result.success) return { ok: false, error: 'Audio metadata cleaning failed.', stderr: (result.stderr || '').slice(-4000) }
    if (!fs.existsSync(outputPath)) return { ok: false, error: 'Clean completed but output file is missing.' }
    const exifResult = await stripMetadataWithExifTool(outputPath, 'audio', settings)
    const audioWarnings = []
    if (!exifResult.ok && !exifResult.unsupportedWrite) {
      return { ok: false, error: exifResult.error || 'ExifTool metadata strip failed.', stderr: exifResult.stderr }
    }
    if (!exifResult.ok && exifResult.unsupportedWrite) {
      audioWarnings.push('ExifTool cannot rewrite this MP3 directly. FFmpeg cleanup was kept and verification will decide the final result.')
    }
    if (resetFileDates) {
      const stampResult = resetFileDatesForOutput(outputPath)
      if (!stampResult.ok) return stampResult
    }
    let verificationReport = null
    if (verifyOutput) {
      const verifyResult = await verifyCleanedOutput(outputPath)
      if (!verifyResult.ok) return verifyResult
      verificationReport = buildVerificationReport({
        sourceScan: sourceScan.ok ? sourceScan : null,
        verifyScan: verifyResult.scan,
        profile: `${buildCleanProfileLabel('audio', { ...settings, mode: effectiveMode, antiFingerprint, verifyOutput, resetFileDates, sizeOptimized, tiktokProfile, tiktokNormalizeAudio })}${sourceHints.length ? ` | Source hardening: ${sourceHints.join(', ')}` : ''}`
      })
    }
    return { ok: true, outputPath, verificationReport, warnings: audioWarnings }
  }

  // ── IMAGE ──────────────────────────────────────────────────────────────────
  if (kind === 'image') {
    if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

    const inputExt = parsed.ext.toLowerCase()
    let outputExt = inputExt
    if (imageFormat === 'jpg') outputExt = '.jpg'
    else if (imageFormat === 'png') outputExt = '.png'
    else if (imageFormat === 'webp') outputExt = '.webp'
    // Normalise jpeg -> jpg
    if (outputExt === '.jpeg') outputExt = '.jpg'

    const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_clean${outputExt}`))

    // Build scale filter — forces re-encode which strips all EXIF/XMP/IPTC
    const scaleFilter = imageMaxWidth > 0
      ? `scale='min(${imageMaxWidth},iw)':-2`
      : 'scale=iw:ih'

    const imageFilters = [scaleFilter]
    if (sourceHardening && (sourceHints.includes('iPhone') || sourceHints.includes('Photoshop') || sourceHints.includes('Canva'))) {
      imageFilters.push('setsar=1')
    }
    if (antiFingerprint) imageFilters.push('eq=brightness=0.0002')
    const vf = imageFilters.join(',')

    const args = ['-y', '-i', inputPath, ...ffmpegMetadataArgs, '-map_chapters', '-1', '-dn', '-sn', '-vf', vf]

    if (outputExt === '.jpg' || outputExt === '.jpeg') {
      args.push('-q:v', sizeOptimized ? '4' : (sourceHardening ? '1' : '2'), '-pix_fmt', 'yuvj420p')
    } else if (outputExt === '.png') {
      args.push('-compression_level', sizeOptimized ? '9' : '6')
    } else if (outputExt === '.webp') {
      args.push('-c:v', 'libwebp', '-quality', sizeOptimized ? '82' : (sourceHardening ? '95' : '92'))
    }

    args.push(outputPath)

    const result = await runProcess(ffmpegPath, args)
    if (!result.success) return { ok: false, error: 'Image metadata cleaning failed.', stderr: (result.stderr || '').slice(-4000) }
    if (!fs.existsSync(outputPath)) return { ok: false, error: 'Clean completed but output file is missing.' }
    const exifResult = await stripMetadataWithExifTool(outputPath, 'image', settings)
    if (!exifResult.ok) return { ok: false, error: exifResult.error || 'ExifTool metadata strip failed.', stderr: exifResult.stderr }
    if (resetFileDates) {
      const stampResult = resetFileDatesForOutput(outputPath)
      if (!stampResult.ok) return stampResult
    }
    let verificationReport = null
    if (verifyOutput) {
      const verifyResult = await verifyCleanedOutput(outputPath)
      if (!verifyResult.ok) return verifyResult
      verificationReport = buildVerificationReport({
        sourceScan: sourceScan.ok ? sourceScan : null,
        verifyScan: verifyResult.scan,
        profile: `${buildCleanProfileLabel('image', { ...settings, mode: effectiveMode, antiFingerprint, verifyOutput, resetFileDates, sizeOptimized })}${sourceHints.length ? ` | Source hardening: ${sourceHints.join(', ')}` : ''}`
      })
    }
    return { ok: true, outputPath, verificationReport }
  }

  // ── PDF ────────────────────────────────────────────────────────────────────
  if (kind === 'pdf') {
    const gsPath = resolveGhostscriptPath()
    if (!gsPath) return { ok: false, error: 'Ghostscript is not installed. PDF cleaning requires gswin64c.exe.' }

    const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_clean.pdf`))
    // prepress profile keeps quality high while rebuilding the PDF structure (strips metadata)
    const args = [
      '-sDEVICE=pdfwrite',
      '-dCompatibilityLevel=1.4',
      '-dNOPAUSE', '-dQUIET', '-dBATCH',
      `-dPDFSETTINGS=/${sizeOptimized ? 'ebook' : 'prepress'}`,
      ...(sizeOptimized ? ['-dColorImageResolution=150', '-dGrayImageResolution=150'] : []),
      '-dDetectDuplicateImages=true',
      '-dCompressFonts=true',
      '-dSubsetFonts=true',
      '-dPreserveAnnots=false',
      '-dPrinted=false',
      '-dDocumentUUID=',
      `-sOutputFile=${outputPath}`,
      inputPath
    ]

    const result = await runProcess(gsPath, args)
    if (!result.success) return { ok: false, error: 'PDF metadata cleaning failed.', stderr: (result.stderr || result.stdout || '').slice(-4000) }
    if (!fs.existsSync(outputPath)) return { ok: false, error: 'Clean completed but output file is missing.' }
    const exifResult = await stripMetadataWithExifTool(outputPath, 'pdf', settings)
    if (!exifResult.ok) return { ok: false, error: exifResult.error || 'ExifTool metadata strip failed.', stderr: exifResult.stderr }
    if (resetFileDates) {
      const stampResult = resetFileDatesForOutput(outputPath)
      if (!stampResult.ok) return stampResult
    }
    let verificationReport = null
    if (verifyOutput) {
      const verifyResult = await verifyCleanedOutput(outputPath)
      if (!verifyResult.ok) return verifyResult
      verificationReport = buildVerificationReport({
        sourceScan: sourceScan.ok ? sourceScan : null,
        verifyScan: verifyResult.scan,
        profile: `${buildCleanProfileLabel('pdf', { ...settings, mode: effectiveMode, verifyOutput, resetFileDates, sizeOptimized })}${sourceHints.length ? ` | Source hardening: ${sourceHints.join(', ')}` : ''}`
      })
    }
    return { ok: true, outputPath, verificationReport }
  }

  return { ok: false, error: `Unsupported file type "${kind}". Supported: video, audio, image, PDF.` }
}

async function runVideoTask({ inputPath, finalOutputDir, settings = {} }) {
  if (getInputKind(inputPath) !== 'video') return { ok: false, error: 'Unsupported input file. Only video files are allowed.' }
  const ffmpegPath = resolveToolPath('ffmpeg.exe')
  if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

  const preset = String(settings.preset || 'normal')
  const targetFormat = String(settings.targetFormat || 'mp4').toLowerCase() === 'mkv' ? 'mkv' : 'mp4'
  const maxHeight = Number(settings.maxHeight || 0)
  const audioBitrate = String(settings.audioBitrate || '160k')
  const preserveQuality = Boolean(settings.preserveQuality)
  const crfMap = { light: '21', normal: '27', strong: '31' }
  const presetMap = { light: 'slow', normal: 'medium', strong: 'faster' }
  const parsed = path.parse(inputPath)
  const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_compressed.${targetFormat}`))
  const args = ['-y', '-i', inputPath, '-map_metadata', '-1', '-map_chapters', '-1']

  if (maxHeight > 0) {
    args.push('-vf', `scale=-2:'min(${maxHeight},ih)'`)
  }

  if (preserveQuality) {
    args.push(
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-qp', '0',
      '-c:a', targetFormat === 'mkv' ? 'copy' : 'aac',
      ...(targetFormat === 'mkv' ? [] : ['-b:a', '320k'])
    )
  } else {
    args.push(
      '-c:v', 'libx264',
      '-preset', presetMap[preset] || presetMap.normal,
      '-crf', crfMap[preset] || crfMap.normal,
      '-c:a', 'aac',
      '-b:a', audioBitrate
    )
  }

  if (targetFormat === 'mp4') args.push('-movflags', '+faststart')
  args.push(outputPath)

  const result = await runProcess(ffmpegPath, args)
  if (!result.success) return { ok: false, error: 'Video compression failed.', stderr: (result.stderr || '').slice(-4000) }
  if (!fs.existsSync(outputPath)) return { ok: false, error: 'Video compression finished but output file is missing.' }
  return { ok: true, outputPath }
}

async function runResizeVideoTask({ inputPath, finalOutputDir, settings = {} }) {
  if (getInputKind(inputPath) !== 'video') return { ok: false, error: 'Resize Video accepts video files only.' }
  const ffmpegPath = resolveToolPath('ffmpeg.exe')
  if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

  function clampInt(value, min, max, fallback) {
    const parsed = Number.parseInt(String(value || ''), 10)
    if (!Number.isFinite(parsed)) return fallback
    return Math.max(min, Math.min(max, parsed))
  }

  const width = clampInt(settings.width, 120, 7680, 1080)
  const height = clampInt(settings.height, 120, 7680, 1920)
  const fit = ['contain', 'cover', 'stretch'].includes(String(settings.fit || '')) ? String(settings.fit) : 'contain'
  const quality = ['high', 'balanced', 'small'].includes(String(settings.quality || '')) ? String(settings.quality) : 'balanced'
  const crfMap = { high: '18', balanced: '23', small: '29' }
  const presetMap = { high: 'slow', balanced: 'medium', small: 'faster' }
  const parsed = path.parse(inputPath)
  const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_resize_${width}x${height}.mp4`))

  let vf = ''
  if (fit === 'cover') {
    vf = `scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height},setsar=1`
  } else if (fit === 'stretch') {
    vf = `scale=${width}:${height},setsar=1`
  } else {
    vf = `scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`
  }

  const args = [
    '-y',
    '-i', inputPath,
    '-map_metadata', '-1',
    '-map_chapters', '-1',
    '-vf', vf,
    '-c:v', 'libx264',
    '-preset', presetMap[quality] || 'medium',
    '-crf', crfMap[quality] || '23',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', quality === 'small' ? '128k' : '192k',
    '-movflags', '+faststart',
    outputPath
  ]

  const result = await runProcess(ffmpegPath, args)
  if (!result.success) return { ok: false, error: 'Video resize failed.', stderr: (result.stderr || '').slice(-4000) }
  if (!fs.existsSync(outputPath)) return { ok: false, error: 'Resize finished but output file is missing.' }
  const exifResult = await stripMetadataWithExifTool(outputPath, 'video', {})
  if (!exifResult.ok) return { ok: false, error: exifResult.error || 'ExifTool metadata strip failed.', stderr: exifResult.stderr }
  const inputStat = fs.existsSync(inputPath) ? fs.statSync(inputPath) : null
  const outputStat = fs.statSync(outputPath)
  const stored = copyFileToResizeStore(outputPath)
  return {
    ok: true,
    outputPath,
    storePath: stored?.storePath || '',
    inputSize: inputStat?.size || 0,
    outputSize: outputStat.size,
    storedSize: stored?.size || 0,
    width,
    height,
    fit,
    quality
  }
}

async function runResizeImageTask({ inputPath, finalOutputDir, settings = {} }) {
  if (getInputKind(inputPath) !== 'image') return { ok: false, error: 'Resize Image accepts image files only.' }
  const ffmpegPath = resolveToolPath('ffmpeg.exe')
  if (!ffmpegPath) return { ok: false, error: 'ffmpeg.exe is missing in tools folder.' }

  function clampInt(value, min, max, fallback) {
    const parsed = Number.parseInt(String(value || ''), 10)
    if (!Number.isFinite(parsed)) return fallback
    return Math.max(min, Math.min(max, parsed))
  }

  const width = clampInt(settings.width, 120, 7680, 1080)
  const height = clampInt(settings.height, 120, 7680, 1080)
  const fit = ['contain', 'cover', 'stretch'].includes(String(settings.fit || '')) ? String(settings.fit) : 'contain'
  const quality = ['high', 'balanced', 'small'].includes(String(settings.quality || '')) ? String(settings.quality) : 'balanced'
  const parsed = path.parse(inputPath)
  const inputExt = (parsed.ext || '').toLowerCase()
  const outputExt = IMAGE_EXTS.has(inputExt) ? inputExt : '.jpg'
  const outputPath = ensureUniquePath(path.join(finalOutputDir, `${parsed.name}_resize_${width}x${height}${outputExt}`))

  let vf = ''
  if (fit === 'cover') {
    vf = `scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height},setsar=1`
  } else if (fit === 'stretch') {
    vf = `scale=${width}:${height},setsar=1`
  } else {
    vf = `scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`
  }

  const args = [
    '-y',
    '-i', inputPath,
    '-map_metadata', '-1',
    '-map_chapters', '-1',
    '-vf', vf,
    '-frames:v', '1'
  ]

  if (['.jpg', '.jpeg', '.jpe', '.jfif'].includes(outputExt)) {
    const qMap = { high: '2', balanced: '6', small: '12' }
    args.push('-q:v', qMap[quality] || '6', '-pix_fmt', 'yuvj420p')
  } else if (outputExt === '.png') {
    const levelMap = { high: '3', balanced: '6', small: '9' }
    args.push('-compression_level', levelMap[quality] || '6')
  } else if (outputExt === '.webp') {
    const webpQ = { high: '92', balanced: '78', small: '62' }
    args.push('-c:v', 'libwebp', '-q:v', webpQ[quality] || '78')
  }

  args.push(outputPath)

  const result = await runProcess(ffmpegPath, args)
  if (!result.success) return { ok: false, error: 'Image resize failed.', stderr: (result.stderr || '').slice(-4000) }
  if (!fs.existsSync(outputPath)) return { ok: false, error: 'Resize finished but output file is missing.' }
  const exifResult = await stripMetadataWithExifTool(outputPath, 'image', {})
  if (!exifResult.ok) return { ok: false, error: exifResult.error || 'ExifTool metadata strip failed.', stderr: exifResult.stderr }
  const inputStat = fs.existsSync(inputPath) ? fs.statSync(inputPath) : null
  const outputStat = fs.statSync(outputPath)
  const stored = copyFileToResizeStore(outputPath)
  return {
    ok: true,
    outputPath,
    storePath: stored?.storePath || '',
    inputSize: inputStat?.size || 0,
    outputSize: outputStat.size,
    storedSize: stored?.size || 0,
    width,
    height,
    fit,
    quality
  }
}

const appDataDir = path.join(app.getPath('appData'), 'Metaretry')
const cacheDir = path.join(appDataDir, 'Cache')
const gpuCacheDir = path.join(cacheDir, 'GPUCache')
ensureDir(appDataDir)
ensureDir(cacheDir)
ensureDir(gpuCacheDir)
app.setPath('userData', appDataDir)
app.setPath('sessionData', appDataDir)
app.setPath('cache', cacheDir)
app.commandLine.appendSwitch('disk-cache-dir', cacheDir)
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required')

function formatBytes(bytes) {
  const value = Number(bytes || 0)
  if (!Number.isFinite(value) || value <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  let size = value
  let unit = 0
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024
    unit += 1
  }
  const decimals = unit === 0 ? 0 : size >= 10 ? 1 : 2
  return `${size.toFixed(decimals)} ${units[unit]}`
}

function isInsideDir(targetPath, parentPath) {
  try {
    const target = path.resolve(targetPath)
    const parent = path.resolve(parentPath)
    const relative = path.relative(parent, target)
    return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))
  } catch {
    return false
  }
}

function getManagedCacheTargets() {
  return [
    cacheDir,
    path.join(os.tmpdir(), 'metaretry'),
    path.join(os.tmpdir(), 'metaretry-tryrm'),
    path.join(os.tmpdir(), 'metaretry-downloads'),
    path.join(os.tmpdir(), 'metaretry-clean-pc')
  ]
}

function getAppCacheStats() {
  const targets = getManagedCacheTargets()
  const details = targets.map((targetPath) => ({
    path: targetPath,
    exists: fs.existsSync(targetPath),
    bytes: fs.existsSync(targetPath) ? getDirSizeSafe(targetPath) : 0
  }))
  const bytes = details.reduce((total, item) => total + item.bytes, 0)
  return {
    ok: true,
    bytes,
    label: formatBytes(bytes),
    details
  }
}

async function emptyAppCacheDir(targetPath) {
  const resolved = path.resolve(targetPath)
  const resolvedCache = path.resolve(cacheDir)
  const resolvedTemp = path.resolve(os.tmpdir())
  const safe = resolved === resolvedCache
    || isInsideDir(resolved, resolvedTemp)
  const result = { files: 0, bytes: 0, skipped: 0 }

  if (!safe || !fs.existsSync(resolved)) return result
  let children = []
  try {
    children = fs.readdirSync(resolved)
  } catch {
    result.skipped += 1
    return result
  }

  for (const child of children) {
    const childPath = path.join(resolved, child)
    try {
      const bytes = getDirSizeSafe(childPath)
      await fs.promises.rm(childPath, { recursive: true, force: true, maxRetries: 2, retryDelay: 120 })
      result.files += 1
      result.bytes += bytes
    } catch {
      result.skipped += 1
    }
  }
  return result
}

async function cleanAppCache() {
  const before = getAppCacheStats()
  const totals = { files: 0, bytes: 0, skipped: 0 }
  for (const targetPath of getManagedCacheTargets()) {
    const result = await emptyAppCacheDir(targetPath)
    totals.files += result.files
    totals.bytes += result.bytes
    totals.skipped += result.skipped
  }
  ensureDir(cacheDir)
  ensureDir(gpuCacheDir)
  const after = getAppCacheStats()
  return {
    ok: true,
    beforeBytes: before.bytes,
    afterBytes: after.bytes,
    cleanedBytes: Math.max(0, before.bytes - after.bytes),
    cleanedLabel: formatBytes(Math.max(0, before.bytes - after.bytes)),
    label: after.label,
    removedItems: totals.files,
    skippedItems: totals.skipped
  }
}

async function clearChromiumStartupCacheInDev() {
  // Cache corruption is common during local dev restarts; keep production cache untouched.
  if (app.isPackaged) return
  const targets = [
    cacheDir,
    path.join(appDataDir, 'Code Cache'),
    path.join(appDataDir, 'DawnCache')
  ]
  for (const target of targets) {
    try {
      await fs.promises.rm(target, { recursive: true, force: true, maxRetries: 2, retryDelay: 120 })
    } catch {}
  }
  ensureDir(cacheDir)
  ensureDir(gpuCacheDir)
}

const gotSingleLock = app.requestSingleInstanceLock()
if (!gotSingleLock) {
  app.quit()
  process.exit(0)
}

app.on('second-instance', () => {
  showMainWindow()
})

async function getStartupReadiness() {
  const checks = []
  const addCheck = async (id, label, required, fn) => {
    try {
      const result = await fn()
      const ok = typeof result === 'object' ? Boolean(result.ok) : Boolean(result)
      checks.push({
        id,
        label,
        required,
        ok,
        detail: typeof result === 'object' ? (result.detail || '') : ''
      })
    } catch (err) {
      checks.push({
        id,
        label,
        required,
        ok: false,
        detail: err.message || String(err)
      })
    }
  }

  await addCheck('app-shell', 'Checking application shell', true, () => ({
    ok: fs.existsSync(path.join(__dirname, 'src', 'pages', 'app.html'))
      && fs.existsSync(path.join(__dirname, 'src', 'pages', 'client.html'))
      && fs.existsSync(path.join(__dirname, 'src', 'pages', 'loading.html'))
      && fs.existsSync(path.join(__dirname, 'src', 'pages', 'splash.html'))
      && fs.existsSync(path.join(__dirname, 'src', 'js', 'app.js'))
      && fs.existsSync(path.join(__dirname, 'src', 'js', 'client.js'))
      && fs.existsSync(path.join(__dirname, 'src', 'js', 'loading.js'))
      && fs.existsSync(path.join(__dirname, 'src', 'js', 'splash.js'))
      && fs.existsSync(path.join(__dirname, 'src', 'styles', 'client.css'))
      && fs.existsSync(path.join(__dirname, 'src', 'styles', 'components.css')),
    detail: 'Main UI files'
  }))

  await addCheck('preload', 'Checking secure bridge', true, () => ({
    ok: fs.existsSync(path.join(__dirname, 'preload.js')),
    detail: 'preload.js'
  }))

  await addCheck('storage', 'Preparing local storage', true, async () => {
    ensureDir(appDataDir)
    ensureDir(cacheDir)
    ensureDir(gpuCacheDir)
    const probePath = path.join(cacheDir, 'startup-probe.tmp')
    await fs.promises.writeFile(probePath, String(Date.now()), 'utf8')
    await fs.promises.rm(probePath, { force: true })
    return { ok: true, detail: appDataDir }
  })

  await addCheck('download-store', 'Preparing download storage', true, () => ({
    ok: fs.existsSync(getDownloadStoreDir()),
    detail: 'Internal video history store'
  }))

  await addCheck('ffmpeg', 'Checking FFmpeg engine', true, () => ({
    ok: Boolean(resolveToolPath('ffmpeg.exe')) && Boolean(resolveToolPath('ffprobe.exe')),
    detail: resolveFfmpegLocation() || 'Missing ffmpeg.exe or ffprobe.exe'
  }))

  await addCheck('exiftool', 'Checking metadata engine', true, () => ({
    ok: Boolean(resolveExifToolPath()),
    detail: resolveExifToolPath() || 'Missing exiftool.exe'
  }))

  await addCheck('archive', 'Checking archive engine', false, () => ({
    ok: Boolean(resolveSevenZipPath()),
    detail: resolveSevenZipPath() || '7z.exe missing - archive features disabled'
  }))

  await addCheck('ghostscript', 'Checking PDF engine', false, () => ({
    ok: Boolean(resolveGhostscriptPath()),
    detail: resolveGhostscriptPath() || 'Ghostscript missing - PDF cleaning may be limited'
  }))

  await addCheck('download', 'Checking download engine', false, () => ({
    ok: Boolean(resolveYtDlpPath()),
    detail: resolveYtDlpPath() || 'yt-dlp.exe missing - Download is disabled'
  }))

  const requiredFailed = checks.filter((item) => item.required && !item.ok)
  return {
    ok: requiredFailed.length === 0,
    checks,
    errors: requiredFailed.map((item) => `${item.label}: ${item.detail || 'failed'}`)
  }
}

function showMainWindow() {
  if (!mainWindow) return
  if (!mainWindow.isVisible()) mainWindow.show()
  if (mainWindow.isMinimized()) mainWindow.restore()
  mainWindow.focus()
}

function computeFileSha256(filePath) {
  const fileBuffer = fs.readFileSync(filePath)
  return crypto.createHash('sha256').update(fileBuffer).digest('hex')
}

function verifyPackagedIntegrity() {
  if (!app.isPackaged) return { ok: true, skipped: true }
  const manifestPath = path.join(__dirname, 'integrity-manifest.json')
  if (!fs.existsSync(manifestPath)) {
    return { ok: false, error: 'Integrity manifest is missing.' }
  }
  let manifest
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  } catch {
    return { ok: false, error: 'Integrity manifest is not readable.' }
  }
  if (!manifest || typeof manifest !== 'object' || !manifest.files || typeof manifest.files !== 'object') {
    return { ok: false, error: 'Integrity manifest is invalid.' }
  }

  const failedFiles = []
  for (const [relativePath, expectedHash] of Object.entries(manifest.files)) {
    const safeRelPath = String(relativePath || '').replace(/\//g, path.sep)
    const targetPath = path.join(__dirname, safeRelPath)
    if (!fs.existsSync(targetPath)) {
      failedFiles.push(`${relativePath} (missing)`)
      continue
    }
    const actualHash = computeFileSha256(targetPath)
    if (String(actualHash).toLowerCase() !== String(expectedHash || '').toLowerCase()) {
      failedFiles.push(`${relativePath} (hash mismatch)`)
    }
    if (failedFiles.length >= 5) break
  }
  if (failedFiles.length > 0) {
    return {
      ok: false,
      error: `Integrity check failed for ${failedFiles.length} file(s): ${failedFiles.join(', ')}`
    }
  }
  return { ok: true }
}

function appendStartupLog(message) {
  try {
    const logDir = app.getPath('userData')
    ensureDir(logDir)
    const logPath = path.join(logDir, 'startup.log')
    const line = `[${new Date().toISOString()}] ${String(message || '')}\n`
    fs.appendFileSync(logPath, line, 'utf8')
  } catch {}
}

function getUpdateRuntimeConfig() {
  const enabled = app.isPackaged && String(process.env.METARETRY_AUTO_UPDATE || '0').trim() === '1'
  const providerUrl = String(process.env.METARETRY_UPDATE_URL || '').trim()
  const channel = String(process.env.METARETRY_UPDATE_CHANNEL || 'latest').trim() || 'latest'
  return { enabled, providerUrl, channel }
}

function emitAutoUpdateStatus() {
  if (!mainWindow || mainWindow.isDestroyed()) return
  try {
    mainWindow.webContents.send('app:update-status', { ...autoUpdateState })
  } catch {}
}

function setupAutoUpdater() {
  const cfg = getUpdateRuntimeConfig()
  if (!cfg.enabled) {
    autoUpdateState = {
      ...autoUpdateState,
      enabled: false,
      channel: '',
      provider: '',
      message: 'Auto-update is disabled.'
    }
    return
  }
  if (!cfg.providerUrl || !/^https:\/\//i.test(cfg.providerUrl)) {
    autoUpdateState = {
      ...autoUpdateState,
      enabled: false,
      channel: cfg.channel,
      provider: 'generic',
      lastError: 'METARETRY_UPDATE_URL is missing or invalid (https required).',
      message: 'Auto-update was blocked by security policy.'
    }
    return
  }
  if (autoUpdateReady) return

  autoUpdater.autoDownload = false
  autoUpdater.autoInstallOnAppQuit = true
  autoUpdater.allowDowngrade = false
  autoUpdater.allowPrerelease = false
  autoUpdater.disableWebInstaller = true
  autoUpdater.setFeedURL({
    provider: 'generic',
    url: cfg.providerUrl,
    channel: cfg.channel,
    useMultipleRangeRequest: false
  })

  autoUpdateState = {
    ...autoUpdateState,
    enabled: true,
    provider: cfg.providerUrl,
    channel: cfg.channel,
    lastError: '',
    message: 'Auto-update policy is active.'
  }

  autoUpdater.on('checking-for-update', () => {
    autoUpdateState.checking = true
    autoUpdateState.lastError = ''
    autoUpdateState.message = 'Checking for updates...'
    emitAutoUpdateStatus()
  })

  autoUpdater.on('update-available', (info) => {
    autoUpdateState.checking = false
    autoUpdateState.available = true
    autoUpdateState.downloaded = false
    autoUpdateState.downloadProgress = 0
    autoUpdateState.lastError = ''
    autoUpdateState.message = `Update available: ${String(info?.version || 'new version')}`
    emitAutoUpdateStatus()
  })

  autoUpdater.on('update-not-available', () => {
    autoUpdateState.checking = false
    autoUpdateState.available = false
    autoUpdateState.downloaded = false
    autoUpdateState.downloadProgress = 0
    autoUpdateState.lastError = ''
    autoUpdateState.message = 'No updates available.'
    emitAutoUpdateStatus()
  })

  autoUpdater.on('download-progress', (progress) => {
    autoUpdateState.downloadProgress = Math.max(0, Math.min(100, Number(progress?.percent || 0)))
    autoUpdateState.message = `Downloading update: ${Math.round(autoUpdateState.downloadProgress)}%`
    emitAutoUpdateStatus()
  })

  autoUpdater.on('update-downloaded', (info) => {
    autoUpdateState.downloaded = true
    autoUpdateState.downloadProgress = 100
    autoUpdateState.message = `Update downloaded: ${String(info?.version || 'ready to install')}`
    emitAutoUpdateStatus()
  })

  autoUpdater.on('error', (error) => {
    autoUpdateState.checking = false
    autoUpdateState.lastError = error?.message || String(error || 'Unknown update error.')
    autoUpdateState.message = 'Auto-update failed.'
    emitAutoUpdateStatus()
  })

  autoUpdateReady = true
}

function createTray() {
  if (appTray) return
  const trayIconPath = resolveAppIconPath() || process.execPath
  if (!trayIconPath || !fs.existsSync(trayIconPath)) return
  appTray = new Tray(trayIconPath)
  appTray.setToolTip('Metaretry')
  const menu = Menu.buildFromTemplate([
    {
      label: 'Open',
      click: () => showMainWindow()
    },
    {
      label: 'Go to localFile',
      click: async () => {
        const targetPath = path.resolve(process.cwd())
        try {
          await shell.openPath(targetPath)
        } catch {}
      }
    },
    {
      label: 'Close',
      click: () => {
        isQuitRequested = true
        app.quit()
      }
    }
  ])
  appTray.setContextMenu(menu)
  appTray.on('click', () => showMainWindow())
  appTray.on('double-click', () => showMainWindow())
}

function isTrustedAppUrl(rawUrl = '') {
  const value = String(rawUrl || '').trim()
  if (!value) return false
  if (value === 'about:blank') return true
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'file:'
  } catch {
    return false
  }
}

function attachWindowSecurity(mainWin) {
  if (!mainWin || !mainWin.webContents) return
  const wc = mainWin.webContents

  wc.setWindowOpenHandler(({ url }) => {
    if (isTrustedAppUrl(url)) return { action: 'allow' }
    shell.openExternal(url).catch(() => {})
    return { action: 'deny' }
  })

  wc.on('will-navigate', (event, url) => {
    if (isTrustedAppUrl(url)) return
    event.preventDefault()
    shell.openExternal(url).catch(() => {})
  })

  wc.on('will-attach-webview', (event) => {
    event.preventDefault()
  })

  const sessionRef = wc.session
  if (sessionRef) {
    sessionRef.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false))
    sessionRef.setPermissionCheckHandler(() => false)
  }

  if (app.isPackaged) {
    wc.on('before-input-event', (event, input) => {
      const key = String(input.key || '').toUpperCase()
      const ctrlOrCmd = Boolean(input.control || input.meta)
      const shift = Boolean(input.shift)
      const blocked = key === 'F12'
        || (ctrlOrCmd && shift && (key === 'I' || key === 'J' || key === 'C'))
        || (ctrlOrCmd && key === 'U')
      if (blocked) event.preventDefault()
    })
    wc.on('devtools-opened', () => {
      try { wc.closeDevTools() } catch {}
    })
  }
}

function createWindow() {
  const appIconPath = resolveAppIconPath()

  mainWindow = new BrowserWindow({
    width: WINDOW_SIZE.splash.width,
    height: WINDOW_SIZE.splash.height,
    minWidth: WINDOW_SIZE.splash.width,
    minHeight: WINDOW_SIZE.splash.height,
    maxWidth: WINDOW_SIZE.splash.width,
    maxHeight: WINDOW_SIZE.splash.height,
    resizable: false,
    minimizable: true,
    maximizable: false,
    fullscreenable: false,
    frame: false, // frameless - custom title bar
    transparent: false,
    backgroundColor: '#07080f',
    icon: appIconPath || undefined,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      devTools: !app.isPackaged
    }
  })
  attachWindowSecurity(mainWindow)

  mainWindow.on('close', (event) => {
    if (isQuitRequested) return
    event.preventDefault()
    mainWindow.hide()
  })

  // Start with a short splash screen, then hand off to the real readiness loader.
  mainWindow.loadFile('src/pages/splash.html')
}

function setWindowMode(mode) {
  if (!mainWindow) return
  const size = mode === 'splash' ? WINDOW_SIZE.splash : (mode === 'client' ? WINDOW_SIZE.client : WINDOW_SIZE.app)
  mainWindow.setMinimumSize(size.width, size.height)
  mainWindow.setMaximumSize(size.width, size.height)
  mainWindow.setSize(size.width, size.height, true)
  mainWindow.center()
}

app.whenReady().then(async () => {
  try {
    appendStartupLog('App startup begin.')
    await clearChromiumStartupCacheInDev()
    const integrity = verifyPackagedIntegrity()
    if (!integrity.ok) {
      appendStartupLog(`Integrity warning: ${integrity.error}`)
      const strictIntegrity = String(process.env.METARETRY_STRICT_INTEGRITY || '0').trim() === '1'
      if (strictIntegrity) {
        dialog.showErrorBox('Metaretry Security Lock', `${integrity.error}\n\nThe app will close to protect your system.`)
        app.quit()
        return
      }
      dialog.showErrorBox('Metaretry Security Warning', `${integrity.error}\n\nThe app will continue to start in compatibility mode.`)
    }
    if (app.isPackaged) Menu.setApplicationMenu(null)
    createWindow()
    setupAutoUpdater()
    createTray()
    appendStartupLog('App startup completed.')
  } catch (error) {
    const errText = error?.stack || error?.message || String(error)
    appendStartupLog(`Fatal startup error: ${errText}`)
    dialog.showErrorBox('Metaretry Startup Error', `Failed to launch application.\n\n${errText}`)
    app.quit()
  }
})

process.on('uncaughtException', (error) => {
  const errText = error?.stack || error?.message || String(error)
  appendStartupLog(`uncaughtException: ${errText}`)
  try { dialog.showErrorBox('Metaretry Fatal Error', errText) } catch {}
  try { app.quit() } catch {}
})

process.on('unhandledRejection', (reason) => {
  const errText = reason?.stack || reason?.message || String(reason)
  appendStartupLog(`unhandledRejection: ${errText}`)
  try { dialog.showErrorBox('Metaretry Fatal Error', errText) } catch {}
  try { app.quit() } catch {}
})

app.on('window-all-closed', () => {
  if (isQuitRequested) app.quit()
})

app.on('before-quit', () => {
  isQuitRequested = true
})

app.on('activate', () => {
  showMainWindow()
})

const IPC_ALLOWED_CHANNELS = new Set([
  'window-minimize',
  'window-maximize',
  'window-close',
  'navigate',
  'open-external',
  'app:startup-readiness',
  'app:update-status',
  'app:update-check',
  'app:update-download',
  'app:update-install',
  'app:client-open-sound',
  'app:client-music-source',
  'app:client-click-sound',
  'app:client-hover-sound',
  'file:open-path',
  'file:show-path',
  'file:delete-path',
  'file:pick-input',
  'file:pick-output-dir',
  'convert:capabilities',
  'clean-pc:busy-apps',
  'clean-pc:close-busy-apps',
  'clean-pc:run',
  'app:cache-stats',
  'app:clean-cache',
  'download:status',
  'download:tiktok',
  'download:run',
  'download:probe',
  'download:restore',
  'resize:video',
  'resize:image',
  'resize:restore',
  'compress:run',
  'process:stop',
  'metadata:check'
])

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function isShortString(value, maxLen = 4096) {
  return typeof value === 'string' && value.length > 0 && value.length <= maxLen
}

function isOptionalPlainObject(value) {
  return value === undefined || isPlainObject(value)
}

function getIpcSenderUrl(event) {
  return String(event?.senderFrame?.url || event?.sender?.getURL?.() || '')
}

function isTrustedIpcEvent(event) {
  if (!event || !event.sender || !mainWindow || mainWindow.isDestroyed()) return false
  if (event.sender.id !== mainWindow.webContents.id) return false
  const senderUrl = getIpcSenderUrl(event)
  if (!senderUrl) return !app.isPackaged
  return senderUrl.startsWith('file://')
}

function guardChannel(channel) {
  return IPC_ALLOWED_CHANNELS.has(channel)
}

function secureOn(channel, validator, handler) {
  ipcMain.on(channel, (event, payload) => {
    if (!guardChannel(channel)) return
    if (!isTrustedIpcEvent(event)) {
      console.warn(`[SECURITY] Blocked IPC event on ${channel} from untrusted sender: ${getIpcSenderUrl(event)}`)
      return
    }
    if (validator && !validator(payload)) {
      console.warn(`[SECURITY] Blocked IPC event on ${channel} due to invalid payload.`)
      return
    }
    try {
      handler(event, payload)
    } catch (error) {
      console.error(`[IPC] ${channel} failed:`, error?.message || String(error))
    }
  })
}

function secureHandle(channel, validator, handler) {
  ipcMain.handle(channel, async (event, payload) => {
    if (!guardChannel(channel)) return { ok: false, error: 'IPC channel is blocked.' }
    if (!isTrustedIpcEvent(event)) {
      console.warn(`[SECURITY] Blocked IPC invoke on ${channel} from untrusted sender: ${getIpcSenderUrl(event)}`)
      return { ok: false, error: 'Unauthorized IPC sender.' }
    }
    if (validator && !validator(payload)) {
      console.warn(`[SECURITY] Blocked IPC invoke on ${channel} due to invalid payload.`)
      return { ok: false, error: 'Invalid IPC payload.' }
    }
    try {
      return await handler(event, payload)
    } catch (error) {
      console.error(`[IPC] ${channel} failed:`, error?.message || String(error))
      return { ok: false, error: 'Internal IPC error.' }
    }
  })
}

if (app.isPackaged) {
  process.env.ELECTRON_ENABLE_SECURITY_WARNINGS = 'true'
}

// IPC: Window controls
secureOn('window-minimize', null, () => {
  if (mainWindow) mainWindow.minimize()
})
secureOn('window-maximize', null, () => {})
secureOn('window-close', null, () => {
  if (mainWindow) mainWindow.close()
})
secureHandle('app:startup-readiness', null, async () => getStartupReadiness())
secureHandle('app:update-status', null, async () => ({ ok: true, status: { ...autoUpdateState } }))
secureHandle('app:update-check', null, async () => {
  if (!autoUpdateState.enabled) {
    return { ok: false, error: autoUpdateState.lastError || 'Auto-update is disabled by policy.' }
  }
  try {
    const result = await autoUpdater.checkForUpdates()
    return {
      ok: true,
      updateInfo: result?.updateInfo || null,
      status: { ...autoUpdateState }
    }
  } catch (error) {
    return { ok: false, error: error?.message || String(error), status: { ...autoUpdateState } }
  }
})
secureHandle('app:update-download', null, async () => {
  if (!autoUpdateState.enabled) {
    return { ok: false, error: autoUpdateState.lastError || 'Auto-update is disabled by policy.' }
  }
  if (!autoUpdateState.available) {
    return { ok: false, error: 'No pending update to download.' }
  }
  try {
    await autoUpdater.downloadUpdate()
    return { ok: true, status: { ...autoUpdateState } }
  } catch (error) {
    return { ok: false, error: error?.message || String(error), status: { ...autoUpdateState } }
  }
})
secureHandle('app:update-install', isOptionalPlainObject, async (event, payload = {}) => {
  if (!autoUpdateState.enabled) {
    return { ok: false, error: autoUpdateState.lastError || 'Auto-update is disabled by policy.' }
  }
  if (!autoUpdateState.downloaded) {
    return { ok: false, error: 'Update package is not downloaded yet.' }
  }
  const silent = payload.silent === true
  const forceRunAfter = payload.forceRunAfter === true
  setImmediate(() => {
    try { autoUpdater.quitAndInstall(silent, forceRunAfter) } catch {}
  })
  return { ok: true }
})
secureHandle('app:client-open-sound', null, async () => {
  const soundPath = resolveClientOpenSoundPath()
  if (!soundPath || !fs.existsSync(soundPath)) {
    return { ok: false, error: 'Client open sound file was not found.' }
  }
  return {
    ok: true,
    path: soundPath,
    url: pathToFileURL(soundPath).toString()
  }
})
secureHandle('app:client-music-source', isOptionalPlainObject, async (event, payload = {}) => {
  const source = String(payload.source || 'music-client').toLowerCase()
  const musicPath = resolveClientBackgroundMusicPath(source)
  if (!musicPath || !fs.existsSync(musicPath)) {
    return { ok: false, error: 'Client background music file was not found.' }
  }
  return {
    ok: true,
    path: musicPath,
    url: pathToFileURL(musicPath).toString()
  }
})
secureHandle('app:client-click-sound', null, async () => {
  const clickPath = resolveClientClickSoundPath()
  if (!clickPath || !fs.existsSync(clickPath)) {
    return { ok: false, error: 'Client click sound file was not found.' }
  }
  return {
    ok: true,
    path: clickPath,
    url: pathToFileURL(clickPath).toString()
  }
})
secureHandle('app:client-hover-sound', null, async () => {
  const hoverPath = resolveClientHoverSoundPath()
  if (!hoverPath || !fs.existsSync(hoverPath)) {
    return { ok: false, error: 'Client hover sound file was not found.' }
  }
  return {
    ok: true,
    path: hoverPath,
    url: pathToFileURL(hoverPath).toString()
  }
})
secureOn('open-external', (url) => {
  if (typeof url !== 'string') return false
  const safeUrl = url.trim()
  return safeUrl.length > 0 && safeUrl.length <= 2048 && /^https?:\/\//i.test(safeUrl)
}, (event, url) => {
  if (!url || typeof url !== 'string') return
  const safeUrl = url.trim()
  if (!safeUrl) return
  shell.openExternal(safeUrl).catch((err) => {
    console.error(`External open failed: ${err.message}`)
  })
})

secureHandle('file:open-path', (targetPath) => isShortString(String(targetPath || '').trim()), async (event, targetPath) => {
  const filePath = String(targetPath || '')
  if (!filePath || !fs.existsSync(filePath)) return { ok: false, error: 'File not found.' }
  const error = await shell.openPath(filePath)
  return { ok: !error, error }
})

secureHandle('file:show-path', (targetPath) => isShortString(String(targetPath || '').trim()), async (event, targetPath) => {
  const filePath = String(targetPath || '')
  if (!filePath || !fs.existsSync(filePath)) return { ok: false, error: 'File not found.' }
  try {
    shell.showItemInFolder(filePath)
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err.message || String(err) }
  }
})

secureHandle('file:delete-path', (targetPath) => isShortString(String(targetPath || '').trim()), async (event, targetPath) => {
  const filePath = String(targetPath || '')
  if (!filePath || !fs.existsSync(filePath)) return { ok: false, error: 'File not found.' }
  try {
    const stat = fs.lstatSync(filePath)
    if (!stat.isFile()) return { ok: false, error: 'Only files can be deleted from downloads.' }
    await fs.promises.rm(filePath, { force: true })
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err.message || String(err) }
  }
})

// IPC: Navigate between pages
secureOn('navigate', (page) => isShortString(String(page || '').trim(), 32), (event, page) => {
  const safePages = new Set(['splash', 'client', 'loading', 'app'])
  if (!safePages.has(page) || !mainWindow) return
  setWindowMode(page)
  mainWindow.loadFile(`src/pages/${page}.html`)
})

secureHandle('file:pick-input', isOptionalPlainObject, async (event, payload = {}) => {
  if (!mainWindow) return { ok: false, error: 'Window is not ready.' }
  const pickerType = String(payload.pickerType || '').toLowerCase()
  let filters = []

  if (pickerType === 'convert-image') {
    filters = [
      { name: 'Image files', extensions: [...IMAGE_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType === 'convert-mp4') {
    filters = [
      { name: 'Video files', extensions: [...VIDEO_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType === 'convert-mp3') {
    filters = [
      { name: 'Video/Audio files', extensions: [...VIDEO_EXTS, ...AUDIO_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType.startsWith('convert-')) {
    filters = [
      { name: 'Supported files', extensions: [...VIDEO_EXTS, ...AUDIO_EXTS, ...IMAGE_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType === 'compress-image') {
    filters = [
      { name: 'Image files', extensions: [...IMAGE_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType === 'compress-pdf') {
    filters = [
      { name: 'PDF files', extensions: ['pdf'] },
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType === 'compress-video') {
    filters = [
      { name: 'Video files', extensions: [...VIDEO_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType === 'compress-file') {
    filters = [
      { name: 'All files', extensions: ['*'] }
    ]
  } else if (pickerType === 'clean') {
    filters = [
      { name: 'All supported files', extensions: [...VIDEO_EXTS, ...AUDIO_EXTS, ...IMAGE_EXTS, ...PDF_EXTS].map((v) => v.slice(1)) },
      { name: 'Video files', extensions: [...VIDEO_EXTS].map((v) => v.slice(1)) },
      { name: 'Image files', extensions: [...IMAGE_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  } else {
    filters = [
      { name: 'Supported files', extensions: [...SUPPORTED_INPUT_EXTS].map((v) => v.slice(1)) },
      { name: 'All files', extensions: ['*'] }
    ]
  }

  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Select input files',
    properties: ['openFile', 'multiSelections'],
    filters
  })
  if (result.canceled || !result.filePaths || result.filePaths.length === 0) {
    return { ok: false, canceled: true }
  }
  return { ok: true, paths: result.filePaths }
})

secureHandle('file:pick-output-dir', null, async () => {
  if (!mainWindow) return { ok: false, error: 'Window is not ready.' }
  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Select output folder',
    properties: ['openDirectory', 'createDirectory']
  })
  if (result.canceled || !result.filePaths || result.filePaths.length === 0) {
    return { ok: false, canceled: true }
  }
  return { ok: true, path: result.filePaths[0] }
})

secureHandle('convert:capabilities', null, async () => {
  return getConvertCapabilities()
})

secureHandle('clean-pc:busy-apps', null, async () => {
  return getCleanPcBusyApps()
})

secureHandle('clean-pc:close-busy-apps', null, async () => {
  return closeCleanPcBusyApps()
})

secureHandle('clean-pc:run', isOptionalPlainObject, async (event, payload = {}) => {
  return runCleanPcTask(payload)
})

secureHandle('app:cache-stats', null, async () => {
  return getAppCacheStats()
})

secureHandle('app:clean-cache', null, async () => {
  return cleanAppCache()
})

secureHandle('download:status', isOptionalPlainObject, async (event, payload = {}) => {
  return getDownloadStatus()
})

secureHandle('download:tiktok', isOptionalPlainObject, async (event, payload = {}) => {
  return runMediaDownload({ ...payload, platform: 'tiktok' }, event)
})

secureHandle('download:run', isOptionalPlainObject, async (event, payload = {}) => {
  return runMediaDownload(payload, event)
})

secureHandle('download:probe', isOptionalPlainObject, async (event, payload = {}) => {
  return probeDownloadSource(payload)
})

secureHandle('download:restore', isOptionalPlainObject, async (event, payload = {}) => {
  return restoreDownloadFromStore(
    String(payload.storePath || ''),
    String(payload.outputDir || ''),
    String(payload.fileName || '')
  )
})

secureHandle('resize:video', isOptionalPlainObject, async (event, payload = {}) => {
  const inputPath = String(payload.inputPath || '')
  const outputDir = String(payload.outputDir || '')
  const outputSubdir = sanitizeFolderName(payload.outputSubdir || '')
  const settings = payload.settings && typeof payload.settings === 'object' ? payload.settings : {}

  if (!inputPath || !fs.existsSync(inputPath)) {
    return { ok: false, error: 'Input video not found.' }
  }
  if (!outputDir || !fs.existsSync(outputDir)) {
    return { ok: false, error: 'Output directory not found.' }
  }
  const finalOutputDir = buildOutputLocation(outputDir, outputSubdir)
  return runResizeVideoTask({ inputPath, finalOutputDir, settings })
})

secureHandle('resize:image', isOptionalPlainObject, async (event, payload = {}) => {
  const inputPath = String(payload.inputPath || '')
  const outputDir = String(payload.outputDir || '')
  const outputSubdir = sanitizeFolderName(payload.outputSubdir || '')
  const settings = payload.settings && typeof payload.settings === 'object' ? payload.settings : {}

  if (!inputPath || !fs.existsSync(inputPath)) {
    return { ok: false, error: 'Input image not found.' }
  }
  if (!outputDir || !fs.existsSync(outputDir)) {
    return { ok: false, error: 'Output directory not found.' }
  }
  const finalOutputDir = buildOutputLocation(outputDir, outputSubdir)
  return runResizeImageTask({ inputPath, finalOutputDir, settings })
})

secureHandle('resize:restore', isOptionalPlainObject, async (event, payload = {}) => {
  return restoreResizeFromStore(
    String(payload.storePath || ''),
    String(payload.outputDir || ''),
    String(payload.fileName || '')
  )
})

secureHandle('compress:run', isOptionalPlainObject, async (event, payload = {}) => {
  const jobType = String(payload.jobType || '').toLowerCase()
  const mode = String(payload.mode || '').toLowerCase()
  const inputPath = String(payload.inputPath || '')
  const outputDir = String(payload.outputDir || '')
  const outputSubdir = sanitizeFolderName(payload.outputSubdir || '')
  const settings = payload.settings && typeof payload.settings === 'object' ? payload.settings : {}

  if (!inputPath || !fs.existsSync(inputPath)) {
    return { ok: false, error: 'Input file not found.' }
  }
  if (!outputDir || !fs.existsSync(outputDir)) {
    return { ok: false, error: 'Output directory not found.' }
  }
  const finalOutputDir = buildOutputLocation(outputDir, outputSubdir)

  if (jobType === 'clean') return runCleanMetadataTask({ inputPath, finalOutputDir, settings })
  if (jobType === 'compress-file') return runArchiveTask({ inputPath, finalOutputDir, settings })
  if (jobType === 'compress-image') return runImageTask({ inputPath, finalOutputDir, settings })
  if (jobType === 'compress-pdf') return runPdfTask({ inputPath, finalOutputDir, settings })
  if (jobType === 'compress-video') return runVideoTask({ inputPath, finalOutputDir, settings })

  if (!['mp3', 'mp4', 'image'].includes(mode)) {
    return { ok: false, error: 'Unsupported convert mode.' }
  }

  return runConvertTask({ mode, inputPath, finalOutputDir, settings })
})

secureHandle('process:stop', null, async () => {
  return stopActiveProcess()
})

secureHandle('metadata:check', isOptionalPlainObject, async (event, payload = {}) => {
  const paths = Array.isArray(payload.paths)
    ? payload.paths
    : (payload.path ? [payload.path] : [])
  if (paths.length === 0) return { ok: false, error: 'No input files provided.' }

  const results = []
  for (const filePath of paths) {
    if (!filePath || !fs.existsSync(filePath)) {
      return { ok: false, error: `Input file not found: ${path.basename(filePath || 'unknown')}` }
    }
    if (!SUPPORTED_INPUT_EXTS.has(path.extname(filePath).toLowerCase())) {
      return { ok: false, error: `Unsupported file type for metadata scan: ${path.basename(filePath)}` }
    }
    const res = await scanMetadataWithExifTool(filePath)
    if (!res.ok) {
      return {
        ok: false,
        error: `${res.error || 'Metadata scan failed.'} File: ${path.basename(filePath)}`,
        stderr: res.stderr
      }
    }
    res.filePath = filePath
    results.push(res)
  }

  return { ok: true, results }
})


