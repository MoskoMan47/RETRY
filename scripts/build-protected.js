const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')
const JavaScriptObfuscator = require('javascript-obfuscator')

const ROOT = path.resolve(__dirname, '..')
const JS_DIR = path.join(ROOT, 'src', 'js')
const BACKUP_DIR = path.join(ROOT, '.build-obfuscation-backup')
const INTEGRITY_MANIFEST = path.join(ROOT, 'integrity-manifest.json')
let hadIntegrityManifestBeforeBuild = false

const STATIC_TARGETS = [
  path.join(ROOT, 'main.js'),
  path.join(ROOT, 'preload.js')
]

function listJsFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return []
  const stack = [dirPath]
  const out = []
  while (stack.length > 0) {
    const current = stack.pop()
    const entries = fs.readdirSync(current, { withFileTypes: true })
    for (const entry of entries) {
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) {
        stack.push(full)
        continue
      }
      if (entry.isFile() && full.toLowerCase().endsWith('.js')) {
        out.push(full)
      }
    }
  }
  return out
}

function listAllFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return []
  const stack = [dirPath]
  const out = []
  while (stack.length > 0) {
    const current = stack.pop()
    const entries = fs.readdirSync(current, { withFileTypes: true })
    for (const entry of entries) {
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) {
        stack.push(full)
        continue
      }
      if (entry.isFile()) out.push(full)
    }
  }
  return out
}

function toRelative(fullPath) {
  return path.relative(ROOT, fullPath).replace(/\\/g, '/')
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true })
}

function copyToBackup(fullPath) {
  const rel = toRelative(fullPath)
  const backupPath = path.join(BACKUP_DIR, rel)
  ensureDir(path.dirname(backupPath))
  fs.copyFileSync(fullPath, backupPath)
}

function restoreFromBackup() {
  if (!fs.existsSync(BACKUP_DIR)) return
  const all = listAllFiles(BACKUP_DIR)
  for (const backupFile of all) {
    const rel = path.relative(BACKUP_DIR, backupFile)
    const original = path.join(ROOT, rel)
    ensureDir(path.dirname(original))
    fs.copyFileSync(backupFile, original)
  }
  fs.rmSync(BACKUP_DIR, { recursive: true, force: true })
}

function obfuscateFile(fullPath) {
  const source = fs.readFileSync(fullPath, 'utf8')
  const result = JavaScriptObfuscator.obfuscate(source, {
    compact: true,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.2,
    deadCodeInjection: false,
    stringArray: true,
    stringArrayThreshold: 0.85,
    stringArrayEncoding: ['base64'],
    splitStrings: true,
    splitStringsChunkLength: 8,
    transformObjectKeys: true,
    numbersToExpressions: true,
    simplify: true,
    unicodeEscapeSequence: false,
    identifierNamesGenerator: 'hexadecimal',
    renameGlobals: false,
    sourceMap: false,
    target: 'node'
  })
  fs.writeFileSync(fullPath, result.getObfuscatedCode(), 'utf8')
}

function getBuildArgs() {
  const cliArgs = process.argv.slice(2)
  return cliArgs.length > 0 ? cliArgs : ['--win']
}

function runElectronBuilder(args) {
  const builderCli = path.join(ROOT, 'node_modules', 'electron-builder', 'out', 'cli', 'cli.js')
  if (!fs.existsSync(builderCli)) {
    throw new Error('electron-builder CLI was not found. Run npm install first.')
  }
  execFileSync(process.execPath, [builderCli, ...args], { stdio: 'inherit', cwd: ROOT })
}

function run() {
  const targets = [...new Set([...STATIC_TARGETS, ...listJsFiles(JS_DIR)])]
  if (targets.length === 0) {
    throw new Error('No JavaScript files found for obfuscation.')
  }

  if (fs.existsSync(BACKUP_DIR)) {
    fs.rmSync(BACKUP_DIR, { recursive: true, force: true })
  }

  for (const filePath of targets) {
    if (!fs.existsSync(filePath)) continue
    copyToBackup(filePath)
    obfuscateFile(filePath)
  }
  hadIntegrityManifestBeforeBuild = fs.existsSync(INTEGRITY_MANIFEST)
  if (fs.existsSync(INTEGRITY_MANIFEST)) {
    copyToBackup(INTEGRITY_MANIFEST)
  }

  runElectronBuilder(getBuildArgs())
}

try {
  run()
} catch (error) {
  console.error('[build:protected] Failed:', error && error.message ? error.message : error)
  process.exitCode = 1
} finally {
  try {
    restoreFromBackup()
    if (!hadIntegrityManifestBeforeBuild && fs.existsSync(INTEGRITY_MANIFEST)) {
      fs.rmSync(INTEGRITY_MANIFEST, { force: true })
    }
  } catch (restoreError) {
    console.error('[build:protected] Restore failed:', restoreError && restoreError.message ? restoreError.message : restoreError)
    process.exitCode = 1
  }
}
