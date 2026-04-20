// settings.js — full logic
// DO NOT modify any existing app.js code

const Settings = (() => {

  // -- STATE --
  let dirty = false;
  let originalState = {};
  let currentState = {};
  let pendingAvatarData = '';

  // -- DEFAULT CONFIG --
  const DEFAULTS = {
    username: '7saveen_',
    displayName: '',
    lang: 'en',
    fontFamily: 'Outfit',
    fontSize: 13,
    uiZoom: 100,
    notifProcessing: true,
    notifErrors: true,
    notifSound: true,
    notifVolume: 70,
    selectedSound: 'pulse',
    themeMode: 'dark',
    accentColor: '#4f6ef7',
    colorBg: '#090a10',
    colorSurface: '#0e0f18',
    autoUpdate: true,
    hwAccel: true,
    threads: 'auto',
    usageData: false,
    crashReports: true
  };

  const DARK_THEME = {
    bg: '#090a10',
    s1: '#0e0f18',
    s2: '#13141f',
    s3: '#181926',
    line: '#1d1f2e',
    line2: '#252739',
    blue: '#4f6ef7',
    on: '#eaecff',
    mid: '#5c6080',
    dim: '#30334a',
    green: '#32c87a',
    red: '#df5050',
    gold: '#c49438',
    teal: '#2ab8a8'
  };

  const LIGHT_THEME = {
    bg: '#f4f7ff',
    s1: '#ffffff',
    s2: '#eef3ff',
    s3: '#e2e9fb',
    line: '#d1dbf0',
    line2: '#bac8e4',
    blue: '#3f63d9',
    on: '#141c2d',
    mid: '#4c5f87',
    dim: '#6d7fa4',
    green: '#2ca96a',
    red: '#ce4957',
    gold: '#b58931',
    teal: '#219f93'
  };

  function q(sel) { return document.querySelector(sel); }
  function qa(sel) { return document.querySelectorAll(sel); }

  function getUiCopy() {
    const lang = q('#settingsLang')?.value || originalState.lang || currentState.lang || 'en';
    if (lang === 'ar') {
      return {
        save: 'حفظ التغييرات',
        saved: 'تم الحفظ',
        checking: 'جارٍ التحقق...',
        checkNow: 'تحقق الآن',
        checkedNow: 'آخر تحقق: الآن'
      };
    }
    if (lang === 'fr') {
      return {
        save: 'Enregistrer',
        saved: 'Enregistre',
        checking: 'Verification...',
        checkNow: 'Verifier',
        checkedNow: 'Derniere verification : a l’instant'
      };
    }
    return {
      save: 'Save Changes',
      saved: 'Saved',
      checking: 'Checking...',
      checkNow: 'Check Now',
      checkedNow: 'Last checked: just now'
    };
  }

  function previewLanguage(lang, persist = false) {
    if (typeof window.setAppLanguage === 'function') {
      window.setAppLanguage(lang, { persist });
    }
  }

  function getDeviceUuid() {
    let uuid = localStorage.getItem('metaretry_uuid');
    if (!uuid) {
      uuid = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : `metaretry-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
      localStorage.setItem('metaretry_uuid', uuid);
    }
    return uuid;
  }

  function getSettingsStorageKey() {
    return `metaretry_settings::${getDeviceUuid()}`;
  }

  // -- LOAD from localStorage --
  function load() {
    const key = getSettingsStorageKey();
    const scopedRaw = localStorage.getItem(key);
    if (scopedRaw) {
      const scoped = JSON.parse(scopedRaw || '{}');
      const merged = Object.assign({}, DEFAULTS, scoped);
      merged.lang = ['en', 'fr'].includes(merged.lang) ? merged.lang : 'en';
      merged.fontFamily = getFontForLanguage(merged.lang);
      return merged;
    }
    // One-time fallback from legacy global key.
    const legacy = JSON.parse(localStorage.getItem('metaretry_settings') || '{}');
    const merged = Object.assign({}, DEFAULTS, legacy);
    merged.lang = ['en', 'fr'].includes(merged.lang) ? merged.lang : 'en';
    merged.fontFamily = getFontForLanguage(merged.lang);
    localStorage.setItem(key, JSON.stringify(merged));
    return merged;
  }

  // -- SAVE to localStorage --
  function save(state) {
    const next = {
      ...state,
      lang: ['en', 'fr'].includes(state.lang) ? state.lang : 'en',
      fontFamily: getFontForLanguage(state.lang)
    };
    localStorage.setItem(getSettingsStorageKey(), JSON.stringify(next));
    applyTheme(next);
  }

  function withDerived(state) {
    const mode = state.themeMode || 'dark';
    if (mode === 'auto') {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      return { ...state, _resolvedMode: prefersDark ? 'dark' : 'light' };
    }
    return { ...state, _resolvedMode: mode };
  }

  function buildFontStack(fontName) {
    switch (String(fontName || '').trim()) {
      case 'IBM Plex Mono':
        return "'IBM Plex Mono', 'Cascadia Mono', Consolas, monospace";
      case 'JetBrains Mono':
        return "'JetBrains Mono', 'Cascadia Code', Consolas, monospace";
      case 'Geist':
        return "'Geist', 'Outfit', 'Segoe UI', sans-serif";
      case 'Fira Code':
        return "'Fira Code', 'Cascadia Code', Consolas, monospace";
      case 'Outfit':
      default:
        return "'Outfit', 'Segoe UI', sans-serif";
    }
  }

  function getFontForLanguage(lang) {
    return lang === 'fr' ? 'Geist' : 'Outfit';
  }

  // -- APPLY THEME live --
  function applyTheme(state) {
    const derived = withDerived(state);
    const base = derived._resolvedMode === 'light' ? LIGHT_THEME : DARK_THEME;
    const root = document.documentElement;
    const bg = state.colorBg || base.bg;
    const s1 = state.colorSurface || base.s1;
    const s2 = base.s2;
    const s3 = base.s3;
    const line = base.line;
    const line2 = base.line2;
    const on = base.on;
    const mid = base.mid;
    const dim = base.dim;

    root.style.setProperty('--bg', bg);
    root.style.setProperty('--s1', s1);
    root.style.setProperty('--s2', s2);
    root.style.setProperty('--s3', s3);
    root.style.setProperty('--line', line);
    root.style.setProperty('--line2', line2);
    root.style.setProperty('--on', on);
    root.style.setProperty('--mid', mid);
    root.style.setProperty('--dim', dim);

    // Keep both naming systems in sync so light/dark affects the whole UI.
    root.style.setProperty('--bg2', s1);
    root.style.setProperty('--bg3', s2);
    root.style.setProperty('--bg4', s3);
    root.style.setProperty('--border', line);
    root.style.setProperty('--border2', line2);
    root.style.setProperty('--text', on);
    root.style.setProperty('--text2', mid);
    root.style.setProperty('--text3', dim);
    root.style.setProperty('--green', base.green);
    root.style.setProperty('--red', base.red);
    root.style.setProperty('--gold', base.gold);
    root.style.setProperty('--teal', base.teal);

    const accent = state.accentColor && state.accentColor !== 'gradient' ? state.accentColor : base.blue;
    root.style.setProperty('--blue', accent);
    root.style.setProperty('--blue-s', hexToRgba(accent, 0.08));
    root.style.setProperty('--blue-m', hexToRgba(accent, 0.18));
    root.style.setProperty('--blue-b', hexToRgba(accent, 0.32));
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent2', accent);
    root.style.setProperty('--accent-glow', hexToRgba(accent, 0.15));
    root.style.setProperty('--surface', s1);
    root.style.setProperty('--card', s2);
    root.style.setProperty('--acc-s', hexToRgba(accent, 0.08));
    root.style.setProperty('--acc-m', hexToRgba(accent, 0.18));

    document.body.style.fontFamily = buildFontStack(state.fontFamily);
    document.documentElement.style.setProperty('--app-font-size', `${Math.max(11, Math.min(17, Number(state.fontSize || 13)))}px`);
    applyFontScale(Number(state.fontSize || 13));
    const zoomScale = Math.max(0.8, Math.min(1.3, Number(state.uiZoom || 100) / 100));
    if (window.metaretry && typeof window.metaretry.setZoomFactor === 'function') {
      window.metaretry.setZoomFactor(zoomScale);
    }
  }

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function applyFontScale(fontPx) {
    const scale = Math.max(0.8, Math.min(1.4, Number(fontPx || 13) / 13));
    const nodes = document.querySelectorAll('body *:not(script):not(style)');
    nodes.forEach((el) => {
      const computed = window.getComputedStyle(el);
      if (!computed || computed.display === 'none') return;
      const current = parseFloat(computed.fontSize);
      if (!Number.isFinite(current) || current <= 0) return;
      if (!el.dataset.baseFontSize) {
        el.dataset.baseFontSize = String(current);
      }
      const base = parseFloat(el.dataset.baseFontSize || String(current));
      if (!Number.isFinite(base) || base <= 0) return;
      el.style.fontSize = `${Math.max(8, base * scale)}px`;
    });
  }

  function setToggle(id, val) {
    const el = q(`#${id}`);
    if (!el) return;
    val ? el.classList.add('on') : el.classList.remove('on');
  }

  function selectSound(name) {
    qa('#soundList .sound-item').forEach((item) => {
      item.classList.toggle('selected', item.dataset.sound === name);
    });
  }

  function selectAccent(color) {
    qa('#themeGrid .theme-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.color === color);
    });
  }

  function getNotificationPermission() {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission || 'default';
  }

  function updateNotificationPermissionUi() {
    const textEl = q('#notifPermissionText');
    const btn = q('#btnRequestNotifPermission');
    if (!textEl || !btn) return;

    const permission = getNotificationPermission();
    if (permission === 'granted') {
      textEl.textContent = 'Desktop alerts are enabled for this app.';
      btn.textContent = 'Enabled';
      btn.disabled = true;
      return;
    }
    if (permission === 'denied') {
      textEl.textContent = 'Notifications are blocked in Windows settings.';
      btn.textContent = 'Blocked';
      btn.disabled = true;
      return;
    }
    if (permission === 'unsupported') {
      textEl.textContent = 'Desktop notifications are not supported in this environment.';
      btn.textContent = 'Unavailable';
      btn.disabled = true;
      return;
    }
    textEl.textContent = 'Permission required to show desktop alerts';
    btn.textContent = 'Enable';
    btn.disabled = false;
  }

  function updateSaveButtonState() {
    const btn = q('#settingsSave');
    if (!btn) return;
    btn.disabled = !dirty;
  }

  function renderUserIdentity(state) {
    const username = (state.username || 'user').trim() || 'user';
    const initials = username.slice(0, 2).toUpperCase();
    const sidebarName = q('#user-name');
    const sidebarAvatar = q('#user-initials');
    const avatarInitials = q('#avatarInitials');

    if (sidebarName) sidebarName.textContent = username;
    if (avatarInitials) avatarInitials.textContent = initials;

    const avatarData = state.avatarData || '';
    if (sidebarAvatar) {
      if (avatarData) {
        sidebarAvatar.style.backgroundImage = `url('${avatarData}')`;
        sidebarAvatar.style.backgroundSize = 'cover';
        sidebarAvatar.style.backgroundPosition = 'center';
        sidebarAvatar.style.color = 'transparent';
        sidebarAvatar.textContent = '';
      } else {
        sidebarAvatar.style.backgroundImage = '';
        sidebarAvatar.style.backgroundSize = '';
        sidebarAvatar.style.backgroundPosition = '';
        sidebarAvatar.style.color = '';
        sidebarAvatar.textContent = initials;
      }
    }

    const settingsAvatar = q('#settingsAvatar');
    if (settingsAvatar) {
      const old = settingsAvatar.querySelector('img');
      if (old) old.remove();
      if (avatarData) {
        const img = document.createElement('img');
        img.src = avatarData;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%;position:absolute;inset:0;';
        settingsAvatar.appendChild(img);
      }
    }
  }

  function markDirty() {
    dirty = true;
    q('#unsavedDot')?.classList.add('show');
    q('#unsavedHint')?.classList.add('show');
    updateSaveButtonState();
  }

  function clearDirty() {
    dirty = false;
    q('#unsavedDot')?.classList.remove('show');
    q('#unsavedHint')?.classList.remove('show');
    updateSaveButtonState();
  }

  function formatBytes(bytes) {
    const value = Number(bytes || 0);
    if (!Number.isFinite(value) || value <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = value;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit += 1;
    }
    const decimals = unit === 0 ? 0 : size >= 10 ? 1 : 2;
    return `${size.toFixed(decimals)} ${units[unit]}`;
  }

  function setCacheUi({ label = '—', bytes = 0, hint = 'Download History and stored videos are preserved.' } = {}) {
    const sizeEl = q('#settingsCacheSize');
    const hintEl = q('#settingsCacheHint');
    const fillEl = q('#settingsCacheFill');
    if (sizeEl) sizeEl.textContent = label;
    if (hintEl) hintEl.textContent = hint;
    if (fillEl) {
      const pct = Math.max(2, Math.min(100, (Number(bytes || 0) / (1024 * 1024 * 512)) * 100));
      fillEl.style.width = Number(bytes || 0) > 0 ? `${pct}%` : '0%';
    }
  }

  async function refreshCacheStats() {
    if (!window.metaretry || typeof window.metaretry.getCacheStats !== 'function') {
      setCacheUi({ label: 'Unavailable', hint: 'Cache tools are not available in this build.' });
      return;
    }
    try {
      const stats = await window.metaretry.getCacheStats();
      if (!stats || stats.ok === false) throw new Error(stats?.error || 'Cache stats unavailable.');
      setCacheUi({
        label: stats.label || formatBytes(stats.bytes),
        bytes: stats.bytes,
        hint: 'Download History and stored videos are preserved.'
      });
    } catch {
      setCacheUi({ label: 'Error', hint: 'Could not read cache size right now.' });
    }
  }

  async function cleanCache() {
    const btn = q('#btnCleanCache');
    if (!window.metaretry || typeof window.metaretry.cleanAppCache !== 'function') {
      setCacheUi({ label: 'Unavailable', hint: 'Cache tools are not available in this build.' });
      return;
    }
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Cleaning...';
    }
    try {
      const result = await window.metaretry.cleanAppCache();
      if (!result || result.ok === false) throw new Error(result?.error || 'Cache clean failed.');
      setCacheUi({
        label: result.label || '0 B',
        bytes: result.afterBytes || 0,
        hint: `Cleaned ${result.cleanedLabel || formatBytes(result.cleanedBytes)}. History storage was not touched.`
      });
    } catch {
      setCacheUi({ label: 'Error', hint: 'Could not clean cache. Some files may be locked by Windows.' });
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Clean Cache';
      }
    }
  }

  function resetDefaultsPreserveProfile() {
    const profile = {
      username: currentState.username,
      displayName: currentState.displayName,
      avatarData: pendingAvatarData || currentState.avatarData
    };
    const next = { ...DEFAULTS, ...profile };
    currentState = next;
    populate(next);
    markDirty();
  }

  // -- POPULATE UI --
  function populate(state) {
    q('#settingsUsername').value = state.username;
    q('#settingsDisplayName').value = state.displayName;
    pendingAvatarData = state.avatarData || '';
    renderUserIdentity(state);

    const uuid = getDeviceUuid();
    q('#userUUID').textContent = uuid;

    q('#settingsLang').value = state.lang;
    q('#settingsFont').value = state.fontFamily;
    q('#settingsFontSize').value = state.fontSize;
    q('#fontSizeVal').textContent = `${state.fontSize}px`;
    q('#settingsZoom').value = Number(state.uiZoom ?? 100);
    q('#zoomVal').textContent = `${Number(state.uiZoom ?? 100)}%`;

    setToggle('notifProcessing', state.notifProcessing);
    setToggle('notifErrors', state.notifErrors);
    setToggle('notifSound', state.notifSound);
    q('#notifVolume').value = Number(state.notifVolume ?? 70);
    q('#notifVolumeVal').textContent = `${Number(state.notifVolume ?? 70)}%`;
    selectSound(state.selectedSound);
    updateNotificationPermissionUi();

    q('#settingsMode').value = state.themeMode;
    q('#colorBg').value = state.colorBg;
    q('#colorBgHex').value = state.colorBg;
    q('#colorSurface').value = state.colorSurface;
    q('#colorSurfaceHex').value = state.colorSurface;
    selectAccent(state.accentColor);

    setToggle('settingsAutoUpdate', state.autoUpdate);
    setToggle('settingsHWAccel', state.hwAccel);
    q('#settingsThreads').value = state.threads;
    setToggle('settingsUsageData', state.usageData);
    setToggle('settingsCrashReports', state.crashReports);

    applyTheme(state);
    previewLanguage(state.lang, false);
  }

  // -- READ UI -> state object --
  function readUI() {
    return {
      username: q('#settingsUsername').value,
      displayName: q('#settingsDisplayName').value,
      avatarData: pendingAvatarData || '',
      lang: q('#settingsLang').value,
      fontFamily: q('#settingsFont').value,
      fontSize: parseInt(q('#settingsFontSize').value, 10),
      uiZoom: parseInt(q('#settingsZoom').value, 10),
      notifProcessing: q('#notifProcessing').classList.contains('on'),
      notifErrors: q('#notifErrors').classList.contains('on'),
      notifSound: q('#notifSound').classList.contains('on'),
      notifVolume: parseInt(q('#notifVolume').value, 10),
      selectedSound: q('#soundList .sound-item.selected')?.dataset.sound || 'pulse',
      themeMode: q('#settingsMode').value,
      accentColor: q('#themeGrid .theme-chip.active')?.dataset.color || '#4f6ef7',
      colorBg: q('#colorBg').value,
      colorSurface: q('#colorSurface').value,
      autoUpdate: q('#settingsAutoUpdate').classList.contains('on'),
      hwAccel: q('#settingsHWAccel').classList.contains('on'),
      threads: q('#settingsThreads').value,
      usageData: q('#settingsUsageData').classList.contains('on'),
      crashReports: q('#settingsCrashReports').classList.contains('on')
    };
  }

  // -- OPEN --
  function open() {
    currentState = load();
    originalState = Object.assign({}, currentState);
    populate(currentState);
    clearDirty();
    q('#settingsOverlay')?.classList.add('open');
    void refreshCacheStats();
  }

  // -- CLOSE --
  function close() {
    if (dirty) {
      q('#unsavedDialogOverlay')?.classList.add('show');
    } else {
      q('#settingsOverlay')?.classList.remove('open');
    }
  }

  // -- SAVE --
  function doSave() {
    if (!dirty) return;
    const state = readUI();
    save(state);
    previewLanguage(state.lang, false);
    renderUserIdentity(state);
    clearDirty();
    const btn = q('#settingsSave');
    if (!btn) return;
    const ui = getUiCopy();
    btn.textContent = ui.saved;
    btn.classList.add('saved');
    setTimeout(() => {
      btn.textContent = ui.save;
      btn.classList.remove('saved');
    }, 2000);
  }

  // -- NOTIFICATION SOUND (Web Audio) --
  function playNotifSound(type) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const sounds = {
        pulse: { type: 'sine', freq: 880, duration: 0.3 },
        chime: { type: 'triangle', freq: 660, duration: 0.5 },
        alert: { type: 'square', freq: 440, duration: 0.2 },
        done: { type: 'sine', freq: 523, duration: 0.4 }
      };
      const s = sounds[type] || sounds.pulse;
      osc.type = s.type;
      osc.frequency.setValueAtTime(s.freq, ctx.currentTime);
      const volumePercent = parseInt(q('#notifVolume')?.value || '70', 10);
      const volume = Math.max(0, Math.min(1, volumePercent / 100));
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + s.duration);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + s.duration);
    } catch {
      // Audio not available.
    }
  }

  function bindEvents() {
    q('#btn-open-settings')?.addEventListener('click', open);
    q('#settingsClose')?.addEventListener('click', close);
    q('#settingsCancel')?.addEventListener('click', close);

    q('#dlgDiscard')?.addEventListener('click', () => {
      applyTheme(originalState);
      previewLanguage(originalState.lang || 'en', false);
      dirty = false;
      q('#unsavedDialogOverlay')?.classList.remove('show');
      q('#settingsOverlay')?.classList.remove('open');
      clearDirty();
    });

    q('#dlgSave')?.addEventListener('click', () => {
      doSave();
      q('#unsavedDialogOverlay')?.classList.remove('show');
      q('#settingsOverlay')?.classList.remove('open');
    });

    q('#settingsSave')?.addEventListener('click', doSave);

    q('#btnRequestNotifPermission')?.addEventListener('click', async () => {
      if (!('Notification' in window)) {
        updateNotificationPermissionUi();
        return;
      }
      try {
        await Notification.requestPermission();
      } catch {
        // ignore
      }
      updateNotificationPermissionUi();
    });

    q('#btnResetTheme')?.addEventListener('click', () => {
      q('#settingsMode').value = 'dark';
      q('#colorBg').value = DEFAULTS.colorBg;
      q('#colorBgHex').value = DEFAULTS.colorBg;
      q('#colorSurface').value = DEFAULTS.colorSurface;
      q('#colorSurfaceHex').value = DEFAULTS.colorSurface;
      selectAccent(DEFAULTS.accentColor);
      applyTheme({
        ...readUI(),
        themeMode: DEFAULTS.themeMode,
        accentColor: DEFAULTS.accentColor,
        colorBg: DEFAULTS.colorBg,
        colorSurface: DEFAULTS.colorSurface
      });
      markDirty();
    });

    qa('.s-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        qa('.s-tab').forEach((t) => t.classList.remove('active'));
        qa('.s-pane').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        q(`#s-tab-${tab.dataset.tab}`)?.classList.add('active');
      });
    });

    qa('.s-toggle').forEach((toggle) => {
      toggle.addEventListener('click', () => {
        toggle.classList.toggle('on');
        markDirty();
      });
    });

    qa('.s-select, .s-input').forEach((el) => {
      if (el.id === 'settingsLang') return;
      el.addEventListener('change', markDirty);
      el.addEventListener('input', markDirty);
    });

    q('#settingsLang')?.addEventListener('change', function onLangChange() {
      const nextFont = getFontForLanguage(this.value);
      const fontSelect = q('#settingsFont');
      if (fontSelect) fontSelect.value = nextFont;
      document.body.style.fontFamily = buildFontStack(nextFont);
      previewLanguage(this.value, false);
      markDirty();
    });

    q('#settingsLang')?.addEventListener('input', function onLangInput() {
      const nextFont = getFontForLanguage(this.value);
      const fontSelect = q('#settingsFont');
      if (fontSelect) fontSelect.value = nextFont;
      document.body.style.fontFamily = buildFontStack(nextFont);
      previewLanguage(this.value, false);
      markDirty();
    });

    q('#notifVolume')?.addEventListener('input', function onVolInput() {
      q('#notifVolumeVal').textContent = `${this.value}%`;
      markDirty();
    });

    q('#settingsFontSize')?.addEventListener('input', function onInput() {
      q('#fontSizeVal').textContent = `${this.value}px`;
      document.documentElement.style.setProperty('--app-font-size', `${this.value}px`);
      applyFontScale(Number(this.value));
      markDirty();
    });

    q('#settingsZoom')?.addEventListener('input', function onZoomInput() {
      q('#zoomVal').textContent = `${this.value}%`;
      const zoomScale = Math.max(0.8, Math.min(1.3, Number(this.value) / 100));
      if (window.metaretry && typeof window.metaretry.setZoomFactor === 'function') {
        window.metaretry.setZoomFactor(zoomScale);
      }
      markDirty();
    });

    q('#btnCleanCache')?.addEventListener('click', cleanCache);

    q('#settingsMode')?.addEventListener('change', function onModeChange() {
      const mode = this.value;
      const resolved = withDerived({ ...readUI(), themeMode: mode })._resolvedMode;
      const defaults = resolved === 'light' ? LIGHT_THEME : DARK_THEME;
      q('#colorBg').value = defaults.bg;
      q('#colorBgHex').value = defaults.bg;
      q('#colorSurface').value = defaults.s1;
      q('#colorSurfaceHex').value = defaults.s1;
      applyTheme({
        ...readUI(),
        themeMode: mode,
        colorBg: defaults.bg,
        colorSurface: defaults.s1
      });
      markDirty();
    });

    q('#settingsFont')?.addEventListener('change', function onFontChange() {
      document.body.style.fontFamily = buildFontStack(this.value);
      markDirty();
    });

    qa('.theme-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        qa('.theme-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        if (chip.dataset.color !== 'gradient') {
          document.documentElement.style.setProperty('--blue', chip.dataset.color);
        }
        markDirty();
      });
    });

    q('#colorBg')?.addEventListener('input', function onBgInput() {
      q('#colorBgHex').value = this.value;
      document.documentElement.style.setProperty('--bg', this.value);
      markDirty();
    });

    q('#colorBgHex')?.addEventListener('input', function onBgHexInput() {
      if (/^#[0-9a-fA-F]{6}$/.test(this.value)) {
        q('#colorBg').value = this.value;
        document.documentElement.style.setProperty('--bg', this.value);
      }
      markDirty();
    });

    q('#colorSurface')?.addEventListener('input', function onSurfaceInput() {
      q('#colorSurfaceHex').value = this.value;
      document.documentElement.style.setProperty('--s1', this.value);
      markDirty();
    });

    q('#colorSurfaceHex')?.addEventListener('input', function onSurfaceHexInput() {
      if (/^#[0-9a-fA-F]{6}$/.test(this.value)) {
        q('#colorSurface').value = this.value;
        document.documentElement.style.setProperty('--s1', this.value);
      }
      markDirty();
    });

    qa('.sound-item').forEach((item) => {
      item.addEventListener('click', () => {
        qa('.sound-item').forEach((s) => s.classList.remove('selected'));
        item.classList.add('selected');
        markDirty();
      });
    });

    qa('.play-btn[data-play]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.textContent = 'x';
        btn.classList.add('playing');
        playNotifSound(btn.dataset.play);
        setTimeout(() => {
          btn.textContent = '>';
          btn.classList.remove('playing');
        }, 1200);
      });
    });

    q('#settingsAvatar')?.addEventListener('click', () => {
      q('#avatarFileInput')?.click();
    });

    q('#avatarFileInput')?.addEventListener('change', function onAvatarChange() {
      if (!(this.files && this.files[0])) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        pendingAvatarData = e.target.result;
        renderUserIdentity({
          ...readUI(),
          avatarData: pendingAvatarData
        });
        markDirty();
      };
      reader.readAsDataURL(this.files[0]);
    });

    q('#btnExportSettings')?.addEventListener('click', () => {
      const data = JSON.stringify(load(), null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'metaretry-settings.json';
      a.click();
    });

    q('#btnResetDefaults')?.addEventListener('click', () => {
      resetDefaultsPreserveProfile();
    });

    q('#btnCheckUpdate')?.addEventListener('click', function onCheck() {
      const ui = getUiCopy();
      this.textContent = ui.checking;
      setTimeout(() => {
        this.textContent = ui.checkNow;
        q('#lastCheckedText').textContent = ui.checkedNow;
      }, 2000);
    });
  }

  function init() {
    bindEvents();
    const state = load();
    // Keep sidebar identity visible even if settings modal was never opened.
    renderUserIdentity(state);
    applyTheme(state);
    updateNotificationPermissionUi();
    void refreshCacheStats();
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener('change', () => {
        const state = load();
        if (state.themeMode === 'auto') applyTheme(state);
      });
    }
    clearDirty();
  }

  return { init, open, close };
})();

document.addEventListener('DOMContentLoaded', Settings.init);
