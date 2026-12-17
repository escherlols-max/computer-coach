const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('coach', {
  close: () => ipcRenderer.send('win:close'),
  setPanelRect: (r) => ipcRenderer.send('panel-rect', r),
  setPaneRect: (r) => ipcRenderer.send('pane-rect', r),
  setLang: (lang) => ipcRenderer.send('coach:lang', lang),
  onCursor: (cb) => ipcRenderer.on('cursor', (_e, p) => cb(p)),
  onToggleCoach: (cb) => ipcRenderer.on('toggle-coach', () => cb()),
  onShotClean: (cb) => ipcRenderer.on('shot-clean', () => cb()),
  openInCoach: (url) => ipcRenderer.invoke('coach:open', url),
  checkApp: (id) => ipcRenderer.invoke('app:check', id),
  installApp: (id) => ipcRenderer.invoke('app:install', id),
  showInstaller: () => ipcRenderer.invoke('app:show-installer'),
  sysInfo: () => ipcRenderer.invoke('sys:info'),
  signOutWeb: () => ipcRenderer.invoke('web:sign-out'),
  onAppStatus: (cb) => ipcRenderer.on('app-status', (_e, s) => cb(s)),
  setTarget: (t) => ipcRenderer.send('coach:target', t),
  onTargetRect: (cb) => ipcRenderer.on('target-rect', (_e, r) => cb(r)),
  onDownload: (cb) => ipcRenderer.on('download', (_e, d) => cb(d)),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  loadProgress: () => ipcRenderer.invoke('progress:load'),
  saveProgress: (data) => ipcRenderer.invoke('progress:save', data)
});
