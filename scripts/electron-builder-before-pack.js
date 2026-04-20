const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

function toPosix(input) {
  return String(input || '').replace(/\\/g, '/')
}

function hashFile(filePath) {
  const buffer = fs.readFileSync(filePath)
  return crypto.createHash('sha256').update(buffer).digest('hex')
}

function listJsFilesRecursive(dirPath, rootDir, out = []) {
  if (!fs.existsSync(dirPath)) return out
  const entries = fs.readdirSync(dirPath, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name)
    if (entry.isDirectory()) {
      listJsFilesRecursive(fullPath, rootDir, out)
      continue
    }
    if (!entry.isFile()) continue
    if (!entry.name.toLowerCase().endsWith('.js')) continue
    out.push(toPosix(path.relative(rootDir, fullPath)))
  }
  return out
}

exports.default = async function beforePack(context) {
  const appDir = context?.appDir
    || context?.packager?.appDir
    || context?.packager?.projectDir
    || process.cwd()
  if (!appDir || typeof appDir !== 'string') {
    throw new Error('beforePack could not resolve appDir.')
  }
  // Do not fingerprint package.json because electron-builder can rewrite it during packing.
  const targets = new Set(['main.js', 'preload.js'])
  for (const rel of listJsFilesRecursive(path.join(appDir, 'src', 'js'), appDir)) {
    targets.add(rel)
  }

  const files = {}
  for (const rel of [...targets].sort()) {
    const fullPath = path.join(appDir, rel)
    if (!fs.existsSync(fullPath)) continue
    files[rel] = hashFile(fullPath)
  }

  const manifest = {
    version: 1,
    algorithm: 'sha256',
    generatedAt: new Date().toISOString(),
    fileCount: Object.keys(files).length,
    files
  }

  const manifestPath = path.join(appDir, 'integrity-manifest.json')
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8')
  console.log(`[integrity] Manifest written: ${manifestPath} (${manifest.fileCount} files)`)
}
