const fs = require('fs')
const path = require('path')
const { flipFuses, FuseVersion, FuseV1Options } = require('@electron/fuses')

function getBinaryPath(context) {
  const platform = context.electronPlatformName
  const appOutDir = context.appOutDir
  if (platform === 'win32') {
    const exeName = `${context.packager.appInfo.productFilename}.exe`
    return path.join(appOutDir, exeName)
  }
  if (platform === 'linux') {
    return path.join(appOutDir, context.packager.appInfo.productFilename)
  }
  if (platform === 'darwin') {
    const appName = `${context.packager.appInfo.productFilename}.app`
    return path.join(appOutDir, appName, 'Contents', 'MacOS', context.packager.appInfo.productFilename)
  }
  throw new Error(`Unsupported platform for fuses: ${platform}`)
}

exports.default = async function afterPack(context) {
  const binaryPath = getBinaryPath(context)
  if (!fs.existsSync(binaryPath)) {
    throw new Error(`Electron binary not found for fuse flipping: ${binaryPath}`)
  }

  await flipFuses(binaryPath, {
    version: FuseVersion.V1,
    [FuseV1Options.RunAsNode]: false,
    [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
    [FuseV1Options.EnableNodeCliInspectArguments]: false,
    [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
    [FuseV1Options.OnlyLoadAppFromAsar]: true
  })

  console.log(`[fuses] Hardened binary: ${binaryPath}`)
}
