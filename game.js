'use strict';

/* ==========================================================================
   1. Constants, Piece Codes & Cached Staunton SVG Assets
   ========================================================================== */

const EMPTY = 0;
const WP = 1, WN = 2, WB = 3, WR = 4, WQ = 5, WK = 6;
const BP = -1, BN = -2, BB = -3, BR = -4, BQ = -5, BK = -6;

const WHITE = 1;
const BLACK = -1;

const BOSS_HELPER_UNLOCK_KEY = 'chessing-boss-helper-unlocked';
let bossHelperUnlockedInMemory = false;

function isBossHelperUnlocked() {
  try {
    return bossHelperUnlockedInMemory || (
      typeof window !== 'undefined' &&
      window.localStorage.getItem(BOSS_HELPER_UNLOCK_KEY) === 'true'
    );
  } catch (error) {
    console.warn('Could not read the Boss helper unlock from local storage.', error);
    return bossHelperUnlockedInMemory;
  }
}

function unlockBossHelper() {
  bossHelperUnlockedInMemory = true;
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(BOSS_HELPER_UNLOCK_KEY, 'true');
    }
  } catch (error) {
    console.warn('Could not persist the Boss helper unlock.', error);
  }
}

const CASTLE_WK = 1;
const CASTLE_WQ = 2;
const CASTLE_BK = 4;
const CASTLE_BQ = 8;

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const PIECE_VALUES = [0, 100, 320, 330, 500, 900, 20000];
const PIECE_CHARS = ['', '', 'N', 'B', 'R', 'Q', 'K'];
const PIECE_NAMES = ['', 'Pawn', 'Knight', 'Bishop', 'Rook', 'Queen', 'King'];

function sqToAlg(sq) {
  return FILES[sq & 7] + RANKS[sq >> 3];
}

function algToSq(alg) {
  const col = FILES.indexOf(alg[0]);
  const row = RANKS.indexOf(alg[1]);
  if (col < 0 || row < 0) return -1;
  return (row << 3) | col;
}

function promoTypeFromChar(ch) {
  switch (ch) {
    case 'q': return 5;
    case 'r': return 4;
    case 'b': return 3;
    case 'n': return 2;
    default: return 5;
  }
}

function promoCharFromType(type) {
  switch (type) {
    case 5: return 'q';
    case 4: return 'r';
    case 3: return 'b';
    case 2: return 'n';
    default: return '';
  }
}

function buildPieceSVGs() {
  const wFill = '#f8f6ef';
  const wStroke = '#1b1a17';
  const bFill = '#2c2a27';
  const bStroke = '#11100e';
  const bDetail = '#e3dfd3';

  function wrap(body) {
    return `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  }

  function pawn(isW) {
    const fill = isW ? wFill : bFill;
    const stroke = isW ? wStroke : bStroke;
    return wrap(
      `<path d="M22.5,9 C19.5,9 17.5,11.2 17.5,14 C17.5,15.6 18.3,17 19.5,17.9 C16.6,19.4 15,22.3 15,25.5 C15,27.6 16,29.4 17.4,30.6 C14.4,32.1 12,35.2 12,39 L33,39 C33,35.2 30.6,32.1 27.6,30.6 C29,29.4 30,27.6 30,25.5 C30,22.3 28.4,19.4 25.5,17.9 C26.7,17 27.5,15.6 27.5,14 C27.5,11.2 25.5,9 22.5,9 z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>`
    );
  }

  function knight(isW) {
    const fill = isW ? wFill : bFill;
    const stroke = isW ? wStroke : bStroke;
    const detail = isW ? wStroke : bDetail;
    return wrap(
      `<g fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
        `<path d="M22,10 C32.5,11 38.5,18 38,39 L15,39 C15,30 25,32.5 23,18"/>` +
        `<path d="M24,18 C24.38,20.91 18.45,25.37 16,27 C13,29 13.18,31.34 11,31 C9.96,30.06 12.41,27.96 11,28 C10,28 11.19,29.23 10,30 C9,30 5.99,31 6,26 C6,24 12,14 12,14 C12,14 13.89,12.1 14,10.5 C13.27,9.5 13.5,8.5 13.5,7.5 C14.5,6.5 16.5,10 16.5,10 L18.5,10 C18.5,10 19.28,8.01 21,7 C22,7 22,10 22,10"/>` +
        `<circle cx="15" cy="15.5" r="1.2" fill="${detail}" stroke="none"/>` +
        `<path d="M10.5,39 L37.5,39" stroke="${detail}" stroke-width="1.2"/>` +
      `</g>`
    );
  }

  function bishop(isW) {
    const fill = isW ? wFill : bFill;
    const stroke = isW ? wStroke : bStroke;
    const detail = isW ? wStroke : bDetail;
    return wrap(
      `<g fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
        `<path d="M9,36 C12.39,35.03 19.11,36.43 22.5,34 C25.89,36.43 32.61,35.03 36,36 C36,36 37.65,36.54 39,38 C38.32,38.97 37.35,38.99 36,38.5 C32.61,37.53 25.89,38.96 22.5,37.5 C19.11,38.96 12.39,37.53 9,38.5 C7.65,38.99 6.68,38.97 6,38 C7.35,36.06 9,36 9,36 z"/>` +
        `<path d="M15,32 C17.5,34.5 27.5,34.5 30,32 C30.5,30.5 30,30 30,30 C30,27.5 27.5,26 27.5,26 C33,24.5 33.5,14.5 22.5,10.5 C11.5,14.5 12,24.5 17.5,26 C17.5,26 15,27.5 15,30 C15,30 14.5,30.5 15,32 z"/>` +
        `<circle cx="22.5" cy="8" r="2.5"/>` +
        `<path d="M17.5,26 L27.5,26 M15,30 L30,30 M22.5,15.5 L22.5,20.5 M20,18 L25,18" stroke="${detail}" stroke-width="1.4" fill="none"/>` +
      `</g>`
    );
  }

  function rook(isW) {
    const fill = isW ? wFill : bFill;
    const stroke = isW ? wStroke : bStroke;
    const detail = isW ? wStroke : bDetail;
    return wrap(
      `<g fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
        `<path d="M9,39 L36,39 L36,36 L9,36 L9,39 z"/>` +
        `<path d="M12,36 L12,32 L33,32 L33,36 L12,36 z"/>` +
        `<path d="M11,14 L11,9 L15,9 L15,11 L20,11 L20,9 L25,9 L25,11 L30,11 L30,9 L34,9 L34,14"/>` +
        `<path d="M34,14 L31,17 L14,17 L11,14"/>` +
        `<path d="M31,17 L31,29.5 L14,29.5 L14,17"/>` +
        `<path d="M31,29.5 L32.5,32 L12.5,32 L14,29.5"/>` +
        `<path d="M14,17 L31,17 M14,29.5 L31,29.5 M12.5,32 L32.5,32" stroke="${detail}" stroke-width="1.2" fill="none"/>` +
      `</g>`
    );
  }

  function queen(isW) {
    const fill = isW ? wFill : bFill;
    const stroke = isW ? wStroke : bStroke;
    const detail = isW ? wStroke : bDetail;
    return wrap(
      `<g fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
        `<circle cx="6" cy="12" r="2.2"/>` +
        `<circle cx="14" cy="9" r="2.2"/>` +
        `<circle cx="22.5" cy="8" r="2.2"/>` +
        `<circle cx="31" cy="9" r="2.2"/>` +
        `<circle cx="39" cy="12" r="2.2"/>` +
        `<path d="M9,26 C17.5,24.5 30,24.5 36,26 L38.5,13.5 L31,25 L30.7,10.9 L25.5,24.5 L22.5,10 L19.5,24.5 L14.3,10.9 L14,25 L6.5,13.5 L9,26 z"/>` +
        `<path d="M9,26 C9,28 10.5,28 11.5,30 C12.5,31.5 12.5,31 12,33.5 C10.5,34.5 10.5,36 10.5,36 C9,37.5 11,38.5 11,38.5 C17.5,39.5 27.5,39.5 34,38.5 C34,38.5 35.5,37.5 34,36 C34,36 34.5,34.5 33,33.5 C32.5,31 32.5,31.5 33.5,30 C34.5,28 36,28 36,26 C27.5,24.5 17.5,24.5 9,26 z"/>` +
        `<path d="M11.5,30 C15,29 30,29 33.5,30 M12,33.5 C18,32.5 27,32.5 33,33.5" stroke="${detail}" stroke-width="1.2" fill="none"/>` +
      `</g>`
    );
  }

  function king(isW) {
    const fill = isW ? wFill : bFill;
    const stroke = isW ? wStroke : bStroke;
    const detail = isW ? wStroke : bDetail;
    return wrap(
      `<g fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
        `<path d="M22.5,11.63 L22.5,6" stroke="${stroke}" stroke-width="2"/>` +
        `<path d="M20,8 L25,8" stroke="${stroke}" stroke-width="2"/>` +
        `<path d="M22.5,25 C22.5,25 27,17.5 25.5,14.5 C25.5,14.5 24.5,12 22.5,12 C20.5,12 19.5,14.5 19.5,14.5 C18,17.5 22.5,25 22.5,25"/>` +
        `<path d="M11.5,37 C17,40.5 27,40.5 32.5,37 L32.5,30 C32.5,30 41.5,25.5 38.5,19.5 C34.5,13 25,16 22.5,23.5 L22.5,27 L22.5,23.5 C19,16 9.5,13 6.5,19.5 C3.5,25.5 11.5,29.5 11.5,29.5 L11.5,37 z"/>` +
        `<path d="M11.5,30 C17,27 27,27 32.5,30 M11.5,33.5 C17,30.5 27,30.5 32.5,33.5 M11.5,37 C17,34 27,34 32.5,37" stroke="${detail}" stroke-width="1.2" fill="none"/>` +
      `</g>`
    );
  }

  return {
    [WP]: pawn(true),
    [WN]: knight(true),
    [WB]: bishop(true),
    [WR]: rook(true),
    [WQ]: queen(true),
    [WK]: king(true),
    [BP]: pawn(false),
    [BN]: knight(false),
    [BB]: bishop(false),
    [BR]: rook(false),
    [BQ]: queen(false),
    [BK]: king(false),
  };
}

const PIECE_SVGS = buildPieceSVGs();

const COACH_FALLBACK_SVGS = {
  mittens: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#23201c"/><path d="M14 22 L18 8 L28 18 L36 18 L46 8 L50 22 C53 28 52 46 32 52 C12 46 11 28 14 22 Z" fill="#d99a5b" stroke="#111" stroke-width="2"/><circle cx="24" cy="31" r="5" fill="#ffd24c"/><circle cx="40" cy="31" r="5" fill="#ffd24c"/><ellipse cx="24" cy="31" rx="1.8" ry="4" fill="#111"/><ellipse cx="40" cy="31" rx="1.8" ry="4" fill="#111"/><path d="M29 39 L35 39 L32 42 Z" fill="#e58888"/></svg>`,
  levy: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#1f1b24"/><circle cx="32" cy="34" r="18" fill="#d8a88c"/><path d="M14 30 C14 14 50 14 50 30 L48 20 L32 16 L16 20 Z" fill="#1c1c24"/><rect x="17" y="28" width="12" height="8" rx="2" fill="none" stroke="#ff384d" stroke-width="2"/><rect x="35" y="28" width="12" height="8" rx="2" fill="none" stroke="#ff384d" stroke-width="2"/><line x1="29" y1="32" x2="35" y2="32" stroke="#ff384d" stroke-width="2"/><circle cx="23" cy="32" r="2.2" fill="#ff2a40"/><circle cx="41" cy="32" r="2.2" fill="#ff2a40"/><path d="M25 43 Q32 47 39 42" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/></svg>`,
  fischer: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#1d2228"/><path d="M12 60 C12 46 21 42 32 42 C43 42 52 46 52 60 Z" fill="#2d343d"/><polygon points="29,42 35,42 33,58 31,58" fill="#9da7b3"/><circle cx="32" cy="27" r="13" fill="#dec0a8"/><path d="M19 25 C19 14 45 13 45 25 C41 19 23 19 19 25 Z" fill="#26201c"/><circle cx="27" cy="27" r="1.8" fill="#1c1a17"/><circle cx="37" cy="27" r="1.8" fill="#1c1a17"/><path d="M27 33 Q32 35 37 33" fill="none" stroke="#7d5845" stroke-width="1.8" stroke-linecap="round"/></svg>`,
};

/* ==========================================================================
   2. Web Audio Synthesizer (100% Offline)
   ========================================================================== */

class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.customSounds = {};
    this.customSandevistan = null;
    this.customSandevistanFailed = false;
    this.customSandevistanRaw = null;
    this.customSandevistanBuffer = null;
    this.customSandevistanDecoding = false;
    this.activeSandevistanSource = null;
    this._customAudioPrimed = false;

    if (typeof window !== 'undefined') {
      if (typeof Audio !== 'undefined') {
        this.customSounds = {
          rocketfire: 'RocketFire.mp3',
          explosion: 'Explosion.mp3',
          stab: 'Stab.mp3',
        };
        Object.entries(this.customSounds).forEach(([type, src]) => {
          const audio = new Audio();
          audio.preload = 'auto';
          audio.src = src;
          audio.load();
          this.customSounds[type] = audio;
        });
      }
      if (typeof fetch === 'function') {
        fetch('SandevistanActivate.mp3')
          .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error(`HTTP ${res.status}`))))
          .then((buf) => {
            this.customSandevistanRaw = buf;
            this._decodeCustomSandevistan();
          })
          .catch(() => {});
      }
      if (typeof Audio !== 'undefined') {
        try {
          const audio = new Audio('SandevistanActivate.mp3');
          audio.preload = 'auto';
          audio.volume = 0.82;
          audio.addEventListener('error', () => {
            this.customSandevistanFailed = true;
          });
          this.customSandevistan = audio;
        } catch (_) {
          this.customSandevistanFailed = true;
        }
      }
    }
  }

  ensureContext() {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this._decodeCustomSandevistan();
    return this.ctx;
  }

  unlock() {
    if (!this.enabled) return;
    this.ensureContext();
    if (this.customSandevistan && !this.customSandevistanFailed && !this._customAudioPrimed) {
      this._customAudioPrimed = true;
      try {
        const audio = this.customSandevistan;
        const prevMuted = audio.muted;
        audio.muted = true;
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            audio.pause();
            audio.currentTime = 0;
            audio.muted = prevMuted;
          }).catch(() => {
            audio.muted = prevMuted;
          });
        } else {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = prevMuted;
        }
      } catch (_) {}
    }
  }

  _decodeCustomSandevistan() {
    if (!this.ctx || !this.customSandevistanRaw || this.customSandevistanBuffer || this.customSandevistanDecoding) {
      return;
    }
    this.customSandevistanDecoding = true;
    const rawCopy = this.customSandevistanRaw.slice(0);
    this.ctx
      .decodeAudioData(rawCopy)
      .then((decoded) => {
        this.customSandevistanBuffer = decoded;
        this.customSandevistanDecoding = false;
      })
      .catch(() => {
        this.customSandevistanDecoding = false;
      });
  }

  stopCustomSounds() {
    if (this.activeSandevistanSource) {
      try {
        this.activeSandevistanSource.stop();
      } catch (_) {}
      this.activeSandevistanSource = null;
    }
    if (this.customSandevistan) {
      try {
        this.customSandevistan.pause();
        this.customSandevistan.currentTime = 0;
      } catch (_) {}
    }
  }

  _playSynthSandevistan() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._tone(ctx, now, 'sawtooth', 980, 110, 0.42, 0.18);
    this._tone(ctx, now + 0.04, 'sine', 1640, 320, 0.38, 0.14);
    this._tone(ctx, now + 0.12, 'triangle', 140, 58, 0.35, 0.24);
  }

  play(type) {
    if (!this.enabled) return;

    const customSound = this.customSounds[type];
    if (customSound) {
      if (customSound.readyState < 2) {
        this._playSynth(type);
        return;
      }
      try {
        customSound.currentTime = 0;
        const playPromise = customSound.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => this._playSynth(type));
        }
        return;
      } catch (_) {
        this._playSynth(type);
        return;
      }
    }

    if (type === 'sandevistan') {
      const ctx = this.ensureContext();
      if (ctx && this.customSandevistanBuffer) {
        try {
          if (this.activeSandevistanSource) {
            try {
              this.activeSandevistanSource.stop();
            } catch (_) {}
          }
          const src = ctx.createBufferSource();
          src.buffer = this.customSandevistanBuffer;
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.85, ctx.currentTime);
          src.connect(gain);
          gain.connect(ctx.destination);
          src.onended = () => {
            if (this.activeSandevistanSource === src) {
              this.activeSandevistanSource = null;
            }
          };
          src.start(0);
          this.activeSandevistanSource = src;
          return;
        } catch (_) {}
      }

      if (this.customSandevistan && !this.customSandevistanFailed) {
        try {
          this.customSandevistan.muted = false;
          this.customSandevistan.volume = 0.82;
          this.customSandevistan.currentTime = 0;
          const playPromise = this.customSandevistan.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              this._playSynthSandevistan();
            });
          }
          return;
        } catch (_) {}
      }
      this._playSynthSandevistan();
      return;
    }

    this._playSynth(type);
  }

  _playSynth(type) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    switch (type) {
      case 'move':
        this._woodTap(ctx, now, 175, 0.055, 0.22);
        break;
      case 'capture':
        this._woodTap(ctx, now, 125, 0.085, 0.32);
        this._noiseBurst(ctx, now, 0.045, 950, 0.14);
        break;
      case 'castle':
        this._woodTap(ctx, now, 175, 0.055, 0.2);
        this._woodTap(ctx, now + 0.09, 210, 0.06, 0.22);
        break;
      case 'check':
        this._tone(ctx, now, 'triangle', 660, 480, 0.16, 0.18);
        this._tone(ctx, now + 0.04, 'sine', 880, 740, 0.14, 0.12);
        break;
      case 'promote':
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          this._tone(ctx, now + i * 0.06, 'triangle', freq, freq * 1.01, 0.14, 0.15);
        });
        break;
      case 'gameover':
        [392.0, 493.88, 587.33].forEach((freq, i) => {
          this._tone(ctx, now + i * 0.08, 'sine', freq, freq, 0.35, 0.16);
        });
        break;
      case 'laser':
        this._tone(ctx, now, 'sawtooth', 1350, 120, 0.32, 0.24);
        this._tone(ctx, now + 0.02, 'square', 680, 95, 0.28, 0.12);
        this._noiseBurst(ctx, now + 0.08, 0.22, 1600, 0.22);
        break;
      case 'pistol':
        [0, 0.15].forEach((offset) => {
          const t = now + offset;
          this._tone(ctx, t, 'sawtooth', 430, 72, 0.085, 0.24);
          this._noiseBurst(ctx, t, 0.065, 2200, 0.34);
          this._tone(ctx, t + 0.03, 'square', 1120, 620, 0.032, 0.08);
        });
        break;
      case 'smg':
        [0, 0.062, 0.124, 0.186, 0.248].forEach((offset) => {
          const t = now + offset;
          this._tone(ctx, t, 'square', 350, 86, 0.05, 0.18);
          this._noiseBurst(ctx, t, 0.045, 2650, 0.28);
        });
        break;
      case 'knife':
      case 'stab':
        [0, 0.075, 0.15, 0.225, 0.3].forEach((offset) => {
          const t = now + offset;
          this._tone(ctx, t, 'triangle', 760, 190, 0.07, 0.13);
          this._noiseBurst(ctx, t, 0.045, 1450, 0.2);
        });
        break;
      case 'handcannon':
      case 'rocketfire':
        this._tone(ctx, now, 'sawtooth', 180, 42, 0.3, 0.34);
        this._noiseBurst(ctx, now, 0.2, 1150, 0.44);
        this._tone(ctx, now + 0.025, 'square', 720, 140, 0.12, 0.16);
        break;
      case 'explosion':
        this._noiseBurst(ctx, now, 0.42, 420, 0.55);
        this._tone(ctx, now, 'sawtooth', 125, 32, 0.48, 0.48);
        this._tone(ctx, now + 0.025, 'triangle', 82, 28, 0.55, 0.35);
        break;
      default:
        break;
    }
  }

  _woodTap(ctx, start, freq, dur, gainPeak) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(45, freq * 0.45), start + dur);
    gain.gain.setValueAtTime(gainPeak, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.01);
  }

  _tone(ctx, start, wave, freqStart, freqEnd, dur, gainPeak) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freqStart, start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), start + dur);
    gain.gain.setValueAtTime(gainPeak, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.01);
  }

  _noiseBurst(ctx, start, dur, cutoff, gainPeak) {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(cutoff, start);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(gainPeak, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(start);
  }
}

/* ==========================================================================
   3. Zero-Dependency Chess Rules Engine
   ========================================================================== */

const KNIGHT_OFFSETS = [
  [-2, -1], [-2, 1], [-1, -2], [-1, 2],
  [1, -2], [1, 2], [2, -1], [2, 1],
];
const KING_OFFSETS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1], [0, 1],
  [1, -1], [1, 0], [1, 1],
];
const BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const QUEEN_DIRS = [...BISHOP_DIRS, ...ROOK_DIRS];

class ChessEngine {
  constructor() {
    this.board = new Int8Array(64);
    this.turn = WHITE;
    this.castling = 0;
    this.epSquare = -1;
    this.halfMoveClock = 0;
    this.fullMoveNumber = 1;
    this.positionCounts = new Map();
    this.history = [];
    this.uciHistory = [];
    this.searchStack = [];
    this.reset();
  }

  reset() {
    this.loadFEN('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  }

  loadFEN(fen) {
    const parts = fen.trim().split(/\s+/);
    const rows = parts[0].split('/');
    this.board.fill(EMPTY);
    const charMap = {
      P: WP, N: WN, B: WB, R: WR, Q: WQ, K: WK,
      p: BP, n: BN, b: BB, r: BR, q: BQ, k: BK,
    };

    for (let r = 0; r < 8; r++) {
      let c = 0;
      for (const ch of rows[r]) {
        if (ch >= '1' && ch <= '8') {
          c += Number(ch);
        } else {
          this.board[(r << 3) | c] = charMap[ch] || EMPTY;
          c++;
        }
      }
    }

    this.turn = parts[1] === 'b' ? BLACK : WHITE;
    const castleStr = parts[2] || '-';
    this.castling = 0;
    if (castleStr.includes('K')) this.castling |= CASTLE_WK;
    if (castleStr.includes('Q')) this.castling |= CASTLE_WQ;
    if (castleStr.includes('k')) this.castling |= CASTLE_BK;
    if (castleStr.includes('q')) this.castling |= CASTLE_BQ;

    this.epSquare = parts[3] && parts[3] !== '-' ? algToSq(parts[3]) : -1;
    this.halfMoveClock = Number(parts[4] || 0);
    this.fullMoveNumber = Number(parts[5] || 1);

    this.positionCounts.clear();
    this.history = [];
    this.uciHistory = [];
    this.searchStack = [];
    this.isStandardStart =
      fen.trim().split(' ').slice(0, 4).join(' ') ===
      'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
    this._recordPositionCount(1);
  }

  getPositionKey() {
    let key = '';
    for (let i = 0; i < 64; i++) {
      key += String.fromCharCode(this.board[i] + 75);
    }
    key += '|' + (this.turn === WHITE ? 'w' : 'b') + '|' + this.castling + '|';
    key += this.epSquare >= 0 && this._hasLegalEpCapture() ? this.epSquare : -1;
    return key;
  }

  _hasLegalEpCapture() {
    if (this.epSquare < 0) return false;
    const epR = this.epSquare >> 3;
    const epC = this.epSquare & 7;
    const pawnDir = this.turn === WHITE ? 1 : -1;
    const targetPawn = this.turn * WP;
    const srcR = epR + pawnDir;
    if (srcR < 0 || srcR > 7) return false;
    if (epC > 0 && this.board[(srcR << 3) | (epC - 1)] === targetPawn) return true;
    if (epC < 7 && this.board[(srcR << 3) | (epC + 1)] === targetPawn) return true;
    return false;
  }

  _recordPositionCount(delta) {
    const key = this.getPositionKey();
    const next = (this.positionCounts.get(key) || 0) + delta;
    if (next <= 0) {
      this.positionCounts.delete(key);
    } else {
      this.positionCounts.set(key, next);
    }
    return key;
  }

  findKing(color) {
    const target = color === WHITE ? WK : BK;
    for (let i = 0; i < 64; i++) {
      if (this.board[i] === target) return i;
    }
    return -1;
  }

  isSquareAttacked(sq, byColor) {
    const r = sq >> 3;
    const c = sq & 7;

    // Pawns
    const pawn = byColor === WHITE ? WP : BP;
    const pawnSourceRow = byColor === WHITE ? r + 1 : r - 1;
    if (pawnSourceRow >= 0 && pawnSourceRow <= 7) {
      if (c > 0 && this.board[(pawnSourceRow << 3) | (c - 1)] === pawn) return true;
      if (c < 7 && this.board[(pawnSourceRow << 3) | (c + 1)] === pawn) return true;
    }

    // Knights
    const knight = byColor === WHITE ? WN : BN;
    for (let i = 0; i < 8; i++) {
      const nr = r + KNIGHT_OFFSETS[i][0];
      const nc = c + KNIGHT_OFFSETS[i][1];
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        if (this.board[(nr << 3) | nc] === knight) return true;
      }
    }

    // King
    const king = byColor === WHITE ? WK : BK;
    for (let i = 0; i < 8; i++) {
      const kr = r + KING_OFFSETS[i][0];
      const kc = c + KING_OFFSETS[i][1];
      if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8) {
        if (this.board[(kr << 3) | kc] === king) return true;
      }
    }

    // Diagonal rays (Bishop / Queen)
    const bishop = byColor === WHITE ? WB : BB;
    const queen = byColor === WHITE ? WQ : BQ;
    for (let d = 0; d < 4; d++) {
      const dr = BISHOP_DIRS[d][0];
      const dc = BISHOP_DIRS[d][1];
      let nr = r + dr;
      let nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[(nr << 3) | nc];
        if (p !== EMPTY) {
          if (p === bishop || p === queen) return true;
          break;
        }
        nr += dr;
        nc += dc;
      }
    }

    // Orthogonal rays (Rook / Queen)
    const rook = byColor === WHITE ? WR : BR;
    for (let d = 0; d < 4; d++) {
      const dr = ROOK_DIRS[d][0];
      const dc = ROOK_DIRS[d][1];
      let nr = r + dr;
      let nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[(nr << 3) | nc];
        if (p !== EMPTY) {
          if (p === rook || p === queen) return true;
          break;
        }
        nr += dr;
        nc += dc;
      }
    }

    return false;
  }

  inCheck(color = this.turn) {
    const kSq = this.findKing(color);
    if (kSq < 0) return false;
    return this.isSquareAttacked(kSq, -color);
  }

  generatePseudoMoves(onlyCaptures = false) {
    const moves = [];
    const side = this.turn;

    for (let sq = 0; sq < 64; sq++) {
      const piece = this.board[sq];
      if (piece === EMPTY || (piece > 0 ? WHITE : BLACK) !== side) continue;

      const absType = Math.abs(piece);
      const r = sq >> 3;
      const c = sq & 7;

      if (absType === 1) {
        // Pawn
        const dir = side === WHITE ? -1 : 1;
        const startRow = side === WHITE ? 6 : 1;
        const promoRow = side === WHITE ? 0 : 7;
        const oneRow = r + dir;

        if (!onlyCaptures && oneRow >= 0 && oneRow < 8) {
          const oneSq = (oneRow << 3) | c;
          if (this.board[oneSq] === EMPTY) {
            if (oneRow === promoRow) {
              moves.push({ from: sq, to: oneSq, promo: 5 });
              moves.push({ from: sq, to: oneSq, promo: 4 });
              moves.push({ from: sq, to: oneSq, promo: 3 });
              moves.push({ from: sq, to: oneSq, promo: 2 });
            } else {
              moves.push({ from: sq, to: oneSq });
              if (r === startRow) {
                const twoSq = ((r + dir * 2) << 3) | c;
                if (this.board[twoSq] === EMPTY) {
                  moves.push({ from: sq, to: twoSq, isDoublePush: true });
                }
              }
            }
          }
        }

        // Captures & En Passant
        for (const dc of [-1, 1]) {
          const nc = c + dc;
          if (nc < 0 || nc > 7 || oneRow < 0 || oneRow > 7) continue;
          const capSq = (oneRow << 3) | nc;
          const target = this.board[capSq];
          if (target !== EMPTY && (target > 0 ? WHITE : BLACK) === -side) {
            if (oneRow === promoRow) {
              moves.push({ from: sq, to: capSq, promo: 5, isCapture: true });
              moves.push({ from: sq, to: capSq, promo: 4, isCapture: true });
              moves.push({ from: sq, to: capSq, promo: 3, isCapture: true });
              moves.push({ from: sq, to: capSq, promo: 2, isCapture: true });
            } else {
              moves.push({ from: sq, to: capSq, isCapture: true });
            }
          } else if (capSq === this.epSquare) {
            moves.push({ from: sq, to: capSq, isEp: true, isCapture: true });
          }
        }
      } else if (absType === 2) {
        // Knight
        for (let i = 0; i < 8; i++) {
          const nr = r + KNIGHT_OFFSETS[i][0];
          const nc = c + KNIGHT_OFFSETS[i][1];
          if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
          const to = (nr << 3) | nc;
          const target = this.board[to];
          if (target === EMPTY) {
            if (!onlyCaptures) moves.push({ from: sq, to });
          } else if ((target > 0 ? WHITE : BLACK) === -side) {
            moves.push({ from: sq, to, isCapture: true });
          }
        }
      } else if (absType === 3 || absType === 4 || absType === 5) {
        const dirs = absType === 3 ? BISHOP_DIRS : absType === 4 ? ROOK_DIRS : QUEEN_DIRS;
        for (let d = 0; d < dirs.length; d++) {
          const dr = dirs[d][0];
          const dc = dirs[d][1];
          let nr = r + dr;
          let nc = c + dc;
          while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const to = (nr << 3) | nc;
            const target = this.board[to];
            if (target === EMPTY) {
              if (!onlyCaptures) moves.push({ from: sq, to });
            } else {
              if ((target > 0 ? WHITE : BLACK) === -side) {
                moves.push({ from: sq, to, isCapture: true });
              }
              break;
            }
            nr += dr;
            nc += dc;
          }
        }
      } else if (absType === 6) {
        // King normal moves
        for (let i = 0; i < 8; i++) {
          const nr = r + KING_OFFSETS[i][0];
          const nc = c + KING_OFFSETS[i][1];
          if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
          const to = (nr << 3) | nc;
          const target = this.board[to];
          if (target === EMPTY) {
            if (!onlyCaptures) moves.push({ from: sq, to });
          } else if ((target > 0 ? WHITE : BLACK) === -side) {
            moves.push({ from: sq, to, isCapture: true });
          }
        }

        // Castling
        if (!onlyCaptures) {
          if (side === WHITE && sq === 60) {
            if (
              (this.castling & CASTLE_WK) &&
              this.board[61] === EMPTY &&
              this.board[62] === EMPTY &&
              this.board[63] === WR &&
              !this.isSquareAttacked(60, BLACK) &&
              !this.isSquareAttacked(61, BLACK) &&
              !this.isSquareAttacked(62, BLACK)
            ) {
              moves.push({ from: 60, to: 62, isCastle: 'K' });
            }
            if (
              (this.castling & CASTLE_WQ) &&
              this.board[59] === EMPTY &&
              this.board[58] === EMPTY &&
              this.board[57] === EMPTY &&
              this.board[56] === WR &&
              !this.isSquareAttacked(60, BLACK) &&
              !this.isSquareAttacked(59, BLACK) &&
              !this.isSquareAttacked(58, BLACK)
            ) {
              moves.push({ from: 60, to: 58, isCastle: 'Q' });
            }
          } else if (side === BLACK && sq === 4) {
            if (
              (this.castling & CASTLE_BK) &&
              this.board[5] === EMPTY &&
              this.board[6] === EMPTY &&
              this.board[7] === BR &&
              !this.isSquareAttacked(4, WHITE) &&
              !this.isSquareAttacked(5, WHITE) &&
              !this.isSquareAttacked(6, WHITE)
            ) {
              moves.push({ from: 4, to: 6, isCastle: 'K' });
            }
            if (
              (this.castling & CASTLE_BQ) &&
              this.board[3] === EMPTY &&
              this.board[2] === EMPTY &&
              this.board[1] === EMPTY &&
              this.board[0] === BR &&
              !this.isSquareAttacked(4, WHITE) &&
              !this.isSquareAttacked(3, WHITE) &&
              !this.isSquareAttacked(2, WHITE)
            ) {
              moves.push({ from: 4, to: 2, isCastle: 'Q' });
            }
          }
        }
      }
    }
    return moves;
  }

  searchMakeMove(move) {
    const movedPiece = this.board[move.from];
    let capturedPiece = this.board[move.to];
    let epCapSq = -1;

    if (move.isEp) {
      epCapSq = this.turn === WHITE ? move.to + 8 : move.to - 8;
      capturedPiece = this.board[epCapSq];
    }

    this.searchStack.push({
      move,
      movedPiece,
      capturedPiece,
      epCapSq,
      prevCastling: this.castling,
      prevEpSquare: this.epSquare,
      prevHalfMoveClock: this.halfMoveClock,
    });

    this.board[move.from] = EMPTY;
    if (move.isEp && epCapSq >= 0) {
      this.board[epCapSq] = EMPTY;
    }

    this.board[move.to] = move.promo ? this.turn * move.promo : movedPiece;

    if (move.isCastle === 'K') {
      if (this.turn === WHITE) {
        this.board[63] = EMPTY;
        this.board[61] = WR;
      } else {
        this.board[7] = EMPTY;
        this.board[5] = BR;
      }
    } else if (move.isCastle === 'Q') {
      if (this.turn === WHITE) {
        this.board[56] = EMPTY;
        this.board[59] = WR;
      } else {
        this.board[0] = EMPTY;
        this.board[3] = BR;
      }
    }

    // Update castling rights
    if (movedPiece === WK) this.castling &= ~(CASTLE_WK | CASTLE_WQ);
    if (movedPiece === BK) this.castling &= ~(CASTLE_BK | CASTLE_BQ);
    if (move.from === 63 || move.to === 63) this.castling &= ~CASTLE_WK;
    if (move.from === 56 || move.to === 56) this.castling &= ~CASTLE_WQ;
    if (move.from === 7 || move.to === 7) this.castling &= ~CASTLE_BK;
    if (move.from === 0 || move.to === 0) this.castling &= ~CASTLE_BQ;

    this.epSquare = move.isDoublePush ? (move.from + move.to) >> 1 : -1;
    if (Math.abs(movedPiece) === 1 || capturedPiece !== EMPTY) {
      this.halfMoveClock = 0;
    } else {
      this.halfMoveClock++;
    }

    this.turn = -this.turn;
    if (this.turn === WHITE) this.fullMoveNumber++;
  }

  searchUnmakeMove() {
    const st = this.searchStack.pop();
    if (!st) return;
    if (this.turn === WHITE) this.fullMoveNumber--;
    this.turn = -this.turn;

    const { move, movedPiece, capturedPiece, epCapSq } = st;
    this.castling = st.prevCastling;
    this.epSquare = st.prevEpSquare;
    this.halfMoveClock = st.prevHalfMoveClock;

    this.board[move.from] = movedPiece;
    if (move.isEp && epCapSq >= 0) {
      this.board[move.to] = EMPTY;
      this.board[epCapSq] = capturedPiece;
    } else {
      this.board[move.to] = capturedPiece;
    }

    if (move.isCastle === 'K') {
      if (this.turn === WHITE) {
        this.board[61] = EMPTY;
        this.board[63] = WR;
      } else {
        this.board[5] = EMPTY;
        this.board[7] = BR;
      }
    } else if (move.isCastle === 'Q') {
      if (this.turn === WHITE) {
        this.board[59] = EMPTY;
        this.board[56] = WR;
      } else {
        this.board[3] = EMPTY;
        this.board[0] = BR;
      }
    }
  }

  getLegalMoves(onlyCaptures = false) {
    const pseudo = this.generatePseudoMoves(onlyCaptures);
    const legal = [];
    const mover = this.turn;
    for (let i = 0; i < pseudo.length; i++) {
      const m = pseudo[i];
      this.searchMakeMove(m);
      const illegal = this.inCheck(mover);
      this.searchUnmakeMove();
      if (!illegal) legal.push(m);
    }
    return legal;
  }

  getLegalMovesFrom(sq) {
    return this.getLegalMoves(false).filter((m) => m.from === sq);
  }

  formatSAN(move, allLegalMoves) {
    if (move.isCastle === 'K') return 'O-O';
    if (move.isCastle === 'Q') return 'O-O-O';

    const piece = this.board[move.from];
    const absType = Math.abs(piece);
    const isCapture = Boolean(move.isCapture || this.board[move.to] !== EMPTY);
    let san = '';

    if (absType === 1) {
      if (isCapture) {
        san += FILES[move.from & 7] + 'x';
      }
      san += sqToAlg(move.to);
      if (move.promo) {
        san += '=' + PIECE_CHARS[move.promo];
      }
    } else {
      san += PIECE_CHARS[absType];
      const peers = (allLegalMoves || this.getLegalMoves(false)).filter(
        (m) => m.to === move.to && m.from !== move.from && this.board[m.from] === piece
      );
      if (peers.length > 0) {
        const sameFile = peers.some((m) => (m.from & 7) === (move.from & 7));
        const sameRank = peers.some((m) => (m.from >> 3) === (move.from >> 3));
        if (!sameFile) {
          san += FILES[move.from & 7];
        } else if (!sameRank) {
          san += RANKS[move.from >> 3];
        } else {
          san += sqToAlg(move.from);
        }
      }
      if (isCapture) san += 'x';
      san += sqToAlg(move.to);
    }

    return san;
  }

  applyMove(move, rating = null, options = {}) {
    const legal = this.getLegalMoves(false);
    const matched = legal.find(
      (m) => m.from === move.from && m.to === move.to && (m.promo || 0) === (move.promo || 0)
    );
    if (!matched) return null;

    let san = this.formatSAN(matched, legal);
    const prevBoard = new Int8Array(this.board);
    const prevState = {
      board: prevBoard,
      turn: this.turn,
      castling: this.castling,
      epSquare: this.epSquare,
      halfMoveClock: this.halfMoveClock,
      fullMoveNumber: this.fullMoveNumber,
      prevIsStandardStart: this.isStandardStart,
      move: matched,
      movedPiece: this.board[matched.from],
      capturedPiece: matched.isEp
        ? this.board[this.turn === WHITE ? matched.to + 8 : matched.to - 8]
        : this.board[matched.to],
      rating,
      san: '',
      laserEvent: null,
      isSandevistan: Boolean(options.keepTurn || options.isSandevistanSecond),
      isSandevistanFirst: false,
      bossWeapon: options.bossWeapon || null,
      positionKey: '',
    };

    const uci = sqToAlg(matched.from) + sqToAlg(matched.to) + promoCharFromType(matched.promo || 0);
    this.searchMakeMove(matched);
    this.searchStack.pop(); // Keep permanent state clean

    let statusAfter = this.getGameStatus();
    if (statusAfter.type === 'checkmate') {
      san += '#';
    } else if (statusAfter.inCheck) {
      san += '+';
    }

    if (options.keepTurn && !statusAfter.over && !statusAfter.inCheck) {
      if (this.turn === WHITE) this.fullMoveNumber--;
      this.turn = prevState.turn;
      this.epSquare = -1;
      this.isStandardStart = false;
      prevState.isSandevistanFirst = true;
      statusAfter = this.getGameStatus();
    }

    const posKey = this._recordPositionCount(1);
    prevState.san = san;
    prevState.positionKey = posKey;
    this.history.push(prevState);
    this.uciHistory.push(uci);

    return {
      move: matched,
      san,
      uci,
      capturedPiece: prevState.capturedPiece,
      movedPiece: prevState.movedPiece,
      status: statusAfter,
    };
  }

  vaporizeSquare(sq, options = {}) {
    const piece = this.board[sq];
    if (piece === EMPTY || Math.abs(piece) === 6) return null;

    const actor = options.actor === 'player' ? 'player' : 'bot';
    const prevBoard = new Int8Array(this.board);
    const prevTurn = this.turn;
    const prevCastling = this.castling;
    const prevEp = this.epSquare;
    const prevIsStandardStart = this.isStandardStart;

    this.board[sq] = EMPTY;
    if (sq === 63) this.castling &= ~CASTLE_WK;
    if (sq === 56) this.castling &= ~CASTLE_WQ;
    if (sq === 7) this.castling &= ~CASTLE_BK;
    if (sq === 0) this.castling &= ~CASTLE_BQ;
    this.epSquare = -1;
    this.isStandardStart = false;

    // If the player lasered an enemy blocker exposing the opponent's King to check,
    // immediately pass the turn to the opponent so they must respond (or be checkmated).
    if (actor === 'player' && this.inCheck(-prevTurn)) {
      if (this.turn === BLACK) this.fullMoveNumber++;
      this.turn = -prevTurn;
    }

    const posKey = this._recordPositionCount(1);
    const lastEntry = this.history[this.history.length - 1];
    const laserInfo = {
      sq,
      piece,
      actor,
      effect: options.effect || 'laser',
      reflected: Boolean(options.reflected),
      prevBoard,
      prevCastling,
      prevEp,
      posKey,
    };
    if (
      actor === 'bot' &&
      laserInfo.effect === 'handcannon' &&
      lastEntry &&
      lastEntry.laserEvent &&
      lastEntry.laserEvent.effect === 'handcannon'
    ) {
      if (!lastEntry.laserEvents) lastEntry.laserEvents = [];
      lastEntry.laserEvents.push(laserInfo);
    } else if (actor === 'bot' && lastEntry && !lastEntry.laserEvent) {
      lastEntry.laserEvent = laserInfo;
    } else {
      this.history.push({
        isLaserOnly: true,
        board: prevBoard,
        turn: prevTurn,
        castling: prevCastling,
        epSquare: prevEp,
        halfMoveClock: this.halfMoveClock,
        fullMoveNumber: this.fullMoveNumber,
        prevIsStandardStart,
        laserEvent: laserInfo,
        positionKey: posKey,
      });
    }

    return {
      sq,
      piece,
      actor,
      alg: sqToAlg(sq),
      turnChanged: this.turn !== prevTurn,
      status: this.getGameStatus(),
    };
  }

  applyHelperAbility(targetSquares, effect, options = {}) {
    if (!Array.isArray(targetSquares) || targetSquares.length === 0) return null;
    if (effect !== 'handcannon' && effect !== 'knife') return null;

    const targets = [...new Set(targetSquares)];
    if (
      targets.some((sq) => {
        const piece = this.board[sq];
        return (
          !Number.isInteger(sq) ||
          sq < 0 ||
          sq >= 64 ||
          piece === EMPTY ||
          Math.abs(piece) === 6 ||
          (
            (piece > 0 ? WHITE : BLACK) === this.turn &&
            effect !== 'handcannon' &&
            sq !== options.reflectedSq
          )
        );
      })
    ) {
      return null;
    }

    const prevBoard = new Int8Array(this.board);
    const prevTurn = this.turn;
    const prevCastling = this.castling;
    const prevEp = this.epSquare;
    const prevHalfMoveClock = this.halfMoveClock;
    const prevFullMoveNumber = this.fullMoveNumber;
    const prevIsStandardStart = this.isStandardStart;
    const events = targets.map((sq) => ({
      sq,
      piece: this.board[sq],
      actor: 'player',
      effect,
      reflected: sq === options.reflectedSq,
    }));

    for (const sq of targets) {
      this.board[sq] = EMPTY;
      if (sq === 63) this.castling &= ~CASTLE_WK;
      if (sq === 56) this.castling &= ~CASTLE_WQ;
      if (sq === 7) this.castling &= ~CASTLE_BK;
      if (sq === 0) this.castling &= ~CASTLE_BQ;
    }

    if (this.inCheck(prevTurn)) {
      this.board.set(prevBoard);
      this.castling = prevCastling;
      return null;
    }

    this.epSquare = -1;
    this.halfMoveClock = 0;
    this.isStandardStart = false;
    if (this.turn === BLACK) this.fullMoveNumber++;
    this.turn = -prevTurn;

    const posKey = this._recordPositionCount(1);
    this.history.push({
      isAbilityOnly: true,
      board: prevBoard,
      turn: prevTurn,
      castling: prevCastling,
      epSquare: prevEp,
      halfMoveClock: prevHalfMoveClock,
      fullMoveNumber: prevFullMoveNumber,
      prevIsStandardStart,
      laserEvent: events[0],
      laserEvents: events.slice(1),
      positionKey: posKey,
    });

    return {
      targets,
      events,
      status: this.getGameStatus(),
    };
  }

  undoLastMove() {
    if (this.history.length === 0) return null;
    const entry = this.history.pop();
    const laserEvents = entry.laserEvent ? [entry.laserEvent, ...(entry.laserEvents || [])] : [];
    for (const laserEvent of laserEvents) this._decrementKey(laserEvent.posKey);
    if (!entry.isLaserOnly) {
      this._decrementKey(entry.positionKey);
      if (!entry.isAbilityOnly) this.uciHistory.pop();
    }
    this.board.set(entry.board);
    this.turn = entry.turn;
    this.castling = entry.castling;
    this.epSquare = entry.epSquare;
    this.halfMoveClock = entry.halfMoveClock;
    this.fullMoveNumber = entry.fullMoveNumber;
    if (entry.prevIsStandardStart !== undefined) {
      this.isStandardStart = entry.prevIsStandardStart;
    }
    return entry;
  }

  _decrementKey(key) {
    if (!key) return;
    const cur = this.positionCounts.get(key) || 0;
    if (cur <= 1) this.positionCounts.delete(key);
    else this.positionCounts.set(key, cur - 1);
  }

  isInsufficientMaterial() {
    const minors = [];
    for (let sq = 0; sq < 64; sq++) {
      const p = this.board[sq];
      if (p === EMPTY) continue;
      const abs = Math.abs(p);
      if (abs === 1 || abs === 4 || abs === 5) return false;
      if (abs === 2 || abs === 3) {
        minors.push({ p, abs, sq, colorSquare: ((sq >> 3) + (sq & 7)) & 1 });
      }
    }
    if (minors.length <= 1) return true;
    if (
      minors.length === 2 &&
      minors[0].abs === 3 &&
      minors[1].abs === 3 &&
      minors[0].p * minors[1].p < 0 &&
      minors[0].colorSquare === minors[1].colorSquare
    ) {
      return true;
    }
    return false;
  }

  getGameStatus() {
    const inCheck = this.inCheck(this.turn);
    const legal = this.getLegalMoves(false);

    if (legal.length === 0) {
      if (inCheck) {
        return {
          over: true,
          type: 'checkmate',
          winner: -this.turn,
          inCheck: true,
          reason: (this.turn === WHITE ? 'Black' : 'White') + ' wins by checkmate',
        };
      }
      return {
        over: true,
        type: 'stalemate',
        winner: 0,
        inCheck: false,
        reason: 'Draw by stalemate',
      };
    }

    const key = this.getPositionKey();
    if ((this.positionCounts.get(key) || 0) >= 3) {
      return {
        over: true,
        type: 'threefold',
        winner: 0,
        inCheck,
        reason: 'Draw by threefold repetition',
      };
    }

    if (this.isInsufficientMaterial()) {
      return {
        over: true,
        type: 'insufficient',
        winner: 0,
        inCheck,
        reason: 'Draw by insufficient material',
      };
    }

    if (this.halfMoveClock >= 100) {
      return {
        over: true,
        type: 'fifty-move',
        winner: 0,
        inCheck,
        reason: 'Draw by 50-move rule',
      };
    }

    return {
      over: false,
      type: 'ongoing',
      winner: 0,
      inCheck,
      reason: '',
    };
  }
}

/* ==========================================================================
   4. Opening Book, Static Evaluation & Minimax + Quiescence AI
   ========================================================================== */

const OPENING_BOOK = {
  '': ['e2e4', 'd2d4', 'c2c4', 'g1f3'],
  'e2e4': ['e7e5', 'c7c5', 'e7e6', 'c7c6'],
  'd2d4': ['d7d5', 'g8f6', 'e7e6'],
  'c2c4': ['e7e5', 'g8f6', 'c7c5'],
  'g1f3': ['d7d5', 'g8f6', 'c7c5'],
  'e2e4 e7e5': ['g1f3', 'f1c4', 'b1c3'],
  'e2e4 e7e5 g1f3': ['b8c6', 'g8f6'],
  'e2e4 e7e5 g1f3 b8c6': ['f1b5', 'f1c4', 'd2d4'],
  'e2e4 e7e5 g1f3 b8c6 f1c4': ['f8c5', 'g8f6'],
  'e2e4 e7e5 g1f3 b8c6 f1b5': ['a7a6', 'g8f6'],
  'e2e4 c7c5': ['g1f3', 'b1c3', 'c2c3'],
  'e2e4 c7c5 g1f3': ['d7d6', 'b8c6', 'e7e6'],
  'e2e4 e7e6': ['d2d4'],
  'e2e4 e7e6 d2d4': ['d7d5'],
  'e2e4 c7c6': ['d2d4'],
  'e2e4 c7c6 d2d4': ['d7d5'],
  'd2d4 d7d5': ['c2c4', 'g1f3', 'c1f4'],
  'd2d4 d7d5 c2c4': ['e7e6', 'c7c6', 'd5c4'],
  'd2d4 g8f6': ['c2c4', 'g1f3', 'c1f4'],
  'd2d4 g8f6 c2c4': ['e7e6', 'g7g6', 'c7c5'],
};

const FISCHER_OPENING_BOOK = {
  '': ['e2e4'],
  'e2e4': ['c7c5', 'e7e5'],
  'e2e4 e7e5': ['g1f3'],
  'e2e4 e7e5 g1f3 b8c6': ['f1b5'],
  'e2e4 e7e5 g1f3 b8c6 f1b5': ['a7a6'],
  'e2e4 c7c5': ['g1f3'],
  'e2e4 c7c5 g1f3': ['d7d6'],
  'e2e4 c7c5 g1f3 d7d6 d2d4': ['c5d4'],
  'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4': ['g8f6'],
  'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3': ['a7a6'],
  'd2d4': ['g8f6'],
  'd2d4 g8f6 c2c4': ['g7g6'],
  'd2d4 g8f6 c2c4 g7g6 b1c3': ['f8g7'],
  'c2c4': ['g8f6', 'e7e5'],
};

const LEVY_OPENING_BOOK = {
  '': ['d2d4', 'e2e4'],
  'd2d4': ['g8f6', 'd7d5'],
  'd2d4 d7d5': ['c1f4'],
  'd2d4 d7d5 c1f4': ['c7c5', 'g8f6'],
  'd2d4 g8f6': ['c1f4'],
  'd2d4 g8f6 c2c4': ['g7g6', 'e7e6'],
  'e2e4': ['c7c6'],
  'e2e4 c7c6': ['d2d4'],
  'e2e4 c7c6 d2d4': ['d7d5'],
  'e2e4 c7c6 d2d4 d7d5': ['b1c3', 'e4e5'],
  'e2e4 e7e5': ['b1c3'],
  'e2e4 e7e5 b1c3': ['g8f6', 'b8c6'],
};

const PST_PAWN = [
  0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
  5,  5, 10, 27, 27, 10,  5,  5,
  0,  0,  0, 24, 24,  0,  0,  0,
  5, -5,-10,  0,  0,-10, -5,  5,
  5, 10, 10,-22,-22, 10, 10,  5,
  0,  0,  0,  0,  0,  0,  0,  0,
];

const PST_KNIGHT = [
  -50,-40,-30,-30,-30,-30,-40,-50,
  -40,-20,  0,  0,  0,  0,-20,-40,
  -30,  0, 10, 15, 15, 10,  0,-30,
  -30,  5, 15, 20, 20, 15,  5,-30,
  -30,  0, 15, 20, 20, 15,  0,-30,
  -30,  5, 10, 15, 15, 10,  5,-30,
  -40,-20,  0,  5,  5,  0,-20,-40,
  -50,-40,-30,-30,-30,-30,-40,-50,
];

const PST_BISHOP = [
  -20,-10,-10,-10,-10,-10,-10,-20,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -10,  0,  5, 10, 10,  5,  0,-10,
  -10,  5,  5, 10, 10,  5,  5,-10,
  -10,  0, 10, 10, 10, 10,  0,-10,
  -10, 10, 10, 10, 10, 10, 10,-10,
  -10,  5,  0,  0,  0,  0,  5,-10,
  -20,-10,-10,-10,-10,-10,-10,-20,
];

const PST_ROOK = [
  0,  0,  0,  0,  0,  0,  0,  0,
  5, 12, 12, 12, 12, 12, 12,  5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  -5,  0,  0,  0,  0,  0,  0, -5,
  0,  0,  0,  6,  6,  0,  0,  0,
];

const PST_QUEEN = [
  -20,-10,-10, -5, -5,-10,-10,-20,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -10,  0,  5,  5,  5,  5,  0,-10,
  -5,  0,  5,  5,  5,  5,  0, -5,
  0,  0,  5,  5,  5,  5,  0, -5,
  -10,  5,  5,  5,  5,  5,  0,-10,
  -10,  0,  5,  0,  0,  0,  0,-10,
  -20,-10,-10, -5, -5,-10,-10,-20,
];

const PST_KING_MID = [
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -30,-40,-40,-50,-50,-40,-40,-30,
  -20,-30,-30,-40,-40,-30,-30,-20,
  -10,-20,-20,-20,-20,-20,-20,-10,
  20, 20,  0,  0,  0,  0, 20, 20,
  20, 30, 10,  0,  0, 10, 30, 20,
];

const PST_KING_END = [
  -50,-40,-30,-20,-20,-30,-40,-50,
  -30,-20,-10,  0,  0,-10,-20,-30,
  -30,-10, 20, 30, 30, 20,-10,-30,
  -30,-10, 30, 40, 40, 30,-10,-30,
  -30,-10, 30, 40, 40, 30,-10,-30,
  -30,-10, 20, 30, 30, 20,-10,-30,
  -30,-30,  0,  0,  0,  0,-30,-30,
  -50,-30,-30,-30,-30,-30,-30,-50,
];

const PSTS = [null, PST_PAWN, PST_KNIGHT, PST_BISHOP, PST_ROOK, PST_QUEEN, PST_KING_MID];

class ChessAI {
  static evaluate(engine) {
    let score = 0;
    let wBishops = 0;
    let bBishops = 0;
    let nonPawnMaterial = 0;
    const wPawnFiles = new Int8Array(8);
    const bPawnFiles = new Int8Array(8);

    for (let sq = 0; sq < 64; sq++) {
      const p = engine.board[sq];
      if (p === EMPTY) continue;
      const abs = Math.abs(p);
      const col = sq & 7;
      if (abs >= 2 && abs <= 5) {
        nonPawnMaterial += PIECE_VALUES[abs];
      }
      if (p === WB) wBishops++;
      if (p === BB) bBishops++;
      if (p === WP) wPawnFiles[col]++;
      if (p === BP) bPawnFiles[col]++;
    }

    const isEndgame = nonPawnMaterial <= 2600;

    for (let sq = 0; sq < 64; sq++) {
      const p = engine.board[sq];
      if (p === EMPTY) continue;
      const abs = Math.abs(p);
      const isW = p > 0;
      const pstSq = isW ? sq : sq ^ 56;
      const pst = abs === 6 && isEndgame ? PST_KING_END : PSTS[abs];
      let val = PIECE_VALUES[abs] + pst[pstSq];

      // Rook on open/semi-open file
      if (abs === 4) {
        const col = sq & 7;
        const ownPawns = isW ? wPawnFiles[col] : bPawnFiles[col];
        const oppPawns = isW ? bPawnFiles[col] : wPawnFiles[col];
        if (ownPawns === 0) val += oppPawns === 0 ? 18 : 10;
      }

      // Doubled pawn penalty
      if (abs === 1) {
        const col = sq & 7;
        const count = isW ? wPawnFiles[col] : bPawnFiles[col];
        if (count > 1) val -= 12;
      }

      score += isW ? val : -val;
    }

    if (wBishops >= 2) score += 30;
    if (bBishops >= 2) score -= 30;

    return score * engine.turn;
  }

  static orderMoves(engine, moves, preferredMove = null) {
    const scored = new Array(moves.length);
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      let s = 0;
      if (preferredMove && m.from === preferredMove.from && m.to === preferredMove.to) {
        s += 100000;
      }
      const victim = engine.board[m.to];
      if (victim !== EMPTY) {
        const attacker = engine.board[m.from];
        s += 10000 + PIECE_VALUES[Math.abs(victim)] * 10 - PIECE_VALUES[Math.abs(attacker)];
      } else if (m.isEp) {
        s += 10900;
      }
      if (m.promo) {
        s += 8000 + PIECE_VALUES[m.promo];
      }
      if (m.isCastle) {
        s += 300;
      }
      scored[i] = { m, s };
    }
    scored.sort((a, b) => b.s - a.s);
    for (let i = 0; i < scored.length; i++) moves[i] = scored[i].m;
    return moves;
  }

  static quiescence(engine, alpha, beta, qDepth, state) {
    state.nodes++;
    if (state.deadline && (state.nodes & 1023) === 0 && Date.now() > state.deadline) {
      state.aborted = true;
      return 0;
    }

    const standPat = ChessAI.evaluate(engine);
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
    if (qDepth <= 0) return alpha;

    const captures = ChessAI.orderMoves(engine, engine.getLegalMoves(true));
    for (let i = 0; i < captures.length; i++) {
      const m = captures[i];
      const victimVal = m.isEp ? 100 : PIECE_VALUES[Math.abs(engine.board[m.to])];
      if (standPat + victimVal + 200 < alpha && !m.promo) continue;

      engine.searchMakeMove(m);
      const score = -ChessAI.quiescence(engine, -beta, -alpha, qDepth - 1, state);
      engine.searchUnmakeMove();

      if (state.aborted) return 0;
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  static negamax(engine, depth, alpha, beta, qDepth, ply, state) {
    state.nodes++;
    if (state.deadline && (state.nodes & 1023) === 0 && Date.now() > state.deadline) {
      state.aborted = true;
      return 0;
    }

    if (depth <= 0) {
      return ChessAI.quiescence(engine, alpha, beta, qDepth, state);
    }

    const legal = engine.getLegalMoves(false);
    if (legal.length === 0) {
      return engine.inCheck(engine.turn) ? -50000 + ply : 0;
    }

    if (engine.halfMoveClock >= 100 || engine.isInsufficientMaterial()) {
      return 0;
    }

    ChessAI.orderMoves(engine, legal);
    let best = -Infinity;
    for (let i = 0; i < legal.length; i++) {
      engine.searchMakeMove(legal[i]);
      const score = -ChessAI.negamax(engine, depth - 1, -beta, -alpha, qDepth, ply + 1, state);
      engine.searchUnmakeMove();
      if (state.aborted) return 0;
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }
    return best;
  }

  static getBookMove(engine, coachId = 'mittens') {
    if (!engine.isStandardStart) return null;
    const key = engine.uciHistory.join(' ');
    const candidates =
      coachId === 'fischer'
        ? FISCHER_OPENING_BOOK[key] || OPENING_BOOK[key]
        : coachId === 'levy'
          ? LEVY_OPENING_BOOK[key] || OPENING_BOOK[key]
          : OPENING_BOOK[key];
    if (!candidates || candidates.length === 0) return null;
    const legal = engine.getLegalMoves(false);
    const valid = [];
    for (const uci of candidates) {
      const from = algToSq(uci.slice(0, 2));
      const to = algToSq(uci.slice(2, 4));
      const promo = uci.length === 5 ? promoTypeFromChar(uci[4]) : 0;
      const found = legal.find((m) => m.from === from && m.to === to && (m.promo || 0) === promo);
      if (found) valid.push(found);
    }
    if (valid.length === 0) return null;
    return valid[Math.floor(Math.random() * valid.length)];
  }

  static isBookMove(engine, move) {
    if (!engine.isStandardStart) return false;
    const key = engine.uciHistory.join(' ');
    const uci = sqToAlg(move.from) + sqToAlg(move.to) + promoCharFromType(move.promo || 0);
    const pools = [OPENING_BOOK[key], FISCHER_OPENING_BOOK[key], LEVY_OPENING_BOOK[key]];
    return pools.some((list) => Array.isArray(list) && list.includes(uci));
  }

  static getDifficultyConfig(coachId = 'mittens', difficulty = 'smart') {
    if (coachId === 'fischer') {
      return { maxDepth: 4, qDepth: 6, jitter: 0, timeMs: 900, locked: true };
    }
    if (coachId === 'levy') {
      // Joke 9999 Elo display, real ~2400 Elo IM strength
      return { maxDepth: 4, qDepth: 5, jitter: 4, timeMs: 800, locked: true };
    }
    if (coachId === 'boss') {
      return { maxDepth: 2, qDepth: 2, jitter: 42, timeMs: 350, locked: false };
    }
    const base = {
      casual: { maxDepth: 2, qDepth: 2, jitter: 42, timeMs: 350, locked: false },
      smart: { maxDepth: 3, qDepth: 4, jitter: 8, timeMs: 600, locked: false },
      master: { maxDepth: 4, qDepth: 6, jitter: 0, timeMs: 850, locked: false },
    }[difficulty] || { maxDepth: 3, qDepth: 4, jitter: 8, timeMs: 600, locked: false };
    return base;
  }

  static findSandevistanDoubleMove(engine) {
    const botColor = engine.turn;
    const legal1 = engine.getLegalMoves(false);
    if (legal1.length === 0) return null;

    const nonChecking1 = [];
    const checkmates1 = [];
    for (const m1 of legal1) {
      engine.searchMakeMove(m1);
      const givesCheck = engine.inCheck(-botColor);
      const oppReplies = givesCheck ? engine.getLegalMoves(false).length : 1;
      engine.searchUnmakeMove();
      if (givesCheck && oppReplies === 0) {
        checkmates1.push(m1);
      } else if (!givesCheck) {
        nonChecking1.push(m1);
      }
    }

    if (checkmates1.length > 0) {
      return { move1: checkmates1[0], move2: null };
    }
    if (nonChecking1.length === 0) {
      const single = ChessAI.findBestMove(engine, 'casual', 'boss');
      return single ? { move1: single.move, move2: null } : null;
    }

    const ordered1 = ChessAI.orderMoves(engine, nonChecking1);
    const candLimit = Math.min(ordered1.length, 14);
    const deadline = Date.now() + 750;
    let bestScore = -Infinity;
    let bestMove1 = ordered1[0];
    let bestMove2 = null;

    for (let i = 0; i < candLimit; i++) {
      const m1 = ordered1[i];
      if (i > 0 && Date.now() > deadline) break;

      engine.searchMakeMove(m1);
      const savedTurn = engine.turn;
      const savedFullMove = engine.fullMoveNumber;
      const savedEp = engine.epSquare;
      if (engine.turn === WHITE) engine.fullMoveNumber--;
      engine.turn = botColor;
      engine.epSquare = -1;

      const legal2 = ChessAI.orderMoves(engine, engine.getLegalMoves(false));
      if (legal2.length > 0) {
        const limit2 = Math.min(legal2.length, 16);
        const state = { nodes: 0, aborted: false, deadline };
        for (let j = 0; j < limit2; j++) {
          const m2 = legal2[j];
          engine.searchMakeMove(m2);
          const score = -ChessAI.negamax(engine, 1, -100000, 100000, 3, 1, state);
          engine.searchUnmakeMove();
          if (state.aborted) break;
          if (score > bestScore) {
            bestScore = score;
            bestMove1 = m1;
            bestMove2 = m2;
          }
        }
      }

      engine.turn = savedTurn;
      engine.fullMoveNumber = savedFullMove;
      engine.epSquare = savedEp;
      engine.searchUnmakeMove();
    }

    return { move1: bestMove1, move2: bestMove2 };
  }

  static findBestMove(engine, difficulty = 'smart', coachId = 'mittens') {
    const legal = engine.getLegalMoves(false);
    if (legal.length === 0) return null;

    const config = ChessAI.getDifficultyConfig(coachId, difficulty);

    if (difficulty !== 'casual' || config.locked) {
      const book = ChessAI.getBookMove(engine, coachId);
      if (book) return { move: book, score: 0, fromBook: true };
    } else if (engine.uciHistory.length < 4) {
      const book = ChessAI.getBookMove(engine, coachId);
      if (book && Math.random() < 0.7) return { move: book, score: 0, fromBook: true };
    }

    const deadline = Date.now() + config.timeMs;
    let bestMove = legal[0];
    let bestScore = -Infinity;
    let scoredList = [];

    for (let d = 1; d <= config.maxDepth; d++) {
      const state = { nodes: 0, aborted: false, deadline: d > 1 ? deadline : 0 };
      const ordered = ChessAI.orderMoves(engine, [...legal], bestMove);
      const currentScores = [];
      let iterBestMove = ordered[0];
      let iterBestScore = -Infinity;

      for (let i = 0; i < ordered.length; i++) {
        const m = ordered[i];
        engine.searchMakeMove(m);
        const s = -ChessAI.negamax(engine, d - 1, -100000, 100000, config.qDepth, 1, state);
        engine.searchUnmakeMove();
        if (state.aborted) break;
        currentScores.push({ move: m, score: s });
        if (s > iterBestScore) {
          iterBestScore = s;
          iterBestMove = m;
        }
      }

      if (!state.aborted) {
        bestMove = iterBestMove;
        bestScore = iterBestScore;
        scoredList = currentScores;
      } else {
        break;
      }
    }

    if (config.jitter > 0 && scoredList.length > 1) {
      const pool = scoredList.filter((item) => item.score >= bestScore - config.jitter);
      if (pool.length > 0) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        return { move: pick.move, score: pick.score, fromBook: false };
      }
    }

    return { move: bestMove, score: bestScore, fromBook: false };
  }

  static quickSearchScore(engine, depth = 2, qDepth = 3) {
    const state = { nodes: 0, aborted: false, deadline: Date.now() + 260 };
    return ChessAI.negamax(engine, depth, -100000, 100000, qDepth, 0, state);
  }
}

/* ==========================================================================
   5. Move Classifier (Book, Brilliant, Best, Excellent, Good, Inaccuracy, Mistake, Blunder)
   ========================================================================== */

const RATING_META = {
  book: { code: 'book', symbol: '📖', label: 'Book', colorClass: 'rating-book' },
  brilliant: { code: 'brilliant', symbol: '!!', label: 'Brilliant', colorClass: 'rating-brilliant' },
  best: { code: 'best', symbol: '★', label: 'Best', colorClass: 'rating-best' },
  excellent: { code: 'excellent', symbol: '!', label: 'Excellent', colorClass: 'rating-excellent' },
  good: { code: 'good', symbol: '✓', label: 'Good', colorClass: 'rating-good' },
  inaccuracy: { code: 'inaccuracy', symbol: '?!', label: 'Inaccuracy', colorClass: 'rating-inaccuracy' },
  mistake: { code: 'mistake', symbol: '?', label: 'Mistake', colorClass: 'rating-mistake' },
  blunder: { code: 'blunder', symbol: '??', label: 'Blunder', colorClass: 'rating-blunder' },
};

function classifyPlayerMove(engineBefore, move, engineAfter) {
  if (ChessAI.isBookMove(engineBefore, move)) {
    return RATING_META.book;
  }

  const moverColor = engineBefore.turn;
  const bestResult = ChessAI.findBestMove(engineBefore, 'smart');
  const bestMove = bestResult ? bestResult.move : null;
  const bestEval = bestResult ? bestResult.score : ChessAI.quickSearchScore(engineBefore, 2, 3);

  // Score after player's move from the mover's perspective
  const afterEval = -ChessAI.quickSearchScore(engineAfter, 2, 3);
  const cpLoss = Math.max(0, bestEval - afterEval);

  // Detect Brilliant (!!) — true tactical sacrifice that keeps equality or wins
  const movedPiece = engineBefore.board[move.from];
  const movedAbs = Math.abs(movedPiece);
  const capPiece = engineBefore.board[move.to];
  const capVal = capPiece !== EMPTY ? PIECE_VALUES[Math.abs(capPiece)] : 0;
  const isMaterialSac =
    movedAbs >= 2 &&
    movedAbs <= 5 &&
    engineAfter.isSquareAttacked(move.to, -moverColor) &&
    PIECE_VALUES[movedAbs] > capVal + 120;

  if (isMaterialSac && cpLoss <= 28 && afterEval >= -35) {
    return RATING_META.brilliant;
  }

  const isExactBest =
    bestMove &&
    bestMove.from === move.from &&
    bestMove.to === move.to &&
    (bestMove.promo || 0) === (move.promo || 0);

  if (isExactBest || cpLoss <= 12) return RATING_META.best;
  if (cpLoss <= 35) return RATING_META.excellent;
  if (cpLoss <= 85) return RATING_META.good;
  if (cpLoss <= 185) return RATING_META.inaccuracy;
  if (cpLoss <= 360) return RATING_META.mistake;
  return RATING_META.blunder;
}

/* ==========================================================================
   6. Opponents, Draw Offer Evaluation & Chess Clock Logic
   ========================================================================== */

const COACHES = {
  mittens: {
    id: 'mittens',
    name: 'Mittens',
    avatar: 'mittens.png',
    stripSub: '1 Elo · Bot',
    tagline: '1 Elo · Menacing Kitten',
  },
  levy: {
    id: 'levy',
    name: 'Gothamchess',
    avatar: 'evil-levy.png',
    stripSub: '9999 Elo · Laser',
    tagline: '9999 Elo · IM (2400 Strength)',
  },
  fischer: {
    id: 'fischer',
    name: 'Bobby Fischer',
    avatar: 'bobby-fischer.jpg',
    stripSub: '2785 Elo · GM',
    tagline: '2785 Elo · 11th World Champion',
  },
  boss: {
    id: 'boss',
    name: 'Boss',
    avatar: '',
    stripSub: 'Casual · Sandevistan',
    tagline: 'Casual · Sandevistan, knife & handcannon',
  },
};

const SANDEVISTAN_COLORS = ['#00ff9f', '#00b8ff', '#001eff', '#bd00ff', '#d600ff'];

function pickSandevistanColor(rng = Math.random) {
  const idx = Math.floor(rng() * SANDEVISTAN_COLORS.length);
  return SANDEVISTAN_COLORS[Math.max(0, Math.min(SANDEVISTAN_COLORS.length - 1, idx))];
}

function shouldActivateSandevistan(rng = Math.random) {
  return rng() < 0.45;
}

function evaluateDrawOffer(engine, botColor, coachId) {
  const minMove = coachId === 'boss' ? 15 : coachId === 'fischer' ? 12 : 6;
  if (engine.fullMoveNumber < minMove) {
    return { accepted: false };
  }
  const scoreFromTurn = ChessAI.quickSearchScore(engine, 2, 3);
  const botAdvantage = engine.turn === botColor ? scoreFromTurn : -scoreFromTurn;
  const threshold = coachId === 'boss' ? -100 : coachId === 'fischer' ? -20 : coachId === 'mittens' ? 15 : 40;
  const accepted = botAdvantage <= threshold;
  return { accepted };
}

const HELPER_BOT_IDS = ['mittens', 'levy', 'fischer', 'boss'];

function getHelperRecommendedMove(engine, helperBotId, mittensDifficulty = 'smart') {
  if (!HELPER_BOT_IDS.includes(helperBotId)) return null;
  if (helperBotId === 'boss' && !isBossHelperUnlocked()) return null;
  if (!engine || engine.getGameStatus().over) return null;
  const difficulty = helperBotId === 'boss' ? 'casual' : mittensDifficulty;
  const choice = ChessAI.findBestMove(engine, difficulty, helperBotId);
  if (!choice || !choice.move) return null;
  return {
    from: choice.move.from,
    to: choice.move.to,
    promo: choice.move.promo || 0,
    san: engine.formatSAN(choice.move),
    fromBook: Boolean(choice.fromBook),
    helperBotId,
  };
}

function getPlayerLaserTargets(engine, playerColor) {
  const oppColor = -playerColor;
  const targets = [];
  for (let sq = 0; sq < 64; sq++) {
    const p = engine.board[sq];
    if (p === EMPTY || Math.abs(p) === 6) continue;
    const pieceColor = p > 0 ? WHITE : BLACK;
    if (pieceColor === oppColor) {
      targets.push(sq);
    }
  }
  return targets;
}

function getEvilLevyLaserTargets(engine, playerColor) {
  const botColor = -playerColor;
  const targets = [];
  for (let sq = 0; sq < 64; sq++) {
    const p = engine.board[sq];
    if (p === EMPTY || Math.abs(p) === 6) continue;
    const pieceColor = p > 0 ? WHITE : BLACK;
    if (pieceColor !== playerColor) continue;

    // Ensure vaporizing this piece doesn't leave the bot's own king in check
    engine.board[sq] = EMPTY;
    const exposesBotKing = engine.inCheck(botColor);
    engine.board[sq] = p;
    if (!exposesBotKing) {
      targets.push(sq);
    }
  }
  return targets;
}

const BOSS_HANDCANNON_CHANCE = 0.35;

function chooseBossGunWeapon(rng = Math.random) {
  const weapons = ['knife', 'pistol', 'smg'];
  const idx = Math.floor(rng() * weapons.length);
  return weapons[Math.max(0, Math.min(weapons.length - 1, idx))];
}

function shouldFireBossHandcannon(piece, rng = Math.random) {
  return (Math.abs(piece) === WR || Math.abs(piece) === WQ) && rng() < BOSS_HANDCANNON_CHANCE;
}

function getBossHandcannonShot(engine, bossColor, fromSq, rng = Math.random) {
  const shooter = engine.board[fromSq];
  if (
    shooter === EMPTY ||
    (shooter > 0 ? WHITE : BLACK) !== bossColor ||
    ![4, 5].includes(Math.abs(shooter))
  ) {
    return null;
  }

  const dirs = Math.abs(shooter) === WR ? ROOK_DIRS : QUEEN_DIRS;
  const candidates = [];
  for (const [dr, dc] of dirs) {
    const path = [];
    for (let distance = 1; distance <= 4; distance++) {
      const row = (fromSq >> 3) + dr * distance;
      const col = (fromSq & 7) + dc * distance;
      if (row < 0 || row > 7 || col < 0 || col > 7) break;
      const sq = (row << 3) | col;
      const piece = engine.board[sq];
      if (Math.abs(piece) === 6) break;
      path.push(sq);
      if (piece !== EMPTY && (piece > 0 ? WHITE : BLACK) !== bossColor) {
        candidates.push({ path: [...path], targetSq: sq });
      }
    }
  }

  const validShots = candidates.filter((candidate) => {
    const impactSquares = [];
    let queenSq = -1;
    for (const sq of candidate.path) {
      const piece = engine.board[sq];
      if (piece === EMPTY) continue;
      if (Math.abs(piece) === WQ) {
        queenSq = sq;
        break;
      }
      impactSquares.push(sq);
    }

    const reflected = queenSq >= 0;
    if (reflected) {
      for (let i = candidate.path.indexOf(queenSq) - 1; i >= 0; i--) {
        const sq = candidate.path[i];
        if (engine.board[sq] !== EMPTY && !impactSquares.includes(sq)) impactSquares.push(sq);
      }
      if (!impactSquares.includes(fromSq)) impactSquares.push(fromSq);
    }

    const removed = impactSquares.map((sq) => [sq, engine.board[sq]]);
    for (const [sq] of removed) engine.board[sq] = EMPTY;
    const leavesKingSafe = !engine.inCheck(bossColor);
    for (const [sq, piece] of removed) engine.board[sq] = piece;
    if (!leavesKingSafe) return false;

    candidate.impactSquares = impactSquares;
    candidate.queenSq = queenSq;
    candidate.reflected = reflected;
    return true;
  });

  if (!validShots.length) return null;
  return validShots[Math.floor(rng() * validShots.length)];
}

function getCaptureVictimSquare(move, moverColor) {
  if (!move) return -1;
  if (move.isEp) {
    return moverColor === WHITE ? move.to + 8 : move.to - 8;
  }
  return move.to;
}

const TIME_PRESETS = {
  untimed: { enabled: false, baseMs: 0, incrementMs: 0, label: 'Untimed' },
  '1+0': { enabled: true, baseMs: 60000, incrementMs: 0, label: '1 | 0' },
  '3+2': { enabled: true, baseMs: 180000, incrementMs: 2000, label: '3 | 2' },
  '5+0': { enabled: true, baseMs: 300000, incrementMs: 0, label: '5 | 0' },
  '10+0': { enabled: true, baseMs: 600000, incrementMs: 0, label: '10 | 0' },
};

function parseTimeControl(preset, customMinutes = 5, customIncrement = 3) {
  if (preset !== 'custom') {
    return TIME_PRESETS[preset] || TIME_PRESETS['10+0'];
  }
  const minsNum = Number(customMinutes);
  const incNum = Number(customIncrement);
  const clampedMins = Number.isFinite(minsNum) ? Math.min(180, Math.max(0.5, minsNum)) : 5;
  const clampedInc = Number.isFinite(incNum) ? Math.min(60, Math.max(0, Math.round(incNum))) : 0;
  return {
    enabled: true,
    baseMs: Math.round(clampedMins * 60000),
    incrementMs: clampedInc * 1000,
    label: `${clampedMins} | ${clampedInc}`,
  };
}

function createClockState(timeControl) {
  const baseMs = timeControl && timeControl.enabled ? timeControl.baseMs : 0;
  const incrementMs = timeControl && timeControl.enabled ? timeControl.incrementMs : 0;
  return {
    enabled: Boolean(timeControl && timeControl.enabled),
    baseMs,
    incrementMs,
    whiteMs: baseMs,
    blackMs: baseMs,
  };
}

function formatClockTime(ms) {
  const clamped = Math.max(0, ms);
  if (clamped === 0) return '0:00';
  if (clamped < 10000) {
    const tenths = Math.floor(clamped / 100);
    const secs = Math.floor(tenths / 10);
    const frac = tenths % 10;
    return `0:0${secs}.${frac}`;
  }
  const totalSeconds = Math.ceil(clamped / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const secStr = String(seconds).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${secStr}`;
  }
  return `${minutes}:${secStr}`;
}

function stepClock(clockState, activeColor, elapsedMs) {
  if (!clockState || !clockState.enabled || elapsedMs <= 0) {
    return { timedOutColor: null };
  }
  if (activeColor === WHITE) {
    clockState.whiteMs = Math.max(0, clockState.whiteMs - elapsedMs);
    if (clockState.whiteMs <= 0) return { timedOutColor: WHITE };
  } else {
    clockState.blackMs = Math.max(0, clockState.blackMs - elapsedMs);
    if (clockState.blackMs <= 0) return { timedOutColor: BLACK };
  }
  return { timedOutColor: null };
}

function addClockIncrement(clockState, movedColor) {
  if (!clockState || !clockState.enabled || clockState.incrementMs <= 0) return;
  if (movedColor === WHITE) {
    clockState.whiteMs += clockState.incrementMs;
  } else {
    clockState.blackMs += clockState.incrementMs;
  }
}

/* ==========================================================================
   7. UI Controller & Zero-Lag Pre-built 64-Square Board
   ========================================================================== */

class ChessUI {
  constructor() {
    this.engine = new ChessEngine();
    this.sound = new SoundFX();

    this.playerColor = WHITE;
    this.coachId = 'mittens';
    this.difficulty = 'smart';
    this.timerPreset = '10+0';
    this.customMinutes = 5;
    this.customIncrement = 3;
    this.clockState = createClockState(parseTimeControl(this.timerPreset, this.customMinutes, this.customIncrement));
    this.clockInterval = null;
    this.lastClockTickAt = 0;

    this.selectedSq = -1;
    this.legalTargets = [];
    this.lastMove = null; // { from, to }
    this.lastRating = null; // { sq, meta }
    this.aiTimer = null;
    this.laserTimer = null;
    this.sandyTimer = null;
    this.sandyCleanupTimer = null;
    this.bossShootTimer = null;
    this.bossExplosionTimers = [];
    this.shotTargetSqs = [];
    this.pendingPromoMove = null;
    this.isAnimatingLaser = false;
    this.isAnimatingSandevistan = false;

    this.helperBotId = null;
    this.helperLocked = false;
    this.isHelpMenuOpen = false;
    this.recommendedMove = null;
    this.isLaserTargeting = false;
    this.laserUsedThisTurn = false;
    this.bossAbilitiesUsed = { handcannon: false, knife: false, sandevistan: false };
    this.bossAbilityMode = null;
    this.bossKnifeFromSq = -1;
    this.sandevistanMovesRemaining = 0;

    // Pre-built DOM caches
    this.squareEls = new Array(64);
    this.pieceWrapEls = new Array(64);
    this.badgeEls = new Array(64);
    this.coordRankEls = new Array(64);
    this.coordFileEls = new Array(64);
    this.squarePieceCache = new Int8Array(64);
    this.squarePieceCache.fill(99);

    // Drag state
    this.dragState = null;

    this._cacheDOM();
    this._initBoardDOM();
    this._bindEvents();
    this._updateCoachUI();
    this.newGame(false);
  }

  _cacheDOM() {
    this.elBoardStage = document.getElementById('board-stage');
    this.elBoard = document.getElementById('chessboard');
    this.elLaserGroup = document.getElementById('laser-group');
    this.elSandevistanLayer = document.getElementById('sandevistan-layer');
    this.elSandevistanScreen = document.getElementById('sandevistan-screen-overlay');
    this.elGunGroup = document.getElementById('gun-group');
    this.elDragGhost = document.getElementById('drag-ghost');

    this.elPromoModal = document.getElementById('promotion-modal');
    this.elPromoChoices = document.getElementById('promotion-choices');
    this.elPromoCancel = document.getElementById('promotion-cancel');

    this.elGameOverModal = document.getElementById('gameover-modal');
    this.elGameOverTitle = document.getElementById('gameover-title');
    this.elGameOverReason = document.getElementById('gameover-reason');
    this.elGameOverMoves = document.getElementById('gameover-moves');
    this.elGameOverCoach = document.getElementById('gameover-coach');
    this.elPlayAgain = document.getElementById('gameover-play-again');

    this.elOpponentAvatarImg = document.getElementById('opponent-avatar-img');
    this.elOpponentAvatarFrame = document.getElementById('opponent-avatar-frame');
    this.elOpponentAvatarFallback = document.getElementById('opponent-avatar-fallback');
    this.elOpponentName = document.getElementById('opponent-name');
    this.elOpponentSub = document.getElementById('opponent-sub');
    this.elOpponentCaptured = document.getElementById('opponent-captured');
    this.elOpponentMaterial = document.getElementById('opponent-material');
    this.elOpponentTurn = document.getElementById('opponent-turn');
    this.elOpponentClock = document.getElementById('opponent-clock');

    this.elPlayerColorBadge = document.getElementById('player-color-badge');
    this.elPlayerSub = document.getElementById('player-sub');
    this.elPlayerCaptured = document.getElementById('player-captured');
    this.elPlayerMaterial = document.getElementById('player-material');
    this.elPlayerTurn = document.getElementById('player-turn');
    this.elPlayerClock = document.getElementById('player-clock');
    this.elLastRatingSummary = document.getElementById('last-rating-summary');

    this.elCoachTabMittens = document.getElementById('coach-tab-mittens');
    this.elCoachTabLevy = document.getElementById('coach-tab-levy');
    this.elCoachTabFischer = document.getElementById('coach-tab-fischer');
    this.elCoachTabBoss = document.getElementById('coach-tab-boss');
    this.elCoachAvatarImg = document.getElementById('coach-avatar-img');
    this.elCoachAvatarFrame = document.getElementById('coach-avatar-frame');
    this.elCoachAvatarFallback = document.getElementById('coach-avatar-fallback');
    this.elCoachTitle = document.getElementById('coach-title');
    this.elCoachTagline = document.getElementById('coach-tagline');

    this.elSideWhite = document.getElementById('side-white');
    this.elSideBlack = document.getElementById('side-black');
    this.elDifficultyLabel = document.getElementById('difficulty-label');
    this.elDifficultySelect = document.getElementById('difficulty-select');
    this.elTimerPreset = document.getElementById('timer-preset');
    this.elCustomTimerRow = document.getElementById('custom-timer-row');
    this.elCustomMinutes = document.getElementById('custom-minutes');
    this.elCustomIncrement = document.getElementById('custom-increment');
    this.elBtnApplyTimer = document.getElementById('btn-apply-timer');

    this.elHintGroup = document.getElementById('hint-group');
    this.elBtnNewGame = document.getElementById('btn-new-game');
    this.elBtnUndo = document.getElementById('btn-undo');
    this.elBtnOfferDraw = document.getElementById('btn-offer-draw');
    this.elBtnSound = document.getElementById('btn-sound');
    this.elBtnAskHelp = document.getElementById('btn-ask-help');
    this.elBtnChooseHelper = document.getElementById('btn-choose-helper');
    this.elBtnPlayerLaser = document.getElementById('btn-player-laser');
    this.elBtnBossHandcannon = document.getElementById('btn-boss-handcannon');
    this.elBtnBossKnife = document.getElementById('btn-boss-knife');
    this.elBtnBossSandevistan = document.getElementById('btn-boss-sandevistan');
    this.elHelpMenu = document.getElementById('help-menu');
    this.elHelpMenuTitle = document.getElementById('help-menu-title');
    this.elHelpStatusText = document.getElementById('help-status-text');
    this.elHelpBotOptions = Array.from(document.querySelectorAll('.help-bot-option'));

    this.elGameStatusText = document.getElementById('game-status-text');
    this.elMoveList = document.getElementById('move-list');
  }

  _initBoardDOM() {
    const frag = document.createDocumentFragment();
    for (let sq = 0; sq < 64; sq++) {
      const r = sq >> 3;
      const c = sq & 7;
      const isLight = ((r + c) & 1) === 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `square ${isLight ? 'sq-light' : 'sq-dark'}`;
      btn.dataset.sq = String(sq);
      btn.dataset.alg = sqToAlg(sq);
      btn.setAttribute('role', 'gridcell');

      const rankSpan = document.createElement('span');
      rankSpan.className = 'coord-rank';
      rankSpan.setAttribute('aria-hidden', 'true');
      rankSpan.textContent = RANKS[r];

      const fileSpan = document.createElement('span');
      fileSpan.className = 'coord-file';
      fileSpan.setAttribute('aria-hidden', 'true');
      fileSpan.textContent = FILES[c];

      const dot = document.createElement('span');
      dot.className = 'legal-dot';

      const ring = document.createElement('span');
      ring.className = 'legal-ring';

      const pieceWrap = document.createElement('span');
      pieceWrap.className = 'piece-wrap';

      const badge = document.createElement('span');
      badge.className = 'rating-badge';
      badge.hidden = true;

      btn.append(rankSpan, fileSpan, dot, ring, pieceWrap, badge);
      frag.appendChild(btn);

      this.squareEls[sq] = btn;
      this.pieceWrapEls[sq] = pieceWrap;
      this.badgeEls[sq] = badge;
      this.coordRankEls[sq] = rankSpan;
      this.coordFileEls[sq] = fileSpan;
    }
    this.elBoard.appendChild(frag);
  }

  _bindEvents() {
    // Avatar fallback handling (Zero-Broken-Image Policy)
    const wireFallback = (img, frame, fallbackEl) => {
      img.addEventListener('error', () => {
        frame.classList.add('is-fallback');
        fallbackEl.innerHTML = COACH_FALLBACK_SVGS[this.coachId] || COACH_FALLBACK_SVGS.mittens;
      });
      img.addEventListener('load', () => {
        frame.classList.remove('is-fallback');
      });
    };
    wireFallback(this.elOpponentAvatarImg, this.elOpponentAvatarFrame, this.elOpponentAvatarFallback);
    wireFallback(this.elCoachAvatarImg, this.elCoachAvatarFrame, this.elCoachAvatarFallback);

    // Tab thumbnails fallback
    document.querySelectorAll('.coach-tab-thumb').forEach((img) => {
      img.addEventListener('error', () => {
        img.style.display = 'none';
      });
    });

    // Unlock Web Audio + custom MP3 playback on user interaction
    const unlockAudio = () => this.sound.unlock();
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    // Pointer Drag & Click-to-Move on the 8x8 board
    this.elBoard.addEventListener('pointerdown', (e) => this._onBoardPointerDown(e));
    window.addEventListener('pointermove', (e) => this._onPointerMove(e));
    window.addEventListener('pointerup', (e) => this._onPointerUp(e));
    window.addEventListener('pointercancel', () => this._cancelDrag());
    window.addEventListener('blur', () => this._cancelDrag());

    // Keyboard accessibility for squares (click event fires on Enter/Space on <button>)
    this.elBoard.addEventListener('click', (e) => {
      if (e.detail === 0) {
        const sqEl = e.target.closest('.square');
        if (sqEl) {
          this._handleSquareTap(Number(sqEl.dataset.sq));
        }
      }
    });

    // Promotion modal
    this.elPromoChoices.addEventListener('click', (e) => {
      const btn = e.target.closest('.promo-btn');
      if (!btn || !this.pendingPromoMove) return;
      const promoType = promoTypeFromChar(btn.dataset.piece);
      const move = { ...this.pendingPromoMove, promo: promoType };
      this._closePromoModal();
      this._executePlayerMove(move);
    });
    this.elPromoCancel.addEventListener('click', () => {
      this._closePromoModal();
    });

    // Coach tabs (switching bots starts a fresh game)
    this.elCoachTabMittens.addEventListener('click', () => this.setCoach('mittens'));
    this.elCoachTabLevy.addEventListener('click', () => this.setCoach('levy'));
    this.elCoachTabFischer.addEventListener('click', () => this.setCoach('fischer'));
    this.elCoachTabBoss.addEventListener('click', () => this.setCoach('boss'));

    // Side selector
    this.elSideWhite.addEventListener('click', () => this.setPlayerSide(WHITE));
    this.elSideBlack.addEventListener('click', () => this.setPlayerSide(BLACK));

    // Difficulty (adjustable for Mittens only; locked for Gothamchess, Bobby Fischer & Boss)
    this.elDifficultySelect.addEventListener('change', (e) => {
      if (this.coachId !== 'mittens') {
        this._syncDifficultyControl();
        return;
      }
      this.difficulty = e.target.value;
      if (
        this.helperBotId === 'mittens' &&
        document.body.dataset.state === 'playing' &&
        this.engine.turn === this.playerColor &&
        !this.aiTimer &&
        !this.isAnimatingLaser &&
        !this.isAnimatingSandevistan
      ) {
        this._computeAndShowRecommendation();
        this._renderBoardHints();
        this._syncHelpUI();
      }
    });

    // Time control & custom timer
    this.elTimerPreset.addEventListener('change', (e) => {
      this.setTimerPreset(e.target.value);
    });
    this.elBtnApplyTimer.addEventListener('click', () => {
      this.applyCustomTimer();
    });
    const onCustomKey = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.applyCustomTimer();
      }
    };
    this.elCustomMinutes.addEventListener('keydown', onCustomKey);
    this.elCustomIncrement.addEventListener('keydown', onCustomKey);

    // Action buttons
    this.elBtnNewGame.addEventListener('click', () => this.newGame(true));
    this.elPlayAgain.addEventListener('click', () => this.newGame(true));
    this.elBtnUndo.addEventListener('click', () => this.undoMove());
    this.elBtnOfferDraw.addEventListener('click', () => this.offerDraw());
    this.elBtnSound.addEventListener('click', () => this.toggleSound());

    // Ask Help & Gothamchess helper Laser
    this.elBtnAskHelp.addEventListener('click', () => this.requestHelp());
    this.elBtnChooseHelper.addEventListener('click', () => this.toggleHelpMenu());
    this.elBtnPlayerLaser.addEventListener('click', () => this.togglePlayerLaserTargeting());
    this.elBtnBossHandcannon.addEventListener('click', () => this._useBossHelperAbility('handcannon'));
    this.elBtnBossKnife.addEventListener('click', () => this._useBossHelperAbility('knife'));
    this.elBtnBossSandevistan.addEventListener('click', () => this._useBossHelperAbility('sandevistan'));
    this.elHelpBotOptions.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectHelperBot(btn.dataset.helper);
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!this.elPromoModal.hidden) {
          this._closePromoModal();
        } else if (this.isLaserTargeting) {
          this.isLaserTargeting = false;
          this._syncHelpUI();
          this._renderBoardHints();
        } else if (this.bossAbilityMode === 'knife') {
          this.bossAbilityMode = null;
          this.bossKnifeFromSq = -1;
          this._clearSelection();
          this._syncHelpUI();
          this._renderBoardHints();
        }
      }
    });
  }

  isFlipped() {
    return this.playerColor === BLACK;
  }

  _clearTimers() {
    if (this.aiTimer) {
      clearTimeout(this.aiTimer);
      this.aiTimer = null;
    }
    if (this.laserTimer) {
      clearTimeout(this.laserTimer);
      this.laserTimer = null;
    }
    if (this.sandyTimer) {
      clearTimeout(this.sandyTimer);
      this.sandyTimer = null;
    }
    if (this.sandyCleanupTimer) {
      clearTimeout(this.sandyCleanupTimer);
      this.sandyCleanupTimer = null;
    }
    if (this.bossShootTimer) {
      clearTimeout(this.bossShootTimer);
      this.bossShootTimer = null;
    }
    for (const timer of this.bossExplosionTimers) clearTimeout(timer);
    this.bossExplosionTimers = [];
    for (const sq of this.shotTargetSqs) {
      if (this.squareEls[sq]) this.squareEls[sq].classList.remove('is-shot-target');
    }
    this.shotTargetSqs = [];
    this._stopClock();
    this.isAnimatingLaser = false;
    this.isAnimatingSandevistan = false;
    this.elLaserGroup.innerHTML = '';
    this.elSandevistanLayer.innerHTML = '';
    if (this.elGunGroup) {
      this.elGunGroup.innerHTML = '';
    }
    this.elBoardStage.classList.remove('shake', 'is-sandevistan-active');
    if (this.elSandevistanScreen) {
      this.elSandevistanScreen.classList.remove('active');
    }
  }

  _setSandevistanFX(active) {
    this.elBoardStage.classList.toggle('is-sandevistan-active', active);
    if (this.elSandevistanScreen) {
      this.elSandevistanScreen.classList.toggle('active', active);
    }
  }

  _getActiveTimeControl() {
    return parseTimeControl(this.timerPreset, this.customMinutes, this.customIncrement);
  }

  _startClock() {
    this._stopClock();
    if (!this.clockState.enabled || document.body.dataset.state !== 'playing') return;
    this.lastClockTickAt = Date.now();
    this.clockInterval = setInterval(() => this._tickClock(), 100);
  }

  _stopClock() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
      this.clockInterval = null;
    }
  }

  _tickClock() {
    if (!this.clockState.enabled || document.body.dataset.state !== 'playing') {
      this._stopClock();
      return;
    }
    const now = Date.now();
    const elapsed = Math.max(0, now - this.lastClockTickAt);
    this.lastClockTickAt = now;
    const { timedOutColor } = stepClock(this.clockState, this.engine.turn, elapsed);
    this._renderClocks();
    if (timedOutColor !== null) {
      this._onClockTimeout(timedOutColor);
    }
  }

  _onClockTimeout(timedOutColor) {
    this._clearTimers();
    this._cancelDrag();
    this._closePromoModal();
    this._clearSelection();
    this.sound.play('gameover');
    const playerTimedOut = timedOutColor === this.playerColor;
    const sideStr = timedOutColor === WHITE ? 'White' : 'Black';
    const winnerStr = timedOutColor === WHITE ? 'Black' : 'White';
    this._showGameOver(
      playerTimedOut ? 'Time Out' : 'Victory!',
      `${sideStr} ran out of time · ${winnerStr} wins`
    );
  }

  setTimerPreset(preset) {
    this.timerPreset = preset;
    const isCustom = preset === 'custom';
    this.elCustomTimerRow.hidden = !isCustom;
    if (isCustom) {
      this.applyCustomTimer();
      this.elCustomMinutes.focus();
    } else {
      this.newGame(false);
    }
  }

  applyCustomTimer() {
    const mins = Number(this.elCustomMinutes.value);
    const inc = Number(this.elCustomIncrement.value);
    this.customMinutes = Number.isFinite(mins) ? Math.min(180, Math.max(0.5, mins)) : 5;
    this.customIncrement = Number.isFinite(inc) ? Math.min(60, Math.max(0, Math.round(inc))) : 0;
    this.elCustomMinutes.value = String(this.customMinutes);
    this.elCustomIncrement.value = String(this.customIncrement);
    this.timerPreset = 'custom';
    this.newGame(false);
  }

  newGame(focusBoard = false) {
    this._clearTimers();
    this._cancelDrag();
    this._closePromoModal();
    this.bossAbilityMode = null;
    this.bossKnifeFromSq = -1;
    this.elGameOverModal.hidden = true;
    document.body.dataset.state = 'playing';

    this.engine.reset();
    this.clockState = createClockState(this._getActiveTimeControl());
    this._clearSelection();
    this.lastMove = null;
    this.lastRating = null;
    this.elLastRatingSummary.textContent = '';

    this.helperBotId = null;
    this.helperLocked = false;
    this.isHelpMenuOpen = false;
    this.recommendedMove = null;
    this.isLaserTargeting = false;
    this.laserUsedThisTurn = false;
    this.bossAbilitiesUsed = { handcannon: false, knife: false, sandevistan: false };
    this.bossAbilityMode = null;
    this.bossKnifeFromSq = -1;
    this.sandevistanMovesRemaining = 0;

    this._updateCoachUI();
    this._syncDifficultyControl();
    this._syncHelpUI();
    this._updatePlayerHeaders();
    this._renderAll();
    this._startClock();

    if (this.engine.turn !== this.playerColor) {
      this._scheduleAIMove();
    }
    if (focusBoard && this.squareEls[52]) {
      this.squareEls[52].blur();
    }
  }

  setCoach(coachId) {
    if (this.coachId === coachId) return;
    this.coachId = coachId;
    this.elCoachTabMittens.classList.toggle('active', coachId === 'mittens');
    this.elCoachTabMittens.setAttribute('aria-selected', String(coachId === 'mittens'));
    this.elCoachTabLevy.classList.toggle('active', coachId === 'levy');
    this.elCoachTabLevy.setAttribute('aria-selected', String(coachId === 'levy'));
    this.elCoachTabFischer.classList.toggle('active', coachId === 'fischer');
    this.elCoachTabFischer.setAttribute('aria-selected', String(coachId === 'fischer'));
    this.elCoachTabBoss.classList.toggle('active', coachId === 'boss');
    this.elCoachTabBoss.setAttribute('aria-selected', String(coachId === 'boss'));

    this.newGame(false);
  }

  _syncDifficultyControl() {
    const isLocked = this.coachId !== 'mittens';
    this.elDifficultySelect.disabled = isLocked;
    if (this.coachId === 'boss') {
      this.elDifficultySelect.value = 'casual';
    } else {
      this.elDifficultySelect.value = isLocked ? 'master' : this.difficulty;
    }
    if (this.elDifficultyLabel) {
      this.elDifficultyLabel.textContent = isLocked ? 'AI Difficulty · Locked' : 'AI Difficulty';
    }
  }

  setPlayerSide(color) {
    if (this.playerColor === color) return;
    this.playerColor = color;
    this.elSideWhite.classList.toggle('active', color === WHITE);
    this.elSideWhite.setAttribute('aria-pressed', String(color === WHITE));
    this.elSideBlack.classList.toggle('active', color === BLACK);
    this.elSideBlack.setAttribute('aria-pressed', String(color === BLACK));
    this.newGame(false);
  }

  toggleSound() {
    this.sound.enabled = !this.sound.enabled;
    this.elBtnSound.textContent = `Sound: ${this.sound.enabled ? 'ON' : 'OFF'}`;
    this.elBtnSound.setAttribute('aria-pressed', String(this.sound.enabled));
    if (this.sound.enabled) {
      this.sound.play('move');
    } else {
      this.sound.stopCustomSounds();
    }
  }

  undoMove() {
    if (this.isAnimatingLaser || this.isAnimatingSandevistan) return;
    const hasPlayerMove = this.engine.history.some(
      (h) => !h.isLaserOnly && h.turn === this.playerColor
    );
    if (!hasPlayerMove) return;

    this._clearTimers();
    this._cancelDrag();
    this._closePromoModal();
    this.elGameOverModal.hidden = true;
    document.body.dataset.state = 'playing';

    // Undo back until it's the player's turn (usually 2 plies if AI moved, 1 if player moved)
    this.engine.undoLastMove();
    while (this.engine.history.length > 0 && this.engine.turn !== this.playerColor) {
      this.engine.undoLastMove();
    }

    this.bossAbilitiesUsed.handcannon = this.engine.history.some(
      (entry) =>
        entry.isAbilityOnly &&
        entry.laserEvent &&
        entry.laserEvent.effect === 'handcannon' &&
        entry.turn === this.playerColor
    );
    this.bossAbilitiesUsed.knife = this.engine.history.some(
      (entry) =>
        entry.isAbilityOnly &&
        entry.laserEvent &&
        entry.laserEvent.effect === 'knife' &&
        entry.turn === this.playerColor
    );
    const sandyFirst = this.engine.history.findLast(
      (entry) => entry.turn === this.playerColor && entry.isSandevistanFirst
    );
    this.bossAbilitiesUsed.sandevistan = Boolean(sandyFirst);
    this.sandevistanMovesRemaining = sandyFirst ? 1 : 0;
    if (!sandyFirst) this._setSandevistanFX(false);

    this._clearSelection();
    this.lastRating = null;
    this.elLastRatingSummary.textContent = '';
    this.recommendedMove = null;
    this.isLaserTargeting = false;
    this.laserUsedThisTurn = false;

    const prev = this.engine.history[this.engine.history.length - 1];
    this.lastMove = prev && prev.move ? { from: prev.move.from, to: prev.move.to } : null;

    this._syncHelpUI();
    this._renderAll();
    this._startClock();
    if (this.engine.turn !== this.playerColor) {
      this._scheduleAIMove();
    }
  }

  offerDraw() {
    const status = this.engine.getGameStatus();
    if (status.over || document.body.dataset.state === 'gameover') return;

    const botColor = -this.playerColor;
    const verdict = evaluateDrawOffer(this.engine, botColor, this.coachId);

    if (verdict.accepted) {
      this._clearTimers();
      this.sound.play('gameover');
      this._showGameOver('Draw Agreed', `${COACHES[this.coachId].name} accepted your draw offer.`);
    } else {
      this.elGameStatusText.textContent = 'Draw declined';
    }
  }

  /* ---- Pointer Drag-and-Drop & Click-to-Move ---- */

  _sqFromClientPoint(clientX, clientY) {
    const rect = this.elBoard.getBoundingClientRect();
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return -1;
    }
    const visCol = Math.min(7, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * 8)));
    const visRow = Math.min(7, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * 8)));
    const flipped = this.isFlipped();
    const row = flipped ? 7 - visRow : visRow;
    const col = flipped ? 7 - visCol : visCol;
    return (row << 3) | col;
  }

  _onBoardPointerDown(e) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (document.body.dataset.state !== 'playing') return;
    if (
      this.engine.turn !== this.playerColor ||
      this.aiTimer ||
      this.isAnimatingLaser ||
      this.isAnimatingSandevistan
    ) {
      return;
    }
    if (!this.elPromoModal.hidden) return;

    const sqEl = e.target.closest('.square');
    if (!sqEl) return;
    const sq = Number(sqEl.dataset.sq);

    if (this.isLaserTargeting) {
      const targets = getPlayerLaserTargets(this.engine, this.playerColor);
      if (targets.includes(sq)) {
        this._triggerPlayerLaser(sq);
      } else {
        this.isLaserTargeting = false;
        this._syncHelpUI();
        this._renderBoardHints();
      }
      return;
    }

    if (this.bossAbilityMode === 'knife') {
      this._handleBossHelperKnifeTap(sq);
      return;
    }

    const piece = this.engine.board[sq];
    const isOwnPiece = piece !== EMPTY && (piece > 0 ? WHITE : BLACK) === this.playerColor;

    // If a piece is already selected and user clicks a legal destination, move immediately
    if (this.selectedSq >= 0 && !isOwnPiece) {
      this._handleSquareTap(sq);
      return;
    }

    if (!isOwnPiece) {
      this._clearSelection();
      return;
    }

    // Prepare potential drag on own piece
    this.dragState = {
      fromSq: sq,
      piece,
      startX: e.clientX,
      startY: e.clientY,
      dragging: false,
      hoverSq: -1,
      wasAlreadySelected: this.selectedSq === sq,
    };

    this._selectSquare(sq);
  }

  _onPointerMove(e) {
    if (!this.dragState) return;
    const dx = e.clientX - this.dragState.startX;
    const dy = e.clientY - this.dragState.startY;

    if (!this.dragState.dragging && dx * dx + dy * dy > 25) {
      this.dragState.dragging = true;
      const sqRect = this.squareEls[this.dragState.fromSq].getBoundingClientRect();
      this.dragState.size = sqRect.width;
      this.elDragGhost.style.width = `${sqRect.width}px`;
      this.elDragGhost.style.height = `${sqRect.height}px`;
      this.elDragGhost.innerHTML = PIECE_SVGS[this.dragState.piece];
      this.elDragGhost.hidden = false;
      this.squareEls[this.dragState.fromSq].classList.add('is-dragging-source');
    }

    if (this.dragState.dragging) {
      const half = this.dragState.size * 0.5;
      this.elDragGhost.style.transform = `translate3d(${e.clientX - half}px, ${e.clientY - half}px, 0)`;

      const hoverSq = this._sqFromClientPoint(e.clientX, e.clientY);
      if (hoverSq !== this.dragState.hoverSq) {
        if (this.dragState.hoverSq >= 0) {
          this.squareEls[this.dragState.hoverSq].classList.remove('is-drop-hover');
        }
        this.dragState.hoverSq = hoverSq;
        if (hoverSq >= 0 && this.legalTargets.some((m) => m.to === hoverSq)) {
          this.squareEls[hoverSq].classList.add('is-drop-hover');
        }
      }
    }
  }

  _onPointerUp(e) {
    if (!this.dragState) return;
    const st = this.dragState;
    const dropSq = this._sqFromClientPoint(e.clientX, e.clientY);
    this._cancelDrag();

    if (st.dragging) {
      let handled = false;
      if (dropSq >= 0 && dropSq !== st.fromSq) {
        handled = this._attemptMoveTo(st.fromSq, dropSq);
      }
      if (!handled) {
        this._clearSelection();
      }
    } else if (st.wasAlreadySelected) {
      // Clean second click on same piece deselects it
      this._clearSelection();
    }
  }

  _cancelDrag() {
    if (!this.dragState) return;
    if (this.dragState.fromSq >= 0) {
      this.squareEls[this.dragState.fromSq].classList.remove('is-dragging-source');
    }
    if (this.dragState.hoverSq >= 0) {
      this.squareEls[this.dragState.hoverSq].classList.remove('is-drop-hover');
    }
    this.elDragGhost.hidden = true;
    this.elDragGhost.innerHTML = '';
    this.dragState = null;
  }

  _handleSquareTap(sq) {
    if (document.body.dataset.state !== 'playing') return;
    if (
      this.engine.turn !== this.playerColor ||
      this.aiTimer ||
      this.isAnimatingLaser ||
      this.isAnimatingSandevistan
    ) {
      return;
    }

    if (this.bossAbilityMode === 'knife') {
      this._handleBossHelperKnifeTap(sq);
      return;
    }

    const piece = this.engine.board[sq];
    const isOwnPiece = piece !== EMPTY && (piece > 0 ? WHITE : BLACK) === this.playerColor;

    if (this.selectedSq >= 0) {
      if (this.selectedSq === sq) {
        this._clearSelection();
        return;
      }
      if (this._attemptMoveTo(this.selectedSq, sq)) {
        return;
      }
    }

    if (isOwnPiece) {
      this._selectSquare(sq);
    } else {
      this._clearSelection();
    }
  }

  _selectSquare(sq) {
    this._clearSelection();
    this.selectedSq = sq;
    this.legalTargets = this.engine.getLegalMovesFrom(sq);
    this.squareEls[sq].classList.add('is-selected');

    for (const m of this.legalTargets) {
      const targetEl = this.squareEls[m.to];
      if (m.isCapture || this.engine.board[m.to] !== EMPTY) {
        targetEl.classList.add('is-legal-capture');
      } else {
        targetEl.classList.add('is-legal-empty');
      }
    }
  }

  _clearSelection() {
    for (let sq = 0; sq < 64; sq++) {
      this.squareEls[sq].classList.remove(
        'is-selected',
        'is-legal-empty',
        'is-legal-capture',
        'is-drop-hover'
      );
    }
    this.selectedSq = -1;
    this.legalTargets = [];
  }

  _attemptMoveTo(fromSq, toSq) {
    const candidates = this.legalTargets.filter((m) => m.from === fromSq && m.to === toSq);
    if (candidates.length === 0) return false;

    if (candidates.some((m) => m.promo)) {
      this.pendingPromoMove = { from: fromSq, to: toSq };
      this._openPromoModal();
      return true;
    }

    this._executePlayerMove(candidates[0]);
    return true;
  }

  _openPromoModal() {
    const colorSign = this.playerColor;
    this.elPromoChoices.querySelectorAll('.promo-btn').forEach((btn) => {
      const pCode = colorSign * promoTypeFromChar(btn.dataset.piece);
      btn.querySelector('.promo-icon').innerHTML = PIECE_SVGS[pCode];
    });
    this.elPromoModal.hidden = false;
    const firstBtn = this.elPromoChoices.querySelector('.promo-btn');
    if (firstBtn) firstBtn.focus();
  }

  _closePromoModal() {
    this.elPromoModal.hidden = true;
    this.pendingPromoMove = null;
    this._clearSelection();
  }

  _executePlayerMove(move) {
    // Snapshot engine before move for move rating classification
    const engineBefore = this._cloneEngine();
    const isSandevistanFirstMove = this.sandevistanMovesRemaining === 2;
    const result = this.engine.applyMove(move, null, { keepTurn: isSandevistanFirstMove });
    if (!result) return;

    const engineAfter = this._cloneEngine();
    const rating = classifyPlayerMove(engineBefore, move, engineAfter);
    const lastEntry = this.engine.history[this.engine.history.length - 1];
    if (lastEntry) lastEntry.rating = rating;

    this._clearSelection();
    this.isLaserTargeting = false;
    this.recommendedMove = null;
    if (this.helperBotId !== null) {
      this.helperLocked = true;
    }

    if (this.clockState.enabled) {
      this._tickClock();
      if (document.body.dataset.state !== 'playing') return;
      addClockIncrement(this.clockState, this.playerColor);
    }
    if (this.sandevistanMovesRemaining > 0) {
      if (isSandevistanFirstMove && this.engine.turn === this.playerColor && !result.status.inCheck) {
        this.sandevistanMovesRemaining = 1;
      } else {
        this.sandevistanMovesRemaining = 0;
        this._setSandevistanFX(false);
      }
      this._spawnSandevistanAfterimages(move.from, move.to, result.movedPiece);
    }
    this.lastMove = { from: move.from, to: move.to };
    this.lastRating = { sq: move.to, meta: rating };

    this._playMoveSound(result);
    this._syncHelpUI();
    this._renderAll();

    // Update rating summary
    this.elLastRatingSummary.textContent = `${rating.symbol} ${rating.label}`;

    if (result.status.over) {
      this._handleGameOver(result.status);
      return;
    }

    if (this.engine.turn !== this.playerColor) this._scheduleAIMove();
  }

  _cloneEngine() {
    const copy = new ChessEngine();
    copy.board.set(this.engine.board);
    copy.turn = this.engine.turn;
    copy.castling = this.engine.castling;
    copy.epSquare = this.engine.epSquare;
    copy.halfMoveClock = this.engine.halfMoveClock;
    copy.fullMoveNumber = this.engine.fullMoveNumber;
    copy.uciHistory = [...this.engine.uciHistory];
    copy.positionCounts = new Map(this.engine.positionCounts);
    copy.isStandardStart = this.engine.isStandardStart;
    return copy;
  }

  _scheduleAIMove() {
    this._renderTurnIndicators();
    this.aiTimer = setTimeout(() => {
      this.aiTimer = null;
      this._performAIMove();
    }, 360);
  }

  _performAIMove() {
    const statusBefore = this.engine.getGameStatus();
    if (statusBefore.over || document.body.dataset.state !== 'playing') return;

    const botColor = -this.playerColor;

    if (this.coachId === 'boss') {
      this._performBossTurn(botColor);
      return;
    }

    const choice = ChessAI.findBestMove(this.engine, this.difficulty, this.coachId);
    if (!choice || !choice.move) return;

    const result = this.engine.applyMove(choice.move);
    if (!result) return;

    this._clearSelection();
    if (this.clockState.enabled) {
      this._tickClock();
      if (document.body.dataset.state !== 'playing') return;
      addClockIncrement(this.clockState, botColor);
    }
    this.lastMove = { from: choice.move.from, to: choice.move.to };
    if (this.lastRating && this.lastRating.sq === choice.move.to) {
      this.lastRating = null;
    }
    if (this.engine.turn === this.playerColor) {
      this.laserUsedThisTurn = false;
    }
    this._playMoveSound(result);
    this._syncHelpUI();
    this._renderAll();

    if (result.status.over) {
      this._handleGameOver(result.status);
      return;
    }

    // Gothamchess ~45% chance to fire a laser beam after his move!
    if (this.coachId === 'levy' && Math.random() < 0.45) {
      this._triggerEvilLevyLaser();
    }
  }

  _performBossTurn(botColor) {
    if (shouldActivateSandevistan()) {
      this._performSandevistanTurn(botColor);
      return;
    }

    const choice = ChessAI.findBestMove(this.engine, 'casual', 'boss');
    if (!choice || !choice.move) return;

    this._clearSelection();
    const isCapture = this.engine.board[choice.move.to] !== EMPTY || Boolean(choice.move.isEp);
    if (isCapture) {
      this.isAnimatingSandevistan = true;
    }

    this._executeBossMoveStep(
      choice.move,
      { keepTurn: false, isSandevistanSecond: false, addIncrement: true, spawnAfterimages: false },
      botColor,
      (result) => {
        this.isAnimatingSandevistan = false;
        if (result && result.status.over) {
          this._handleGameOver(result.status);
        }
      }
    );
  }

  _performSandevistanTurn(botColor) {
    const combo = ChessAI.findSandevistanDoubleMove(this.engine);
    if (!combo || !combo.move1) return;

    const willDoubleMove = Boolean(combo.move2);
    this._clearSelection();
    this.isAnimatingSandevistan = true;
    this._setSandevistanFX(true);
    this.sound.play('sandevistan');

    this._executeBossMoveStep(
      combo.move1,
      { keepTurn: willDoubleMove, addIncrement: !willDoubleMove, spawnAfterimages: true },
      botColor,
      (result1) => {
        if (!result1 || result1.status.over || !willDoubleMove) {
          this.isAnimatingSandevistan = false;
          this.sandyCleanupTimer = setTimeout(() => {
            this.sandyCleanupTimer = null;
            this._setSandevistanFX(false);
          }, 520);
          if (result1 && result1.status.over) {
            this._handleGameOver(result1.status);
          }
          return;
        }

        this.sandyTimer = setTimeout(() => {
          this.sandyTimer = null;
          if (document.body.dataset.state !== 'playing' || this.coachId !== 'boss') {
            this.isAnimatingSandevistan = false;
            this._setSandevistanFX(false);
            return;
          }

          const legalNow = this.engine.getLegalMoves(false);
          let move2 = legalNow.find(
            (m) =>
              m.from === combo.move2.from &&
              m.to === combo.move2.to &&
              (m.promo || 0) === (combo.move2.promo || 0)
          );
          if (!move2) {
            const fallback = ChessAI.findBestMove(this.engine, 'casual', 'boss');
            move2 = fallback ? fallback.move : null;
          }
          if (!move2) {
            this.isAnimatingSandevistan = false;
            this._setSandevistanFX(false);
            return;
          }

          this._executeBossMoveStep(
            move2,
            { isSandevistanSecond: true, addIncrement: true, spawnAfterimages: true },
            botColor,
            (result2) => {
              this.isAnimatingSandevistan = false;
              this.sandyCleanupTimer = setTimeout(() => {
                this.sandyCleanupTimer = null;
                this._setSandevistanFX(false);
              }, 450);

              if (result2 && result2.status.over) {
                this._handleGameOver(result2.status);
              }
            }
          );
        }, 380);
      }
    );
  }

  _executeBossMoveStep(move, stepOptions, botColor, onComplete) {
    const isCapture = this.engine.board[move.to] !== EMPTY || Boolean(move.isEp);

    const finalizeMove = (bossWeapon = null) => {
      if (document.body.dataset.state !== 'playing' || this.coachId !== 'boss') {
        this.isAnimatingSandevistan = false;
        this._setSandevistanFX(false);
        return;
      }

      const result = this.engine.applyMove(move, null, {
        keepTurn: Boolean(stepOptions.keepTurn),
        isSandevistanSecond: Boolean(stepOptions.isSandevistanSecond),
        bossWeapon,
      });
      if (!result) {
        onComplete(null);
        return;
      }

      if (stepOptions.spawnAfterimages !== false) {
        this._spawnSandevistanAfterimages(result.move.from, result.move.to, result.movedPiece);
      }

      if (this.clockState.enabled) {
        this._tickClock();
        if (document.body.dataset.state !== 'playing') return;
        if (stepOptions.addIncrement || result.status.over) {
          addClockIncrement(this.clockState, botColor);
        }
      }

      this.lastMove = { from: result.move.from, to: result.move.to };
      if (this.lastRating && this.lastRating.sq === result.move.to) {
        this.lastRating = null;
      }
      if (!stepOptions.keepTurn && this.engine.turn === this.playerColor) {
        this.laserUsedThisTurn = false;
      }
      this._playMoveSound(result);
      this._syncHelpUI();
      this._renderAll();

      const movedPiece = this.engine.board[result.move.to];
      if (!result.status.over && shouldFireBossHandcannon(movedPiece)) {
        this._fireBossHandcannon(result.move.to, botColor, (shotStatus) => {
          if (shotStatus) result.status = shotStatus;
          onComplete(result);
        });
      } else {
        onComplete(result);
      }
    };

    if (!isCapture) {
      finalizeMove(null);
      return;
    }

    const weapon = chooseBossGunWeapon();
    const victimSq = getCaptureVictimSquare(move, botColor);
    const shootDuration = weapon === 'smg' ? 420 : weapon === 'knife' ? 430 : 350;

    if (victimSq >= 0 && this.squareEls[victimSq]) {
      this.shotTargetSqs = [victimSq];
      this.squareEls[victimSq].classList.add('is-shot-target');
    }
    this._renderBossGunShot(move.from, victimSq >= 0 ? victimSq : move.to, weapon);
    this.sound.play(weapon === 'knife' ? 'stab' : weapon);

    this.bossShootTimer = setTimeout(() => {
      this.bossShootTimer = null;
      for (const sq of this.shotTargetSqs) {
        if (this.squareEls[sq]) this.squareEls[sq].classList.remove('is-shot-target');
      }
      this.shotTargetSqs = [];
      if (this.elGunGroup) {
        this.elGunGroup.innerHTML = '';
      }
      finalizeMove(weapon);
    }, shootDuration);
  }

  _fireBossHandcannon(fromSq, botColor, onComplete) {
    const shot = getBossHandcannonShot(this.engine, botColor, fromSq);
    if (!shot) {
      onComplete(null);
      return;
    }

    this.isAnimatingSandevistan = true;
    this.shotTargetSqs = shot.impactSquares;
    for (const sq of shot.impactSquares) {
      this.squareEls[sq].classList.add('is-shot-target');
    }
    this._renderBossGunShot(fromSq, shot, 'handcannon');
    this.sound.play('rocketfire');

    this.bossShootTimer = setTimeout(() => {
      this.bossShootTimer = null;
      if (this.elGunGroup) this.elGunGroup.innerHTML = '';
      this._renderBossExplosions(shot.impactSquares, shot.reflected ? fromSq : -1);
      this._scheduleBossExplosionSounds(shot.impactSquares.length);
      this.elBoardStage.classList.add('shake');

      this.bossShootTimer = setTimeout(() => {
        this.bossShootTimer = null;
        for (const sq of this.shotTargetSqs) {
          if (this.squareEls[sq]) this.squareEls[sq].classList.remove('is-shot-target');
        }
        this.shotTargetSqs = [];
        this.elGunGroup.innerHTML = '';
        this.elBoardStage.classList.remove('shake');

        let finalStatus = null;
        for (const sq of shot.impactSquares) {
          if (this.lastRating && this.lastRating.sq === sq) {
            this.lastRating = null;
          }
          const result = this.engine.vaporizeSquare(sq, {
            actor: 'bot',
            effect: 'handcannon',
            reflected: shot.reflected && sq === fromSq,
          });
          if (result) finalStatus = result.status;
        }
        this._syncHelpUI();
        this._renderAll();
        onComplete(finalStatus);
      }, 520);
    }, shot.reflected ? 800 : 480);
  }

  _renderBossExplosions(targets, minecraftDeathSq = -1) {
    const flipped = this.isFlipped();
    this.elGunGroup.innerHTML = targets.map((sq, index) => {
      const row = sq >> 3;
      const col = sq & 7;
      const visRow = flipped ? 7 - row : row;
      const visCol = flipped ? 7 - col : col;
      const x = visCol * 100 + 50;
      const y = visRow * 100 + 50;
      const delay = index * 110;
      if (sq === minecraftDeathSq) {
        const colors = ['#7dd3fc', '#f8fafc', '#fbbf24', '#c084fc', '#fb7185', '#34d399'];
        const particles = Array.from({ length: 12 }, (_, particleIndex) => {
          const dx = ((particleIndex * 37) % 70) - 35;
          const dy = ((particleIndex * 53) % 70) - 35;
          const size = 6 + (particleIndex % 3) * 2;
          const color = colors[particleIndex % colors.length];
          return `<rect class="minecraft-death-particle" x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" fill="${color}" style="--particle-x:${dx}px;--particle-y:${dy}px;animation-delay:${delay}ms"/>`;
        }).join('');
        return `<g transform="translate(${x} ${y})">${particles}</g>`;
      }
      return (
        `<g transform="translate(${x} ${y})"><g class="boss-explosion" style="animation-delay:${delay}ms">` +
          `<circle class="explosion-glow" r="24"/>` +
          `<circle class="explosion-core" r="14"/>` +
          `<path class="explosion-flame" d="M0,-22 L5,-11 L14,-14 L10,-5 L21,0 L10,5 L14,14 L5,10 L0,22 L-5,10 L-14,14 L-10,5 L-21,0 L-10,-5 L-14,-14 L-5,-10 Z"/>` +
          `<path class="explosion-sparks" d="M0,-32 L2,-22 M23,-23 L15,-15 M32,0 L22,1 M23,24 L15,15 M0,32 L-1,22 M-24,23 L-15,15 M-32,0 L-22,-1 M-23,-24 L-15,-15"/>` +
        `</g></g>`
      );
    }).join('');
  }

  _scheduleBossExplosionSounds(count) {
    for (let index = 0; index < count; index++) {
      let timer = null;
      timer = setTimeout(() => {
        this.bossExplosionTimers = this.bossExplosionTimers.filter((activeTimer) => activeTimer !== timer);
        this.sound.play('explosion');
      }, index * 110);
      this.bossExplosionTimers.push(timer);
    }
  }

  _renderBossGunShot(fromSq, victimSq, weapon) {
    if (!this.elGunGroup) return;
    const shot = weapon === 'handcannon' ? victimSq : null;
    const targetSqs = shot ? shot.path : Array.isArray(victimSq) ? victimSq : [victimSq];
    const flipped = this.isFlipped();
    const sqCenter = (sq) => {
      const r = sq >> 3;
      const c = sq & 7;
      const vr = flipped ? 7 - r : r;
      const vc = flipped ? 7 - c : c;
      return { x: vc * 100 + 50, y: vr * 100 + 50 };
    };

    const fromPt = sqCenter(fromSq);
    const toPt = sqCenter(shot && shot.reflected ? shot.queenSq : targetSqs[targetSqs.length - 1]);
    const dx = toPt.x - fromPt.x;
    const dy = toPt.y - fromPt.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;

    const gunX = weapon === 'knife' ? toPt.x - ux * 18 : fromPt.x + ux * 20;
    const gunY = weapon === 'knife' ? toPt.y - uy * 18 : fromPt.y + uy * 20;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    const flipY = Math.abs(angleDeg) > 90 ? -1 : 1;
    const muzzleDist = weapon === 'smg' || weapon === 'handcannon' ? 46 : 36;
    const muzzleX = gunX + ux * muzzleDist;
    const muzzleY = gunY + uy * muzzleDist;

    const gunSvgBody =
      weapon === 'knife'
        ? `<g class="knife-stab">` +
            `<path d="M-4,-3 L13,-3 L32,-1 L35,2 L12,4 L-4,4 Z" fill="#dbe4ee" stroke="#111827" stroke-width="2"/>` +
            `<path d="M-12,-6 L-4,-6 L-4,7 L-12,7 Z" fill="#7c2d12" stroke="#111827" stroke-width="2"/>` +
          `</g>`
        : weapon === 'handcannon'
          ? `<g class="gun-recoil-handcannon" data-weapon="handcannon">` +
              `<rect x="-18" y="-13" width="38" height="16" rx="3" fill="#28313e" stroke="#090d14" stroke-width="2.4"/>` +
              `<rect x="20" y="-9" width="28" height="9" rx="2" fill="#4b5563" stroke="#090d14" stroke-width="2"/>` +
              `<rect x="-8" y="-17" width="12" height="4" rx="1" fill="#fbbf24"/><path d="M-10,3 L4,3 L9,24 L-8,24 Z" fill="#1b2029" stroke="#090d14" stroke-width="2"/>` +
            `</g>`
        : weapon === 'smg'
        ? `<g class="gun-recoil-smg" data-weapon="smg">` +
            `<rect x="-26" y="-8" width="12" height="5" rx="1.5" fill="#4b5563" stroke="#090d14" stroke-width="1.6"/>` +
            `<rect x="-15" y="-12" width="44" height="14" rx="3" fill="#232a36" stroke="#090d14" stroke-width="2"/>` +
            `<rect x="29" y="-9" width="17" height="7" rx="1.5" fill="#374151" stroke="#090d14" stroke-width="1.8"/>` +
            `<rect x="-11" y="-16" width="14" height="4" rx="1.2" fill="#00f0ff" stroke="#090d14" stroke-width="1.2"/>` +
            `<path d="M8,2 L16,2 L20,22 L11,23 Z" fill="#181d26" stroke="#090d14" stroke-width="1.8"/>` +
            `<path d="M-12,2 L-4,2 L-8,18 L-16,17 Z" fill="#1f2937" stroke="#090d14" stroke-width="1.8"/>` +
            `<rect x="20" y="-6" width="6" height="3" rx="1" fill="#ff2a6d"/>` +
          `</g>`
        : `<g class="gun-recoil-pistol" data-weapon="pistol">` +
            `<rect x="-14" y="-12" width="44" height="11" rx="2.5" fill="#28313e" stroke="#090d14" stroke-width="2"/>` +
            `<rect x="30" y="-9" width="6" height="5" rx="1" fill="#4b5563" stroke="#090d14" stroke-width="1.4"/>` +
            `<rect x="-10" y="-15" width="7" height="3" rx="1" fill="#00f0ff"/>` +
            `<rect x="22" y="-15" width="4" height="3" rx="1" fill="#ff2a6d"/>` +
            `<path d="M-13,-1 L-2,-1 L-6,20 L-16,18 Z" fill="#1b2029" stroke="#090d14" stroke-width="2"/>` +
            `<path d="M-1,-1 L9,-1 L7,7 L-2,7 Z" fill="none" stroke="#090d14" stroke-width="1.8"/>` +
          `</g>`;

    const shotOffsets = weapon === 'smg' ? [0, 62, 124, 186, 248] : weapon === 'knife' ? [0, 75, 150, 225, 300] : [0, 145];
    const px = -uy;
    const py = ux;

    let fxHtml = '';
    if (weapon === 'handcannon') {
      const rocketShape =
        `<path d="M22,0 L7,-7 L9,-3 L-12,-3 L-16,0 L-12,3 L9,3 L7,7 Z" fill="#f97316" stroke="#7f1d1d" stroke-width="2"/>` +
        `<path d="M-11,-2 L-22,-7 L-18,0 L-22,7 L-11,2 Z" fill="#facc15"/>`;
      fxHtml =
        `<line class="rocket-trail" x1="${muzzleX.toFixed(1)}" y1="${muzzleY.toFixed(1)}" ` +
        `x2="${toPt.x.toFixed(1)}" y2="${toPt.y.toFixed(1)}"/>` +
        `<g transform="translate(${muzzleX.toFixed(1)} ${muzzleY.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">` +
          `<g class="rocket-projectile" style="--rocket-distance:${Math.max(0, dist - muzzleDist)}px">` +
          rocketShape +
          `</g>` +
        `</g>` +
        (shot && shot.reflected
          ? `<line class="rocket-trail rocket-return-trail" x1="${toPt.x.toFixed(1)}" y1="${toPt.y.toFixed(1)}" ` +
              `x2="${fromPt.x.toFixed(1)}" y2="${fromPt.y.toFixed(1)}"/>` +
            `<g transform="translate(${toPt.x.toFixed(1)} ${toPt.y.toFixed(1)}) rotate(${(angleDeg + 180).toFixed(1)})">` +
              `<g class="rocket-projectile rocket-return" style="--rocket-distance:${dist.toFixed(1)}px">${rocketShape}</g>` +
            `</g>`
          : '');
    }
    if (weapon !== 'handcannon') {
      const impacts = weapon === 'knife' ? targetSqs.map(() => shotOffsets) : targetSqs.map(() => shotOffsets);
      impacts.forEach((delays, targetIdx) => {
        const target = sqCenter(targetSqs[targetIdx]);
        delays.forEach((delay, idx) => {
          const spread = weapon === 'smg' ? ((idx % 3) - 1) * 7 : weapon === 'knife' ? ((idx % 2) * 6) - 3 : 0;
          const hitX = target.x + px * spread;
          const hitY = target.y + py * spread;
          if (weapon === 'knife') {
            fxHtml +=
              `<line class="knife-slash" x1="${(hitX - 11).toFixed(1)}" y1="${(hitY + 11).toFixed(1)}" ` +
              `x2="${(hitX + 11).toFixed(1)}" y2="${(hitY - 11).toFixed(1)}" style="animation-delay:${delay}ms"/>`;
          } else {
            fxHtml +=
              `<line class="bullet-tracer" x1="${muzzleX.toFixed(1)}" y1="${muzzleY.toFixed(1)}" ` +
              `x2="${hitX.toFixed(1)}" y2="${hitY.toFixed(1)}" stroke="${weapon === 'smg' ? '#fde047' : '#fb923c'}" ` +
              `stroke-width="${weapon === 'smg' ? 3.5 : 4.5}" style="animation-delay:${delay}ms"/>`;
            fxHtml +=
              `<polygon class="gun-muzzle-flash" points="${(muzzleX + ux * 18).toFixed(1)},${(muzzleY + uy * 18).toFixed(1)} ` +
              `${(muzzleX + px * 9).toFixed(1)},${(muzzleY + py * 9).toFixed(1)} ` +
              `${(muzzleX - px * 9).toFixed(1)},${(muzzleY - py * 9).toFixed(1)}" ` +
              `fill="#fef08a" style="animation-delay:${delay}ms"/>`;
            fxHtml +=
              `<circle class="bullet-impact-spark" cx="${hitX.toFixed(1)}" cy="${hitY.toFixed(1)}" r="${weapon === 'smg' ? 12 : 16}" ` +
              `fill="none" stroke="#ff3b5c" stroke-width="4" style="animation-delay:${delay + 30}ms"/>`;
            fxHtml +=
              `<rect class="bullet-shell" x="${(gunX - ux * 4).toFixed(1)}" y="${(gunY - 12).toFixed(1)}" ` +
              `width="6" height="3" rx="1" fill="#facc15" style="animation-delay:${delay}ms"/>`;
          }
        });
      });
    }

    this.elGunGroup.innerHTML =
      fxHtml +
      `<g class="gun-sprite" transform="translate(${gunX.toFixed(1)}, ${gunY.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) scale(1, ${flipY})">${gunSvgBody}</g>`;
  }

  _spawnSandevistanAfterimages(fromSq, toSq, piece) {
    if (!piece || !this.elSandevistanLayer) return;
    const flipped = this.isFlipped();
    const r1 = fromSq >> 3;
    const c1 = fromSq & 7;
    const r2 = toSq >> 3;
    const c2 = toSq & 7;
    const vr1 = flipped ? 7 - r1 : r1;
    const vc1 = flipped ? 7 - c1 : c1;
    const vr2 = flipped ? 7 - r2 : r2;
    const vc2 = flipped ? 7 - c2 : c2;

    const svg = PIECE_SVGS[piece];
    const steps = 5;
    const frag = document.createDocumentFragment();
    const created = [];

    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const col = vc1 + (vc2 - vc1) * t;
      const row = vr1 + (vr2 - vr1) * t;
      const color = pickSandevistanColor();
      const ghost = document.createElement('div');
      ghost.className = 'sandy-ghost';
      ghost.style.left = `${col * 12.5}%`;
      ghost.style.top = `${row * 12.5}%`;
      ghost.style.color = color;
      ghost.dataset.sandyColor = color;
      ghost.style.animationDelay = `${i * 38}ms`;
      ghost.innerHTML = svg;
      frag.appendChild(ghost);
      created.push(ghost);
    }

    this.elSandevistanLayer.appendChild(frag);
    setTimeout(() => {
      for (const el of created) {
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    }, 950);
  }

  _triggerEvilLevyLaser() {
    const targets = getEvilLevyLaserTargets(this.engine, this.playerColor);
    if (targets.length === 0) return;

    const targetSq = targets[Math.floor(Math.random() * targets.length)];

    const r = targetSq >> 3;
    const c = targetSq & 7;
    const flipped = this.isFlipped();
    const visRow = flipped ? 7 - r : r;
    const visCol = flipped ? 7 - c : c;
    const tx = visCol * 100 + 50;
    const ty = visRow * 100 + 50;

    // Originates from upper-right edge toward Evil Levy's coach panel
    const ox = 820;
    const oy = 36;

    this.isAnimatingLaser = true;
    this.sound.play('laser');
    this.elBoardStage.classList.add('shake');
    this.squareEls[targetSq].classList.add('is-vaporizing');

    this.elLaserGroup.innerHTML =
      `<line class="laser-outer" x1="${ox}" y1="${oy}" x2="${tx}" y2="${ty}" filter="url(#laser-glow)"/>` +
      `<line class="laser-core" x1="${ox}" y1="${oy}" x2="${tx}" y2="${ty}"/>` +
      `<circle class="laser-impact-ring" cx="${tx}" cy="${ty}" r="36"/>` +
      `<circle class="laser-impact-flash" cx="${tx}" cy="${ty}" r="18"/>`;

    this.laserTimer = setTimeout(() => {
      this.laserTimer = null;
      this.isAnimatingLaser = false;
      this.squareEls[targetSq].classList.remove('is-vaporizing');
      this.elBoardStage.classList.remove('shake');
      this.elLaserGroup.innerHTML = '';

      if (this.lastRating && this.lastRating.sq === targetSq) {
        this.lastRating = null;
      }

      const vap = this.engine.vaporizeSquare(targetSq, { actor: 'bot' });
      this._syncHelpUI();
      this._renderAll();

      if (vap && vap.status.over) {
        this._handleGameOver(vap.status);
      }
    }, 480);
  }

  toggleHelpMenu() {
    this.isHelpMenuOpen = !this.isHelpMenuOpen;
    if (
      this.isHelpMenuOpen &&
      this.helperBotId &&
      document.body.dataset.state === 'playing' &&
      this.engine.turn === this.playerColor &&
      !this.aiTimer &&
      !this.isAnimatingLaser &&
      !this.isAnimatingSandevistan
    ) {
      this._computeAndShowRecommendation();
    }
    this._syncHelpUI();
    this._renderBoardHints();
  }

  requestHelp() {
    if (
      document.body.dataset.state !== 'playing' ||
      this.engine.turn !== this.playerColor ||
      this.aiTimer ||
      this.isAnimatingLaser ||
      this.isAnimatingSandevistan
    ) {
      return;
    }

    if (!this.helperBotId) {
      this.helperBotId =
        this.coachId === 'boss' && !isBossHelperUnlocked() ? 'mittens' : this.coachId;
    }
    this.isHelpMenuOpen = false;
    this._computeAndShowRecommendation();
    this._syncHelpUI();
    this._renderBoardHints();
  }

  selectHelperBot(helperId) {
    if (!HELPER_BOT_IDS.includes(helperId)) return;
    if (helperId === 'boss' && !isBossHelperUnlocked()) return;
    if (this.helperLocked && this.helperBotId !== helperId) return;

    const changed = this.helperBotId !== helperId;
    this.helperBotId = helperId;
    if (helperId !== 'levy') {
      this.isLaserTargeting = false;
    }

    if (
      (changed || !this.recommendedMove) &&
      document.body.dataset.state === 'playing' &&
      this.engine.turn === this.playerColor &&
      !this.aiTimer &&
      !this.isAnimatingLaser &&
      !this.isAnimatingSandevistan
    ) {
      this._computeAndShowRecommendation();
    }

    this._syncHelpUI();
    this._renderBoardHints();
  }

  _useBossHelperAbility(ability) {
    if (
      this.helperBotId !== 'boss' ||
      !isBossHelperUnlocked() ||
      document.body.dataset.state !== 'playing' ||
      this.engine.turn !== this.playerColor ||
      this.aiTimer ||
      this.isAnimatingLaser ||
      this.isAnimatingSandevistan ||
      this.sandevistanMovesRemaining > 0 ||
      this.bossAbilitiesUsed[ability]
    ) {
      return;
    }

    if (ability === 'sandevistan') {
      this.bossAbilitiesUsed.sandevistan = true;
      this.sandevistanMovesRemaining = 2;
      this.helperLocked = true;
      this.isHelpMenuOpen = false;
      this._setSandevistanFX(true);
      this.sound.play('sandevistan');
      this._syncHelpUI();
      this._renderBoardHints();
      return;
    }

    if (ability === 'knife') {
      this.bossAbilityMode = 'knife';
      this.bossKnifeFromSq = -1;
      this.isHelpMenuOpen = false;
      this._clearSelection();
      this._syncHelpUI();
      this._renderBoardHints();
      return;
    }

    if (ability === 'handcannon') {
      const shots = [];
      for (let sq = 0; sq < 64; sq++) {
        const piece = this.engine.board[sq];
        if (
          piece !== EMPTY &&
          (piece > 0 ? WHITE : BLACK) === this.playerColor &&
          (Math.abs(piece) === WR || Math.abs(piece) === WQ)
        ) {
          const shot = getBossHandcannonShot(this.engine, this.playerColor, sq);
          if (shot) shots.push({ ...shot, fromSq: sq });
        }
      }
      if (shots.length === 0) return;
      this.bossAbilitiesUsed.handcannon = true;
      this.helperLocked = true;
      this.isHelpMenuOpen = false;
      this._firePlayerBossHandcannon(shots[Math.floor(Math.random() * shots.length)]);
    }
  }

  _handleBossHelperKnifeTap(sq) {
    if (this.bossAbilityMode !== 'knife') return;
    const piece = this.engine.board[sq];
    const color = piece > 0 ? WHITE : piece < 0 ? BLACK : 0;
    if (this.bossKnifeFromSq < 0) {
      if (color !== this.playerColor || Math.abs(piece) === 6) return;
      this.bossKnifeFromSq = sq;
      this._clearSelection();
      this.squareEls[sq].classList.add('is-selected');
      this.elHelpStatusText.textContent = 'Choose an enemy piece to approach and stab.';
      return;
    }

    if (color === this.playerColor) {
      if (Math.abs(piece) === 6) return;
      this.squareEls[this.bossKnifeFromSq].classList.remove('is-selected');
      this.bossKnifeFromSq = sq;
      this.squareEls[sq].classList.add('is-selected');
      return;
    }
    if (color !== -this.playerColor || Math.abs(piece) === 6) return;

    const fromSq = this.bossKnifeFromSq;
    this.bossAbilityMode = null;
    this.bossKnifeFromSq = -1;
    this.bossAbilitiesUsed.knife = true;
    this.helperLocked = true;
    this._clearSelection();
    this._syncHelpUI();
    this._animateBossHelperKnife(fromSq, sq);
  }

  _completeBossHelperAbility(targets, effect, reflectedSq = -1) {
    const mover = this.engine.turn;
    if (this.clockState.enabled) {
      this._tickClock();
      if (document.body.dataset.state !== 'playing') return false;
    }
    const result = this.engine.applyHelperAbility(targets, effect, { reflectedSq });
    if (!result) {
      this.isAnimatingSandevistan = false;
      this.elBoardStage.classList.remove('shake');
      this._syncHelpUI();
      return false;
    }
    if (this.lastRating && targets.includes(this.lastRating.sq)) this.lastRating = null;
    addClockIncrement(this.clockState, mover);
    this.isAnimatingSandevistan = false;
    this.elBoardStage.classList.remove('shake');
    this._renderAll();
    this._syncHelpUI();
    if (result.status.over) {
      this._handleGameOver(result.status);
    } else {
      this._scheduleAIMove();
    }
    return true;
  }

  _firePlayerBossHandcannon(shot) {
    this.isAnimatingSandevistan = true;
    this.shotTargetSqs = shot.impactSquares;
    for (const sq of shot.impactSquares) this.squareEls[sq].classList.add('is-shot-target');
    this._renderBossGunShot(shot.fromSq, shot, 'handcannon');
    this.sound.play('rocketfire');
    this._syncHelpUI();

    this.bossShootTimer = setTimeout(() => {
      this.bossShootTimer = null;
      this._renderBossExplosions(shot.impactSquares, shot.reflected ? shot.fromSq : -1);
      this._scheduleBossExplosionSounds(shot.impactSquares.length);
      this.elBoardStage.classList.add('shake');
      this.bossShootTimer = setTimeout(() => {
        this.bossShootTimer = null;
        for (const sq of this.shotTargetSqs) {
          this.squareEls[sq].classList.remove('is-shot-target');
        }
        this.shotTargetSqs = [];
        this.elGunGroup.innerHTML = '';
        this.elBoardStage.classList.remove('shake');
        this._completeBossHelperAbility(
          shot.impactSquares,
          'handcannon',
          shot.reflected ? shot.fromSq : -1
        );
      }, 520);
    }, 420);
  }

  _animateBossHelperKnife(fromSq, targetSq) {
    this.isAnimatingSandevistan = true;
    const flipped = this.isFlipped();
    const visiblePosition = (sq) => {
      const row = sq >> 3;
      const col = sq & 7;
      return {
        row: flipped ? 7 - row : row,
        col: flipped ? 7 - col : col,
      };
    };
    const from = visiblePosition(fromSq);
    const to = visiblePosition(targetSq);
    const runner = document.createElement('div');
    runner.className = 'boss-knife-runner';
    runner.innerHTML = PIECE_SVGS[this.engine.board[fromSq]];
    runner.style.transform = `translate(${from.col * 100}%, ${from.row * 100}%)`;
    this.elSandevistanLayer.appendChild(runner);
    this.squareEls[targetSq].classList.add('is-shot-target');

    const finishStab = () => {
      this.sound.play('stab');
      this._renderBossGunShot(targetSq, targetSq, 'knife');
      this.bossShootTimer = setTimeout(() => {
        this.bossShootTimer = null;
        runner.remove();
        this.elGunGroup.innerHTML = '';
        this.squareEls[targetSq].classList.remove('is-shot-target');
        this._completeBossHelperAbility([targetSq], 'knife');
      }, 420);
    };
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      runner.style.transform = `translate(${to.col * 100}%, ${to.row * 100}%)`;
      finishStab();
      return;
    }

    const animation = runner.animate(
      [
        { transform: `translate(${from.col * 100}%, ${from.row * 100}%)` },
        { transform: `translate(${to.col * 100}%, ${to.row * 100}%)` },
      ],
      { duration: 230, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
    );
    animation.onfinish = finishStab;
  }

  _computeAndShowRecommendation() {
    if (!this.helperBotId) {
      this.recommendedMove = null;
      return;
    }
    const diff =
      this.helperBotId === 'mittens'
        ? this.difficulty
        : this.helperBotId === 'boss'
          ? 'casual'
          : 'master';
    this.recommendedMove = getHelperRecommendedMove(this.engine, this.helperBotId, diff);
  }

  togglePlayerLaserTargeting() {
    if (this.helperBotId !== 'levy') return;
    if (document.body.dataset.state !== 'playing') return;
    if (
      this.engine.turn !== this.playerColor ||
      this.aiTimer ||
      this.isAnimatingLaser ||
      this.isAnimatingSandevistan ||
      this.laserUsedThisTurn
    ) {
      return;
    }
    const targets = getPlayerLaserTargets(this.engine, this.playerColor);
    if (targets.length === 0) return;

    this.isLaserTargeting = !this.isLaserTargeting;
    if (this.isLaserTargeting) {
      this._clearSelection();
    }
    this._syncHelpUI();
    this._renderBoardHints();
  }

  _triggerPlayerLaser(targetSq) {
    const targets = getPlayerLaserTargets(this.engine, this.playerColor);
    if (!targets.includes(targetSq)) return;

    const r = targetSq >> 3;
    const c = targetSq & 7;
    const flipped = this.isFlipped();
    const visRow = flipped ? 7 - r : r;
    const visCol = flipped ? 7 - c : c;
    const tx = visCol * 100 + 50;
    const ty = visRow * 100 + 50;

    // Originates from player's side (bottom-left edge)
    const ox = 72;
    const oy = 772;

    this.isLaserTargeting = false;
    this.laserUsedThisTurn = true;
    this.helperLocked = true;
    this.recommendedMove = null;
    this.isAnimatingLaser = true;
    this._syncHelpUI();
    this._renderBoardHints();

    this.sound.play('laser');
    this.elBoardStage.classList.add('shake');
    this.squareEls[targetSq].classList.add('is-vaporizing');

    this.elLaserGroup.innerHTML =
      `<line class="laser-outer" x1="${ox}" y1="${oy}" x2="${tx}" y2="${ty}" filter="url(#laser-glow)"/>` +
      `<line class="laser-core" x1="${ox}" y1="${oy}" x2="${tx}" y2="${ty}"/>` +
      `<circle class="laser-impact-ring" cx="${tx}" cy="${ty}" r="36"/>` +
      `<circle class="laser-impact-flash" cx="${tx}" cy="${ty}" r="18"/>`;

    this.laserTimer = setTimeout(() => {
      this.laserTimer = null;
      this.isAnimatingLaser = false;
      this.squareEls[targetSq].classList.remove('is-vaporizing');
      this.elBoardStage.classList.remove('shake');
      this.elLaserGroup.innerHTML = '';

      if (this.lastRating && this.lastRating.sq === targetSq) {
        this.lastRating = null;
      }

      const vap = this.engine.vaporizeSquare(targetSq, { actor: 'player' });
      this._syncHelpUI();
      this._renderAll();

      if (vap && vap.status.over) {
        this._handleGameOver(vap.status);
      } else if (vap && vap.turnChanged && this.engine.turn !== this.playerColor) {
        this._scheduleAIMove();
      }
    }, 480);
  }

  _syncHelpUI() {
    if (!this.elBtnAskHelp || !this.elHelpMenu) return;
    const helperMeta = this.helperBotId ? COACHES[this.helperBotId] : null;

    this.elHelpMenu.hidden = !this.isHelpMenuOpen;
    this.elBtnChooseHelper.setAttribute('aria-expanded', String(this.isHelpMenuOpen));
    this.elBtnChooseHelper.textContent = this.isHelpMenuOpen
      ? 'Hide Helpers'
      : this.helperBotId
        ? 'Change Helper'
        : 'Choose Helper';
    this.elBtnAskHelp.classList.toggle('active', Boolean(this.isHelpMenuOpen || this.helperBotId));

    if (helperMeta) {
      const shortName =
        helperMeta.id === 'levy'
          ? 'Gotham'
          : helperMeta.id === 'fischer'
            ? 'Fischer'
            : helperMeta.id === 'boss'
              ? 'Boss'
              : 'Mittens';
      this.elBtnAskHelp.textContent = `Ask Help · ${shortName}`;
    } else {
      this.elBtnAskHelp.textContent = 'Ask Help';
    }

    const showLaserBtn = this.helperBotId === 'levy';
    this.elBtnPlayerLaser.hidden = !showLaserBtn;
    this.elBtnAskHelp.classList.toggle('is-full-span', !showLaserBtn);

    const showBossAbilities = this.helperBotId === 'boss' && isBossHelperUnlocked();
    const canUseBossAbility =
      showBossAbilities &&
      document.body.dataset.state === 'playing' &&
      this.engine.turn === this.playerColor &&
      !this.aiTimer &&
      !this.isAnimatingLaser &&
      !this.isAnimatingSandevistan &&
      this.sandevistanMovesRemaining === 0;
    this.elBtnBossHandcannon.hidden = !showBossAbilities;
    this.elBtnBossKnife.hidden = !showBossAbilities;
    this.elBtnBossSandevistan.hidden = !showBossAbilities;
    this.elBtnBossHandcannon.disabled = !canUseBossAbility || this.bossAbilitiesUsed.handcannon;
    this.elBtnBossKnife.disabled = !canUseBossAbility || this.bossAbilitiesUsed.knife;
    this.elBtnBossSandevistan.disabled = !canUseBossAbility || this.bossAbilitiesUsed.sandevistan;
    if (this.bossAbilityMode) {
      this.elBtnBossHandcannon.disabled = true;
      this.elBtnBossKnife.disabled = true;
      this.elBtnBossSandevistan.disabled = true;
    }
    this.elHelpBotOptions.forEach((btn) => {
      if (btn.dataset.helper === 'boss') btn.hidden = !isBossHelperUnlocked();
    });

    if (showLaserBtn) {
      const isOver = document.body.dataset.state === 'gameover';
      const canLaser =
        !isOver &&
        this.engine.turn === this.playerColor &&
        !this.aiTimer &&
        !this.isAnimatingLaser &&
        !this.isAnimatingSandevistan &&
        !this.laserUsedThisTurn &&
        getPlayerLaserTargets(this.engine, this.playerColor).length > 0;
      this.elBtnPlayerLaser.disabled = !canLaser && !this.isLaserTargeting;
      this.elBtnPlayerLaser.classList.toggle('active', this.isLaserTargeting);
      this.elBtnPlayerLaser.textContent = this.isLaserTargeting
        ? 'Cancel Laser'
        : this.laserUsedThisTurn
          ? 'Laser Used'
          : 'Fire Laser';
    }

    if (this.elHelpMenuTitle) {
      this.elHelpMenuTitle.textContent = this.helperLocked
        ? 'Helper Locked · New Game to switch'
        : 'Choose Helper Bot';
    }

    this.elHelpBotOptions.forEach((btn) => {
      const id = btn.dataset.helper;
      const isSelected = id === this.helperBotId;
      btn.classList.toggle('active', isSelected);
      btn.disabled = this.helperLocked && !isSelected;
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (this.elHelpStatusText) {
      if (this.bossAbilityMode === 'knife') {
        this.elHelpStatusText.textContent =
          this.bossKnifeFromSq < 0
            ? 'Choose one of your pieces, then an enemy piece to stab.'
            : 'Choose an enemy piece to approach and stab.';
      } else if (this.sandevistanMovesRemaining > 0) {
        this.elHelpStatusText.textContent = `Sandevistan: make ${this.sandevistanMovesRemaining} move${this.sandevistanMovesRemaining === 1 ? '' : 's'} before your turn ends.`;
      } else if (this.isLaserTargeting) {
        this.elHelpStatusText.textContent = 'Click any opponent piece to vaporize!';
      } else if (this.recommendedMove && helperMeta) {
        const tag = this.recommendedMove.fromBook ? ' (Book)' : '';
        this.elHelpStatusText.textContent = `${helperMeta.name}: ${this.recommendedMove.san}${tag}`;
      } else if (helperMeta && this.engine.turn !== this.playerColor && document.body.dataset.state === 'playing') {
        this.elHelpStatusText.textContent = `${helperMeta.name} ready on your turn`;
      } else if (helperMeta && document.body.dataset.state === 'playing') {
        this.elHelpStatusText.textContent = 'Click Ask Help for a move recommendation.';
      } else if (helperMeta) {
        this.elHelpStatusText.textContent = `${helperMeta.name} active · click Ask Help on your turn`;
      } else {
        this.elHelpStatusText.textContent = 'Select a bot for green move hints';
      }
    }
  }

  _playMoveSound(result) {
    if (result.status.over) {
      this.sound.play('gameover');
    } else if (result.status.inCheck) {
      this.sound.play('check');
    } else if (result.move.promo) {
      this.sound.play('promote');
    } else if (result.move.isCastle) {
      this.sound.play('castle');
    } else if (result.capturedPiece !== EMPTY || result.move.isEp) {
      this.sound.play('capture');
    } else {
      this.sound.play('move');
    }
  }

  _handleGameOver(status) {
    let title = 'Game Over';
    if (status.type === 'checkmate') {
      const playerWon = status.winner === this.playerColor;
      title = playerWon ? 'Victory!' : 'Defeat';
    } else {
      title = 'Draw';
    }
    if (this.coachId === 'boss' && status.type === 'checkmate' && status.winner === this.playerColor) {
      unlockBossHelper();
    }
    this._showGameOver(title, status.reason);
  }

  _showGameOver(title, reason) {
    this._stopClock();
    this._clearSelection();
    document.body.dataset.state = 'gameover';
    this.elGameOverTitle.textContent = title;
    this.elGameOverReason.textContent = reason;
    const moveCount = this.engine.history.filter((h) => !h.isLaserOnly && !h.isAbilityOnly).length;
    this.elGameOverMoves.textContent = String(Math.ceil(moveCount / 2));
    this.elGameOverCoach.textContent = COACHES[this.coachId].name;
    this._syncHelpUI();
    this.elGameOverModal.hidden = false;
    this._renderStatusText();
    this._renderTurnIndicators();
  }

  /* ---- Rendering (Zero-Lag Differential Square Updates) ---- */

  _updateCoachUI() {
    const coach = COACHES[this.coachId];
    this.elCoachTitle.textContent = coach.name;
    this.elCoachTagline.textContent = coach.tagline;
    this.elOpponentName.textContent = coach.name;
    this.elOpponentSub.textContent = coach.stripSub;

    if (!coach.avatar) {
      this.elCoachAvatarFrame.hidden = true;
      this.elOpponentAvatarFrame.hidden = true;
    } else {
      this.elCoachAvatarFrame.hidden = false;
      this.elCoachAvatarFrame.classList.remove('is-fallback');
      this.elCoachAvatarImg.src = coach.avatar;
      this.elCoachAvatarImg.alt = `${coach.name} coach portrait`;
      this.elCoachAvatarFallback.innerHTML = COACH_FALLBACK_SVGS[this.coachId];

      this.elOpponentAvatarFrame.hidden = false;
      this.elOpponentAvatarFrame.classList.remove('is-fallback');
      this.elOpponentAvatarImg.src = coach.avatar;
      this.elOpponentAvatarImg.alt = `${coach.name} avatar`;
      this.elOpponentAvatarFallback.innerHTML = COACH_FALLBACK_SVGS[this.coachId];
    }
  }

  _updatePlayerHeaders() {
    const isWhite = this.playerColor === WHITE;
    this.elPlayerColorBadge.innerHTML = PIECE_SVGS[isWhite ? WK : BK];
    this.elPlayerSub.textContent = isWhite ? 'Playing White' : 'Playing Black';
  }

  _renderAll() {
    this._renderBoard();
    this._renderBoardHints();
    this._renderCapturedAndMaterial();
    this._renderMoveHistory();
    this._renderStatusText();
    this._renderTurnIndicators();
  }

  _renderBoardHints() {
    const flipped = this.isFlipped();
    const rec =
      document.body.dataset.state === 'playing' && this.engine.turn === this.playerColor
        ? this.recommendedMove
        : null;
    const laserSet = this.isLaserTargeting
      ? new Set(getPlayerLaserTargets(this.engine, this.playerColor))
      : null;

    for (let sq = 0; sq < 64; sq++) {
      const el = this.squareEls[sq];
      el.classList.toggle('is-hint-from', Boolean(rec && rec.from === sq));
      el.classList.toggle('is-hint-to', Boolean(rec && rec.to === sq));
      el.classList.toggle('is-laser-target', Boolean(laserSet && laserSet.has(sq)));
    }

    if (!this.elHintGroup) return;
    if (!rec) {
      this.elHintGroup.innerHTML = '';
      return;
    }

    const pt = (sq) => {
      const r = sq >> 3;
      const c = sq & 7;
      const vr = flipped ? 7 - r : r;
      const vc = flipped ? 7 - c : c;
      return { x: vc * 100 + 50, y: vr * 100 + 50 };
    };

    const p1 = pt(rec.from);
    const p2 = pt(rec.to);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const px = -uy;
    const py = ux;

    const startX = p1.x + ux * 16;
    const startY = p1.y + uy * 16;
    const tipX = p2.x - ux * 10;
    const tipY = p2.y - uy * 10;
    const headBaseX = tipX - ux * 32;
    const headBaseY = tipY - uy * 32;
    const wing = 21;

    this.elHintGroup.innerHTML =
      `<line class="hint-arrow-line" x1="${startX.toFixed(1)}" y1="${startY.toFixed(1)}" x2="${headBaseX.toFixed(1)}" y2="${headBaseY.toFixed(1)}"/>` +
      `<polygon class="hint-arrow-head" points="${tipX.toFixed(1)},${tipY.toFixed(1)} ${(headBaseX + px * wing).toFixed(1)},${(headBaseY + py * wing).toFixed(1)} ${(headBaseX - px * wing).toFixed(1)},${(headBaseY - py * wing).toFixed(1)}"/>`;
  }

  _renderBoard() {
    const flipped = this.isFlipped();
    const status = this.engine.getGameStatus();
    const checkedKingSq = status.inCheck ? this.engine.findKing(this.engine.turn) : -1;
    const isBossMode = this.coachId === 'boss';
    const botColor = -this.playerColor;

    for (let sq = 0; sq < 64; sq++) {
      const r = sq >> 3;
      const c = sq & 7;
      const el = this.squareEls[sq];

      // Flip via CSS order — zero DOM node destruction or recreation
      el.style.order = String(flipped ? 63 - sq : sq);

      // Show rank label on leftmost visual column; file label on bottommost visual row
      const showRank = flipped ? c === 7 : c === 0;
      const showFile = flipped ? r === 0 : r === 7;
      this.coordRankEls[sq].hidden = !showRank;
      this.coordFileEls[sq].hidden = !showFile;

      // Last move & check highlights
      const isLast =
        this.lastMove && (this.lastMove.from === sq || this.lastMove.to === sq);
      el.classList.toggle('is-last-move', Boolean(isLast));
      el.classList.toggle('is-in-check', sq === checkedKingSq);

      // Piece SVG differential update
      const piece = this.engine.board[sq];
      if (this.squarePieceCache[sq] !== piece) {
        this.squarePieceCache[sq] = piece;
        this.pieceWrapEls[sq].innerHTML = piece === EMPTY ? '' : PIECE_SVGS[piece];
      }
      const isSandyPiece = isBossMode && piece !== EMPTY && (piece > 0 ? WHITE : BLACK) === botColor;
      el.classList.toggle('is-sandy-piece', isSandyPiece);

      // Accessible square label
      const pieceDesc =
        piece === EMPTY
          ? 'empty'
          : `${piece > 0 ? 'white' : 'black'} ${PIECE_NAMES[Math.abs(piece)].toLowerCase()}`;
      el.setAttribute('aria-label', `${sqToAlg(sq)}, ${pieceDesc}`);

      // Move Rating Badge
      const badge = this.badgeEls[sq];
      if (this.lastRating && this.lastRating.sq === sq) {
        const meta = this.lastRating.meta;
        badge.className = `rating-badge ${meta.colorClass}`;
        badge.textContent = meta.symbol;
        badge.title = meta.label;
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    }
  }

  _renderCapturedAndMaterial() {
    const startCounts = {
      [WP]: 8, [WN]: 2, [WB]: 2, [WR]: 2, [WQ]: 1,
      [BP]: 8, [BN]: 2, [BB]: 2, [BR]: 2, [BQ]: 1,
    };
    const currentCounts = {};
    let whiteMat = 0;
    let blackMat = 0;

    for (let sq = 0; sq < 64; sq++) {
      const p = this.engine.board[sq];
      if (p === EMPTY) continue;
      currentCounts[p] = (currentCounts[p] || 0) + 1;
      const abs = Math.abs(p);
      if (abs !== 6) {
        if (p > 0) whiteMat += PIECE_VALUES[abs] / 100;
        else blackMat += PIECE_VALUES[abs] / 100;
      }
    }

    const renderCapturedFor = (capturedSide, container) => {
      let html = '';
      for (const absType of [5, 4, 3, 2, 1]) {
        const code = capturedSide * absType;
        const missing = Math.max(0, (startCounts[code] || 0) - (currentCounts[code] || 0));
        for (let i = 0; i < missing; i++) {
          html += `<span class="captured-mini">${PIECE_SVGS[code]}</span>`;
        }
      }
      container.innerHTML = html;
    };

    // Player captures opponent pieces; Opponent captures player pieces
    renderCapturedFor(-this.playerColor, this.elPlayerCaptured);
    renderCapturedFor(this.playerColor, this.elOpponentCaptured);

    const playerLead =
      this.playerColor === WHITE
        ? Math.round(whiteMat - blackMat)
        : Math.round(blackMat - whiteMat);

    this.elPlayerMaterial.textContent = playerLead > 0 ? `+${playerLead}` : '';
    this.elOpponentMaterial.textContent = playerLead < 0 ? `+${-playerLead}` : '';
  }

  _renderMoveHistory() {
    const entries = this.engine.history;
    const hasPlayerMove = entries.some((h) => !h.isLaserOnly && h.turn === this.playerColor);
    this.elBtnUndo.disabled = !hasPlayerMove;

    if (entries.length === 0) {
      this.elMoveList.innerHTML = '<p class="move-empty">Make a move to begin.</p>';
      return;
    }

    let html = '';
    let i = 0;
    let moveNum = 1;

    const formatLaserRow = (laserEvent) => {
      const isPlayer = laserEvent.actor === 'player';
      const label =
        laserEvent.reflected
          ? '💥 Queen reflected the rocket — shooter died'
          : laserEvent.effect === 'handcannon'
            ? '💥 Handcannon destroyed'
            : laserEvent.effect === 'knife'
              ? '🔪 Knife stab removed'
              : isPlayer
                ? '⚡ Your Laser vaporized'
                : '⚡ Laser vaporized';
      const cls = isPlayer ? 'move-laser-row is-player-laser' : 'move-laser-row';
      return `<div class="${cls}">${label} ${PIECE_NAMES[Math.abs(laserEvent.piece)]} on ${sqToAlg(laserEvent.sq)}</div>`;
    };
    const formatLaserEvents = (entry) =>
      [entry.laserEvent, ...(entry.laserEvents || [])].filter(Boolean).map(formatLaserRow).join('');

    while (i < entries.length) {
      const e1 = entries[i];
      if (e1.isLaserOnly) {
        html += formatLaserRow(e1.laserEvent);
        i++;
        continue;
      }
      if (e1.isAbilityOnly) {
        html += formatLaserEvents(e1);
        i++;
        continue;
      }

      if (e1.turn === WHITE) {
        const e2 =
          i + 1 < entries.length &&
          !entries[i + 1].isLaserOnly &&
          !entries[i + 1].isAbilityOnly &&
          entries[i + 1].turn === BLACK
          ? entries[i + 1]
          : null;

        html += `<div class="move-row">`;
        html += `<span class="move-num">${moveNum}.</span>`;
        html += this._formatMoveCell(e1);
        html += e2 ? this._formatMoveCell(e2) : `<span class="move-cell"></span>`;
        html += `</div>`;

        html += formatLaserEvents(e1);
        if (e2) html += formatLaserEvents(e2);

        i += e2 ? 2 : 1;
        moveNum++;
      } else {
        html += `<div class="move-row"><span class="move-num">${moveNum}...</span><span class="move-cell"></span>${this._formatMoveCell(e1)}</div>`;
        html += formatLaserEvents(e1);
        i++;
        moveNum++;
      }
    }

    this.elMoveList.innerHTML = html;
    this.elMoveList.scrollTop = this.elMoveList.scrollHeight;
  }

  _formatMoveCell(entry) {
    const ratingTag = entry.rating
      ? `<span class="move-rating-tag" title="${entry.rating.label}">${entry.rating.symbol}</span>`
      : '';
    const sandyTag = entry.isSandevistan
      ? `<span class="move-sandy-tag" title="Sandevistan">⚡</span>`
      : '';
    const weaponTag = entry.bossWeapon
      ? `<span class="move-weapon-tag" title="${entry.bossWeapon === 'knife' ? 'Captured with a knife' : `Shot down with ${entry.bossWeapon.toUpperCase()}`}">${entry.bossWeapon.toUpperCase()}</span>`
      : '';
    return `<span class="move-cell"><span>${entry.san}</span>${ratingTag}${sandyTag}${weaponTag}</span>`;
  }

  _renderStatusText() {
    const status = this.engine.getGameStatus();
    if (document.body.dataset.state === 'gameover') {
      this.elGameStatusText.textContent = this.elGameOverReason.textContent;
      return;
    }
    const sideStr = this.engine.turn === WHITE ? 'White' : 'Black';
    if (status.inCheck) {
      this.elGameStatusText.textContent = `${sideStr} in check`;
    } else {
      this.elGameStatusText.textContent = `${sideStr} to move`;
    }
  }

  _renderTurnIndicators() {
    const isOver = document.body.dataset.state === 'gameover';
    const isPlayerTurn = !isOver && this.engine.turn === this.playerColor;
    const isBotTurn = !isOver && this.engine.turn !== this.playerColor;

    this.elPlayerTurn.textContent = isPlayerTurn ? 'Your turn' : '';
    this.elPlayerTurn.classList.toggle('active', isPlayerTurn);

    this.elOpponentTurn.textContent = isBotTurn ? 'Thinking...' : '';
    this.elOpponentTurn.classList.toggle('active', isBotTurn);

    this.elBtnOfferDraw.disabled = isOver;
    this._syncHelpUI();
    this._renderClocks();
  }

  _renderClocks() {
    if (!this.clockState.enabled) {
      this.elPlayerClock.hidden = true;
      this.elOpponentClock.hidden = true;
      return;
    }
    this.elPlayerClock.hidden = false;
    this.elOpponentClock.hidden = false;

    const isOver = document.body.dataset.state === 'gameover';
    const isPlayerTurn = !isOver && this.engine.turn === this.playerColor;
    const isBotTurn = !isOver && this.engine.turn !== this.playerColor;

    const playerMs = this.playerColor === WHITE ? this.clockState.whiteMs : this.clockState.blackMs;
    const botMs = this.playerColor === WHITE ? this.clockState.blackMs : this.clockState.whiteMs;

    this.elPlayerClock.textContent = formatClockTime(playerMs);
    this.elPlayerClock.classList.toggle('active', isPlayerTurn);
    this.elPlayerClock.classList.toggle('low-time', playerMs <= 20000);

    this.elOpponentClock.textContent = formatClockTime(botMs);
    this.elOpponentClock.classList.toggle('active', isBotTurn);
    this.elOpponentClock.classList.toggle('low-time', botMs <= 20000);
  }
}

/* ==========================================================================
   8. Bootstrap & Node Test Bridge
   ========================================================================== */

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const bootChess = () => {
    if (!window.__chessUI) {
      window.__chessUI = new ChessUI();
    }
  };
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootChess);
  } else {
    bootChess();
  }
}

if (typeof globalThis !== 'undefined') {
  globalThis.__CHESS_EXPORTS__ = {
    EMPTY,
    WP, WN, WB, WR, WQ, WK,
    BP, BN, BB, BR, BQ, BK,
    WHITE, BLACK,
    sqToAlg,
    algToSq,
    ChessEngine,
    ChessAI,
    classifyPlayerMove,
    evaluateDrawOffer,
    getEvilLevyLaserTargets,
    getPlayerLaserTargets,
    getHelperRecommendedMove,
    HELPER_BOT_IDS,
    chooseBossGunWeapon,
    shouldFireBossHandcannon,
    getBossHandcannonShot,
    isBossHelperUnlocked,
    unlockBossHelper,
    getCaptureVictimSquare,
    SANDEVISTAN_COLORS,
    pickSandevistanColor,
    shouldActivateSandevistan,
    parseTimeControl,
    createClockState,
    formatClockTime,
    stepClock,
    addClockIncrement,
    COACHES,
    RATING_META,
  };
}
