import { GbCore, Button, romKey, romTitle } from './vendor/c-boy.js';

const $ = (id) => document.getElementById(id);
const IN_WEBVIEW = /;\s*wv\)/.test(navigator.userAgent || '');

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
/* Languages (English, French, Russian, German, Turkish)               */
/* ------------------------------------------------------------------ */

const LANGUAGES = ['en', 'fr', 'ru', 'de', 'tr'];
const DEFAULT_LANG = 'en';

const I18N = {
  en: {
    language: 'Language',
    myGames: 'your games',
    touchScreen: 'touch the screen',
    back: 'Back',
    pause: 'PAUSE',
    resume: 'Resume',
    library: 'Library',
    resetGame: 'Reset game',
    soundOn: 'Sound: on',
    soundOff: 'Sound: off',
    loadingGame: 'Loading game…',
    starting: 'Starting…',
    game: 'Game',
    gameScreen: 'Game screen',
    openGame: 'Open game',
    emptyTitle: 'No games yet',
    emptyHint: 'Pick a free game below or open your own .gb / .gbc file',
    remove: 'Remove',
    localHint: 'your .gb / .gbc files',
    widgetHint: 'free games included',
    freeTitle: 'Free games',
    freeSub: 'open-source homebrew, free to play',
    freeHint: 'tap a game to add it and play',
    freeDescTobu: 'arcade platformer',
    freeDescBig2Small: 'goofy number puzzle',
    freeDescUcity: 'city-building sim',
    freeDesc2048: 'sliding number puzzle',
    includedLink: 'Free homebrew games included',
    includedDesc: 'licensed free games, ready to play',
    fileDamaged: 'The game file is damaged or incomplete',
    notSupported: 'This file is not a .gb or .gbc game',
    launchFailed: 'Could not start',
    getGames: 'Get games',
    downloadsTitle: 'Where to get games',
    downloadsSub: 'free homebrew & open source',
    downloadsHint: 'tap a link to open it',
    linkHomebrewHub: 'GB / GBC homebrew archive',
    linkItch: 'Free games from their authors',
    linkPdroms: 'Homebrew & public domain',
    linkModretro: 'Official Codex games catalog',
  },
  fr: {
    language: 'Langue',
    myGames: 'vos jeux',
    touchScreen: "touchez l'écran",
    back: 'Retour',
    pause: 'PAUSE',
    resume: 'Continuer',
    library: 'Bibliothèque',
    resetGame: 'Réinitialiser',
    soundOn: 'Son : activé',
    soundOff: 'Son : désactivé',
    loadingGame: 'Chargement du jeu…',
    starting: 'Lancement…',
    game: 'Jeu',
    gameScreen: 'Écran de jeu',
    openGame: 'Ouvrir un jeu',
    emptyTitle: 'Aucun jeu',
    emptyHint: 'Choisissez un jeu gratuit ci-dessous ou ouvrez votre propre fichier .gb / .gbc',
    remove: 'Supprimer',
    localHint: 'vos fichiers .gb / .gbc',
    widgetHint: 'jeux gratuits inclus',
    freeTitle: 'Jeux gratuits',
    freeSub: 'homebrew open source, gratuits et légaux',
    freeHint: 'touchez un jeu pour l’ajouter et jouer',
    freeDescTobu: 'plateforme arcade',
    freeDescBig2Small: 'puzzle rigolo de chiffres',
    freeDescUcity: 'simulation de ville',
    freeDesc2048: 'puzzle de nombres coulissants',
    includedLink: 'Jeux homebrew gratuits inclus',
    includedDesc: 'jeux sous licence libre, prêts à jouer',
    fileDamaged: 'Le fichier de jeu est corrompu ou incomplet',
    notSupported: "Ce fichier n'est pas un jeu .gb ou .gbc",
    launchFailed: 'Impossible de lancer',
    getGames: 'Obtenir des jeux',
    downloadsTitle: 'Où trouver des jeux',
    downloadsSub: 'homebrew et open source gratuits',
    downloadsHint: 'touchez un lien pour l’ouvrir',
    linkHomebrewHub: 'Archive homebrew GB / GBC',
    linkItch: 'Jeux gratuits des auteurs',
    linkPdroms: 'Homebrew & domaine public',
    linkModretro: 'Catalogue officiel des jeux Codex',
  },
  ru: {
    language: 'Язык',
    myGames: 'ваши игры',
    touchScreen: 'коснитесь экрана',
    back: 'Назад',
    pause: 'ПАУЗА',
    resume: 'Продолжить',
    library: 'Библиотека',
    resetGame: 'Сброс игры',
    soundOn: 'Звук: вкл',
    soundOff: 'Звук: выкл',
    loadingGame: 'Загрузка игры…',
    starting: 'Запуск…',
    game: 'Игра',
    gameScreen: 'Экран игры',
    openGame: 'Открыть игру',
    emptyTitle: 'Игр пока нет',
    emptyHint: 'Выберите бесплатную игру ниже или откройте свой .gb / .gbc',
    remove: 'Убрать',
    localHint: 'ваши файлы .gb / .gbc',
    widgetHint: 'бесплатные игры уже внутри',
    freeTitle: 'Бесплатные игры',
    freeSub: 'открытый homebrew, бесплатно и легально',
    freeHint: 'нажмите на игру, чтобы добавить и запустить',
    freeDescTobu: 'аркадный платформер',
    freeDescBig2Small: 'весёлая головоломка с числами',
    freeDescUcity: 'строительство города',
    freeDesc2048: 'головоломка с плитками',
    includedLink: 'Встроенные бесплатные игры',
    includedDesc: 'игры с открытой лицензией, уже готовы к запуску',
    fileDamaged: 'Файл игры повреждён или неполный',
    notSupported: 'Этот файл не является игрой .gb или .gbc',
    launchFailed: 'Не удалось запустить',
    getGames: 'Скачать игры',
    downloadsTitle: 'Где скачать игры',
    downloadsSub: 'бесплатно и легально',
    downloadsHint: 'нажмите на ссылку, чтобы открыть',
    linkHomebrewHub: 'homebrew для GB и GBC',
    linkItch: 'Бесплатные игры авторов',
    linkPdroms: 'Homebrew и public domain',
    linkModretro: 'Официальный каталог игр Codex',
  },
  de: {
    language: 'Sprache',
    myGames: 'deine Spiele',
    touchScreen: 'Bildschirm berühren',
    back: 'Zurück',
    pause: 'PAUSE',
    resume: 'Fortsetzen',
    library: 'Bibliothek',
    resetGame: 'Spiel zurücksetzen',
    soundOn: 'Ton: an',
    soundOff: 'Ton: aus',
    loadingGame: 'Spiel wird geladen…',
    starting: 'Startet…',
    game: 'Spiel',
    gameScreen: 'Spielbildschirm',
    openGame: 'Spiel öffnen',
    emptyTitle: 'Noch keine Spiele',
    emptyHint: 'Wähle unten ein kostenloses Spiel oder öffne deine eigene .gb-/ .gbc-Datei',
    remove: 'Entfernen',
    localHint: 'deine .gb- / .gbc-Dateien',
    widgetHint: 'kostenlose Spiele enthalten',
    freeTitle: 'Kostenlose Spiele',
    freeSub: 'Open-Source-Homebrew, frei spielbar',
    freeHint: 'tippe auf ein Spiel, um es zu starten',
    freeDescTobu: 'Arcade-Plattformer',
    freeDescBig2Small: 'lustiges Zahlenrätsel',
    freeDescUcity: 'Städtebau-Simulation',
    freeDesc2048: 'Schiebe-Zahlenrätsel',
    includedLink: 'Enthaltene kostenlose Homebrew-Spiele',
    includedDesc: 'frei lizenzierte Spiele, sofort spielbar',
    fileDamaged: 'Die Spieldatei ist beschädigt oder unvollständig',
    notSupported: 'Diese Datei ist kein .gb- oder .gbc-Spiel',
    launchFailed: 'Start fehlgeschlagen',
    getGames: 'Spiele holen',
    downloadsTitle: 'Wo es Spiele gibt',
    downloadsSub: 'kostenlos & legal',
    downloadsHint: 'tippe auf einen Link, um ihn zu öffnen',
    linkHomebrewHub: 'Homebrew-Archiv GB / GBC',
    linkItch: 'Kostenlose Spiele der Autoren',
    linkPdroms: 'Homebrew & Public Domain',
    linkModretro: 'Offizieller Codex-Spielekatalog',
  },
  tr: {
    language: 'Dil',
    myGames: 'oyunlarınız',
    touchScreen: 'ekrana dokunun',
    back: 'Geri',
    pause: 'DURAKLAT',
    resume: 'Devam et',
    library: 'Kütüphane',
    resetGame: 'Oyunu sıfırla',
    soundOn: 'Ses: açık',
    soundOff: 'Ses: kapalı',
    loadingGame: 'Oyun yükleniyor…',
    starting: 'Başlatılıyor…',
    game: 'Oyun',
    gameScreen: 'Oyun ekranı',
    openGame: 'Oyun aç',
    emptyTitle: 'Henüz oyun yok',
    emptyHint: 'Aşağıdan ücretsiz bir oyun seçin veya kendi .gb / .gbc dosyanızı açın',
    remove: 'Kaldır',
    localHint: '.gb / .gbc dosyalarınız',
    widgetHint: 'ücretsiz oyunlar dahil',
    freeTitle: 'Ücretsiz oyunlar',
    freeSub: 'açık kaynak homebrew, oynaması ücretsiz',
    freeHint: 'eklemek ve oynamak için bir oyuna dokunun',
    freeDescTobu: 'arcade platform oyunu',
    freeDescBig2Small: 'eğlenceli sayı bulmacası',
    freeDescUcity: 'şehir kurma simülasyonu',
    freeDesc2048: 'kayan sayı bulmacası',
    includedLink: 'Dahili ücretsiz homebrew oyunlar',
    includedDesc: 'lisanslı ücretsiz oyunlar, hemen oynanabilir',
    fileDamaged: 'Oyun dosyası bozuk veya eksik',
    notSupported: 'Bu dosya bir .gb veya .gbc oyunu değil',
    launchFailed: 'Başlatılamadı',
    getGames: 'Oyun indir',
    downloadsTitle: 'Oyun nereden indirilir',
    downloadsSub: 'ücretsiz ve yasal',
    downloadsHint: 'açmak için bir bağlantıya dokunun',
    linkHomebrewHub: 'GB / GBC homebrew arşivi',
    linkItch: 'Yazarların ücretsiz oyunları',
    linkPdroms: 'Homebrew ve kamu malı',
    linkModretro: 'Resmî Codex oyun kataloğu',
  },
};

const GAME_LINKS = [
  { title: 'Homebrew Hub', url: 'https://hh.gbdev.io/', desc: 'linkHomebrewHub' },
  { title: 'itch.io', url: 'https://itch.io/games/free/tag-game-boy-rom', desc: 'linkItch' },
  { title: 'PDRoms', url: 'https://pdroms.de/', desc: 'linkPdroms' },
  { title: 'ModRetro Chromatic', url: 'https://developers.openai.com/modretro', desc: 'linkModretro' },
];

const INCLUDED_GAMES = [
  {
    key: 'tobu-tobu-girl',
    title: 'Tobu Tobu Girl',
    romName: 'Tobu Tobu Girl.gb',
    file: 'games/tobu-tobu-girl.gb',
    author: 'Tangram Games',
    license: 'MIT / CC BY 4.0',
    desc: 'freeDescTobu',
    source: 'https://github.com/SimonLarsen/tobutobugirl',
  },
  {
    key: 'big2small',
    title: 'Big2Small',
    romName: 'Big2Small.gb',
    file: 'games/big2small.gb',
    author: 'Matt Steele',
    license: 'GPL-3.0+',
    desc: 'freeDescBig2Small',
    source: 'https://github.com/mdsteele/big2small',
  },
  {
    key: 'ucity',
    title: 'uCity',
    romName: 'uCity.gbc',
    file: 'games/ucity.gbc',
    author: 'AntonioND',
    license: 'GPL-3.0+ / CC BY-SA 4.0',
    desc: 'freeDescUcity',
    source: 'https://github.com/AntonioND/ucity',
  },
  {
    key: '2048',
    title: '2048',
    romName: '2048.gb',
    file: 'games/2048.gb',
    author: 'Sanqui',
    license: 'Zlib',
    desc: 'freeDesc2048',
    source: 'https://github.com/Sanqui/2048-gb',
  },
];
const INCLUDED_SEED_VERSION = 1;

function detectLanguage() {
  try {
    const param = new URLSearchParams(location.search).get('lang');
    const fromParam = String(param || '').toLowerCase().split('-')[0];
    if (LANGUAGES.includes(fromParam)) return fromParam;
  } catch (err) {
    /* ignore */
  }
  try {
    const saved = localStorage.getItem('prism-pocket-lang');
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
  const playHint = $('play-hint');
  if (playHint) playHint.textContent = t('touchScreen');
  const libHint = $('lib-hint');
  if (libHint) libHint.textContent = IN_WEBVIEW ? t('widgetHint') : t('localHint');
  const openBtn = $('open-btn');
  if (openBtn) openBtn.textContent = t('openGame');
  const fileInput = $('file-input');
  if (fileInput) fileInput.setAttribute('aria-label', t('openGame'));
  const langBtn = $('lang-btn');
  if (langBtn) {
    langBtn.textContent = currentLang.toUpperCase();
    langBtn.setAttribute('aria-label', t('language'));
  }
  const getBtn = $('get-btn');
  if (getBtn) getBtn.textContent = t('getGames');
  const dlTitle = $('dl-title');
  if (dlTitle) dlTitle.textContent = t('downloadsTitle');
  const dlSub = $('dl-sub');
  if (dlSub) dlSub.textContent = t('downloadsSub');
  const dlHint = $('dl-hint');
  if (dlHint) dlHint.textContent = t('downloadsHint');
  const dlBack = $('dl-back');
  if (dlBack) dlBack.textContent = t('back');
  const incTitle = $('inc-title');
  if (incTitle) incTitle.textContent = t('freeTitle');
  const incSub = $('inc-sub');
  if (incSub) incSub.textContent = t('freeSub');
  const incHint = $('inc-hint');
  if (incHint) incHint.textContent = t('freeHint');
  const incBack = $('inc-back');
  if (incBack) incBack.textContent = t('back');
  if (typeof renderDownloads === 'function' && currentView === 'downloads') renderDownloads();
  if (typeof renderIncluded === 'function' && currentView === 'included') renderIncluded();
  updateSoundLabel();
}

function cycleLanguage() {
  const index = LANGUAGES.indexOf(currentLang);
  currentLang = LANGUAGES[(index + 1) % LANGUAGES.length];
  try {
    localStorage.setItem('prism-pocket-lang', currentLang);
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
let library = [];
let memLibrary = [];

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    let req;
    try {
      req = indexedDB.open('prism-pocket-emulator', 1);
    } catch (err) {
      reject(err);
      return;
    }
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains('roms')) d.createObjectStore('roms');
      if (!d.objectStoreNames.contains('saves')) d.createObjectStore('saves');
      if (!d.objectStoreNames.contains('meta')) d.createObjectStore('meta');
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

function idbDelete(store, key) {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error('no db'));
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).delete(key);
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

async function persistLibrary() {
  memLibrary = library.map((item) => ({ ...item }));
  try {
    if (db) await idbPut('meta', memLibrary, 'library');
  } catch (err) {
    console.warn('library save failed', err);
  }
}

async function addToLibrary(entry) {
  const existing = library.findIndex((item) => item.id === entry.id);
  if (existing >= 0) {
    library[existing] = { ...library[existing], ...entry, added: library[existing].added || entry.added };
  } else {
    library.push(entry);
  }
  await persistLibrary();
}

async function deleteFromLibrary(id) {
  library = library.filter((item) => item.id !== id);
  memRoms.delete(id);
  try {
    if (db) await idbDelete('roms', id);
  } catch (err) {
    console.warn('ROM delete failed', err);
  }
  if (lastPlayed && lastPlayed.id === id) {
    lastPlayed = null;
    try {
      localStorage.removeItem('prism-pocket-last');
    } catch (err) {
      /* ignore */
    }
  }
  await persistLibrary();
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

let lastPlayed = readJSON('prism-pocket-last', null);
let muted = false;
try {
  muted = localStorage.getItem('prism-pocket-muted') === '1';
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

let hapticSeq = 0;

function haptic(ms = 8) {
  const kind = ms >= 11 ? 'strong' : ms <= 6 ? 'light' : 'medium';
  try {
    if (navigator.vibrate) navigator.vibrate(Math.max(12, ms));
  } catch (err) {
    /* ignore */
  }
  try {
    hapticSeq += 1;
    const base = location.href.split('#')[0];
    history.replaceState(null, '', base + '#haptic-' + kind + '-' + hapticSeq);
  } catch (err) {
    try {
      hapticSeq += 1;
      location.hash = 'haptic-' + kind + '-' + hapticSeq;
    } catch (err2) {
      /* ignore */
    }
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
  const rows = libraryEl.querySelectorAll('.game-item');
  rows.forEach((row, i) => {
    const on = i === libraryIndex;
    row.classList.toggle('selected', on);
    if (on && scroll) row.scrollIntoView({ block: 'nearest' });
  });
}

function moveLibrarySelection(delta) {
  const count = library.length;
  if (!count) return;
  libraryIndex = (libraryIndex + delta + count) % count;
  updateLibrarySelection(true);
  haptic(5);
}

function activateLibrarySelection() {
  haptic(8);
  if (!library.length) {
    $('open-btn').click();
    return;
  }
  const item = library[libraryIndex];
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
  if (currentView === 'downloads' || currentView === 'included') {
    if (!repeat && (name === 'b' || name === 'select')) {
      haptic(8);
      showLibrary();
    }
    return true;
  }
  return false;
}

let launcherHomeToken = 0;

function requestLauncherHome() {
  launcherHomeToken += 1;
  document.title = 'go-home-' + launcherHomeToken;
}

function syncViewTitle() {
  const title = currentView === 'pausemenu' ? 'pause' : currentView || 'game';
  if (document.title !== title) document.title = title;
}

function showView(id) {
  currentView = id;
  syncViewTitle();
  overlayEl.classList.remove('hidden');
  for (const view of ['library', 'status', 'pausemenu', 'downloads', 'included']) {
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

  if (!library.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const title = document.createElement('div');
    title.className = 'empty-title';
    title.textContent = t('emptyTitle');
    const text = document.createElement('div');
    text.className = 'empty-text';
    text.textContent = t('emptyHint');
    empty.append(title, text);
    list.append(empty);
  } else {
    for (const item of library) {
      const gbc = !!item.gbc;
      const wrapper = document.createElement('div');
      wrapper.className = 'game-item' + (lastPlayed && lastPlayed.id === item.id ? ' active' : '');

      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'game-row';

      const badge = document.createElement('span');
      badge.className = 'badge ' + (gbc ? 'gbc' : 'gb');
      badge.textContent = gbc ? 'GBC' : 'GB';

      const title = document.createElement('span');
      title.className = 'g-title';
      title.textContent = item.title;

      const act = document.createElement('span');
      act.className = 'g-act';
      act.textContent = '▶';

      row.append(badge, title, act);
      row.addEventListener('click', () => {
        haptic(8);
        audioOut.start().catch(() => {});
        playItem(item);
      });

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'g-del';
      del.textContent = '×';
      del.setAttribute('aria-label', t('remove') + ' ' + item.title);
      del.addEventListener('click', () => removeGame(item));

      wrapper.append(row, del);
      list.append(wrapper);
    }
  }

  const count = library.length;
  if (libraryIndex >= count) libraryIndex = Math.max(0, count - 1);
  $('lib-sub').textContent = t('myGames') + (count ? ' · ' + count : '');
  updateLibrarySelection();
}

function renderDownloads() {
  const list = $('dl-list');
  if (!list) return;
  list.replaceChildren();
  const included = document.createElement('button');
  included.type = 'button';
  included.className = 'dl-link';
  included.addEventListener('pointerdown', () => haptic(6));
  included.addEventListener('click', () => {
    haptic(8);
    showIncluded();
  });
  const incTitle = document.createElement('span');
  incTitle.className = 'dl-link-title';
  incTitle.textContent = t('includedLink');
  const incDesc = document.createElement('span');
  incDesc.className = 'dl-link-desc';
  incDesc.textContent = t('includedDesc');
  const incArrow = document.createElement('span');
  incArrow.className = 'dl-link-arrow';
  incArrow.textContent = '▶';
  included.append(incTitle, incDesc, incArrow);
  list.append(included);
  for (const link of GAME_LINKS) {
    const a = document.createElement('a');
    a.className = 'dl-link';
    a.href = link.url;
    a.rel = 'noopener noreferrer';
    a.addEventListener('pointerdown', () => haptic(6));
    const title = document.createElement('span');
    title.className = 'dl-link-title';
    title.textContent = link.title;
    const desc = document.createElement('span');
    desc.className = 'dl-link-desc';
    desc.textContent = t(link.desc);
    const arrow = document.createElement('span');
    arrow.className = 'dl-link-arrow';
    arrow.textContent = '↗';
    a.append(title, desc, arrow);
    list.append(a);
  }
}

function renderIncluded() {
  const list = $('inc-list');
  if (!list) return;
  list.replaceChildren();
  for (const game of INCLUDED_GAMES) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'dl-link inc-item';
    row.addEventListener('pointerdown', () => haptic(6));
    row.addEventListener('click', () => {
      haptic(8);
      playIncludedGame(game);
    });
    const title = document.createElement('span');
    title.className = 'dl-link-title';
    title.textContent = game.title;
    const desc = document.createElement('span');
    desc.className = 'dl-link-desc';
    desc.textContent = t(game.desc) + ' · ' + game.author;
    const lic = document.createElement('span');
    lic.className = 'dl-link-lic';
    lic.textContent = game.license;
    const arrow = document.createElement('span');
    arrow.className = 'dl-link-arrow';
    arrow.textContent = '▶';
    row.append(title, desc, lic, arrow);
    list.append(row);
  }
}

function showIncluded() {
  renderIncluded();
  showView('included');
}

function showDownloads() {
  renderDownloads();
  showView('downloads');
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
/* Own game files & loading                                            */
/* ------------------------------------------------------------------ */

function safeRomKey(bytes) {
  try {
    return romKey(bytes);
  } catch (err) {
    return null;
  }
}

function titleForFile(name, bytes) {
  const base = String(name || '').replace(/\.[^.]+$/, '').trim();
  if (base) return base;
  try {
    return romTitle(bytes) || t('game');
  } catch (err) {
    return t('game');
  }
}

async function storeRom(c, name, bytes, extra = {}) {
  const lower = String(name || '').toLowerCase();
  if (!lower.endsWith('.gb') && !lower.endsWith('.gbc')) {
    throw new Error(t('notSupported'));
  }
  if (bytes.length < 0x8000) throw new Error(t('fileDamaged'));
  const id = safeRomKey(bytes);
  if (!id) throw new Error(t('notSupported'));
  let ok = false;
  try {
    ok = c.loadRom(bytes);
  } catch (err) {
    ok = false;
  }
  if (!ok) throw new Error(t('notSupported'));
  const title = titleForFile(name, bytes);
  const entry = {
    id,
    name: name || title,
    title,
    size: bytes.length,
    gbc: lower.endsWith('.gbc'),
    added: Date.now(),
    ...extra,
  };
  await putRomBytes(id, bytes);
  await addToLibrary(entry);
  return entry;
}

async function fetchIncludedBytes(game) {
  const res = await fetch(game.file);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return new Uint8Array(await res.arrayBuffer());
}

async function seedIncludedGames() {
  let current = 0;
  let allOk = true;
  for (const game of INCLUDED_GAMES) {
    current += 1;
    if (library.some((item) => item.included === game.key)) continue;
    try {
      if (currentView === 'status') updateStatus(current / INCLUDED_GAMES.length, game.title);
      const bytes = await fetchIncludedBytes(game);
      const c = await ensureCore();
      await storeRom(c, game.romName, bytes, { included: game.key });
    } catch (err) {
      allOk = false;
      console.warn('included game fetch failed', game.key, err);
    }
  }
  if (allOk) {
    try {
      localStorage.setItem('prism-pocket-included-seeded', String(INCLUDED_SEED_VERSION));
    } catch (err) {
      /* ignore */
    }
  }
}

async function playIncludedGame(game) {
  if (busy) return;
  busy = true;
  showStatus(game.title, t('loadingGame'), 0);
  try {
    let item = library.find((entry) => entry.included === game.key || entry.title === game.title);
    let bytes = item ? await getRomBytes(item.id) : null;
    if (!item || !bytes) {
      updateStatus(0.25, game.title);
      const c = await ensureCore();
      bytes = await fetchIncludedBytes(game);
      item = await storeRom(c, game.romName, bytes, { included: game.key });
    }
    updateStatus(1, t('starting'));
    libraryIndex = Math.max(0, library.findIndex((entry) => entry.id === item.id));
    renderLibrary();
    await loadGame(bytes, item.id, item.title);
  } catch (err) {
    console.error('included game failed', game.key, err);
    showError(t('launchFailed'), String((err && err.message) || err));
  } finally {
    busy = false;
  }
}

async function loadGame(bytes, id, title) {
  const c = await ensureCore();
  stopLoop();
  gameActive = false;
  paused = false;
  releaseAllInputs();

  const key = safeRomKey(bytes);
  const save = key ? await getSaveBytes(key) : null;
  const ok = c.loadRom(bytes);
  if (!ok) throw new Error(t('notSupported'));

  if (save && save.length) {
    try {
      c.writeSave(new Uint8Array(save));
    } catch (err) {
      console.warn('writeSave failed', err);
    }
  }

  currentFile = id;
  currentTitle = title || t('game');
  currentSaveKey = key;
  if (id) {
    lastPlayed = { id, title: currentTitle };
    writeJSON('prism-pocket-last', lastPlayed);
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
  showStatus(item.title, t('loadingGame'), 0);
  try {
    const bytes = await getRomBytes(item.id);
    if (!bytes) throw new Error(t('fileDamaged'));
    updateStatus(1, t('starting'));
    await loadGame(bytes, item.id, item.title);
  } catch (err) {
    console.error(err);
    showError(t('launchFailed'), String((err && err.message) || err));
  } finally {
    busy = false;
  }
}

async function importFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length || busy) return;
  busy = true;
  showStatus(t('openGame'), t('loadingGame'), 0);
  const added = [];
  let lastError = null;
  try {
    const c = await ensureCore();
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      updateStatus(files.length > 1 ? i / files.length : 0.1, titleForFile(file.name));
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const entry = await storeRom(c, file.name, bytes);
        added.push(entry);
      } catch (err) {
        lastError = err;
        console.warn('import failed', file && file.name, err);
      }
    }

    if (!added.length) {
      showError(t('launchFailed'), (lastError && lastError.message) || t('notSupported'));
      return;
    }

    const first = library.find((item) => item.id === added[0].id) || added[0];
    libraryIndex = Math.max(0, library.findIndex((item) => item.id === first.id));
    if (added.length === 1) {
      const bytes = await getRomBytes(first.id);
      if (!bytes) throw new Error(t('fileDamaged'));
      updateStatus(1, t('starting'));
      await loadGame(bytes, first.id, first.title);
    } else {
      showLibrary();
    }
  } catch (err) {
    console.error(err);
    showError(t('launchFailed'), String((err && err.message) || err));
  } finally {
    busy = false;
  }
}

async function removeGame(item) {
  if (busy) return;
  haptic(8);
  await deleteFromLibrary(item.id);
  renderLibrary();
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
  if (currentView === 'downloads' || currentView === 'included') {
    showLibrary();
    return true;
  }
  if (currentView === 'library') {
    requestLauncherHome();
    return true;
  }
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
    localStorage.setItem('prism-pocket-muted', audioOut.muted ? '1' : '0');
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
  $('dl-back').addEventListener('pointerdown', () => haptic(8));
  $('dl-back').addEventListener('click', () => showLibrary());
  $('inc-back').addEventListener('pointerdown', () => haptic(8));
  $('inc-back').addEventListener('click', () => showLibrary());
  $('lang-btn').addEventListener('click', () => {
    haptic(6);
    cycleLanguage();
  });
  const getBtn = $('get-btn');
  if (getBtn) {
    getBtn.addEventListener('pointerdown', () => haptic(8));
    getBtn.addEventListener('click', () => {
      haptic(6);
      showDownloads();
    });
  }

  const openBtn = $('open-btn');
  const fileInput = $('file-input');
  if (openBtn && fileInput) {
    openBtn.addEventListener('pointerdown', () => haptic(8));
    openBtn.addEventListener('click', () => {
      haptic(6);
      if (IN_WEBVIEW) {
        showIncluded();
        return;
      }
      fileInput.value = '';
      fileInput.click();
    });
    fileInput.addEventListener('change', () => {
      const files = fileInput.files;
      importFiles(files).finally(() => {
        fileInput.value = '';
      });
    });
  }

  const hasFiles = (event) => {
    const types = event.dataTransfer && event.dataTransfer.types;
    return types && Array.from(types).includes('Files');
  };
  const clearDrop = () => libraryEl.classList.remove('dropping');
  libraryEl.addEventListener('dragenter', (event) => {
    if (currentView !== 'library' || !hasFiles(event)) return;
    event.preventDefault();
    libraryEl.classList.add('dropping');
  });
  libraryEl.addEventListener('dragover', (event) => {
    if (currentView !== 'library' || !hasFiles(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    libraryEl.classList.add('dropping');
  });
  libraryEl.addEventListener('dragleave', (event) => {
    if (!libraryEl.contains(event.relatedTarget)) clearDrop();
  });
  libraryEl.addEventListener('drop', (event) => {
    if (currentView !== 'library' || !hasFiles(event)) return;
    event.preventDefault();
    clearDrop();
    importFiles(event.dataTransfer.files);
  });
  window.addEventListener('dragover', (event) => {
    if (hasFiles(event)) event.preventDefault();
  });
  window.addEventListener('drop', (event) => {
    if (hasFiles(event)) event.preventDefault();
    clearDrop();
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
    const keys = new Set(await idbKeys('roms'));
    const saved = await idbGet('meta', 'library');
    library = Array.isArray(saved)
      ? saved.filter((item) => item && item.id && keys.has(item.id))
      : [];
  } catch (err) {
    console.warn('IndexedDB unavailable, using memory storage', err);
    db = null;
    library = Array.isArray(memLibrary)
      ? memLibrary.filter((item) => item && item.id && memRoms.has(item.id))
      : [];
  }

  let seedVersion = 0;
  try {
    seedVersion = Number(localStorage.getItem('prism-pocket-included-seeded') || '0') || 0;
  } catch (err) {
    seedVersion = 0;
  }
  if (seedVersion < INCLUDED_SEED_VERSION) {
    if (!library.length) showStatus(t('freeTitle'), t('loadingGame'), 0);
    await seedIncludedGames();
  }
  renderLibrary();

  if (lastPlayed && lastPlayed.id) {
    const item = library.find((entry) => entry.id === lastPlayed.id);
    if (item) {
      const bytes = await getRomBytes(item.id);
      if (bytes) {
        try {
          await loadGame(bytes, item.id, item.title);
          return;
        } catch (err) {
          console.warn('auto-resume failed', err);
        }
      }
    }
  }

  showLibrary();
}

init().catch((err) => {
  console.error(err);
  showLibrary();
});
