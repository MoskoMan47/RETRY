const fs = require('fs')
const path = require('path')

function fail(message) {
  console.error(`\n[release-readiness] FAIL: ${message}`)
  process.exitCode = 1
}

function ok(message) {
  console.log(`[release-readiness] OK: ${message}`)
}

function warn(message) {
  console.warn(`[release-readiness] WARN: ${message}`)
}

function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function getSigningEnv() {
  const cscLink = process.env.CSC_LINK || process.env.WIN_CSC_LINK || ''
  const cscPassword = process.env.CSC_KEY_PASSWORD || process.env.WIN_CSC_KEY_PASSWORD || ''
  return {
    cscLink: String(cscLink || '').trim(),
    cscPassword: String(cscPassword || '').trim()
  }
}

function main() {
  const packagePath = path.join(process.cwd(), 'package.json')
  if (!fs.existsSync(packagePath)) {
    fail('package.json was not found in project root.')
    return
  }

  const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'))
  if (!hasText(pkg.version)) {
    fail('Package version is missing.')
    return
  }
  ok(`Version detected: ${pkg.version}`)

  const signing = getSigningEnv()
  if (!hasText(signing.cscLink)) {
    fail('Code signing certificate path is missing. Set CSC_LINK (or WIN_CSC_LINK).')
  } else {
    ok('Code signing certificate path is configured.')
  }

  if (!hasText(signing.cscPassword)) {
    fail('Code signing certificate password is missing. Set CSC_KEY_PASSWORD (or WIN_CSC_KEY_PASSWORD).')
  } else {
    ok('Code signing password is configured.')
  }

  const updateUrl = String(process.env.METARETRY_UPDATE_URL || '').trim()
  if (!hasText(updateUrl)) {
    warn('METARETRY_UPDATE_URL is not set. Auto-update checks will stay disabled at runtime.')
  } else if (!/^https:\/\//i.test(updateUrl)) {
    fail('METARETRY_UPDATE_URL must start with https://')
  } else {
    ok(`Auto-update source configured: ${updateUrl}`)
  }

  const ghToken = String(process.env.GH_TOKEN || '').trim()
  if (!hasText(ghToken)) {
    warn('GH_TOKEN is not set. Publishing release artifacts to GitHub will be unavailable.')
  } else {
    ok('GH_TOKEN detected for release publishing.')
  }

  const hadFailure = process.exitCode && process.exitCode !== 0
  if (!hadFailure) {
    console.log('\n[release-readiness] All required security checks passed.')
  }
}

try {
  main()
} catch (error) {
  fail(error && error.message ? error.message : String(error))
}
