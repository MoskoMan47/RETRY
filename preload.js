const { contextBridge, ipcRenderer, webFrame } = require('electron')

contextBridge.exposeInMainWorld('metaretry', {
  // Window controls
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close'),

  // Navigation
  navigate: (page) => ipcRenderer.send('navigate', page),
  getStartupReadiness: () => ipcRenderer.invoke('app:startup-readiness'),
  getUpdateStatus: () => ipcRenderer.invoke('app:update-status'),
  checkForUpdates: () => ipcRenderer.invoke('app:update-check'),
  downloadUpdate: () => ipcRenderer.invoke('app:update-download'),
  installDownloadedUpdate: (payload) => ipcRenderer.invoke('app:update-install', payload || {}),
  getClientOpenSound: () => ipcRenderer.invoke('app:client-open-sound'),
  getClientMusicSource: (payload) => ipcRenderer.invoke('app:client-music-source', payload || {}),
  getClientClickSound: () => ipcRenderer.invoke('app:client-click-sound'),
  getClientHoverSound: () => ipcRenderer.invoke('app:client-hover-sound'),
  openExternal: (url) => ipcRenderer.send('open-external', url),
  openPath: (targetPath) => ipcRenderer.invoke('file:open-path', targetPath),
  showPath: (targetPath) => ipcRenderer.invoke('file:show-path', targetPath),
  deletePath: (targetPath) => ipcRenderer.invoke('file:delete-path', targetPath),
  pickInputFile: (payload) => ipcRenderer.invoke('file:pick-input', payload || {}),
  pickOutputDir: () => ipcRenderer.invoke('file:pick-output-dir'),
  runCompress: (payload) => ipcRenderer.invoke('compress:run', payload || {}),
  getConvertCapabilities: () => ipcRenderer.invoke('convert:capabilities'),
  getCleanPcBusyApps: () => ipcRenderer.invoke('clean-pc:busy-apps'),
  closeCleanPcBusyApps: () => ipcRenderer.invoke('clean-pc:close-busy-apps'),
  runCleanPc: (payload) => ipcRenderer.invoke('clean-pc:run', payload || {}),
  getCacheStats: () => ipcRenderer.invoke('app:cache-stats'),
  cleanAppCache: () => ipcRenderer.invoke('app:clean-cache'),
  getDownloadStatus: (payload) => ipcRenderer.invoke('download:status', payload || {}),
  downloadTikTok: (payload) => ipcRenderer.invoke('download:tiktok', payload || {}),
  downloadMedia: (payload) => ipcRenderer.invoke('download:run', payload || {}),
  probeDownload: (payload) => ipcRenderer.invoke('download:probe', payload || {}),
  restoreDownload: (payload) => ipcRenderer.invoke('download:restore', payload || {}),
  resizeVideo: (payload) => ipcRenderer.invoke('resize:video', payload || {}),
  resizeImage: (payload) => ipcRenderer.invoke('resize:image', payload || {}),
  restoreResize: (payload) => ipcRenderer.invoke('resize:restore', payload || {}),
  onDownloadProgress: (callback) => {
    if (typeof callback !== 'function') return () => {}
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('download:progress', listener)
    return () => ipcRenderer.removeListener('download:progress', listener)
  },
  onUpdateStatus: (callback) => {
    if (typeof callback !== 'function') return () => {}
    const listener = (_event, payload) => callback(payload)
    ipcRenderer.on('app:update-status', listener)
    return () => ipcRenderer.removeListener('app:update-status', listener)
  },
  cleanMetadata: (payload) => ipcRenderer.invoke('compress:run', payload || {}),
  checkMetadata: (payload) => ipcRenderer.invoke('metadata:check', payload || {}),
  stopCurrentProcess: () => ipcRenderer.invoke('process:stop'),
  setZoomFactor: (factor) => {
    const value = Number(factor)
    const safe = Math.max(0.8, Math.min(1.3, Number.isFinite(value) ? value : 1))
    webFrame.setZoomFactor(safe)
  }
})
