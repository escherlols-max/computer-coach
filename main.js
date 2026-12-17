const { app, BrowserWindow, WebContentsView, ipcMain, shell, screen, globalShortcut, desktopCapturer, session } = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const https = require('https');
const os = require('os');
const { execFile, execFileSync } = require('child_process');

// Google flags the "Electron" token in embedded browsers; present as plain Chrome.
app.userAgentFallback = app.userAgentFallback.replace(/\s?Electron\/[\d.]+/, '');
// Ask websites for English pages whatever the Windows language, so the buttons match the
// lessons and the slides ("Next", "I agree", "Continue with Google").
const PAGE_LANGS = 'en-US,en;q=0.9';

/* Windows 11 is build 22000 and later: its Start button sits in the middle of the taskbar. */
const isWin11 = () => process.platform === 'win32' && Number(String(os.release()).split('.')[2] || 0) >= 22000;

const progressPath = () => path.join(app.getPath('userData'), 'progress.json');
const startUrl = 'file:///' + path.join(__dirname, 'start.html').replace(/\\/g, '/');
const isStartPage = (url) => String(url).startsWith('file:///') && String(url).endsWith('/start.html');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const isHttps = (url) => { try { return new URL(url).protocol === 'https:'; } catch (_) { return false; } };

const TOOLBAR_H = 56;
const PANEL_W = 452 + 14 + 14;

/* Apps the lessons need. The installer runs only after its SHA-256 matches the checksum Apache publishes. */
const APPS = {
  openoffice: {
    urls: [
      'https://downloads.apache.org/openoffice/4.1.17/binaries/en-US/Apache_OpenOffice_4.1.17_Win_x86_install_en-US.exe',
      'https://sourceforge.net/projects/openofficeorg.mirror/files/4.1.17/binaries/en-US/Apache_OpenOffice_4.1.17_Win_x86_install_en-US.exe/download',
      'https://archive.apache.org/dist/openoffice/4.1.17/binaries/en-US/Apache_OpenOffice_4.1.17_Win_x86_install_en-US.exe'
    ],
    sha256: 'dd56646e4cb7183c9144b9ee1c9ae1f4d24edbb5a92b04f5d9573ac00f80a992',
    file: 'Apache_OpenOffice_4.1.17_Win_x86_install_en-US.exe',
    /* The download is an NSIS wrapper around the MSI setup. These are the switches Apache itself uses
       for an unattended install (openoffice/devtools/Microsoft Store/Parameters.txt): /S silent wrapper,
       /NCRC skip the wrapper's CRC (we already checked SHA-256), /GUILEVEL=qn no setup UI,
       /POSTREMOVE=ON delete the unpacked files afterwards, /PARAM2 passed on to setup.exe. */
    args: ['/S', '/NCRC', '/GUILEVEL=qn', '/POSTREMOVE=ON', '/PARAM2="/norestart"'],
    paths: [
      'C:\\Program Files\\OpenOffice 4\\program\\soffice.exe',
      'C:\\Program Files (x86)\\OpenOffice 4\\program\\soffice.exe'
    ],
    reg: 'HKLM\\SOFTWARE\\OpenOffice'
  }
};

function appInstalled(id) {
  const a = APPS[id];
  if (!a) return false;
  for (const p of a.paths) {
    try { if (fs.existsSync(p)) return true; } catch (_) { /* keep checking */ }
  }
  try {
    const out = execFileSync('reg', ['query', a.reg, '/s'], { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] });
    if (/soffice\.exe/i.test(out)) return true;
  } catch (_) { /* key absent */ }
  return false;
}

/* Downloads with resume: a dropped connection continues from where it stopped.
   Redirects are followed (SourceForge always redirects to a mirror), at most 10 in a row,
   and each attempt settles once, so a timeout and a stream error cannot start two retries
   writing to the same file. */
const MAX_REDIRECTS = 10;
function downloadFile(url, dest, onProgress) {
  const onDisk = () => (fs.existsSync(dest) ? fs.statSync(dest).size : 0);
  const attempt = (from, tries, target, hops) => new Promise((resolve, reject) => {
    let settled = false;
    let out = null;
    const settle = (fn) => { if (settled) return false; settled = true; fn(); return true; };
    const retry = (e) => settle(() => {
      // Measure the file only after the write stream has closed, so bytes still in flight
      // are not written twice when the next attempt resumes.
      const next = () => {
        const at = onDisk();
        if (dryLog) fs.appendFileSync(dryLog, `retry ${e.code || ''} ${e.message} resume-from ${at} tries-left ${tries}\n`);
        if (tries > 0) resolve(attempt(at, tries - 1, url, 0)); else reject(e);
      };
      if (out && !out.closed) { out.once('close', next); out.destroy(); } else next();
    });
    const headers = { 'User-Agent': 'TroLyHocMayTinh' };
    if (from > 0) headers.Range = `bytes=${from}-`;
    let req;
    try { req = https.get(target, { headers }); } catch (e) { return reject(e); }
    req.on('response', (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        let next;
        try { next = new URL(res.headers.location, target).toString(); } catch (e) { return settle(() => reject(e)); }
        if (!isHttps(next)) return settle(() => reject(new Error('redirect to non-https')));
        if (hops >= MAX_REDIRECTS) return settle(() => reject(new Error('too many redirects')));
        return settle(() => resolve(attempt(from, tries, next, hops + 1)));
      }
      if (res.statusCode === 416) { res.resume(); return settle(() => resolve(attempt(0, tries, url, 0))); }
      if (res.statusCode !== 200 && res.statusCode !== 206) { res.resume(); return settle(() => reject(new Error('http ' + res.statusCode))); }
      const resuming = from > 0 && res.statusCode === 206;
      const length = Number(res.headers['content-length'] || 0);
      const total = length + (resuming ? from : 0);
      out = fs.createWriteStream(dest, { flags: resuming ? 'a' : 'w' });
      let got = resuming ? from : 0;
      res.on('data', (c) => { got += c.length; onProgress(total ? Math.floor((got / total) * 100) : 0); });
      res.on('aborted', () => retry(new Error('aborted')));
      res.on('error', retry);
      out.on('error', retry);
      out.on('finish', () => {
        if (total && got < total) return retry(new Error('short read'));
        settle(() => resolve(got));
      });
      res.pipe(out);
    });
    req.setTimeout(60000, () => req.destroy(new Error('timeout')));
    req.on('error', retry);
  });
  return attempt(onDisk(), 6, url, 0);
}

async function downloadFrom(urls, dest, onProgress) {
  let lastError = null;
  for (const url of urls) {
    try { return await downloadFile(url, dest, onProgress); } catch (e) { lastError = e; }
  }
  throw lastError || new Error('no url');
}

function sha256File(file) {
  return new Promise((resolve, reject) => {
    const h = crypto.createHash('sha256');
    fs.createReadStream(file)
      .on('data', (c) => h.update(c))
      .on('end', () => resolve(h.digest('hex')))
      .on('error', reject);
  });
}

const dryLog = process.env.APP_DRY_RUN ? path.join(app.getPath('temp'), 'coach-dryrun.log') : null;

let installBusy = false;
let lastInstaller = null;

function localInstaller(a) {
  const dirs = [process.env.PORTABLE_EXECUTABLE_DIR, path.dirname(process.execPath), app.getPath('downloads')].filter(Boolean);
  for (const d of dirs) {
    const f = path.join(d, a.file);
    try { if (fs.existsSync(f)) return f; } catch (_) { /* keep looking */ }
  }
  return null;
}
async function installApp(id, dryRun) {
  const a = APPS[id];
  if (!a || installBusy) return false;
  installBusy = true;
  const send = (state, extra) => {
    if (win && !win.isDestroyed()) win.webContents.send('app-status', { id, state, ...(extra || {}) });
    if (dryLog) fs.appendFileSync(dryLog, `${state} ${JSON.stringify(extra || {})}\n`);
  };
  let dest = null;
  try {
    if (appInstalled(id)) { send('done'); return true; }
    // A teacher can put the installer next to the app (for example on the USB stick the
    // app is copied from), so a whole class does not download 143 MB at the same time.
    const local = localInstaller(a);
    let got = 0;
    let actual = '';
    if (local && (await sha256File(local)).toLowerCase() === a.sha256.toLowerCase()) {
      dest = local;
      actual = a.sha256;
      got = fs.statSync(local).size;
    } else {
      const dir = app.getPath('downloads');
      fs.mkdirSync(dir, { recursive: true });
      dest = path.join(dir, a.file);

      let lastPct = -1;
      got = await downloadFrom(a.urls, dest, (pct) => {
        if (pct !== lastPct) { lastPct = pct; send('downloading', { percent: pct }); }
      });

      send('verifying');
      actual = await sha256File(dest);
      if (actual.toLowerCase() !== a.sha256.toLowerCase()) {
        fs.rmSync(dest, { force: true });
        send('failed', { reason: 'checksum' });
        return false;
      }
    }
    lastInstaller = dest;
    send('verified', { sha256: actual, bytes: got });
    if (dryRun) return true;

    send('installing');
    // Pressing "No" on the Windows permission prompt is Win32 error 1223 (ERROR_CANCELLED).
    // Check the number, not the message: the message is translated on Vietnamese Windows.
    const ps = `try { $p = Start-Process -FilePath '${dest.replace(/'/g, "''")}' -ArgumentList '${a.args.join(' ').replace(/'/g, "''")}' -Wait -PassThru -ErrorAction Stop; exit $p.ExitCode } `
      + `catch { $n = $_.Exception.NativeErrorCode; if (-not $n -and $_.Exception.InnerException) { $n = $_.Exception.InnerException.NativeErrorCode }; if ($n -eq 1223) { exit 1223 }; exit 1 }`;
    const code = await new Promise((resolve) => {
      execFile('powershell', ['-NoProfile', '-NonInteractive', '-Command', ps], { windowsHide: true }, (err) => {
        resolve(err ? (typeof err.code === 'number' ? err.code : 1) : 0);
      });
    });
    if (code === 1223) { send('failed', { reason: 'cancelled' }); return false; }
    // The wrapper can exit before the MSI setup it started has finished, so wait for OpenOffice
    // to appear: up to 10 minutes after a clean exit, 3 minutes after any other exit code.
    const ok = code === 0 || code === 3010;
    const deadline = Date.now() + (ok ? 10 : 3) * 60 * 1000;
    while (!appInstalled(id) && Date.now() < deadline) await sleep(5000);
    if (!appInstalled(id)) {
      send('failed', { reason: ok ? 'not-detected' : 'install', code });
      return false;
    }
    send('done');
    return true;
  } catch (e) {
    send('failed', { reason: 'network', detail: String(e && e.message || e) });
    return false;
  } finally {
    installBusy = false;
  }
}

let win = null;       // transparent overlay (coach panel + halo + beacon)
let bwin = null;      // coach browser window (toolbar)
let bview = null;     // page view inside the browser window
let panelRect = null;
let lastIgnore = null;
let cursorTimer = null;
let targetPoll = null;
let targetBusy = false;
let currentTarget = null;

function createWindow() {
  const b = screen.getPrimaryDisplay().workArea;

  win = new BrowserWindow({
    x: b.x, y: b.y, width: b.width, height: b.height,
    transparent: true,
    frame: false,
    resizable: false,
    movable: false,
    hasShadow: false,
    backgroundColor: '#00000000',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });

  win.setAlwaysOnTop(true, 'screen-saver');
  win.once('ready-to-show', () => win.show());
  // Closing the coach (Alt+F4, or "Close window" on the taskbar) quits the whole app,
  // so the browser window cannot be left behind holding the single-instance lock.
  win.on('closed', () => {
    win = null;
    if (bwin && !bwin.isDestroyed()) bwin.destroy();
    app.quit();
  });

  const hash = (process.env.SHOT_HASH || '').replace(/^#/, '');
  const fileUrl = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/')
    + (process.env.SHOT ? '?shot=1' + (process.env.SHOT_FLAGS ? '&' + process.env.SHOT_FLAGS : '') : '')
    + (hash ? '#' + hash : '');
  win.loadURL(fileUrl).catch((e) => console.error('loadURL failed', e));

  // Cursor tracking + click-through everywhere except the coach panel.
  cursorTimer = setInterval(() => {
    if (!win || win.isDestroyed() || !win.isVisible() || win.isMinimized()) return;
    const p = screen.getCursorScreenPoint();
    const x = p.x - b.x, y = p.y - b.y;
    const inside = !!panelRect && x >= panelRect.x && x <= panelRect.x + panelRect.w && y >= panelRect.y && y <= panelRect.y + panelRect.h;
    const ignore = !inside;
    if (ignore !== lastIgnore) {
      win.setIgnoreMouseEvents(ignore, { forward: true });
      lastIgnore = ignore;
    }
    win.webContents.send('cursor', { x, y, inside });
  }, 40);

  if (process.env.SHOT) {
    win.webContents.once('did-finish-load', async () => {
      try {
        if (process.env.SHOT_URL) {
          openInCoach(process.env.SHOT_URL);
          await sleep(2500);
          if (currentTarget) await runTargetPoll();
        }
        await sleep(Number(process.env.SHOT_DELAY || 1200));
        if (process.env.SHOT_CLEAN) {
          let payload = { toolbar: null, page: null };
          const captureBrowser = async () => {
            const cb = bwin.getContentBounds();
            const vb = bview.getBounds();
            const ob = win.getBounds();
            const tb = await bwin.webContents.capturePage();
            const pg = await bview.webContents.capturePage();
            return {
              toolbar: tb.toDataURL(),
              page: pg.toDataURL(),
              rect: { x: cb.x - ob.x, y: cb.y - ob.y, w: cb.width, h: cb.height },
              pageRect: { x: cb.x + vb.x - ob.x, y: cb.y + vb.y - ob.y, w: vb.width, h: vb.height }
            };
          };
          if (bview && !bwin.isMinimized()) {
            for (let i = 0; i < 6; i++) {
              try { payload = await captureBrowser(); break; } catch (_) { await sleep(500); }
            }
          }
          win.webContents.send('shot-bg', payload);
        } else if (process.env.SHOT_BG) {
          win.hide();
          const sources = await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: b.width, height: b.height } });
          if (sources[0]) win.webContents.send('shot-bg', sources[0].thumbnail.toDataURL());
          win.show();
        }
        await sleep(900);
        const img = await win.webContents.capturePage();
        fs.writeFileSync(process.env.SHOT_OUT || 'shot.png', img.toPNG());
      } catch (e) { console.error('shot failed', e); }
      app.exit(0);
    });
  }
}

/* ---------------- coach browser ---------------- */
function layoutBrowser() {
  if (!bwin || !bview) return;
  const [w, h] = bwin.getContentSize();
  bview.setBounds({ x: 0, y: TOOLBAR_H, width: w, height: Math.max(0, h - TOOLBAR_H) });
}

function sendNavState() {
  if (!bwin || !bview) return;
  const wc = bview.webContents;
  bwin.webContents.send('browser:state', {
    url: wc.getURL(),
    title: wc.getTitle(),
    canBack: wc.navigationHistory.canGoBack(),
    canForward: wc.navigationHistory.canGoForward()
  });
}

function createBrowserWindow() {
  const b = screen.getPrimaryDisplay().workArea;
  bwin = new BrowserWindow({
    x: b.x, y: b.y,
    width: Math.max(640, b.width - PANEL_W), height: b.height,
    frame: false,
    title: 'Trình duyệt của Trợ lý',
    backgroundColor: '#ffffff',
    show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true }
  });
  bview = new WebContentsView({ webPreferences: { contextIsolation: true, sandbox: true } });
  bwin.contentView.addChildView(bview);
  layoutBrowser();
  bwin.on('resize', layoutBrowser);
  bwin.webContents.loadFile('browser.html');

  const wc = bview.webContents;
  wc.setWindowOpenHandler(({ url }) => {
    if (isHttps(url) || isStartPage(url)) wc.loadURL(url).catch(() => {});
    return { action: 'deny' };
  });
  wc.on('will-navigate', (e, url) => { if (!isHttps(url) && !isStartPage(url)) e.preventDefault(); });
  let loadFailed = false;
  const pushUrl = () => { if (win && !win.isDestroyed()) win.webContents.send('browser:url', wc.getURL()); };
  wc.on('did-navigate', () => { sendNavState(); pushUrl(); });
  wc.on('did-navigate-in-page', () => { sendNavState(); pushUrl(); });
  wc.on('did-finish-load', () => {
    sendNavState();
    pushUrl();
    const ok = !loadFailed;
    loadFailed = false;
    if (ok && win && !win.isDestroyed()) win.webContents.send('net-ok');
  });
  wc.on('did-fail-load', (_e, errorCode, _desc, _url, isMainFrame) => {
    if (isMainFrame && errorCode !== -3 && win && !win.isDestroyed()) {
      loadFailed = true;
      win.webContents.send('net-error');
    }
  });

  bwin.on('close', (e) => { e.preventDefault(); bwin.minimize(); });
}

function openInCoach(url) {
  if (!isHttps(url)) return false;
  if (!bwin) createBrowserWindow();
  if (!bwin.isVisible() || bwin.isMinimized()) bwin.show();
  bview.webContents.loadURL(url).catch(() => {});
  sendNavState();
  return true;
}

/* ---------------- site permissions ----------------
   Electron grants every permission request unless the app says otherwise. Pages in the coach
   browser get copy-to-clipboard and full screen; only the AI chat sites get the microphone
   (for voice input); nothing gets the camera, location or notifications. */
const MIC_SITES = ['chatgpt.com', 'chat.deepseek.com', 'gemini.google.com'];
const hostOf = (u) => { try { return new URL(u).hostname; } catch (_) { return ''; } };
const onSite = (host, list) => list.some((d) => host === d || host.endsWith('.' + d));
const ALWAYS_OK = ['clipboard-sanitized-write', 'fullscreen'];

function lockPermissions(ses) {
  ses.setPermissionRequestHandler((wc, permission, callback, details) => {
    if (ALWAYS_OK.includes(permission)) return callback(true);
    if (permission === 'media') {
      const host = hostOf((details && details.requestingUrl) || (wc && wc.getURL()) || '');
      const types = (details && details.mediaTypes) || [];
      return callback(onSite(host, MIC_SITES) && !types.includes('video'));
    }
    callback(false);
  });
  ses.setPermissionCheckHandler((_wc, permission, origin, details) => {
    if (ALWAYS_OK.includes(permission)) return true;
    if (permission === 'media') return onSite(hostOf(origin), MIC_SITES) && !(details && details.mediaType === 'video');
    return false;
  });
}

/* ---------------- in-page target highlighting ---------------- */
function highlightFn(hints) {
  const prev = window.__coachEl;
  const restore = () => {
    if (!prev) return;
    prev.style.outline = prev.__coachOutline || '';
    prev.style.outlineOffset = prev.__coachOffset || '';
    prev.style.borderRadius = prev.__coachRadius || '';
    prev.style.boxShadow = prev.__coachShadow || '';
    window.__coachEl = null;
  };
  if (!hints) { restore(); return null; }
  const visible = (c) => {
    const r = c.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return false;
    const cs = getComputedStyle(c);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0;
  };
  let el = null;
  // A selector match counts only if it can be seen: ChatGPT keeps a hidden <textarea>
  // next to its real message box.
  for (const sel of hints.selectors || []) {
    let all = [];
    try { all = Array.from(document.querySelectorAll(sel)); } catch (e) { all = []; }
    el = all.find(visible) || null;
    if (el) break;
  }
  if (!el) {
    const needles = (hints.texts || []).map((s) => s.toLowerCase());
    const cands = Array.from(document.querySelectorAll('a,button,[role=button],input[type=submit],input[type=button],div,span,label,textarea,[contenteditable=true]'));
    const textOf = (c) => ((c.innerText || c.value || c.getAttribute('aria-label') || c.getAttribute('placeholder') || '') + '').trim().toLowerCase();
    const area = (c) => { const r = c.getBoundingClientRect(); return r.width * r.height; };
    let best = null;
    for (const pass of ['exact', 'contains']) {
      for (const c of cands) {
        if (!visible(c)) continue;
        const txt = textOf(c);
        if (!txt) continue;
        const hit = pass === 'exact' ? needles.some((n) => txt === n) : needles.some((n) => txt.length < 60 && txt.includes(n));
        if (hit && (!best || area(c) < area(best))) best = c;
      }
      if (best) break;
    }
    el = best;
  }
  if (!el) return null;
  if (window.__coachScrollKey !== hints.key) {
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    window.__coachScrollKey = hints.key;
  }
  if (window.__coachEl !== el) {
    restore();
    el.__coachOutline = el.style.outline;
    el.__coachOffset = el.style.outlineOffset;
    el.__coachRadius = el.style.borderRadius;
    el.__coachShadow = el.style.boxShadow;
    el.style.outline = '3px solid #F0A21A';
    el.style.outlineOffset = '3px';
    el.style.borderRadius = '6px';
    el.style.boxShadow = '0 0 0 1px #17223B';
    window.__coachEl = el;
  }
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

async function runTargetPoll() {
  if (!currentTarget || !bview || !bwin || targetBusy) return;
  targetBusy = true;
  try {
    const r = await bview.webContents.executeJavaScript('(' + highlightFn.toString() + ')(' + JSON.stringify(currentTarget) + ')', true);
    if (!win || win.isDestroyed()) return;
    if (!r) { win.webContents.send('target-rect', null); return; }
    const cb = bwin.getContentBounds();
    const vb = bview.getBounds();
    const ob = win.getBounds();
    win.webContents.send('target-rect', {
      x: cb.x + vb.x + r.x - ob.x,
      y: cb.y + vb.y + r.y - ob.y,
      w: r.w, h: r.h
    });
  } catch (_) { /* page not ready or navigating */ }
  finally { targetBusy = false; }
}

function setTarget(t) {
  currentTarget = t;
  if (targetPoll) { clearInterval(targetPoll); targetPoll = null; }
  if (!t) {
    if (bview && !bview.webContents.isDestroyed()) {
      bview.webContents.executeJavaScript('(' + highlightFn.toString() + ')(null)', true).catch(() => {});
    }
    if (win && !win.isDestroyed()) win.webContents.send('target-rect', null);
    return;
  }
  runTargetPoll();
  targetPoll = setInterval(runTargetPoll, 700);
}

function toggleVisible() {
  if (!win || win.isDestroyed()) return;
  if (win.isVisible() && !win.isMinimized()) win.hide();
  else { win.show(); win.focus(); }
  if (bwin && !bwin.isDestroyed()) bwin.webContents.send('coach-state', win.isVisible() && !win.isMinimized());
}

const gotLock = process.env.SHOT ? true : app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => { if (win && !win.isDestroyed()) { win.show(); win.focus(); } });

  app.whenReady().then(() => {
    ipcMain.on('win:minimize', () => win && !win.isDestroyed() && win.minimize());
    ipcMain.on('win:hide', () => win && !win.isDestroyed() && win.hide());
    ipcMain.on('win:close', () => { if (bwin && !bwin.isDestroyed()) bwin.destroy(); if (win && !win.isDestroyed()) win.close(); });
    ipcMain.on('panel-rect', (_e, r) => { panelRect = r; });
    ipcMain.on('coach:target', (_e, t) => setTarget(t));
    ipcMain.on('coach:lang', (_e, lang) => {
      const l = lang === 'en' ? 'en' : 'vi';
      if (bwin && !bwin.isDestroyed()) bwin.webContents.send('lang', l);
      if (bview && !bview.webContents.isDestroyed() && isStartPage(bview.webContents.getURL())) {
        bview.webContents.loadURL(startUrl + '?lang=' + l).catch(() => {});
      }
    });
    ipcMain.on('coach:ready', (_e, lang) => {
      if (bwin) return;
      createBrowserWindow();
      bwin.show();
      bview.webContents.loadURL(startUrl + '?lang=' + (lang === 'en' ? 'en' : 'vi')).catch(() => {});
    });
    ipcMain.handle('coach:open', (_e, url) => openInCoach(url));
    ipcMain.handle('app:check', (_e, id) => appInstalled(id));
    ipcMain.handle('app:install', (_e, id) => { installApp(id, false); return true; });
    ipcMain.handle('app:show-installer', () => {
      const f = lastInstaller || localInstaller(APPS.openoffice);
      if (f) shell.showItemInFolder(f); else shell.openPath(app.getPath('downloads'));
      return true;
    });
    ipcMain.handle('sys:info', () => ({ win11: isWin11() }));
    /* A new learner sits down at a shared computer: sign the last learner out of every
       website (Gmail, ChatGPT, DeepSeek) by clearing what the coach browser remembers. */
    ipcMain.handle('web:sign-out', async () => {
      try {
        await session.defaultSession.clearStorageData();
        await session.defaultSession.clearCache();
      } catch (_) { return false; }
      if (bview && !bview.webContents.isDestroyed()) {
        try { bview.webContents.navigationHistory.clear(); } catch (_) { /* older Electron */ }
        bview.webContents.loadURL(startUrl).catch(() => {});
      }
      return true;
    });

    ipcMain.on('browser:nav', (_e, { action, arg }) => {
      if (!bwin || !bview) return;
      const wc = bview.webContents;
      if (action === 'back') wc.goBack();
      else if (action === 'forward') wc.goForward();
      else if (action === 'reload') wc.reload();
      else if (action === 'home') wc.loadURL(startUrl).catch(() => {});
      else if (action === 'go' && isHttps(arg)) wc.loadURL(arg).catch(() => {});
      else if (action === 'search') wc.loadURL('https://www.google.com/search?q=' + encodeURIComponent(String(arg || ''))).catch(() => {});
      else if (action === 'external') { const u = wc.getURL(); if (isHttps(u)) shell.openExternal(u); }
      else if (action === 'coach') toggleVisible();
      else if (action === 'hide') {
        const was = bwin.isVisible() && !bwin.isMinimized();
        bwin.minimize();
        if (was && win && !win.isDestroyed()) win.webContents.send('browser:hidden');
      }
      sendNavState();
    });

    ipcMain.handle('open-external', (_e, url) => {
      if (isHttps(String(url))) { shell.openExternal(String(url)); return true; }
      return false;
    });

    ipcMain.handle('progress:load', () => {
      try { return JSON.parse(fs.readFileSync(progressPath(), 'utf8')); } catch (_) { return null; }
    });
    ipcMain.handle('progress:save', (_e, data) => {
      // Write a temporary file and rename it, so a power cut mid-write cannot erase everyone's progress.
      try {
        const tmp = progressPath() + '.tmp';
        fs.writeFileSync(tmp, JSON.stringify(data));
        fs.renameSync(tmp, progressPath());
        return true;
      } catch (_) { return false; }
    });

    app.on('session-created', (s) => {
      s.on('will-download', (_e, item) => {
        item.once('done', (_ev, state) => {
          const payload = { name: item.getFilename(), state, path: item.getSavePath() };
          if (win && !win.isDestroyed()) win.webContents.send('download', payload);
          if (bwin && !bwin.isDestroyed()) bwin.webContents.send('download', payload);
        });
      });
    });

    lockPermissions(session.defaultSession);
    session.defaultSession.setUserAgent(app.userAgentFallback, PAGE_LANGS);
    globalShortcut.register('Control+Alt+H', toggleVisible);
    createWindow();
    if (process.env.APP_DRY_RUN) {
      process.on('uncaughtException', (e) => { fs.appendFileSync(dryLog, `uncaught ${(e && e.stack) || e}\n`); app.exit(3); });
      process.on('unhandledRejection', (e) => { fs.appendFileSync(dryLog, `unhandled ${(e && e.stack) || e}\n`); });
      installApp('openoffice', true).then((ok) => {
        fs.appendFileSync(dryLog, `result ${ok} installed ${appInstalled('openoffice')}\n`);
        app.exit(ok ? 0 : 1);
      });
    }
  });

  app.on('window-all-closed', () => app.quit());
  app.on('will-quit', () => {
    globalShortcut.unregisterAll();
    if (cursorTimer) clearInterval(cursorTimer);
    if (targetPoll) clearInterval(targetPoll);
  });
}