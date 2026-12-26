import { GbCore, Button, romKey } from './vendor/c-boy.js';

const $ = (id) => document.getElementById(id);

const stageEl = $('stage');
const deviceEl = $('device');
const screenEl = $('screen');
const lcdEl = $('lcd');
const lcdCtx = lcdEl.getContext('2d', { alpha: false });
lcdCtx.imageSmoothingEnabled = false;

const overlayEl = $('overlay');
const libraryEl = $('library');
const statusEl = $('status');
const pauseEl = $('pausemenu');

/* ------------------------------------------------------------------ */
/* Official game catalog (developers.openai.com/modretro)              */
/* ------------------------------------------------------------------ */

const OFFICIAL_BASE = 'https://developers.openai.com';

const CATALOG = [
  { title: 'FlapGPT', file: 'flapgpt.gb', path: '/modretro/roms/flapgpt.gb' },
  { title: 'Ash & Oath', file: 'ash-and-oath-campaign.gbc', path: '/modretro/roms/ash-and-oath-campaign.gbc' },
  { title: 'Codex Land', file: 'codex-land-three-levels-preview-008.gbc', path: '/modretro/roms/codex-land-three-levels-preview-008.gbc' },
  { title: 'Arc Pocket', file: 'arc-pocket-v2.gb', path: '/modretro/roms/arc-pocket-v2.gb' },
  { title: "Seedy's Sweet Garden", file: 'sugar-crush-v2.gbc', path: '/modretro/roms/sugar-crush-v2.gbc' },
  { title: 'Swarmfall', file: 'swarmfall.gbc', path: '/modretro/roms/swarmfall.gbc' },
  { title: 'Hollow Descent', file: 'hollow-descent.gbc', path: '/modretro/roms/hollow-descent.gbc' },
  { title: 'Cairn & Cinder', file: 'cairn-and-cinder.gbc', path: '/modretro/roms/cairn-and-cinder.gbc' },
  { title: 'WhoadexWare', file: 'whoadexware-v1.1.0.gbc', path: '/modretro/roms/whoadexware-v1.1.0.gbc' },
  { title: 'Fetch Frenzy', file: 'fetch-frenzy.gbc', path: '/modretro/roms/fetch-frenzy.gbc' },
  { title: 'Pizza Dash', file: 'pizza-dash.gbc', path: '/modretro/roms/pizza-dash.gbc' },
  { title: 'Cloudfall', file: 'cloudfall.gbc', path: '/modretro/roms/cloudfall.gbc' },
  { title: 'Ember Escape', file: 'ember-escape.gbc', path: '/modretro/roms/ember-escape.gbc' },
];

/* ------------------------------------------------------------------ */
/* Languages (English, French, Russian, German, Turkish)               */
/* ------------------------------------------------------------------ */

const LANGUAGES = ['en', 'fr', 'ru', 'de', 'tr'];
const DEFAULT_LANG = 'en';

const I18N = {
  en: {
    language: 'Language',
    officialGames: 'official games',
    touchScreen: 'touch the screen',
    back: 'Back',
    pause: 'PAUSE',
    resume: 'Resume',
    library: 'Library',
    resetGame: 'Reset game',
    soundOn: 'Sound: on',
    soundOff: 'Sound: off',
    loadingRom: 'Loading ROM…',
    downloading: 'Downloading…',
    starting: 'Starting…',
    game: 'Game',
    gameScreen: 'Game screen',
    romCorrupt: 'The ROM file is damaged or incomplete',
    romDownloadFailed: 'Could not download the ROM',
    romIncompatible: 'This ROM is not supported by Game Boy / Game Boy Color',
    launchFailed: 'Could not start',
    noConnection: 'No connection to developers.openai.com. Check your internet and try again.',
  },
  fr: {
    language: 'Langue',
    officialGames: 'jeux officiels',
    touchScreen: "touchez l'écran",
    back: 'Retour',
    pause: 'PAUSE',
    resume: 'Continuer',
    library: 'Bibliothèque',
    resetGame: 'Réinitialiser',
    soundOn: 'Son : activé',
    soundOff: 'Son : désactivé',
    loadingRom: 'Chargement de la ROM…',
    downloading: 'Téléchargement…',
    starting: 'Lancement…',
    game: 'Jeu',
    gameScreen: 'Écran de jeu',
    romCorrupt: 'Le fichier ROM est corrompu ou incomplet',
    romDownloadFailed: 'Impossible de télécharger la ROM',
    romIncompatible: "Cette ROM n'est pas compatible avec Game Boy / Game Boy Color",
    launchFailed: 'Impossible de lancer',
    noConnection: "Pas de connexion à developers.openai.com. Vérifiez votre connexion Internet et réessayez.",
  },
  ru: {
    language: 'Язык',
    officialGames: 'официальные игры',
    touchScreen: 'коснитесь экрана',
    back: 'Назад',
    pause: 'ПАУЗА',
    resume: 'Продолжить',
    library: 'Библиотека',
    resetGame: 'Сброс игры',
    soundOn: 'Звук: вкл',
    soundOff: 'Звук: выкл',
    loadingRom: 'Загрузка ROM…',
    downloading: 'Скачивание…',
    starting: 'Запуск…',
    game: 'Игра',
    gameScreen: 'Экран игры',
    romCorrupt: 'Файл ROM повреждён или неполный',
    romDownloadFailed: 'Не удалось скачать ROM',
    romIncompatible: 'Этот ROM не подходит для Game Boy / Game Boy Color',
    launchFailed: 'Не удалось запустить',
    noConnection: 'Нет связи с developers.openai.com. Проверьте интернет и попробуйте ещё раз.',
  },
  de: {
    language: 'Sprache',
    officialGames: 'offizielle Spiele',
    touchScreen: 'Bildschirm berühren',
    back: 'Zurück',
    pause: 'PAUSE',
    resume: 'Fortsetzen',
    library: 'Bibliothek',
    resetGame: 'Spiel zurücksetzen',
    soundOn: 'Ton: an',
    soundOff: 'Ton: aus',
    loadingRom: 'ROM wird geladen…',
    downloading: 'Wird heruntergeladen…',
    starting: 'Startet…',
    game: 'Spiel',
    gameScreen: 'Spielbildschirm',
    romCorrupt: 'Die ROM-Datei ist beschädigt oder unvollständig',
    romDownloadFailed: 'ROM konnte nicht heruntergeladen werden',
    romIncompatible: 'Diese ROM ist nicht mit Game Boy / Game Boy Color kompatibel',
    launchFailed: 'Start fehlgeschlagen',
    noConnection: 'Keine Verbindung zu developers.openai.com. Prüfe deine Internetverbindung und versuche es erneut.',
  },
  tr: {
    language: 'Dil',
    officialGames: 'resmi oyunlar',
    touchScreen: 'ekrana dokunun',
    back: 'Geri',
    pause: 'DURAKLAT',
    resume: 'Devam et',
    library: 'Kütüphane',
    resetGame: 'Oyunu sıfırla',
    soundOn: 'Ses: açık',
    soundOff: 'Ses: kapalı',
    loadingRom: 'ROM yükleniyor…',
    downloading: 'İndiriliyor…',
    starting: 'Başlatılıyor…',
    game: 'Oyun',
    gameScreen: 'Oyun ekranı',
    romCorrupt: 'ROM dosyası bozuk veya eksik',
    romDownloadFailed: 'ROM indirilemedi',
    romIncompatible: 'Bu ROM Game Boy / Game Boy Color ile uyumlu değil',
    launchFailed: 'Başlatılamadı',
    noConnection: 'developers.openai.com ile bağlantı kurulamadı. İnternetinizi kontrol edip tekrar deneyin.',
  },
};

function detectLanguage() {
  try {
    const param = new URLSearchParams(location.search).get('lang');
    const fromParam = String(param || '').toLowerCase().split('-')[0];
    if (LANGUAGES.includes(fromParam)) return fromParam;
  } catch (err) {
    /* ignore */
  }
  try {
    const saved = localStorage.getItem('chromatic-lang');
    if (LANGUAGES.includes(saved)) return saved;
  } catch (err) {
    /* ignore */
  }
  const candidates = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language];
  for (const value of candidates) {
    const code = String(value || '').toLowerCase().split('-')[0];
    if (LANGUAGES.includes(code)) return code;
  }
  return DEFAULT_LANG;
}

let currentLang = detectLanguage();

function t(key) {
  const table = I18N[currentLang] || I18N[DEFAULT_LANG];
  return table[key] ?? I18N[DEFAULT_LANG][key] ?? key;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  $('status-back').textContent = t('back');
  $('pm-resume').textContent = t('resume');
  $('pm-library').textContent = t('library');
  $('pm-reset').textContent = t('resetGame');
  $('pm-title').textContent = currentTitle || t('pause');
  $('lcd').setAttribute('aria-label', t('gameScreen'));
  $('side-button').setAttribute('aria-label', t('back'));
  document.querySelectorAll('.lib-hint, #play-hint').forEach((el) => {
    el.textContent = t('touchScreen');
  });
  const langBtn = $('lang-btn');
  if (langBtn) {
    langBtn.textContent = currentLang.toUpperCase();
    langBtn.setAttribute('aria-label', t('language'));
  }
  updateSoundLabel();
}

function cycleLanguage() {
  const index = LANGUAGES.indexOf(currentLang);
  currentLang = LANGUAGES[(index + 1) % LANGUAGES.length];
  try {
    localStorage.setItem('chromatic-lang', currentLang);
  } catch (err) {
    /* ignore */
  }
  applyLanguage();
  renderLibrary();
}

/* ------------------------------------------------------------------ */
/* Small storage helpers (IndexedDB, in-memory fallback)               */
/* ------------------------------------------------------------------ */

let db = null;
const memRoms = new Map();
const memSaves = new Map();

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    let req;
    try {
      req = indexedDB.open('chromatic-emulator', 1);
    } catch (err) {
      reject(err);
      return;
    }
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains('roms')) d.createObjectStore('roms');
      if (!d.objectStoreNames.contains('saves')) d.createObjectStore('saves');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB error'));
  });
}

function idbGet(store, key) {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error('no db'));
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).get(key);
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function idbPut(store, value, key) {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error('no db'));
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function idbKeys(store) {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error('no db'));
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAllKeys();
    tx.oncomplete = () => resolve(req.result || []);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function toBytes(value) {
  if (value instanceof Uint8Array) return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  if (value && value.data) return toBytes(value.data);
  return null;
}

async function getRomBytes(file) {
  try {
    if (db) {
      const v = await idbGet('roms', file);
      return v ? toBytes(v) : null;
    }
  } catch (err) {
    console.warn('ROM read failed', err);
  }
  const v = memRoms.get(file);
  return v ? toBytes(v) : null;
}

async function putRomBytes(file, bytes) {
  memRoms.set(file, bytes);
  try {
    if (db) await idbPut('roms', bytes, file);
  } catch (err) {
    console.warn('ROM cache failed', err);
  }
}

async function getSaveBytes(key) {
  if (!key) return null;
  try {
    if (db) {
      const v = await idbGet('saves', key);
      return v ? toBytes(v) : null;
    }
  } catch (err) {
    console.warn('save read failed', err);
  }
  const v = memSaves.get(key);
  return v ? toBytes(v) : null;
}

async function putSaveBytes(key, bytes) {
  if (!key || !bytes) return;
  memSaves.set(key, bytes);
  try {
    if (db) await idbPut('saves', bytes, key);
  } catch (err) {
    console.warn('save write failed', err);
  }
}

/* ------------------------------------------------------------------ */
/* Preferences                                                         */
/* ------------------------------------------------------------------ */

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    /* private mode or storage full */
  }
}

let lastPlayed = readJSON('chromatic-last', null);
let muted = false;
try {
  muted = localStorage.getItem('chromatic-muted') === '1';
} catch (err) {
  muted = false;
}

/* ------------------------------------------------------------------ */
/* Audio                                                               */
/* ------------------------------------------------------------------ */

const WORKLET_SRC = `
const SOURCE_RATE = 48000;
const CAPACITY = SOURCE_RATE;
const MAX_BUFFERED = SOURCE_RATE * 0.12;
const TARGET_BUFFERED = SOURCE_RATE * 0.06;

class GbAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = new Float32Array(CAPACITY * 2);
    this.read = 0;
    this.write = 0;
    this.buffered = 0;
    this.step = SOURCE_RATE / sampleRate;
    this.port.onmessage = (e) => this.push(e.data);
  }
  push(samples) {
    const frames = samples.length / 2;
    for (let i = 0; i < frames; i++) {
      this.buffer[this.write * 2] = samples[i * 2];
      this.buffer[this.write * 2 + 1] = samples[i * 2 + 1];
      this.write = (this.write + 1) % CAPACITY;
    }
    this.buffered = Math.min(this.buffered + frames, CAPACITY);
    if (this.buffered > MAX_BUFFERED) {
      const skip = this.buffered - TARGET_BUFFERED;
      this.read = (this.read + skip) % CAPACITY;
      this.buffered -= skip;
    }
  }
  process(_inputs, outputs) {
    const out = outputs[0];
    const left = out[0];
    const right = out[1] ?? out[0];
    for (let i = 0; i < left.length; i++) {
      if (this.buffered < 1) {
        left[i] = 0;
        right[i] = 0;
        continue;
      }
      const pos = Math.floor(this.read);
      left[i] = this.buffer[pos * 2];
      right[i] = this.buffer[pos * 2 + 1];
      const next = this.read + this.step;
      const consumed = Math.floor(next) - pos;
      this.read = next % CAPACITY;
      this.buffered -= consumed;
    }
    return true;
  }
}

registerProcessor('gb-audio', GbAudioProcessor);
`;

class AudioOut {
  constructor() {
    this.ctx = null;
    this.node = null;
    this.starting = null;
    this.muted = muted;
    this.want = false;
  }

  start() {
    this.want = true;
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return Promise.resolve();
    }
    if (this.starting) return this.starting;
    this.starting = (async () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC({ sampleRate: 48000, latencyHint: 'interactive' });
        if (ctx.audioWorklet) {
          const blob = new Blob([WORKLET_SRC], { type: 'application/javascript' });
          const url = URL.createObjectURL(blob);
          try {
            await ctx.audioWorklet.addModule(url);
          } finally {
            URL.revokeObjectURL(url);
          }
          const node = new AudioWorkletNode(ctx, 'gb-audio', { outputChannelCount: [2] });
          node.connect(ctx.destination);
          this.node = node;
        }
        this.ctx = ctx;
        if (this.want) {
          if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
        } else {
          await ctx.suspend().catch(() => {});
        }
      } catch (err) {
        console.warn('audio init failed', err);
        this.starting = null;
      }
    })();
    return this.starting;
  }

  suspend() {
    this.want = false;
    const ctx = this.ctx;
    if (ctx && ctx.state === 'running') {
      ctx
        .suspend()
        .then(() => {
          if (this.want && this.ctx === ctx) ctx.resume().catch(() => {});
        })
        .catch(() => {});
    }
  }

  resume() {
    this.want = true;
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  push(samples) {
    if (!this.node || this.muted || !samples || !samples.length) return;
    this.node.port.postMessage(samples, [samples.buffer]);
  }

  setMuted(value) {
    this.muted = value;
  }
}

const audioOut = new AudioOut();

/* ------------------------------------------------------------------ */
/* Emulator core & frame loop                                          */
/* ------------------------------------------------------------------ */

let core = null;
let corePromise = null;

async function ensureCore() {
  if (core) return core;
  if (!corePromise) {
    corePromise = GbCore.create()
      .then((c) => {
        c.setConsole('auto');
        c.setColorCorrection(true);
        core = c;
        return c;
      })
      .catch((err) => {
        corePromise = null;
        throw err;
      });
  }
  return corePromise;
}

const FRAME_MS = (70224 / 4194304) * 1000;
let gameActive = false;
let paused = false;
let busy = false;
let loopRaf = 0;
let lastTime = 0;
let acc = 0;
let lastDirtyCheck = 0;

let currentFile = null;
let currentTitle = '';
let currentSaveKey = null;
let cachedRoms = new Set();
let currentView = null;
let libraryIndex = 0;

function canPlay() {
  return gameActive && !paused && core && core.hasRom;
}

function startLoop() {
  if (loopRaf) return;
  lastTime = performance.now();
  acc = 0;
  const step = (now) => {
    loopRaf = requestAnimationFrame(step);
    if (!gameActive || paused || !core || !core.hasRom) {
      lastTime = now;
      return;
    }
    let dt = now - lastTime;
    lastTime = now;
    if (dt < 0) dt = 0;
    if (dt > 150) dt = 150;
    acc += dt;

    let frames = 0;
    while (acc >= FRAME_MS && frames < 5) {
      core.runFrame();
      const samples = core.takeAudio();
      audioOut.push(samples);
      acc -= FRAME_MS;
      frames++;
    }
    if (acc > FRAME_MS * 8) acc = 0;

    if (frames > 0) {
      lcdCtx.putImageData(core.frame, 0, 0);
      if (now - lastDirtyCheck > 1200) {
        lastDirtyCheck = now;
        if (core.takeSaveDirty()) flushSave();
      }
    }
  };
  loopRaf = requestAnimationFrame(step);
}

function stopLoop() {
  if (loopRaf) {
    cancelAnimationFrame(loopRaf);
    loopRaf = 0;
  }
}

async function flushSave() {
  if (!core || !currentSaveKey || !core.hasRom) return;
  try {
    core.takeSaveDirty();
    const data = core.readSave();
    if (data && data.length) await putSaveBytes(currentSaveKey, new Uint8Array(data));
  } catch (err) {
    console.warn('flush save failed', err);
  }
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

const BUTTON_NAMES = ['up', 'down', 'left', 'right', 'a', 'b', 'select', 'start'];
const BUTTON_BITS = {
  up: Button.Up,
  down: Button.Down,
  left: Button.Left,
  right: Button.Right,
  a: Button.A,
  b: Button.B,
  select: Button.Select,
  start: Button.Start,
};

const keyboardHeld = new Set();
const pointerHeld = new Map();
const dpadPointers = new Map();
const inputState = {};

function aggregateInput() {
  const active = new Set(keyboardHeld);
  for (const set of pointerHeld.values()) {
    for (const b of set) active.add(b);
  }
  for (const name of BUTTON_NAMES) {
    const on = active.has(name);
    if (!!inputState[name] !== on) {
      inputState[name] = on;
      if (core && !currentView) core.setButton(BUTTON_BITS[name], on);
      deviceEl.classList.toggle('pressed-' + name, on);
    }
  }
}

function releaseAllInputs() {
  keyboardHeld.clear();
  pointerHeld.clear();
  dpadPointers.clear();
  aggregateInput();
}

function haptic(ms = 8) {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch (err) {
    /* ignore */
  }
}

function dpadDirs(event) {
  const rect = deviceEl.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 620;
  const y = ((event.clientY - rect.top) / rect.height) * 1020;
  const dx = x - 162;
  const dy = y - 683;
  const dist = Math.hypot(dx, dy);
  if (dist < 24) return [];
  const dirs = [];
  if (Math.abs(dx) > dist * 0.38) dirs.push(dx > 0 ? 'right' : 'left');
  if (Math.abs(dy) > dist * 0.38) dirs.push(dy > 0 ? 'down' : 'up');
  return dirs;
}

function endPointer(event) {
  const hadPointer = pointerHeld.delete(event.pointerId);
  const hadDpad = dpadPointers.delete(event.pointerId);
  if (hadPointer || hadDpad) aggregateInput();
}

function bindControls() {
  const dpadZone = document.querySelector('.dpad-zone');

  const dpadDown = (event) => {
    event.preventDefault();
    audioOut.start().catch(() => {});
    const dirs = dpadDirs(event);
    if (currentView) {
      try {
        dpadZone.setPointerCapture(event.pointerId);
      } catch (err) {
        /* ignore */
      }
      dpadPointers.set(event.pointerId, true);
      pointerHeld.set(event.pointerId, new Set(dirs));
      aggregateInput();
      for (const dir of dirs) handleMenuButton(dir);
      haptic(6);
      return;
    }
    if (!canPlay()) return;
    try {
      dpadZone.setPointerCapture(event.pointerId);
    } catch (err) {
      /* ignore */
    }
    dpadPointers.set(event.pointerId, true);
    pointerHeld.set(event.pointerId, new Set(dirs));
    aggregateInput();
    haptic(6);
  };

  const dpadMove = (event) => {
    if (!dpadPointers.has(event.pointerId)) return;
    event.preventDefault();
    pointerHeld.set(event.pointerId, new Set(dpadDirs(event)));
    aggregateInput();
  };

  dpadZone.addEventListener('pointerdown', dpadDown);
  dpadZone.addEventListener('pointermove', dpadMove);
  dpadZone.addEventListener('pointerup', endPointer);
  dpadZone.addEventListener('pointercancel', endPointer);
  dpadZone.addEventListener('lostpointercapture', endPointer);

  for (const name of ['a', 'b', 'select', 'start']) {
    const zone = document.querySelector('.zone-' + name);
    const down = (event) => {
      event.preventDefault();
      audioOut.start().catch(() => {});
      if (currentView) {
        try {
          zone.setPointerCapture(event.pointerId);
        } catch (err) {
          /* ignore */
        }
        pointerHeld.set(event.pointerId, new Set([name]));
        aggregateInput();
        handleMenuButton(name);
        haptic(8);
        return;
      }
      if (!canPlay()) return;
      try {
        zone.setPointerCapture(event.pointerId);
      } catch (err) {
        /* ignore */
      }
      pointerHeld.set(event.pointerId, new Set([name]));
      aggregateInput();
      haptic(8);
    };
    zone.addEventListener('pointerdown', down);
    zone.addEventListener('pointerup', endPointer);
    zone.addEventListener('pointercancel', endPointer);
    zone.addEventListener('lostpointercapture', endPointer);
  }
}

const KEYMAP = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyX: 'a',
  KeyS: 'a',
  KeyZ: 'b',
  KeyA: 'b',
  Enter: 'start',
  Backspace: 'select',
  ShiftRight: 'select',
  ShiftLeft: 'select',
};

function bindKeyboard() {
  window.addEventListener('keydown', (event) => {
    if (event.code === 'Escape') {
      if (gameActive && !paused) openPause();
      else if (gameActive && paused) resumeGame();
      return;
    }
    const name = KEYMAP[event.code];
    if (!name) return;
    if (currentView) {
      event.preventDefault();
      handleMenuButton(name, event.repeat);
      if (!event.repeat) {
        keyboardHeld.add(name);
        aggregateInput();
      }
      return;
    }
    if (!canPlay()) return;
    event.preventDefault();
    if (event.repeat) return;
    audioOut.start().catch(() => {});
    keyboardHeld.add(name);
    aggregateInput();
  });

  window.addEventListener('keyup', (event) => {
    const name = KEYMAP[event.code];
    if (!name) return;
    if (keyboardHeld.delete(name)) {
      event.preventDefault();
      aggregateInput();
    }
  });

  window.addEventListener('blur', () => {
    releaseAllInputs();
  });
}

/* ------------------------------------------------------------------ */
/* Views                                                               */
/* ------------------------------------------------------------------ */

const PAUSE_BUTTONS = ['pm-resume', 'pm-library', 'pm-reset', 'pm-sound'];
let pauseIndex = 0;

function updateLibrarySelection(scroll = false) {
  const rows = libraryEl.querySelectorAll('.game-row');
  rows.forEach((row, i) => {
    const on = i === libraryIndex;
    row.classList.toggle('selected', on);
    if (on && scroll) row.scrollIntoView({ block: 'nearest' });
  });
}

function moveLibrarySelection(delta) {
  const count = CATALOG.length;
  libraryIndex = (libraryIndex + delta + count) % count;
  updateLibrarySelection(true);
  haptic(5);
}

function activateLibrarySelection() {
  haptic(8);
  const item = CATALOG[libraryIndex];
  if (item) playItem(item);
}

function updatePauseSelection() {
  PAUSE_BUTTONS.forEach((id, i) => {
    $(id).classList.toggle('selected', i === pauseIndex);
  });
}

function movePauseSelection(delta) {
  const count = PAUSE_BUTTONS.length;
  pauseIndex = (pauseIndex + delta + count) % count;
  updatePauseSelection();
  haptic(5);
}

function activatePauseSelection() {
  haptic(8);
  const id = PAUSE_BUTTONS[pauseIndex];
  if (id) $(id).click();
}

function handleMenuButton(name, repeat = false) {
  if (!currentView) return false;
  if (currentView === 'library') {
    if (name === 'up' || name === 'down') {
      moveLibrarySelection(name === 'up' ? -1 : 1);
      return true;
    }
    if ((name === 'a' || name === 'start') && !repeat) {
      activateLibrarySelection();
      return true;
    }
    return true;
  }
  if (currentView === 'pausemenu') {
    if (name === 'up' || name === 'down') {
      movePauseSelection(name === 'up' ? -1 : 1);
      return true;
    }
    if ((name === 'a' || name === 'start') && !repeat) {
      activatePauseSelection();
      return true;
    }
    if (name === 'b' && !repeat) {
      resumeGame();
      return true;
    }
    return true;
  }
  if (currentView === 'status') {
    if (!repeat && (name === 'a' || name === 'b' || name === 'start')) {
      const back = $('status-back');
      if (!busy && !back.classList.contains('hidden')) {
        haptic(8);
        back.click();
      }
    }
    return true;
  }
  return false;
}

function syncViewTitle() {
  const title = currentView === 'pausemenu' ? 'pause' : currentView || 'game';
  if (document.title !== title) document.title = title;
}

function showView(id) {
  currentView = id;
  syncViewTitle();
  overlayEl.classList.remove('hidden');
  for (const view of ['library', 'status', 'pausemenu']) {
    $(view).classList.toggle('hidden', view !== id);
  }
  if (id === 'library') updateLibrarySelection(true);
  if (id === 'pausemenu') {
    pauseIndex = 0;
    updatePauseSelection();
  }
}

function hideViews() {
  currentView = null;
  syncViewTitle();
  overlayEl.classList.add('hidden');
}

function updateSoundLabel() {
  $('pm-sound').textContent = audioOut.muted ? t('soundOff') : t('soundOn');
}

function renderLibrary() {
  const list = $('game-list');
  list.replaceChildren();
  for (const item of CATALOG) {
    const gbc = item.file.toLowerCase().endsWith('.gbc');
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'game-row' + (lastPlayed && lastPlayed.file === item.file ? ' active' : '');

    const badge = document.createElement('span');
    badge.className = 'badge ' + (gbc ? 'gbc' : 'gb');
    badge.textContent = gbc ? 'GBC' : 'GB';

    const title = document.createElement('span');
    title.className = 'g-title';
    title.textContent = item.title;

    const cached = cachedRoms.has(item.file);
    const act = document.createElement('span');
    act.className = 'g-act' + (cached ? ' installed' : '');
    act.textContent = cached ? '▶' : '↓';

    row.append(badge, title, act);
    row.addEventListener('click', () => {
      haptic(8);
      audioOut.start().catch(() => {});
      playItem(item);
    });
    list.append(row);
  }
  const installed = CATALOG.filter((i) => cachedRoms.has(i.file)).length;
  $('lib-sub').textContent = t('officialGames') + ' · ' + installed + '/' + CATALOG.length;
  updateLibrarySelection();
}

function showLibrary() {
  renderLibrary();
  showView('library');
}

function showStatus(title, text, progress) {
  $('status-title').textContent = title;
  $('status-text').textContent = text;
  $('status-fill').style.width = Math.round(Math.max(0, Math.min(1, progress || 0)) * 100) + '%';
  $('status-back').classList.add('hidden');
  showView('status');
}

function updateStatus(progress, text) {
  if (typeof text === 'string') $('status-text').textContent = text;
  if (typeof progress === 'number') {
    $('status-fill').style.width = Math.round(Math.max(0, Math.min(1, progress)) * 100) + '%';
  }
}

function showError(title, message) {
  $('status-title').textContent = title;
  $('status-text').textContent = message;
  $('status-fill').style.width = '0%';
  $('status-back').classList.remove('hidden');
  showView('status');
}

/* ------------------------------------------------------------------ */
/* ROM download & game loading                                         */
/* ------------------------------------------------------------------ */

async function fetchRomFrom(url, onProgress, timeoutMs) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : 0;
  try {
    const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const total = Number(res.headers.get('content-length')) || 0;
    let bytes;
    if (!res.body || typeof res.body.getReader !== 'function') {
      bytes = new Uint8Array(await res.arrayBuffer());
      if (onProgress) onProgress(1);
    } else {
      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        if (total > 0 && onProgress) onProgress(Math.min(1, received / total));
      }
      bytes = new Uint8Array(received);
      let offset = 0;
      for (const chunk of chunks) {
        bytes.set(chunk, offset);
        offset += chunk.length;
      }
    }
    if (bytes.length < 0x8000) throw new Error(t('romCorrupt'));
    return bytes;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function downloadRom(item, onProgress) {
  // The mirror lives on the same origin, so it also works where OpenAI's site
  // is blocked or returns errors; the official URLs stay as a fallback.
  const mirror = new URL('roms/' + encodeURIComponent(item.file), location.href).href;
  const sources = [
    { url: mirror, timeout: 20000 },
    { url: OFFICIAL_BASE + item.path, timeout: 12000 },
    { url: 'https://learn.chatgpt.com' + item.path, timeout: 12000 },
  ];
  let lastError = null;
  for (const source of sources) {
    try {
      if (onProgress) onProgress(0);
      return await fetchRomFrom(source.url, onProgress, source.timeout);
    } catch (err) {
      lastError = err;
      console.warn('ROM source failed', source.url, err && err.message ? err.message : err);
    }
  }
  throw lastError || new Error(t('romDownloadFailed'));
}

function safeRomKey(bytes) {
  try {
    return romKey(bytes);
  } catch (err) {
    return null;
  }
}

async function loadGame(bytes, file, title) {
  const c = await ensureCore();
  stopLoop();
  gameActive = false;
  paused = false;
  releaseAllInputs();

  const key = safeRomKey(bytes);
  const save = key ? await getSaveBytes(key) : null;
  const ok = c.loadRom(bytes);
  if (!ok) throw new Error(t('romIncompatible'));

  if (save && save.length) {
    try {
      c.writeSave(new Uint8Array(save));
    } catch (err) {
      console.warn('writeSave failed', err);
    }
  }

  currentFile = file;
  currentTitle = title || t('game');
  currentSaveKey = key;
  if (file) {
    lastPlayed = { file, title: currentTitle };
    writeJSON('chromatic-last', lastPlayed);
  }

  for (const name of BUTTON_NAMES) {
    inputState[name] = false;
    deviceEl.classList.remove('pressed-' + name);
  }

  // Show the first frame right away.
  c.runFrame();
  const initialAudio = c.takeAudio();
  audioOut.push(initialAudio);
  lcdCtx.putImageData(c.frame, 0, 0);

  hideViews();
  gameActive = true;
  paused = false;
  lastDirtyCheck = 0;
  startLoop();
  audioOut.start().catch(() => {});
  updateSoundLabel();
  haptic(12);
}

async function playItem(item) {
  if (busy) return;
  busy = true;
  showStatus(item.title, t('loadingRom'), 0);
  try {
    let bytes = await getRomBytes(item.file);
    if (!bytes) {
      updateStatus(0, t('downloading') + ' 0%');
      bytes = await downloadRom(item, (p) => {
        updateStatus(p, t('downloading') + ' ' + Math.round(p * 100) + '%');
      });
      await putRomBytes(item.file, bytes);
      cachedRoms.add(item.file);
    }
    updateStatus(1, t('starting'));
    await loadGame(bytes, item.file, item.title);
  } catch (err) {
    console.error(err);
    const msg = /Failed to fetch|NetworkError|Load failed/i.test(String(err && err.message))
      ? t('noConnection')
      : String((err && err.message) || err);
    showError(t('launchFailed'), msg);
  } finally {
    busy = false;
  }
}

/* ------------------------------------------------------------------ */
/* Pause / menu actions                                                */
/* ------------------------------------------------------------------ */

function openPause() {
  if (!gameActive || paused) return;
  haptic(8);
  paused = true;
  stopLoop();
  audioOut.suspend();
  releaseAllInputs();
  flushSave();
  $('pm-title').textContent = currentTitle || t('pause');
  updateSoundLabel();
  showView('pausemenu');
}

function resumeGame() {
  if (!gameActive || !paused) return;
  paused = false;
  hideViews();
  lastTime = performance.now();
  acc = 0;
  startLoop();
  audioOut.resume();
  audioOut.start().catch(() => {});
}

function backToLibrary() {
  stopLoop();
  flushSave();
  gameActive = false;
  paused = false;
  audioOut.suspend();
  releaseAllInputs();
  showLibrary();
}

function handleBackButton() {
  if (currentView === 'pausemenu') {
    resumeGame();
    return true;
  }
  if (currentView === 'status') {
    const back = $('status-back');
    if (!busy && !back.classList.contains('hidden')) {
      back.click();
      return true;
    }
    return false;
  }
  if (currentView === 'library') return false;
  if (gameActive) {
    backToLibrary();
    return true;
  }
  return false;
}

function resetCurrentGame() {
  if (!core || !gameActive) return;
  try {
    core.reset();
  } catch (err) {
    console.warn('reset failed', err);
  }
  paused = false;
  hideViews();
  lastTime = performance.now();
  acc = 0;
  startLoop();
  audioOut.resume();
  audioOut.start().catch(() => {});
}

function toggleMute() {
  audioOut.setMuted(!audioOut.muted);
  try {
    localStorage.setItem('chromatic-muted', audioOut.muted ? '1' : '0');
  } catch (err) {
    /* ignore */
  }
  if (!audioOut.muted) audioOut.start().catch(() => {});
  updateSoundLabel();
}

/* ------------------------------------------------------------------ */
/* UI events                                                           */
/* ------------------------------------------------------------------ */

function bindUI() {
  screenEl.addEventListener('click', (event) => {
    if (!gameActive || paused) return;
    if (event.target.closest('#overlay')) return;
    openPause();
  });

  pauseEl.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button')) haptic(8);
  });

  pauseEl.addEventListener('click', (event) => {
    if (event.target === pauseEl) {
      haptic(6);
      resumeGame();
    }
  });

  $('pm-resume').addEventListener('click', resumeGame);
  $('pm-library').addEventListener('click', backToLibrary);
  $('pm-reset').addEventListener('click', resetCurrentGame);
  $('pm-sound').addEventListener('click', toggleMute);

  const sideButton = $('side-button');
  if (sideButton) {
    sideButton.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      if (!handleBackButton()) return;
      audioOut.start().catch(() => {});
      haptic(12);
    });
  }

  $('status-back').addEventListener('pointerdown', () => haptic(8));
  $('status-back').addEventListener('click', () => showLibrary());
  $('lang-btn').addEventListener('click', () => {
    haptic(6);
    cycleLanguage();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (gameActive && !paused) {
        paused = true;
        stopLoop();
        audioOut.suspend();
        releaseAllInputs();
        flushSave();
      }
    } else if (gameActive && paused) {
      $('pm-title').textContent = currentTitle || t('pause');
      updateSoundLabel();
      showView('pausemenu');
    }
  });

  window.addEventListener('pagehide', () => {
    flushSave();
  });

  window.addEventListener('beforeunload', () => {
    flushSave();
  });
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

async function init() {
  bindControls();
  bindKeyboard();
  bindUI();

  // The launcher's Browser is inert until the first tap, which only focuses it.
  // Keep the hint until the page itself receives an event.
  const hideHint = () => document.body.classList.add('touched');
  window.addEventListener('pointerdown', hideHint, { capture: true, once: true });
  window.addEventListener('keydown', hideHint, { capture: true, once: true });
  applyLanguage();
  updateSoundLabel();
  renderLibrary();

  ensureCore().catch((err) => console.warn('core preload failed', err));

  try {
    db = await openDatabase();
    const keys = await idbKeys('roms');
    cachedRoms = new Set(keys);
  } catch (err) {
    console.warn('IndexedDB unavailable, using memory storage', err);
    db = null;
  }
  renderLibrary();

  const params = new URLSearchParams(location.search);
  const wanted = params.get('game');
  let target = null;
  if (wanted) {
    const item = CATALOG.find((i) => i.file === wanted || i.title === wanted);
    target = item || { file: wanted, title: wanted.replace(/\.[^.]+$/, '') };
  } else if (lastPlayed && lastPlayed.file) {
    target = lastPlayed;
  }

  if (target && target.file) {
    const bytes = await getRomBytes(target.file);
    if (bytes) {
      try {
        await loadGame(bytes, target.file, target.title || target.file);
        return;
      } catch (err) {
        console.warn('auto-resume failed', err);
      }
    }
  }

  showLibrary();
}

init().catch((err) => {
  console.error(err);
  showLibrary();
});
