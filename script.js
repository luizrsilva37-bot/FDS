/**
 * ============================================================================
 * OPERATION: LAST STAND — Jogo 2D Top-Down Shooter
 * Desenvolvido exclusivamente em HTML5 Canvas, CSS3 e JavaScript Puro (Vanilla JS)
 * ============================================================================
 */

(function () {
  'use strict';

  // ==========================================================================
  // CONSTANTES E CONFIGURAÇÕES GLOBAIS
  // ==========================================================================
  const WORLD_W = 2400;
  const WORLD_H = 1800;
  const WALL_THICKNESS = 36;

  const STORAGE_KEYS = {
    HIGHSCORE: 'ols_highscore_v1',
    SETTINGS: 'ols_settings_v1',
    LOADOUT: 'ols_loadout_v1'
  };

  // Definição dos 4 operadores (personagens jogáveis)
  const OPERATOR_DEFS = [
    {
      id: 0,
      name: 'Vanguarda',
      codename: 'SGT. SILVA',
      maxHp: 100,
      speed: 265,
      damageReduction: 0,
      reloadMult: 0.9,
      spreadMult: 1.0,
      fireRateMult: 1.0,
      explosiveMult: 1.0,
      perkLabel: '100 HP • Recarga +10%',
      desc: 'Soldado tático equilibrado com recarga rápida.',
      bodyColor: '#3f5a36',
      helmetColor: '#587c49',
      visorColor: '#38bdf8',
      style: 'standard'
    },
    {
      id: 1,
      name: 'Fantasma',
      codename: 'OP. KESTREL',
      maxHp: 85,
      speed: 315,
      damageReduction: 0,
      reloadMult: 1.0,
      spreadMult: 0.65,
      fireRateMult: 0.95,
      explosiveMult: 1.0,
      perkLabel: 'Veloz • Precisão +35%',
      desc: 'Mobilidade superior e disparos altamente precisos.',
      bodyColor: '#1f2937',
      helmetColor: '#334155',
      visorColor: '#22c55e',
      style: 'hood'
    },
    {
      id: 2,
      name: 'Titã',
      codename: 'CABO ROCHA',
      maxHp: 145,
      speed: 230,
      damageReduction: 0.22,
      reloadMult: 1.05,
      spreadMult: 1.0,
      fireRateMult: 1.0,
      explosiveMult: 1.0,
      perkLabel: '145 HP • -22% Dano',
      desc: 'Blindagem pesada que absorve impactos inimigos.',
      bodyColor: '#4b5563',
      helmetColor: '#6b7280',
      visorColor: '#fbbf24',
      style: 'heavy'
    },
    {
      id: 3,
      name: 'Blaze',
      codename: 'ESP. BLAZE',
      maxHp: 105,
      speed: 265,
      damageReduction: 0,
      reloadMult: 1.0,
      spreadMult: 1.0,
      fireRateMult: 0.9,
      explosiveMult: 1.25,
      perkLabel: 'Cadência +10% • Explosivos +25%',
      desc: 'Especialista em armas pesadas e poder de fogo.',
      bodyColor: '#7c2d12',
      helmetColor: '#9a3412',
      visorColor: '#fb923c',
      style: 'pyro'
    }
  ];

  // Definição das 6 armas do arsenal
  const WEAPON_DEFS = [
    {
      id: 0,
      key: '1',
      name: 'Pistola',
      fullName: 'PISTOLA TÁTICA 9MM',
      shortDesc: 'Precisa • Reserva ∞',
      damage: 28,
      fireRate: 0.25,
      magSize: 12,
      startReserve: Infinity,
      maxReserve: Infinity,
      reloadTime: 1.05,
      bulletSpeed: 980,
      spread: 0.03,
      pellets: 1,
      pierce: 1,
      recoil: 4,
      auto: false,
      color: '#fbbf24',
      unlockWave: 1
    },
    {
      id: 1,
      key: '2',
      name: 'SMG',
      fullName: 'SMG VECTOR .45',
      shortDesc: 'Cadência extrema',
      damage: 14,
      fireRate: 0.068,
      magSize: 36,
      startReserve: 216,
      maxReserve: 288,
      reloadTime: 1.25,
      bulletSpeed: 1120,
      spread: 0.085,
      pellets: 1,
      pierce: 1,
      recoil: 3.8,
      auto: true,
      color: '#fde047',
      unlockWave: 2
    },
    {
      id: 2,
      key: '3',
      name: 'Rifle',
      fullName: 'RIFLE DE ASSALTO M4',
      shortDesc: 'Versátil • Automático',
      damage: 21,
      fireRate: 0.105,
      magSize: 30,
      startReserve: 180,
      maxReserve: 240,
      reloadTime: 1.45,
      bulletSpeed: 1200,
      spread: 0.05,
      pellets: 1,
      pierce: 1,
      recoil: 5.5,
      auto: true,
      color: '#f97316',
      unlockWave: 2
    },
    {
      id: 3,
      key: '4',
      name: 'Escopeta',
      fullName: 'ESCOPETA TÁTICA 12G',
      shortDesc: '7 projéteis de perto',
      damage: 19,
      fireRate: 0.72,
      magSize: 6,
      startReserve: 42,
      maxReserve: 60,
      reloadTime: 1.65,
      bulletSpeed: 920,
      spread: 0.24,
      pellets: 7,
      pierce: 1,
      recoil: 11,
      auto: false,
      maxRange: 440,
      color: '#fb923c',
      unlockWave: 3
    },
    {
      id: 4,
      key: '5',
      name: 'Sniper',
      fullName: 'SNIPER BARRETT .50',
      shortDesc: 'Perfurante • Alto dano',
      damage: 115,
      fireRate: 0.95,
      magSize: 5,
      startReserve: 25,
      maxReserve: 40,
      reloadTime: 1.85,
      bulletSpeed: 1650,
      spread: 0.004,
      pellets: 1,
      pierce: 3,
      recoil: 12,
      auto: false,
      maxRange: 1700,
      color: '#38bdf8',
      unlockWave: 4
    },
    {
      id: 5,
      key: '6',
      name: 'Granadas',
      fullName: 'LANÇA-GRANADAS M79',
      shortDesc: 'Explosão em área',
      damage: 95,
      fireRate: 1.05,
      magSize: 4,
      startReserve: 16,
      maxReserve: 24,
      reloadTime: 1.95,
      bulletSpeed: 620,
      spread: 0.02,
      pellets: 1,
      pierce: 1,
      recoil: 13,
      auto: false,
      maxRange: 560,
      isExplosive: true,
      splashRadius: 120,
      color: '#ef4444',
      unlockWave: 5
    }
  ];

  // Definição dos 3 tipos de inimigos
  const ENEMY_TYPES = {
    soldier: {
      label: 'Soldado',
      radius: 17,
      hp: 45,
      speed: 128,
      damage: 10,
      attackCooldown: 0.85,
      score: 100,
      color: '#5a7343',
      accent: '#84cc16'
    },
    runner: {
      label: 'Corredor',
      radius: 14,
      hp: 30,
      speed: 215,
      damage: 12,
      attackCooldown: 0.62,
      score: 150,
      color: '#7c2d12',
      accent: '#f97316'
    },
    tank: {
      label: 'Tanque',
      radius: 27,
      hp: 230,
      speed: 74,
      damage: 24,
      attackCooldown: 1.15,
      score: 350,
      color: '#3f3f46',
      accent: '#ef4444'
    }
  };

  // ==========================================================================
  // UTILITÁRIOS DE ARMAZENAMENTO E MATEMÁTICA
  // ==========================================================================
  function safeGetStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignora falhas de armazenamento privado/bloqueado
    }
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function randRange(min, max) {
    return min + Math.random() * (max - min);
  }

  function distSq(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return dx * dx + dy * dy;
  }

  // ==========================================================================
  // MOTOR DE ÁUDIO PROCEDURAL (WEB AUDIO API — ZERO ARQUIVOS EXTERNOS)
  // ==========================================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.sfxGain = null;
      this.musicGain = null;
      this.noiseBuffer = null;
      this.musicTimer = null;
      this.musicStep = 0;

      this.settings = {
        soundEnabled: true,
        musicEnabled: true,
        sfxVolume: 0.8,
        musicVolume: 0.55,
        sensitivity: 1.0,
        touchControls: 'auto'
      };
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain.connect(this.ctx.destination);
      this.musicGain.connect(this.ctx.destination);

      // Gera buffer de ruído branco reutilizável para tiros e explosões
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 1.2;
      this.noiseBuffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      this.applyVolumes();
      if (this.settings.musicEnabled && this.settings.soundEnabled) {
        this.startMusic();
      }
    }

    applyVolumes() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const master = this.settings.soundEnabled ? 1 : 0;
      const sfxVol = master * this.settings.sfxVolume;
      const musVol = master * (this.settings.musicEnabled ? this.settings.musicVolume : 0);

      this.sfxGain.gain.setTargetAtTime(sfxVol, now, 0.02);
      this.musicGain.gain.setTargetAtTime(musVol, now, 0.05);
    }

    playShoot(weaponId) {
      if (!this.ctx || !this.settings.soundEnabled || this.settings.sfxVolume <= 0) return;
      const now = this.ctx.currentTime;

      // Ruído filtrado do disparo conforme a arma
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const isHeavy = weaponId === 3 || weaponId === 4 || weaponId === 5;
      const filter = this.ctx.createBiquadFilter();
      filter.type = isHeavy ? 'lowpass' : 'bandpass';
      const freqMap = [1500, 2200, 1850, 820, 1100, 480];
      filter.frequency.setValueAtTime(freqMap[weaponId] || 1500, now);

      const nGain = this.ctx.createGain();
      const durMap = [0.11, 0.06, 0.08, 0.22, 0.28, 0.26];
      const peakMap = [0.28, 0.2, 0.24, 0.46, 0.44, 0.42];
      const dur = durMap[weaponId] || 0.1;
      const peak = peakMap[weaponId] || 0.26;

      nGain.gain.setValueAtTime(peak, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.sfxGain);
      noise.start(now);
      noise.stop(now + dur);

      // Impacto grave (punch)
      const osc = this.ctx.createOscillator();
      const oGain = this.ctx.createGain();
      osc.type = isHeavy ? 'triangle' : 'sawtooth';
      const startFreqMap = [240, 290, 210, 150, 320, 120];
      osc.frequency.setValueAtTime(startFreqMap[weaponId] || 220, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + dur * 0.85);

      oGain.gain.setValueAtTime(isHeavy ? 0.4 : 0.2, now);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.9);

      osc.connect(oGain);
      oGain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + dur);
    }

    playReload() {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      [0, 0.18].forEach((offset, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(idx === 0 ? 520 : 780, now + offset);
        osc.frequency.exponentialRampToValueAtTime(220, now + offset + 0.05);
        gain.gain.setValueAtTime(0.12, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.06);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.07);
      });
    }

    playEmptyClick() {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(900, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.03);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.04);
    }

    playHit() {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.055);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    playExplosion(isBig = false) {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      const dur = isBig ? 0.55 : 0.32;

      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(isBig ? 520 : 700, now);
      filter.frequency.exponentialRampToValueAtTime(90, now + dur);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(isBig ? 0.55 : 0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      noise.start(now);
      noise.stop(now + dur);

      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(isBig ? 110 : 130, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + dur);
      subGain.gain.setValueAtTime(isBig ? 0.45 : 0.25, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      sub.connect(subGain);
      subGain.connect(this.sfxGain);
      sub.start(now);
      sub.stop(now + dur);
    }

    playPlayerDamage() {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.16);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    playWaveStart() {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      [110, 165, 220].forEach((freq) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(620, now);

        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.68);
      });
    }

    playUnlock() {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const t = now + i * 0.07;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.16, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    }

    playPickup() {
      if (!this.ctx || !this.settings.soundEnabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.12);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.15);
    }

    startMusic() {
      if (this.musicTimer || !this.ctx) return;
      // Padrão rítmico tático em Ré menor (D minor)
      const bassPattern = [73.42, 73.42, 87.31, 73.42, 65.41, 73.42, 98.0, 82.41];
      const padNotes = [146.83, 174.61, 220.0, 164.81];

      this.musicTimer = window.setInterval(() => {
        if (!this.ctx || this.ctx.state !== 'running') return;
        if (!this.settings.soundEnabled || !this.settings.musicEnabled) return;

        const now = this.ctx.currentTime;
        const step = this.musicStep % 16;

        // Pulso de baixo militar
        if (step % 2 === 0) {
          const note = bassPattern[(step / 2) % bassPattern.length];
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(note, now);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(260, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.musicGain);
          osc.start(now);
          osc.stop(now + 0.36);
        }

        // Batida percussiva sutil (bumbo e caixa tática)
        if (step % 4 === 0) {
          const kick = this.ctx.createOscillator();
          const kGain = this.ctx.createGain();
          kick.type = 'sine';
          kick.frequency.setValueAtTime(92, now);
          kick.frequency.exponentialRampToValueAtTime(34, now + 0.14);
          kGain.gain.setValueAtTime(0.22, now);
          kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
          kick.connect(kGain);
          kGain.connect(this.musicGain);
          kick.start(now);
          kick.stop(now + 0.16);
        } else if (step % 4 === 2 && this.noiseBuffer) {
          const hat = this.ctx.createBufferSource();
          hat.buffer = this.noiseBuffer;
          const hp = this.ctx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.setValueAtTime(3400, now);
          const hGain = this.ctx.createGain();
          hGain.gain.setValueAtTime(0.055, now);
          hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          hat.connect(hp);
          hp.connect(hGain);
          hGain.connect(this.musicGain);
          hat.start(now);
          hat.stop(now + 0.07);
        }

        // Pad atmosférico a cada compasso
        if (step === 0 || step === 8) {
          const padFreq = padNotes[Math.floor(this.musicStep / 8) % padNotes.length];
          const pad = this.ctx.createOscillator();
          const pFilter = this.ctx.createBiquadFilter();
          const pGain = this.ctx.createGain();
          pad.type = 'triangle';
          pad.frequency.setValueAtTime(padFreq, now);
          pFilter.type = 'lowpass';
          pFilter.frequency.setValueAtTime(520, now);
          pGain.gain.setValueAtTime(0.001, now);
          pGain.gain.linearRampToValueAtTime(0.08, now + 0.4);
          pGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
          pad.connect(pFilter);
          pFilter.connect(pGain);
          pGain.connect(this.musicGain);
          pad.start(now);
          pad.stop(now + 1.5);
        }

        this.musicStep++;
      }, 210);
    }

    stopMusic() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  // ==========================================================================
  // REFERÊNCIAS DE INTERFACE (DOM)
  // ==========================================================================
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const minimapCanvas = document.getElementById('minimapCanvas');
  const mmCtx = minimapCanvas.getContext('2d');

  const dom = {
    damageVignette: document.getElementById('damageVignette'),
    hud: document.getElementById('hud'),
    hudOperatorName: document.getElementById('hudOperatorName'),
    hpValue: document.getElementById('hpValue'),
    hpBarFill: document.getElementById('hpBarFill'),
    hpBarLag: document.getElementById('hpBarLag'),
    hudScore: document.getElementById('hudScore'),
    hudKills: document.getElementById('hudKills'),
    hudWave: document.getElementById('hudWave'),
    hudEnemies: document.getElementById('hudEnemies'),
    hudWeaponName: document.getElementById('hudWeaponName'),
    hudAmmoCurrent: document.getElementById('hudAmmoCurrent'),
    hudAmmoReserve: document.getElementById('hudAmmoReserve'),
    hudReloadBadge: document.getElementById('hudReloadBadge'),
    hudReloadFill: document.getElementById('hudReloadFill'),
    waveBanner: document.getElementById('waveBanner'),
    waveBannerTitle: document.getElementById('waveBannerTitle'),
    waveBannerSub: document.getElementById('waveBannerSub'),
    unlockBanner: document.getElementById('unlockBanner'),
    unlockBannerText: document.getElementById('unlockBannerText'),
    btnHudMute: document.getElementById('btnHudMute'),
    iconHudSoundOn: document.getElementById('iconHudSoundOn'),
    iconHudSoundOff: document.getElementById('iconHudSoundOff'),
    btnPause: document.getElementById('btnPause'),
    weaponSlots: WEAPON_DEFS.map((w) => document.getElementById(`slotWeapon${w.id}`)),
    slotStatuses: WEAPON_DEFS.map((w) => document.getElementById(`slotStatus${w.id}`)),
    operatorList: document.getElementById('operatorList'),
    weaponSelectList: document.getElementById('weaponSelectList'),

    // Mobile
    mobileControls: document.getElementById('mobileControls'),
    moveJoystickArea: document.getElementById('moveJoystickArea'),
    moveJoystickStick: document.getElementById('moveJoystickStick'),
    aimJoystickArea: document.getElementById('aimJoystickArea'),
    aimJoystickStick: document.getElementById('aimJoystickStick'),
    btnMobileReload: document.getElementById('btnMobileReload'),

    // Menus e Modais
    startScreen: document.getElementById('startScreen'),
    menuHighScore: document.getElementById('menuHighScore'),
    btnPlay: document.getElementById('btnPlay'),
    btnHowToPlay: document.getElementById('btnHowToPlay'),
    btnSettings: document.getElementById('btnSettings'),
    btnMusicToggle: document.getElementById('btnMusicToggle'),
    musicToggleDot: document.getElementById('musicToggleDot'),
    musicToggleText: document.getElementById('musicToggleText'),

    howToPlayModal: document.getElementById('howToPlayModal'),
    btnCloseHowTo: document.getElementById('btnCloseHowTo'),
    btnHowToOk: document.getElementById('btnHowToOk'),

    settingsModal: document.getElementById('settingsModal'),
    btnCloseSettings: document.getElementById('btnCloseSettings'),
    btnSaveSettings: document.getElementById('btnSaveSettings'),
    optSoundEnabled: document.getElementById('optSoundEnabled'),
    optSfxVolume: document.getElementById('optSfxVolume'),
    optSfxVal: document.getElementById('optSfxVal'),
    optMusicVolume: document.getElementById('optMusicVolume'),
    optMusicVal: document.getElementById('optMusicVal'),
    optSensitivity: document.getElementById('optSensitivity'),
    optSensVal: document.getElementById('optSensVal'),
    optTouchControls: document.getElementById('optTouchControls'),

    pauseModal: document.getElementById('pauseModal'),
    btnResume: document.getElementById('btnResume'),
    btnRestartFromPause: document.getElementById('btnRestartFromPause'),
    btnPauseSound: document.getElementById('btnPauseSound'),
    btnBackToMenu: document.getElementById('btnBackToMenu'),

    gameOverModal: document.getElementById('gameOverModal'),
    newRecordBadge: document.getElementById('newRecordBadge'),
    goScore: document.getElementById('goScore'),
    goKills: document.getElementById('goKills'),
    goWave: document.getElementById('goWave'),
    goHighScore: document.getElementById('goHighScore'),
    btnPlayAgain: document.getElementById('btnPlayAgain'),
    btnGoToMenu: document.getElementById('btnGoToMenu')
  };

  // ==========================================================================
  // ESTADO PRINCIPAL DO JOGO
  // ==========================================================================
  const sound = new SoundEngine();

  let highScore = Number(safeGetStorage(STORAGE_KEYS.HIGHSCORE, 0)) || 0;
  let selectedLoadout = { operatorId: 0, startWeaponId: 0 };
  let isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  let gameMode = 'menu'; // 'menu' | 'playing' | 'paused' | 'gameover'
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Cache offscreen do terreno militar
  let groundCanvas = null;

  // Mundo: obstáculos e decorações
  let obstacles = [];
  let decorations = [];

  // Câmera e tremor
  const camera = { x: WORLD_W / 2, y: WORLD_H / 2, shake: 0 };

  // Input do jogador
  const keys = Object.create(null);
  const mouse = {
    screenX: viewW / 2,
    screenY: viewH / 2,
    down: false,
    justPressed: false
  };

  const joysticks = {
    move: { active: false, touchId: null, dx: 0, dy: 0, originX: 0, originY: 0 },
    aim: { active: false, touchId: null, dx: 0, dy: 0, originX: 0, originY: 0, firing: false }
  };

  // Entidades da partida
  let player = null;
  let bullets = [];
  let enemies = [];
  let particles = [];
  let decals = [];
  let floatingTexts = [];
  let pickups = [];
  let menuEmbers = [];

  let stats = {
    score: 0,
    kills: 0,
    wave: 1,
    highestWave: 1
  };

  let waveState = {
    phase: 'combat', // 'combat' | 'prep'
    spawnQueue: [],
    spawnTimer: 0,
    spawnInterval: 1.0,
    prepTimer: 0
  };

  let unlockBannerTimer = 0;
  let damageVignetteTimer = 0;

  // ==========================================================================
  // CONSTRUÇÃO DO CENÁRIO MILITAR (MAPA, OBSTÁCULOS E TERRENO OFFSCREEN)
  // ==========================================================================
  function buildMap() {
    obstacles = [];
    decorations = [];

    // Construções destruídas (paredes de concreto em L e ruínas táticas)
    const ruins = [
      // Quadrante Noroeste
      { x: 420, y: 340, w: 190, h: 36, type: 'ruin' },
      { x: 420, y: 340, w: 36, h: 170, type: 'ruin' },
      { x: 760, y: 520, w: 140, h: 34, type: 'ruin' },
      // Quadrante Nordeste
      { x: 1790, y: 340, w: 190, h: 36, type: 'ruin' },
      { x: 1944, y: 340, w: 36, h: 170, type: 'ruin' },
      { x: 1500, y: 520, w: 140, h: 34, type: 'ruin' },
      // Quadrante Sudoeste
      { x: 420, y: 1424, w: 190, h: 36, type: 'ruin' },
      { x: 420, y: 1290, w: 36, h: 170, type: 'ruin' },
      { x: 760, y: 1246, w: 140, h: 34, type: 'ruin' },
      // Quadrante Sudeste
      { x: 1790, y: 1424, w: 190, h: 36, type: 'ruin' },
      { x: 1944, y: 1290, w: 36, h: 170, type: 'ruin' },
      { x: 1500, y: 1246, w: 140, h: 34, type: 'ruin' },
      // Ruínas laterais centrais
      { x: 260, y: 810, w: 42, h: 180, type: 'ruin' },
      { x: 2098, y: 810, w: 42, h: 180, type: 'ruin' }
    ];

    ruins.forEach((r) => obstacles.push({ shape: 'rect', ...r }));

    // Sacos de areia ao redor do perímetro central (deixam rotas de fuga amplas)
    const sandbags = [
      { x: 960, y: 690, w: 130, h: 28, type: 'sandbag' },
      { x: 1310, y: 690, w: 130, h: 28, type: 'sandbag' },
      { x: 960, y: 1082, w: 130, h: 28, type: 'sandbag' },
      { x: 1310, y: 1082, w: 130, h: 28, type: 'sandbag' },
      { x: 890, y: 840, w: 28, h: 120, type: 'sandbag' },
      { x: 1482, y: 840, w: 28, h: 120, type: 'sandbag' },
      { x: 1130, y: 310, w: 140, h: 28, type: 'sandbag' },
      { x: 1130, y: 1462, w: 140, h: 28, type: 'sandbag' }
    ];
    sandbags.forEach((s) => obstacles.push({ shape: 'rect', ...s }));

    // Caixas militares (suprimentos e barricadas)
    const crates = [
      { x: 650, y: 740, w: 58, h: 58, type: 'crate' },
      { x: 714, y: 752, w: 46, h: 46, type: 'crate' },
      { x: 1690, y: 740, w: 58, h: 58, type: 'crate' },
      { x: 1638, y: 752, w: 46, h: 46, type: 'crate' },
      { x: 650, y: 1002, w: 58, h: 58, type: 'crate' },
      { x: 1690, y: 1002, w: 58, h: 58, type: 'crate' },
      { x: 1170, y: 510, w: 64, h: 52, type: 'crate' },
      { x: 1170, y: 1238, w: 64, h: 52, type: 'crate' },
      { x: 540, y: 200, w: 60, h: 60, type: 'crate' },
      { x: 1800, y: 200, w: 60, h: 60, type: 'crate' },
      { x: 540, y: 1540, w: 60, h: 60, type: 'crate' },
      { x: 1800, y: 1540, w: 60, h: 60, type: 'crate' }
    ];
    crates.forEach((c) => obstacles.push({ shape: 'rect', ...c }));

    // Barris metálicos (obstáculos circulares)
    const barrels = [
      { x: 1010, y: 805, r: 22, variant: 'hazard' },
      { x: 1045, y: 838, r: 20, variant: 'olive' },
      { x: 1390, y: 805, r: 22, variant: 'olive' },
      { x: 1355, y: 975, r: 22, variant: 'hazard' },
      { x: 1015, y: 975, r: 20, variant: 'olive' },
      { x: 620, y: 420, r: 22, variant: 'hazard' },
      { x: 1740, y: 420, r: 22, variant: 'olive' },
      { x: 620, y: 1380, r: 22, variant: 'olive' },
      { x: 1740, y: 1380, r: 22, variant: 'hazard' },
      { x: 350, y: 900, r: 24, variant: 'hazard' },
      { x: 2050, y: 900, r: 24, variant: 'hazard' },
      { x: 1200, y: 210, r: 23, variant: 'olive' },
      { x: 1200, y: 1590, r: 23, variant: 'olive' }
    ];
    barrels.forEach((b) => obstacles.push({ shape: 'circle', type: 'barrel', ...b }));

    // Elementos decorativos (crateras, manchas de vegetação seca, marcas de combate)
    for (let i = 0; i < 42; i++) {
      decorations.push({
        kind: i % 3 === 0 ? 'crater' : i % 3 === 1 ? 'foliage' : 'rubble',
        x: randRange(100, WORLD_W - 100),
        y: randRange(100, WORLD_H - 100),
        r: randRange(18, 48),
        rot: randRange(0, Math.PI * 2)
      });
    }

    renderGroundCache();
  }

  function renderGroundCache() {
    groundCanvas = document.createElement('canvas');
    groundCanvas.width = WORLD_W;
    groundCanvas.height = WORLD_H;
    const g = groundCanvas.getContext('2d');

    // Solo militar base
    g.fillStyle = '#1b2219';
    g.fillRect(0, 0, WORLD_W, WORLD_H);

    // Manchas sutis de terra e lama
    for (let i = 0; i < 160; i++) {
      const x = (i * 197) % WORLD_W;
      const y = (i * 313) % WORLD_H;
      const r = 60 + (i % 5) * 35;
      g.fillStyle = i % 2 === 0 ? 'rgba(38, 46, 31, 0.35)' : 'rgba(15, 19, 14, 0.32)';
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }

    // Estradas táticas em cruz passando pela base central
    g.fillStyle = '#252b26';
    g.fillRect(0, WORLD_H / 2 - 110, WORLD_W, 220);
    g.fillRect(WORLD_W / 2 - 110, 0, 220, WORLD_H);

    // Bordas de desgaste nas estradas
    g.strokeStyle = 'rgba(15, 18, 15, 0.65)';
    g.lineWidth = 6;
    g.strokeRect(-4, WORLD_H / 2 - 110, WORLD_W + 8, 220);
    g.strokeRect(WORLD_W / 2 - 110, -4, 220, WORLD_H + 8);

    // Faixas tracejadas amarelas apagadas nas estradas
    g.strokeStyle = 'rgba(202, 165, 65, 0.22)';
    g.lineWidth = 4;
    g.setLineDash([28, 28]);
    g.beginPath();
    g.moveTo(0, WORLD_H / 2);
    g.lineTo(WORLD_W, WORLD_H / 2);
    g.moveTo(WORLD_W / 2, 0);
    g.lineTo(WORLD_W / 2, WORLD_H);
    g.stroke();
    g.setLineDash([]);

    // Heliponto / Zona Central de Última Resistência
    const cx = WORLD_W / 2;
    const cy = WORLD_H / 2;
    g.fillStyle = '#202621';
    g.beginPath();
    g.arc(cx, cy, 150, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = 'rgba(249, 115, 22, 0.28)';
    g.lineWidth = 6;
    g.setLineDash([22, 14]);
    g.beginPath();
    g.arc(cx, cy, 134, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);

    // Letra H tática no centro
    g.fillStyle = 'rgba(255, 255, 255, 0.08)';
    g.fillRect(cx - 46, cy - 52, 18, 104);
    g.fillRect(cx + 28, cy - 52, 18, 104);
    g.fillRect(cx - 46, cy - 10, 92, 20);

    // Grade tática sutil sobre o mapa
    g.strokeStyle = 'rgba(132, 204, 22, 0.04)';
    g.lineWidth = 1;
    for (let x = 0; x <= WORLD_W; x += 120) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, WORLD_H);
      g.stroke();
    }
    for (let y = 0; y <= WORLD_H; y += 120) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(WORLD_W, y);
      g.stroke();
    }

    // Decorações fixas do terreno
    decorations.forEach((d) => {
      g.save();
      g.translate(d.x, d.y);
      g.rotate(d.rot);
      if (d.kind === 'crater') {
        const grad = g.createRadialGradient(0, 0, d.r * 0.1, 0, 0, d.r);
        grad.addColorStop(0, 'rgba(8, 8, 8, 0.72)');
        grad.addColorStop(0.65, 'rgba(34, 30, 26, 0.45)');
        grad.addColorStop(1, 'rgba(34, 30, 26, 0)');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(0, 0, d.r, 0, Math.PI * 2);
        g.fill();
      } else if (d.kind === 'foliage') {
        g.fillStyle = 'rgba(54, 77, 36, 0.42)';
        for (let k = 0; k < 4; k++) {
          g.beginPath();
          g.arc(Math.cos(k * 1.5) * 10, Math.sin(k * 1.5) * 10, d.r * 0.48, 0, Math.PI * 2);
          g.fill();
        }
      } else {
        g.fillStyle = 'rgba(72, 75, 72, 0.35)';
        g.fillRect(-d.r * 0.35, -d.r * 0.2, d.r * 0.45, d.r * 0.3);
        g.fillRect(d.r * 0.1, d.r * 0.05, d.r * 0.3, d.r * 0.22);
      }
      g.restore();
    });

    // Muros de perímetro do mapa
    g.fillStyle = '#121613';
    g.fillRect(0, 0, WORLD_W, WALL_THICKNESS);
    g.fillRect(0, WORLD_H - WALL_THICKNESS, WORLD_W, WALL_THICKNESS);
    g.fillRect(0, 0, WALL_THICKNESS, WORLD_H);
    g.fillRect(WORLD_W - WALL_THICKNESS, 0, WALL_THICKNESS, WORLD_H);

    // Faixa de alerta nas bordas internas
    g.strokeStyle = 'rgba(249, 115, 22, 0.45)';
    g.lineWidth = 4;
    g.strokeRect(
      WALL_THICKNESS,
      WALL_THICKNESS,
      WORLD_W - WALL_THICKNESS * 2,
      WORLD_H - WALL_THICKNESS * 2
    );
  }

  // ==========================================================================
  // COLISÕES (PERSONAGENS, OBSTÁCULOS E PROJÉTEIS)
  // ==========================================================================
  function resolveCircleRect(entity, rect) {
    const closestX = clamp(entity.x, rect.x, rect.x + rect.w);
    const closestY = clamp(entity.y, rect.y, rect.y + rect.h);
    const dx = entity.x - closestX;
    const dy = entity.y - closestY;
    const d2 = dx * dx + dy * dy;

    if (d2 >= entity.radius * entity.radius) return false;

    if (d2 > 0.0001) {
      const d = Math.sqrt(d2);
      const overlap = entity.radius - d;
      entity.x += (dx / d) * overlap;
      entity.y += (dy / d) * overlap;
    } else {
      // Centro dentro do retângulo: empurra pela borda mais próxima
      const left = entity.x - rect.x;
      const right = rect.x + rect.w - entity.x;
      const top = entity.y - rect.y;
      const bottom = rect.y + rect.h - entity.y;
      const minSide = Math.min(left, right, top, bottom);
      if (minSide === left) entity.x = rect.x - entity.radius;
      else if (minSide === right) entity.x = rect.x + rect.w + entity.radius;
      else if (minSide === top) entity.y = rect.y - entity.radius;
      else entity.y = rect.y + rect.h + entity.radius;
    }
    return true;
  }

  function resolveCircleObstacleCircle(entity, obs) {
    const dx = entity.x - obs.x;
    const dy = entity.y - obs.y;
    const minDist = entity.radius + obs.r;
    const d2 = dx * dx + dy * dy;
    if (d2 >= minDist * minDist) return false;

    const d = Math.sqrt(d2) || 0.01;
    const overlap = minDist - d;
    entity.x += (dx / d) * overlap;
    entity.y += (dy / d) * overlap;
    return true;
  }

  function resolveEntityCollisions(entity) {
    // Limites do perímetro
    const minB = WALL_THICKNESS + entity.radius;
    entity.x = clamp(entity.x, minB, WORLD_W - minB);
    entity.y = clamp(entity.y, minB, WORLD_H - minB);

    // Obstáculos do cenário (duas passadas para cantos)
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < obstacles.length; i++) {
        const obs = obstacles[i];
        if (obs.shape === 'rect') {
          resolveCircleRect(entity, obs);
        } else {
          resolveCircleObstacleCircle(entity, obs);
        }
      }
    }
  }

  function pointInsideObstacle(px, py, pad = 0) {
    if (
      px < WALL_THICKNESS + pad ||
      px > WORLD_W - WALL_THICKNESS - pad ||
      py < WALL_THICKNESS + pad ||
      py > WORLD_H - WALL_THICKNESS - pad
    ) {
      return { type: 'wall' };
    }
    for (let i = 0; i < obstacles.length; i++) {
      const obs = obstacles[i];
      if (obs.shape === 'rect') {
        if (
          px >= obs.x - pad &&
          px <= obs.x + obs.w + pad &&
          py >= obs.y - pad &&
          py <= obs.y + obs.h + pad
        ) {
          return obs;
        }
      } else {
        const rr = obs.r + pad;
        if (distSq(px, py, obs.x, obs.y) <= rr * rr) {
          return obs;
        }
      }
    }
    return null;
  }

  // Checa colisão de segmento do projétil (evita atravessar obstáculos finos)
  function checkBulletObstacles(x0, y0, x1, y1, radius) {
    const steps = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 14));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const px = lerp(x0, x1, t);
      const py = lerp(y0, y1, t);
      const hit = pointInsideObstacle(px, py, radius);
      if (hit) {
        return { obs: hit, x: px, y: py };
      }
    }
    return null;
  }

  // ==========================================================================
  // INICIALIZAÇÃO DE PARTIDA E SISTEMA DE ONDAS
  // ==========================================================================
  function createPlayer() {
    const op = OPERATOR_DEFS[selectedLoadout.operatorId] || OPERATOR_DEFS[0];
    const startW = selectedLoadout.startWeaponId || 0;

    return {
      x: WORLD_W / 2,
      y: WORLD_H / 2,
      radius: 18,
      operator: op,
      speed: op.speed,
      hp: op.maxHp,
      maxHp: op.maxHp,
      damageReduction: op.damageReduction,
      reloadMult: op.reloadMult,
      spreadMult: op.spreadMult,
      fireRateMult: op.fireRateMult,
      explosiveMult: op.explosiveMult,
      aimAngle: 0,
      walkCycle: 0,
      isMoving: false,
      hitFlash: 0,
      muzzleFlash: 0,
      recoilKick: 0,
      currentWeapon: startW,
      weapons: WEAPON_DEFS.map((def) => ({
        id: def.id,
        unlocked: def.unlockWave === 1 || def.id === startW,
        ammo: def.magSize,
        reserve: def.startReserve,
        reloading: false,
        reloadTimer: 0,
        cooldown: 0
      }))
    };
  }

  function startNewGame() {
    sound.init();
    player = createPlayer();
    bullets = [];
    enemies = [];
    particles = [];
    decals = [];
    floatingTexts = [];
    pickups = [];

    stats.score = 0;
    stats.kills = 0;
    stats.wave = 1;
    stats.highestWave = 1;

    camera.x = player.x;
    camera.y = player.y;
    camera.shake = 0;

    unlockBannerTimer = 0;
    damageVignetteTimer = 0;
    dom.unlockBanner.classList.add('hidden');
    dom.waveBanner.classList.add('hidden');
    dom.damageVignette.classList.remove('active');

    startWave(1);

    gameMode = 'playing';
    dom.startScreen.classList.add('hidden');
    dom.gameOverModal.classList.add('hidden');
    dom.pauseModal.classList.add('hidden');
    dom.hud.classList.remove('hidden');

    updateTouchVisibility();
    syncWeaponSlotsUI();
    syncHUD();
  }

  function startWave(waveNum) {
    stats.wave = waveNum;
    stats.highestWave = Math.max(stats.highestWave, waveNum);

    // Desbloqueio progressivo das armas por onda
    const unlockedNow = [];
    WEAPON_DEFS.forEach((def) => {
      const wState = player.weapons[def.id];
      if (!wState.unlocked && waveNum >= def.unlockWave) {
        wState.unlocked = true;
        wState.ammo = def.magSize;
        wState.reserve = def.startReserve;
        unlockedNow.push(`${def.name.toUpperCase()} [${def.key}]`);
      }
    });
    if (unlockedNow.length > 0) {
      showUnlockBanner(`${unlockedNow.join(' & ')} DESBLOQUEADO!`);
    }

    // Monta fila de inimigos da onda
    const queue = [];
    if (waveNum === 1) {
      for (let i = 0; i < 6; i++) queue.push('soldier');
    } else if (waveNum === 2) {
      for (let i = 0; i < 10; i++) queue.push('soldier');
    } else if (waveNum === 3) {
      for (let i = 0; i < 8; i++) queue.push('soldier');
      for (let i = 0; i < 6; i++) queue.push('runner');
    } else if (waveNum === 4) {
      for (let i = 0; i < 8; i++) queue.push('soldier');
      for (let i = 0; i < 6; i++) queue.push('runner');
      for (let i = 0; i < 2; i++) queue.push('tank');
    } else {
      const soldiers = 6 + waveNum * 2;
      const runners = 3 + Math.floor(waveNum * 1.4);
      const tanks = 1 + Math.floor((waveNum - 2) / 2);
      for (let i = 0; i < soldiers; i++) queue.push('soldier');
      for (let i = 0; i < runners; i++) queue.push('runner');
      for (let i = 0; i < tanks; i++) queue.push('tank');
    }

    // Embaralha fila para variedade no ritmo
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }

    waveState.phase = 'combat';
    waveState.spawnQueue = queue;
    waveState.spawnInterval = Math.max(0.38, 1.05 - waveNum * 0.065);
    waveState.spawnTimer = 0.25;

    dom.waveBanner.classList.add('hidden');
    sound.playWaveStart();
  }

  function showUnlockBanner(text) {
    dom.unlockBannerText.textContent = text;
    dom.unlockBanner.classList.remove('hidden');
    unlockBannerTimer = 3.6;
    sound.playUnlock();
    syncWeaponSlotsUI();
  }

  function spawnEnemy(typeKey) {
    const def = ENEMY_TYPES[typeKey];
    const waveScale = Math.max(0, stats.wave - 1);

    // Encontra posição segura fora da visão imediata e sem colidir com obstáculos
    let sx = 120;
    let sy = 120;
    for (let attempt = 0; attempt < 25; attempt++) {
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) {
        sx = randRange(80, WORLD_W - 80);
        sy = randRange(70, 220);
      } else if (edge === 1) {
        sx = randRange(WORLD_W - 220, WORLD_W - 70);
        sy = randRange(80, WORLD_H - 80);
      } else if (edge === 2) {
        sx = randRange(80, WORLD_W - 80);
        sy = randRange(WORLD_H - 220, WORLD_H - 70);
      } else {
        sx = randRange(70, 220);
        sy = randRange(80, WORLD_H - 80);
      }

      const d2 = distSq(sx, sy, player.x, player.y);
      if (d2 > 460 * 460 && !pointInsideObstacle(sx, sy, def.radius + 6)) {
        break;
      }
    }

    const hpMult = 1 + waveScale * 0.08;
    const speedMult = Math.min(1.38, 1 + waveScale * 0.025);
    const maxHp = Math.round(def.hp * hpMult);

    enemies.push({
      type: typeKey,
      x: sx,
      y: sy,
      radius: def.radius,
      hp: maxHp,
      maxHp,
      speed: def.speed * speedMult,
      damage: def.damage,
      attackCooldown: def.attackCooldown,
      attackTimer: 0,
      score: def.score,
      angle: Math.atan2(player.y - sy, player.x - sx),
      walkCycle: Math.random() * Math.PI * 2,
      hitFlash: 0,
      color: def.color,
      accent: def.accent
    });
  }

  // ==========================================================================
  // ARMAS, TIROS E RECARGA
  // ==========================================================================
  function switchWeapon(index) {
    if (!player || gameMode !== 'playing') return;
    if (index < 0 || index >= WEAPON_DEFS.length) return;
    const wState = player.weapons[index];
    if (!wState.unlocked || player.currentWeapon === index) return;

    // Cancela recarga anterior ao trocar
    player.weapons[player.currentWeapon].reloading = false;
    player.weapons[player.currentWeapon].reloadTimer = 0;
    player.currentWeapon = index;

    syncWeaponSlotsUI();
    syncHUD();
  }

  function startReload() {
    if (!player || gameMode !== 'playing') return;
    const def = WEAPON_DEFS[player.currentWeapon];
    const wState = player.weapons[player.currentWeapon];

    if (wState.reloading) return;
    if (wState.ammo >= def.magSize) return;
    if (wState.reserve <= 0 && wState.reserve !== Infinity) return;

    wState.reloading = true;
    wState.reloadTimer = def.reloadTime * player.reloadMult;
    sound.playReload();
    syncHUD();
  }

  function tryFire() {
    if (!player || gameMode !== 'playing') return;
    const def = WEAPON_DEFS[player.currentWeapon];
    const wState = player.weapons[player.currentWeapon];

    if (wState.reloading || wState.cooldown > 0) return;

    if (wState.ammo <= 0) {
      if (mouse.justPressed || joysticks.aim.firing) {
        sound.playEmptyClick();
        if (wState.reserve > 0 || wState.reserve === Infinity) {
          startReload();
        }
      }
      wState.cooldown = 0.22;
      return;
    }

    wState.ammo -= 1;
    wState.cooldown = def.fireRate * player.fireRateMult;
    player.muzzleFlash = 0.075;
    player.recoilKick = def.recoil;
    camera.shake = Math.min(14, camera.shake + (def.id >= 3 ? 4.5 : 1.4));

    const muzzleDist = 28;
    const cos = Math.cos(player.aimAngle);
    const sin = Math.sin(player.aimAngle);
    const spawnX = player.x + cos * muzzleDist;
    const spawnY = player.y + sin * muzzleDist;
    const effectiveSpread = def.spread * player.spreadMult;
    const dmgScale = (def.isExplosive || def.id === 3) ? player.explosiveMult : 1;

    // Disparo dos projéteis
    for (let i = 0; i < def.pellets; i++) {
      const angle = player.aimAngle + randRange(-effectiveSpread, effectiveSpread);
      bullets.push({
        x: spawnX,
        y: spawnY,
        prevX: player.x,
        prevY: player.y,
        vx: Math.cos(angle) * def.bulletSpeed,
        vy: Math.sin(angle) * def.bulletSpeed,
        damage: Math.round(def.damage * dmgScale),
        radius: def.isExplosive ? 5.5 : def.id === 4 ? 4.4 : def.id === 3 ? 3.2 : 3.8,
        color: def.color,
        traveled: 0,
        maxRange: def.maxRange || 1400,
        weaponId: def.id,
        pierceLeft: def.pierce || 1,
        hitEnemies: new Set(),
        isExplosive: Boolean(def.isExplosive),
        splashRadius: def.splashRadius || 0
      });
    }

    // Cápsula ejetada
    if (particles.length < 220) {
      const sideAngle = player.aimAngle + Math.PI / 2 + randRange(-0.35, 0.35);
      const speed = randRange(70, 140);
      particles.push({
        kind: 'shell',
        x: player.x + cos * 12,
        y: player.y + sin * 12,
        vx: Math.cos(sideAngle) * speed,
        vy: Math.sin(sideAngle) * speed,
        life: 0.45,
        maxLife: 0.45,
        size: 3,
        rot: Math.random() * Math.PI,
        color: '#eab308'
      });
    }

    sound.playShoot(def.id);

    // Recarga automática opcional ao zerar pente se houver reserva
    if (wState.ammo === 0 && (wState.reserve > 0 || wState.reserve === Infinity)) {
      startReload();
    }

    syncHUD();
  }

  // ==========================================================================
  // EFEITOS VISUAIS E PARTÍCULAS (LEVES E COM LIMITE)
  // ==========================================================================
  function spawnImpactParticles(x, y, color, count = 7, speedMax = 190) {
    const cap = Math.min(count, Math.max(0, 240 - particles.length));
    for (let i = 0; i < cap; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = randRange(45, speedMax);
      particles.push({
        kind: 'spark',
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: randRange(0.18, 0.38),
        maxLife: 0.38,
        size: randRange(2, 4.2),
        color
      });
    }
  }

  function spawnExplosion(x, y, isBig = false) {
    const count = isBig ? 28 : 16;
    const cap = Math.min(count, Math.max(0, 260 - particles.length));
    const colors = ['#f97316', '#fbbf24', '#ef4444', '#52525b'];

    for (let i = 0; i < cap; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = randRange(60, isBig ? 340 : 230);
      particles.push({
        kind: 'explosion',
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: randRange(0.28, isBig ? 0.65 : 0.45),
        maxLife: isBig ? 0.65 : 0.45,
        size: randRange(isBig ? 5 : 3.5, isBig ? 12 : 8),
        color: colors[i % colors.length]
      });
    }

    // Onda de choque
    particles.push({
      kind: 'ring',
      x,
      y,
      vx: 0,
      vy: 0,
      life: isBig ? 0.34 : 0.24,
      maxLife: isBig ? 0.34 : 0.24,
      size: isBig ? 74 : 44,
      color: isBig ? '#f97316' : '#fb923c'
    });

    // Marca permanente leve no solo (com teto de memória)
    decals.push({
      x,
      y,
      r: isBig ? 28 : 16,
      alpha: 0.42
    });
    if (decals.length > 75) decals.shift();

    camera.shake = Math.min(18, camera.shake + (isBig ? 13 : 6));
    sound.playExplosion(isBig);
  }

  function spawnFloatingText(x, y, text, color = '#fbbf24') {
    if (floatingTexts.length > 40) floatingTexts.shift();
    floatingTexts.push({
      x: x + randRange(-8, 8),
      y: y - 14,
      vy: -42,
      text,
      color,
      life: 0.65,
      maxLife: 0.65
    });
  }

  function maybeDropPickup(x, y) {
    if (Math.random() > 0.2) return;
    const needHealth = player.hp < player.maxHp * 0.75;
    const hasExtraWeapon = player.weapons.some((w) => w.id > 0 && w.unlocked);

    let kind = 'ammo';
    if (needHealth && (!hasExtraWeapon || Math.random() < 0.55)) {
      kind = 'health';
    } else if (!hasExtraWeapon) {
      kind = 'health';
    }

    pickups.push({
      kind,
      x,
      y,
      radius: 14,
      bob: Math.random() * Math.PI * 2,
      life: 18
    });
  }

  function damageEnemy(enemyIndex, dmg, hitX, hitY) {
    const e = enemies[enemyIndex];
    if (!e) return;
    e.hp -= dmg;
    e.hitFlash = 0.12;
    sound.playHit();
    spawnImpactParticles(hitX, hitY, '#ef4444', 6, 165);
    spawnFloatingText(e.x, e.y - e.radius, `-${dmg}`, dmg >= 45 ? '#fb923c' : '#fde047');

    if (e.hp <= 0) {
      stats.kills += 1;
      stats.score += e.score;
      spawnExplosion(e.x, e.y, e.type === 'tank');
      maybeDropPickup(e.x, e.y);
      enemies.splice(enemyIndex, 1);
    }
  }

  function detonateGrenade(gx, gy, baseDamage, splashRadius) {
    spawnExplosion(gx, gy, true);
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      const d = Math.hypot(e.x - gx, e.y - gy);
      if (d <= splashRadius + e.radius) {
        const falloff = clamp(1 - (d / (splashRadius + e.radius)) * 0.55, 0.45, 1);
        const dmg = Math.max(15, Math.round(baseDamage * falloff));
        damageEnemy(j, dmg, e.x, e.y);
      }
    }
    syncHUD();
  }

  // ==========================================================================
  // ATUALIZAÇÃO DA LÓGICA DE JOGO (FIXED/CLAMPED DT)
  // ==========================================================================
  function updatePlaying(dt) {
    // 1. Movimento do jogador (Teclado WASD/Setas + Analógico Mobile)
    let moveX = 0;
    let moveY = 0;
    if (keys['KeyW'] || keys['ArrowUp']) moveY -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) moveY += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;

    if (joysticks.move.active) {
      moveX += joysticks.move.dx;
      moveY += joysticks.move.dy;
    }

    const moveLen = Math.hypot(moveX, moveY);
    if (moveLen > 0.01) {
      const norm = Math.min(1, moveLen) / moveLen;
      player.x += moveX * norm * player.speed * dt;
      player.y += moveY * norm * player.speed * dt;
      player.isMoving = true;
      player.walkCycle += dt * 11 * Math.min(1, moveLen);
    } else {
      player.isMoving = false;
    }

    resolveEntityCollisions(player);

    // 2. Mira do jogador
    if (joysticks.aim.active && (Math.abs(joysticks.aim.dx) > 0.1 || Math.abs(joysticks.aim.dy) > 0.1)) {
      player.aimAngle = Math.atan2(joysticks.aim.dy, joysticks.aim.dx);
    } else {
      const worldMouseX = mouse.screenX - viewW / 2 + camera.x;
      const worldMouseY = mouse.screenY - viewH / 2 + camera.y;
      player.aimAngle = Math.atan2(worldMouseY - player.y, worldMouseX - player.x);
    }

    // 3. Atualização da arma ativa e recarga
    const wDef = WEAPON_DEFS[player.currentWeapon];
    const wState = player.weapons[player.currentWeapon];

    if (wState.cooldown > 0) wState.cooldown = Math.max(0, wState.cooldown - dt);
    if (player.muzzleFlash > 0) player.muzzleFlash = Math.max(0, player.muzzleFlash - dt);
    if (player.hitFlash > 0) player.hitFlash = Math.max(0, player.hitFlash - dt);
    player.recoilKick = lerp(player.recoilKick, 0, Math.min(1, dt * 16));

    if (wState.reloading) {
      wState.reloadTimer -= dt;
      if (wState.reloadTimer <= 0) {
        wState.reloading = false;
        wState.reloadTimer = 0;
        const needed = wDef.magSize - wState.ammo;
        if (wState.reserve === Infinity) {
          wState.ammo = wDef.magSize;
        } else {
          const take = Math.min(needed, wState.reserve);
          wState.ammo += take;
          wState.reserve -= take;
        }
        syncHUD();
      } else {
        const totalReload = wDef.reloadTime * player.reloadMult;
        const pct = ((totalReload - wState.reloadTimer) / totalReload) * 100;
        dom.hudReloadFill.style.width = `${clamp(pct, 0, 100)}%`;
      }
    }

    // Disparo (automático ao segurar ou clique individual)
    const wantsFire = wDef.auto
      ? (mouse.down || joysticks.aim.firing)
      : (mouse.justPressed || mouse.down || joysticks.aim.firing);

    if (wantsFire) {
      tryFire();
    }
    mouse.justPressed = false;

    // 4. Atualização dos projéteis e colisões
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      b.prevX = b.x;
      b.prevY = b.y;
      const stepX = b.vx * dt;
      const stepY = b.vy * dt;
      b.x += stepX;
      b.y += stepY;
      b.traveled += Math.hypot(stepX, stepY);

      if (b.traveled >= b.maxRange) {
        if (b.isExplosive) {
          detonateGrenade(b.x, b.y, b.damage, b.splashRadius);
        }
        bullets.splice(i, 1);
        continue;
      }

      // Colisão com obstáculos/paredes
      const obsHit = checkBulletObstacles(b.prevX, b.prevY, b.x, b.y, b.radius);
      if (obsHit) {
        if (b.isExplosive) {
          detonateGrenade(obsHit.x, obsHit.y, b.damage, b.splashRadius);
        } else {
          const sparkColor = obsHit.obs.type === 'crate' ? '#d97706' : '#fbbf24';
          spawnImpactParticles(obsHit.x, obsHit.y, sparkColor, 6, 150);
        }
        bullets.splice(i, 1);
        continue;
      }

      // Colisão com inimigos (suporta perfuração da Sniper e explosão do Lança-Granadas)
      let bulletRemoved = false;
      for (let j = enemies.length - 1; j >= 0; j--) {
        const e = enemies[j];
        if (b.hitEnemies.has(e)) continue;

        const hitR = e.radius + b.radius;
        if (distSq(b.x, b.y, e.x, e.y) <= hitR * hitR) {
          if (b.isExplosive) {
            detonateGrenade(b.x, b.y, b.damage, b.splashRadius);
            bullets.splice(i, 1);
            bulletRemoved = true;
            break;
          }

          // Escopeta (id 3) tem queda de dano à distância, mas é letal de perto
          let dmg = b.damage;
          if (b.weaponId === 3 && b.traveled > 220) {
            dmg = Math.max(7, Math.round(b.damage * (1 - (b.traveled - 220) / 360)));
          }

          b.hitEnemies.add(e);
          damageEnemy(j, dmg, b.x, b.y);
          b.pierceLeft -= 1;
          syncHUD();

          if (b.pierceLeft <= 0) {
            bullets.splice(i, 1);
            bulletRemoved = true;
            break;
          }
        }
      }
      if (bulletRemoved) continue;
    }

    // 5. Sistema de ondas
    if (waveState.phase === 'combat') {
      if (waveState.spawnQueue.length > 0) {
        waveState.spawnTimer -= dt;
        if (waveState.spawnTimer <= 0) {
          const nextType = waveState.spawnQueue.pop();
          spawnEnemy(nextType);
          waveState.spawnTimer = waveState.spawnInterval;
        }
      } else if (enemies.length === 0) {
        // Onda concluída: fase de preparação
        waveState.phase = 'prep';
        waveState.prepTimer = 4.0;
        player.hp = Math.min(player.maxHp, player.hp + 15);
        player.weapons.forEach((w) => {
          const def = WEAPON_DEFS[w.id];
          if (w.unlocked && def.maxReserve !== Infinity) {
            const bonus = Math.max(4, Math.ceil(def.magSize * 1.5));
            w.reserve = Math.min(def.maxReserve, w.reserve + bonus);
          }
        });
        dom.waveBannerTitle.textContent = `ONDA ${stats.wave} CONCLUÍDA!`;
        dom.waveBanner.classList.remove('hidden');
        syncHUD();
      }
    } else if (waveState.phase === 'prep') {
      waveState.prepTimer -= dt;
      const secs = Math.max(1, Math.ceil(waveState.prepTimer));
      dom.waveBannerSub.textContent = `Preparar para a Onda ${stats.wave + 1} em ${secs}s (+15 HP e munição)`;
      if (waveState.prepTimer <= 0) {
        startWave(stats.wave + 1);
        syncHUD();
      }
    }

    // 6. Movimento e ataque dos inimigos (com desvio inteligente de obstáculos)
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.attackTimer > 0) e.attackTimer = Math.max(0, e.attackTimer - dt);

      const dx = player.x - e.x;
      const dy = player.y - e.y;
      const dist = Math.hypot(dx, dy) || 1;
      let desiredAngle = Math.atan2(dy, dx);

      // Probe à frente para contornar caixas, barris e ruínas
      const probeDist = e.radius + 22;
      const px = e.x + Math.cos(desiredAngle) * probeDist;
      const py = e.y + Math.sin(desiredAngle) * probeDist;
      if (pointInsideObstacle(px, py, e.radius * 0.45)) {
        const offsets = [0.65, -0.65, 1.25, -1.25, 1.8, -1.8];
        for (let o = 0; o < offsets.length; o++) {
          const testA = desiredAngle + offsets[o];
          const tx = e.x + Math.cos(testA) * probeDist;
          const ty = e.y + Math.sin(testA) * probeDist;
          if (!pointInsideObstacle(tx, ty, e.radius * 0.45)) {
            desiredAngle = testA;
            break;
          }
        }
      }

      e.angle = desiredAngle;

      if (dist > e.radius + player.radius - 2) {
        e.x += Math.cos(desiredAngle) * e.speed * dt;
        e.y += Math.sin(desiredAngle) * e.speed * dt;
        e.walkCycle += dt * (e.speed / 18);
      }

      // Separação suave entre inimigos
      for (let k = i + 1; k < enemies.length; k++) {
        const other = enemies[k];
        const sdx = e.x - other.x;
        const sdy = e.y - other.y;
        const minD = e.radius + other.radius;
        const sd2 = sdx * sdx + sdy * sdy;
        if (sd2 > 0.001 && sd2 < minD * minD) {
          const sd = Math.sqrt(sd2);
          const push = (minD - sd) * 0.45;
          const nx = sdx / sd;
          const ny = sdy / sd;
          e.x += nx * push;
          e.y += ny * push;
          other.x -= nx * push;
          other.y -= ny * push;
        }
      }

      resolveEntityCollisions(e);

      // Ataque corpo a corpo no jogador ao encostar
      const attackRange = e.radius + player.radius + 8;
      if (distSq(e.x, e.y, player.x, player.y) <= attackRange * attackRange && e.attackTimer <= 0) {
        e.attackTimer = e.attackCooldown;
        applyPlayerDamage(e.damage, e.x, e.y);
        if (gameMode !== 'playing') return;
      }
    }

    // 7. Coleta de suprimentos (Munição e Kit Médico)
    for (let i = pickups.length - 1; i >= 0; i--) {
      const p = pickups[i];
      p.bob += dt * 4;
      p.life -= dt;
      if (p.life <= 0) {
        pickups.splice(i, 1);
        continue;
      }

      const pickR = player.radius + p.radius + 6;
      if (distSq(player.x, player.y, p.x, p.y) <= pickR * pickR) {
        if (p.kind === 'health') {
          if (player.hp < player.maxHp) {
            player.hp = Math.min(player.maxHp, player.hp + 20);
            spawnFloatingText(player.x, player.y - 20, '+20 SAÚDE', '#4ade80');
            sound.playPickup();
            pickups.splice(i, 1);
            syncHUD();
          }
        } else {
          let added = false;
          player.weapons.forEach((w) => {
            const def = WEAPON_DEFS[w.id];
            if (w.unlocked && def.maxReserve !== Infinity && w.reserve < def.maxReserve) {
              const grant = Math.max(4, Math.ceil(def.magSize * 1.5));
              w.reserve = Math.min(def.maxReserve, w.reserve + grant);
              added = true;
            }
          });
          if (added) {
            spawnFloatingText(player.x, player.y - 20, '+MUNIÇÃO', '#fbbf24');
            sound.playPickup();
            pickups.splice(i, 1);
            syncHUD();
          }
        }
      }
    }

    // 8. Partículas e textos flutuantes
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(0.08, dt);
      pt.vy *= Math.pow(0.08, dt);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.life -= dt;
      ft.y += ft.vy * dt;
      if (ft.life <= 0) floatingTexts.splice(i, 1);
    }

    // 9. Banners e vinheta de dano
    if (unlockBannerTimer > 0) {
      unlockBannerTimer -= dt;
      if (unlockBannerTimer <= 0) dom.unlockBanner.classList.add('hidden');
    }

    if (damageVignetteTimer > 0) {
      damageVignetteTimer -= dt;
      if (damageVignetteTimer <= 0) dom.damageVignette.classList.remove('active');
    }

    // 10. Câmera suave com look-ahead proporcional à sensibilidade
    const sens = sound.settings.sensitivity;
    const lookX = Math.cos(player.aimAngle) * 48 * sens;
    const lookY = Math.sin(player.aimAngle) * 38 * sens;
    const targetCamX = clamp(player.x + lookX, viewW / 2 - 40, WORLD_W - viewW / 2 + 40);
    const targetCamY = clamp(player.y + lookY, viewH / 2 - 40, WORLD_H - viewH / 2 + 40);

    camera.x = lerp(camera.x, targetCamX, Math.min(1, dt * 8));
    camera.y = lerp(camera.y, targetCamY, Math.min(1, dt * 8));
    camera.shake = Math.max(0, camera.shake - dt * 28);
  }

  function applyPlayerDamage(amount, sourceX, sourceY) {
    const finalDamage = Math.max(1, Math.round(amount * (1 - (player.damageReduction || 0))));
    player.hp = Math.max(0, player.hp - finalDamage);
    player.hitFlash = 0.2;
    damageVignetteTimer = 0.25;
    dom.damageVignette.classList.add('active');
    camera.shake = Math.min(16, camera.shake + 7);
    sound.playPlayerDamage();

    // Pequeno empurrão ao receber golpe
    const angle = Math.atan2(player.y - sourceY, player.x - sourceX);
    player.x += Math.cos(angle) * 14;
    player.y += Math.sin(angle) * 14;
    resolveEntityCollisions(player);

    syncHUD();

    if (player.hp <= 0) {
      triggerGameOver();
    }
  }

  function triggerGameOver() {
    gameMode = 'gameover';
    mouse.down = false;
    joysticks.aim.firing = false;
    spawnExplosion(player.x, player.y, true);

    const isNewRecord = stats.score > highScore;
    if (isNewRecord) {
      highScore = stats.score;
      safeSetStorage(STORAGE_KEYS.HIGHSCORE, highScore);
      dom.menuHighScore.textContent = `${highScore} PTS`;
    }

    dom.goScore.textContent = stats.score.toLocaleString('pt-BR');
    dom.goKills.textContent = stats.kills.toLocaleString('pt-BR');
    dom.goWave.textContent = stats.highestWave;
    dom.goHighScore.textContent = highScore.toLocaleString('pt-BR');
    dom.newRecordBadge.classList.toggle('hidden', !isNewRecord);

    dom.hud.classList.add('hidden');
    dom.mobileControls.classList.add('hidden');
    dom.gameOverModal.classList.remove('hidden');
  }

  // ==========================================================================
  // RENDERIZAÇÃO NO CANVAS HTML5
  // ==========================================================================
  function render() {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);

    // Tremor de câmera
    const shakeX = camera.shake > 0.2 ? randRange(-camera.shake, camera.shake) : 0;
    const shakeY = camera.shake > 0.2 ? randRange(-camera.shake, camera.shake) : 0;

    const offsetX = Math.round(viewW / 2 - camera.x + shakeX);
    const offsetY = Math.round(viewH / 2 - camera.y + shakeY);

    ctx.save();
    ctx.translate(offsetX, offsetY);

    // 1. Terreno pré-renderizado
    if (groundCanvas) {
      ctx.drawImage(groundCanvas, 0, 0);
    }

    // 2. Marcas de explosões no solo
    for (let i = 0; i < decals.length; i++) {
      const d = decals[i];
      ctx.fillStyle = `rgba(12, 10, 9, ${d.alpha})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Obstáculos do cenário
    drawObstacles();

    // 4. Suprimentos no campo
    drawPickups();

    // 5. Projéteis
    drawBullets();

    // 6. Inimigos
    drawEnemies();

    // 7. Jogador (apenas fora do menu principal)
    if (gameMode !== 'menu' && player) {
      drawPlayer();
    }

    // 8. Partículas (faíscas, explosões, cápsulas)
    drawParticles();

    // 9. Textos flutuantes de dano
    drawFloatingTexts();

    ctx.restore();

    // 10. Atmosfera de guerra no Menu Principal (brasas e holofote)
    if (gameMode === 'menu') {
      drawMenuAtmosphere();
    } else if (gameMode === 'playing' && !isTouchDevice) {
      drawCrosshair();
    }

    ctx.restore();

    // 11. Minimapa / Radar
    if (gameMode === 'playing' || gameMode === 'paused') {
      drawMinimap();
    }
  }

  function drawObstacles() {
    for (let i = 0; i < obstacles.length; i++) {
      const obs = obstacles[i];

      if (obs.shape === 'rect') {
        // Sombra projetada
        ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
        ctx.fillRect(obs.x + 6, obs.y + 7, obs.w, obs.h);

        if (obs.type === 'ruin') {
          // Construção destruída (concreto e vergalhões)
          ctx.fillStyle = '#3b403c';
          ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
          ctx.strokeStyle = '#525853';
          ctx.lineWidth = 3;
          ctx.strokeRect(obs.x + 1.5, obs.y + 1.5, obs.w - 3, obs.h - 3);
          ctx.fillStyle = '#252826';
          ctx.fillRect(obs.x + 8, obs.y + 8, Math.max(8, obs.w - 16), Math.max(8, obs.h - 16));
        } else if (obs.type === 'crate') {
          // Caixa militar de suprimentos
          ctx.fillStyle = '#5c4b2c';
          ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
          ctx.strokeStyle = '#332917';
          ctx.lineWidth = 3;
          ctx.strokeRect(obs.x + 1, obs.y + 1, obs.w - 2, obs.h - 2);
          ctx.strokeStyle = '#7c673f';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(obs.x + 4, obs.y + 4);
          ctx.lineTo(obs.x + obs.w - 4, obs.y + obs.h - 4);
          ctx.moveTo(obs.x + obs.w - 4, obs.y + 4);
          ctx.lineTo(obs.x + 4, obs.y + obs.h - 4);
          ctx.stroke();
        } else if (obs.type === 'sandbag') {
          // Barricada de sacos de areia
          ctx.fillStyle = '#8b7752';
          ctx.beginPath();
          ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 8);
          ctx.fill();
          ctx.strokeStyle = '#4e412a';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Divisões dos sacos
          ctx.strokeStyle = 'rgba(60, 48, 28, 0.65)';
          const horizontal = obs.w >= obs.h;
          const count = horizontal ? Math.floor(obs.w / 26) : Math.floor(obs.h / 26);
          for (let s = 1; s < count; s++) {
            ctx.beginPath();
            if (horizontal) {
              const sx = obs.x + s * (obs.w / count);
              ctx.moveTo(sx, obs.y + 2);
              ctx.lineTo(sx, obs.y + obs.h - 2);
            } else {
              const sy = obs.y + s * (obs.h / count);
              ctx.moveTo(obs.x + 2, sy);
              ctx.lineTo(obs.x + obs.w - 2, sy);
            }
            ctx.stroke();
          }
        }
      } else {
        // Barris metálicos
        ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
        ctx.beginPath();
        ctx.arc(obs.x + 5, obs.y + 6, obs.r, 0, Math.PI * 2);
        ctx.fill();

        const isHazard = obs.variant === 'hazard';
        ctx.fillStyle = isHazard ? '#991b1b' : '#3f4f38';
        ctx.beginPath();
        ctx.arc(obs.x, obs.y, obs.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isHazard ? '#f97316' : '#657a5b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(obs.x, obs.y, obs.r - 4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(obs.x + 5, obs.y - 5, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawPickups() {
    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      const pulse = 1 + Math.sin(p.bob) * 0.1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(pulse, pulse);

      ctx.fillStyle = p.kind === 'health' ? 'rgba(34, 197, 94, 0.25)' : 'rgba(251, 191, 36, 0.25)';
      ctx.beginPath();
      ctx.arc(0, 0, p.radius + 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.kind === 'health' ? '#166534' : '#78350f';
      ctx.strokeStyle = p.kind === 'health' ? '#4ade80' : '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-12, -12, 24, 24, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fff';
      if (p.kind === 'health') {
        ctx.fillRect(-2.5, -7, 5, 14);
        ctx.fillRect(-7, -2.5, 14, 5);
      } else {
        ctx.fillRect(-6, -5, 3, 10);
        ctx.fillRect(-1.5, -5, 3, 10);
        ctx.fillRect(3, -5, 3, 10);
      }
      ctx.restore();
    }
  }

  function drawBullets() {
    for (let i = 0; i < bullets.length; i++) {
      const b = bullets[i];
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.radius * 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(b.prevX, b.prevY);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPlayer() {
    const op = player.operator || OPERATOR_DEFS[0];
    ctx.save();
    ctx.translate(player.x, player.y);

    // Sombra
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.arc(3, 5, player.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(player.aimAngle);

    // Animação dos pés ao caminhar
    const stride = player.isMoving ? Math.sin(player.walkCycle) * 7 : 0;
    ctx.fillStyle = '#1f2920';
    ctx.beginPath();
    ctx.ellipse(stride, -10, 6, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(-stride, 10, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Detalhe traseiro exclusivo por operador (tanque de combustível do Blaze ou capa do Fantasma)
    if (op.style === 'pyro') {
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(-17, -9, 7, 18);
    } else if (op.style === 'hood') {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-10, -12);
      ctx.lineTo(-19, 0);
      ctx.lineTo(-10, 12);
      ctx.closePath();
      ctx.fill();
    }

    // Ombros e colete tático
    const torsoW = op.style === 'heavy' ? 16 : 14;
    const torsoH = op.style === 'heavy' ? 19 : 17;
    ctx.fillStyle = player.hitFlash > 0 ? '#ef4444' : op.bodyColor;
    ctx.strokeStyle = '#111812';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, torsoW, torsoH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ombreiras blindadas do Titã
    if (op.style === 'heavy') {
      ctx.fillStyle = '#9ca3af';
      ctx.fillRect(-7, -20, 14, 5);
      ctx.fillRect(-7, 15, 14, 5);
    }

    // Arma equipada com recuo animado (6 modelos distintos)
    const kick = player.recoilKick;
    const weaponId = player.currentWeapon;
    ctx.fillStyle = '#18181b';
    if (weaponId === 0) {
      // Pistola
      ctx.fillRect(10 - kick, 2, 16, 5);
    } else if (weaponId === 1) {
      // SMG Vector
      ctx.fillStyle = '#27272a';
      ctx.fillRect(8 - kick, 1, 20, 6);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(14 - kick, 6, 4, 5);
    } else if (weaponId === 2) {
      // Rifle M4
      ctx.fillStyle = '#27272a';
      ctx.fillRect(6 - kick, 1, 25, 6);
      ctx.fillStyle = '#4d6b3c';
      ctx.fillRect(8 - kick, 2, 10, 4);
    } else if (weaponId === 3) {
      // Escopeta
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(5 - kick, 1, 24, 7);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(5 - kick, 2, 9, 5);
    } else if (weaponId === 4) {
      // Sniper Barrett
      ctx.fillStyle = '#18181b';
      ctx.fillRect(4 - kick, 1.5, 34, 5);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(10 - kick, 0, 9, 3);
    } else {
      // Lança-Granadas M79
      ctx.fillStyle = '#3f3f46';
      ctx.fillRect(6 - kick, 0, 22, 9);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(22 - kick, 1, 6, 7);
    }

    // Braços segurando a arma
    ctx.fillStyle = op.helmetColor;
    ctx.beginPath();
    ctx.arc(10 - kick * 0.5, 9, 5, 0, Math.PI * 2);
    ctx.arc(15 - kick * 0.5, 4, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Capacete / Capuz do operador
    ctx.fillStyle = player.hitFlash > 0 ? '#fca5a5' : op.helmetColor;
    ctx.strokeStyle = '#141f12';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-1, 0, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Visor tático
    ctx.fillStyle = op.visorColor;
    ctx.fillRect(5, -5, 4, 10);

    // Clarão de disparo (Muzzle Flash)
    if (player.muzzleFlash > 0) {
      const fx = weaponId === 4 ? 40 : weaponId === 0 ? 28 : 34;
      const fy = 4;
      const flashR = weaponId >= 3 ? 24 : 15;
      const grad = ctx.createRadialGradient(fx, fy, 1, fx, fy, flashR);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.35, weaponId === 4 ? '#38bdf8' : '#fbbf24');
      grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fx, fy, flashR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawEnemies() {
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      ctx.save();
      ctx.translate(e.x, e.y);

      // Sombra
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.arc(3, 5, e.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(e.angle);

      const stride = Math.sin(e.walkCycle) * (e.type === 'runner' ? 8 : 5);
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.ellipse(stride, -e.radius * 0.58, 5.5, 3.5, 0, 0, Math.PI * 2);
      ctx.ellipse(-stride, e.radius * 0.58, 5.5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Corpo
      ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.color;
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Detalhes por classe de inimigo
      if (e.type === 'tank') {
        // Placas de blindagem nos ombros
        ctx.fillStyle = e.hitFlash > 0 ? '#fecaca' : '#52525b';
        ctx.fillRect(-10, -e.radius - 2, 20, 7);
        ctx.fillRect(-10, e.radius - 5, 20, 7);
        // Visor vermelho pesado
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(8, -9, 7, 18);
      } else if (e.type === 'runner') {
        // Faixa laranja agressiva e lâminas frontais
        ctx.fillStyle = '#f97316';
        ctx.fillRect(4, -7, 6, 14);
        ctx.fillStyle = '#d4d4d8';
        ctx.fillRect(e.radius - 2, -9, 9, 3);
        ctx.fillRect(e.radius - 2, 6, 9, 3);
      } else {
        // Soldado básico com arma
        ctx.fillStyle = '#27272a';
        ctx.fillRect(8, 2, 13, 4);
        ctx.fillStyle = '#a3e635';
        ctx.fillRect(4, -5, 4, 10);
      }

      ctx.restore();

      // Barra de vida do inimigo quando ferido (ou sempre no Tanque)
      if (e.hp < e.maxHp || e.type === 'tank') {
        const bw = e.radius * 2.1;
        const bh = 4.5;
        const bx = -bw / 2;
        const by = -e.radius - 12;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
        const ratio = clamp(e.hp / e.maxHp, 0, 1);
        ctx.fillStyle = e.type === 'tank' ? '#f97316' : '#ef4444';
        ctx.fillRect(bx, by, bw * ratio, bh);
      }

      ctx.restore();
    }
  }

  function drawParticles() {
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      const alpha = clamp(pt.life / pt.maxLife, 0, 1);

      if (pt.kind === 'ring') {
        const radius = pt.size * (1 - alpha * 0.7);
        ctx.strokeStyle = pt.color;
        ctx.globalAlpha = alpha * 0.75;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (pt.kind === 'shell') {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.fillStyle = pt.color;
        ctx.fillRect(-3, -1.2, 6, 2.4);
        ctx.restore();
      } else {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * (pt.kind === 'explosion' ? alpha + 0.3 : 1), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }

  function drawFloatingTexts() {
    ctx.font = 'bold 13px Consolas, monospace';
    ctx.textAlign = 'center';
    for (let i = 0; i < floatingTexts.length; i++) {
      const ft = floatingTexts[i];
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.fillStyle = '#000';
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;
  }

  function drawCrosshair() {
    const mx = mouse.screenX;
    const my = mouse.screenY;
    const wState = player.weapons[player.currentWeapon];
    const wDef = WEAPON_DEFS[player.currentWeapon];
    const spreadGap = 8 + wDef.spread * 28 + player.recoilKick * 1.4;

    ctx.save();
    ctx.translate(mx, my);

    ctx.strokeStyle = 'rgba(249, 115, 22, 0.92)';
    ctx.lineWidth = 2;

    // 4 traços táticos
    ctx.beginPath();
    ctx.moveTo(-spreadGap - 7, 0);
    ctx.lineTo(-spreadGap, 0);
    ctx.moveTo(spreadGap, 0);
    ctx.lineTo(spreadGap + 7, 0);
    ctx.moveTo(0, -spreadGap - 7);
    ctx.lineTo(0, -spreadGap);
    ctx.moveTo(0, spreadGap);
    ctx.lineTo(0, spreadGap + 7);
    ctx.stroke();

    // Ponto central
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, Math.PI * 2);
    ctx.fill();

    // Arco de recarga ao redor da mira
    if (wState.reloading) {
      const progress = clamp(1 - wState.reloadTimer / wDef.reloadTime, 0, 1);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 18, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawMinimap() {
    const mw = minimapCanvas.width;
    const mh = minimapCanvas.height;
    const sx = mw / WORLD_W;
    const sy = mh / WORLD_H;

    mmCtx.clearRect(0, 0, mw, mh);
    mmCtx.fillStyle = 'rgba(10, 16, 12, 0.92)';
    mmCtx.fillRect(0, 0, mw, mh);

    // Obstáculos
    mmCtx.fillStyle = 'rgba(120, 130, 115, 0.45)';
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      if (o.shape === 'rect') {
        mmCtx.fillRect(o.x * sx, o.y * sy, Math.max(2, o.w * sx), Math.max(2, o.h * sy));
      } else {
        mmCtx.beginPath();
        mmCtx.arc(o.x * sx, o.y * sy, 2, 0, Math.PI * 2);
        mmCtx.fill();
      }
    }

    // Inimigos
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      mmCtx.fillStyle = e.type === 'tank' ? '#ef4444' : e.type === 'runner' ? '#f97316' : '#fca5a5';
      mmCtx.beginPath();
      mmCtx.arc(e.x * sx, e.y * sy, e.type === 'tank' ? 3 : 2, 0, Math.PI * 2);
      mmCtx.fill();
    }

    // Jogador
    if (player) {
      mmCtx.fillStyle = '#84cc16';
      mmCtx.beginPath();
      mmCtx.arc(player.x * sx, player.y * sy, 3.5, 0, Math.PI * 2);
      mmCtx.fill();
    }
  }

  function drawMenuAtmosphere() {
    // Brasas subindo no fundo animado do menu
    for (let i = 0; i < menuEmbers.length; i++) {
      const em = menuEmbers[i];
      ctx.globalAlpha = em.alpha;
      ctx.fillStyle = em.color;
      ctx.beginPath();
      ctx.arc(em.x, em.y, em.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function updateMenuBackground(dt, timeSec) {
    // Câmera fazendo varredura tática pelo campo de batalha
    camera.x = WORLD_W / 2 + Math.cos(timeSec * 0.14) * 420;
    camera.y = WORLD_H / 2 + Math.sin(timeSec * 0.19) * 280;
    camera.shake = 0;

    if (menuEmbers.length < 48 && Math.random() < 0.5) {
      menuEmbers.push({
        x: Math.random() * viewW,
        y: viewH + 10,
        vx: randRange(-18, 22),
        vy: randRange(-65, -25),
        size: randRange(1.2, 3.2),
        alpha: randRange(0.35, 0.85),
        color: Math.random() < 0.7 ? '#f97316' : '#fbbf24'
      });
    }

    for (let i = menuEmbers.length - 1; i >= 0; i--) {
      const em = menuEmbers[i];
      em.x += em.vx * dt;
      em.y += em.vy * dt;
      em.alpha -= dt * 0.12;
      if (em.y < -10 || em.alpha <= 0) {
        menuEmbers.splice(i, 1);
      }
    }
  }

  // ==========================================================================
  // SINCRONIZAÇÃO DA INTERFACE (HUD, BOTÕES E CONFIGURAÇÕES)
  // ==========================================================================
  function syncHUD() {
    if (!player) return;

    const hpPct = clamp((player.hp / player.maxHp) * 100, 0, 100);
    dom.hudOperatorName.textContent = `${player.operator.name.toUpperCase()} • ${player.operator.codename}`;
    dom.hpValue.textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;
    dom.hpBarFill.style.width = `${hpPct}%`;
    dom.hpBarLag.style.width = `${hpPct}%`;
    dom.hpBarFill.classList.toggle('low', hpPct <= 30);
    dom.hpBarFill.classList.toggle('mid', hpPct > 30 && hpPct <= 60);

    dom.hudScore.textContent = stats.score.toLocaleString('pt-BR');
    dom.hudKills.textContent = stats.kills.toLocaleString('pt-BR');
    dom.hudWave.textContent = stats.wave;
    dom.hudEnemies.textContent = enemies.length + waveState.spawnQueue.length;

    const wDef = WEAPON_DEFS[player.currentWeapon];
    const wState = player.weapons[player.currentWeapon];
    dom.hudWeaponName.textContent = wDef.fullName;
    dom.hudAmmoCurrent.textContent = wState.ammo;
    dom.hudAmmoCurrent.classList.toggle('empty', wState.ammo === 0);
    dom.hudAmmoReserve.textContent = wState.reserve === Infinity ? '∞' : wState.reserve;

    dom.hudReloadBadge.classList.toggle('hidden', !wState.reloading);
    if (!wState.reloading) {
      dom.hudReloadFill.style.width = '0%';
    }
  }

  function syncWeaponSlotsUI() {
    if (!player) return;
    dom.weaponSlots.forEach((btn, idx) => {
      if (!btn) return;
      const unlocked = player.weapons[idx].unlocked;
      btn.classList.toggle('locked', !unlocked);
      btn.classList.toggle('active', unlocked && player.currentWeapon === idx);
      const statusEl = dom.slotStatuses[idx];
      if (statusEl) {
        statusEl.textContent = unlocked ? 'Disponível' : `Onda ${WEAPON_DEFS[idx].unlockWave}`;
      }
    });
  }

  function renderLobbySelectors() {
    if (dom.operatorList) {
      dom.operatorList.innerHTML = '';
      OPERATOR_DEFS.forEach((op) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `select-card${selectedLoadout.operatorId === op.id ? ' selected' : ''}`;
        btn.dataset.operatorId = String(op.id);
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(selectedLoadout.operatorId === op.id));
        btn.innerHTML = `
          <div class="select-card-top">
            <span class="select-card-title">${op.name}</span>
            <span class="op-swatch" style="background:${op.helmetColor}; box-shadow: 0 0 8px ${op.visorColor}"></span>
          </div>
          <span class="select-card-sub">${op.perkLabel}</span>
          <span class="select-card-desc">${op.desc}</span>
        `;
        btn.addEventListener('click', () => {
          sound.init();
          selectedLoadout.operatorId = op.id;
          safeSetStorage(STORAGE_KEYS.LOADOUT, selectedLoadout);
          renderLobbySelectors();
        });
        dom.operatorList.appendChild(btn);
      });
    }

    if (dom.weaponSelectList) {
      dom.weaponSelectList.innerHTML = '';
      WEAPON_DEFS.forEach((w) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `select-card${selectedLoadout.startWeaponId === w.id ? ' selected' : ''}`;
        btn.dataset.weaponId = String(w.id);
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(selectedLoadout.startWeaponId === w.id));
        btn.innerHTML = `
          <div class="select-card-top">
            <span class="select-card-title">${w.name}</span>
            <span class="op-swatch" style="background:${w.color}"></span>
          </div>
          <span class="select-card-sub">Dano ${w.damage}${w.pellets > 1 ? `×${w.pellets}` : ''}</span>
          <span class="select-card-desc">${w.shortDesc}</span>
        `;
        btn.addEventListener('click', () => {
          sound.init();
          selectedLoadout.startWeaponId = w.id;
          safeSetStorage(STORAGE_KEYS.LOADOUT, selectedLoadout);
          renderLobbySelectors();
        });
        dom.weaponSelectList.appendChild(btn);
      });
    }
  }

  function loadLoadout() {
    const saved = safeGetStorage(STORAGE_KEYS.LOADOUT, null);
    if (saved && typeof saved === 'object') {
      const opId = Number(saved.operatorId);
      const wId = Number(saved.startWeaponId);
      if (opId >= 0 && opId < OPERATOR_DEFS.length) selectedLoadout.operatorId = opId;
      if (wId >= 0 && wId < WEAPON_DEFS.length) selectedLoadout.startWeaponId = wId;
    }
    renderLobbySelectors();
  }

  function syncSoundUI() {
    const s = sound.settings;
    const musicActive = s.soundEnabled && s.musicEnabled;
    dom.musicToggleDot.classList.toggle('on', musicActive);
    dom.musicToggleText.textContent = musicActive ? 'MÚSICA: LIGADA' : 'MÚSICA: DESLIGADA';

    dom.iconHudSoundOn.classList.toggle('hidden', !s.soundEnabled);
    dom.iconHudSoundOff.classList.toggle('hidden', s.soundEnabled);
    dom.btnPauseSound.textContent = s.soundEnabled ? 'SOM: LIGADO' : 'SOM: DESLIGADO';

    dom.optSoundEnabled.checked = s.soundEnabled;
    dom.optSfxVolume.value = Math.round(s.sfxVolume * 100);
    dom.optSfxVal.textContent = `${Math.round(s.sfxVolume * 100)}%`;
    dom.optMusicVolume.value = Math.round(s.musicVolume * 100);
    dom.optMusicVal.textContent = `${Math.round(s.musicVolume * 100)}%`;
    dom.optSensitivity.value = s.sensitivity.toFixed(1);
    dom.optSensVal.textContent = `${s.sensitivity.toFixed(1)}x`;
    dom.optTouchControls.value = s.touchControls;
  }

  function updateTouchVisibility() {
    if (gameMode !== 'playing') {
      dom.mobileControls.classList.add('hidden');
      return;
    }
    const mode = sound.settings.touchControls;
    const show = mode === 'on' || (mode === 'auto' && isTouchDevice);
    dom.mobileControls.classList.toggle('hidden', !show);
  }

  function saveSettings() {
    safeSetStorage(STORAGE_KEYS.SETTINGS, sound.settings);
    sound.applyVolumes();
    syncSoundUI();
    updateTouchVisibility();
  }

  function loadSettings() {
    const saved = safeGetStorage(STORAGE_KEYS.SETTINGS, null);
    if (saved && typeof saved === 'object') {
      sound.settings.soundEnabled = saved.soundEnabled !== false;
      sound.settings.musicEnabled = saved.musicEnabled !== false;
      sound.settings.sfxVolume = clamp(Number(saved.sfxVolume ?? 0.8), 0, 1);
      sound.settings.musicVolume = clamp(Number(saved.musicVolume ?? 0.55), 0, 1);
      sound.settings.sensitivity = clamp(Number(saved.sensitivity ?? 1.0), 0.4, 2.0);
      sound.settings.touchControls = ['auto', 'on', 'off'].includes(saved.touchControls)
        ? saved.touchControls
        : 'auto';
    }
    syncSoundUI();
  }

  // ==========================================================================
  // PAUSA E NAVEGAÇÃO ENTRE TELAS
  // ==========================================================================
  function togglePause() {
    if (gameMode === 'playing') {
      gameMode = 'paused';
      mouse.down = false;
      joysticks.aim.firing = false;
      dom.pauseModal.classList.remove('hidden');
      dom.mobileControls.classList.add('hidden');
    } else if (gameMode === 'paused') {
      gameMode = 'playing';
      dom.pauseModal.classList.add('hidden');
      updateTouchVisibility();
    }
  }

  function returnToMainMenu() {
    gameMode = 'menu';
    mouse.down = false;
    joysticks.aim.firing = false;
    dom.hud.classList.add('hidden');
    dom.mobileControls.classList.add('hidden');
    dom.pauseModal.classList.add('hidden');
    dom.gameOverModal.classList.add('hidden');
    dom.startScreen.classList.remove('hidden');
    dom.menuHighScore.textContent = `${highScore.toLocaleString('pt-BR')} PTS`;
  }

  // ==========================================================================
  // EVENTOS DE ENTRADA (TECLADO, MOUSE E TOUCH MOBILE)
  // ==========================================================================
  function bindEvents() {
    window.addEventListener('resize', handleResize);

    // Teclado
    window.addEventListener('keydown', (e) => {
      keys[e.code] = true;

      if (e.code === 'Escape') {
        if (!dom.howToPlayModal.classList.contains('hidden')) {
          dom.howToPlayModal.classList.add('hidden');
          return;
        }
        if (!dom.settingsModal.classList.contains('hidden')) {
          dom.settingsModal.classList.add('hidden');
          return;
        }
        if (gameMode === 'playing' || gameMode === 'paused') {
          togglePause();
        }
        return;
      }

      if (gameMode !== 'playing') return;

      if (e.code === 'KeyR') startReload();
      if (e.code === 'Digit1') switchWeapon(0);
      if (e.code === 'Digit2') switchWeapon(1);
      if (e.code === 'Digit3') switchWeapon(2);
      if (e.code === 'Digit4') switchWeapon(3);
      if (e.code === 'Digit5') switchWeapon(4);
      if (e.code === 'Digit6') switchWeapon(5);
    });

    window.addEventListener('keyup', (e) => {
      keys[e.code] = false;
    });

    window.addEventListener('blur', () => {
      Object.keys(keys).forEach((k) => {
        keys[k] = false;
      });
      mouse.down = false;
    });

    // Mouse no Canvas
    canvas.addEventListener('mousemove', (e) => {
      mouse.screenX = e.clientX;
      mouse.screenY = e.clientY;
    });

    canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      sound.init();
      mouse.screenX = e.clientX;
      mouse.screenY = e.clientY;
      mouse.down = true;
      mouse.justPressed = true;
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) mouse.down = false;
    });

    // Troca de arma pela roda do mouse
    canvas.addEventListener('wheel', (e) => {
      if (gameMode !== 'playing' || !player) return;
      const unlockedIds = player.weapons.filter((w) => w.unlocked).map((w) => w.id);
      if (unlockedIds.length <= 1) return;
      const pos = unlockedIds.indexOf(player.currentWeapon);
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = unlockedIds[(pos + dir + unlockedIds.length) % unlockedIds.length];
      switchWeapon(next);
    }, { passive: true });

    // Detecção de dispositivo tátil + analógicos virtuais
    window.addEventListener('touchstart', () => {
      if (!isTouchDevice) {
        isTouchDevice = true;
        updateTouchVisibility();
      }
      sound.init();
    }, { passive: true });

    setupJoystick(dom.moveJoystickArea, dom.moveJoystickStick, joysticks.move, false);
    setupJoystick(dom.aimJoystickArea, dom.aimJoystickStick, joysticks.aim, true);

    dom.btnMobileReload.addEventListener('click', (e) => {
      e.stopPropagation();
      startReload();
    });

    // Slots de arma clicáveis no HUD
    dom.weaponSlots.forEach((btn, idx) => {
      btn.addEventListener('click', () => switchWeapon(idx));
    });

    // Botões do Menu Principal
    dom.btnPlay.addEventListener('click', startNewGame);

    dom.btnHowToPlay.addEventListener('click', () => {
      sound.init();
      dom.howToPlayModal.classList.remove('hidden');
    });
    dom.btnCloseHowTo.addEventListener('click', () => dom.howToPlayModal.classList.add('hidden'));
    dom.btnHowToOk.addEventListener('click', () => dom.howToPlayModal.classList.add('hidden'));

    dom.btnSettings.addEventListener('click', () => {
      sound.init();
      syncSoundUI();
      dom.settingsModal.classList.remove('hidden');
    });
    dom.btnCloseSettings.addEventListener('click', () => dom.settingsModal.classList.add('hidden'));
    dom.btnSaveSettings.addEventListener('click', () => {
      saveSettings();
      dom.settingsModal.classList.add('hidden');
    });

    dom.btnMusicToggle.addEventListener('click', () => {
      sound.init();
      sound.settings.musicEnabled = !sound.settings.musicEnabled;
      if (sound.settings.musicEnabled) {
        sound.settings.soundEnabled = true;
        sound.startMusic();
      }
      saveSettings();
    });

    // Controles de Configurações em tempo real
    dom.optSoundEnabled.addEventListener('change', (e) => {
      sound.settings.soundEnabled = e.target.checked;
      if (sound.settings.soundEnabled && sound.settings.musicEnabled) sound.startMusic();
      saveSettings();
    });
    dom.optSfxVolume.addEventListener('input', (e) => {
      sound.settings.sfxVolume = Number(e.target.value) / 100;
      saveSettings();
    });
    dom.optMusicVolume.addEventListener('input', (e) => {
      sound.settings.musicVolume = Number(e.target.value) / 100;
      saveSettings();
    });
    dom.optSensitivity.addEventListener('input', (e) => {
      sound.settings.sensitivity = Number(e.target.value);
      saveSettings();
    });
    dom.optTouchControls.addEventListener('change', (e) => {
      sound.settings.touchControls = e.target.value;
      saveSettings();
    });

    // HUD & Pausa
    dom.btnPause.addEventListener('click', togglePause);
    dom.btnHudMute.addEventListener('click', () => {
      sound.init();
      sound.settings.soundEnabled = !sound.settings.soundEnabled;
      saveSettings();
    });

    dom.btnResume.addEventListener('click', togglePause);
    dom.btnRestartFromPause.addEventListener('click', startNewGame);
    dom.btnPauseSound.addEventListener('click', () => {
      sound.init();
      sound.settings.soundEnabled = !sound.settings.soundEnabled;
      saveSettings();
    });
    dom.btnBackToMenu.addEventListener('click', returnToMainMenu);

    // Game Over
    dom.btnPlayAgain.addEventListener('click', startNewGame);
    dom.btnGoToMenu.addEventListener('click', returnToMainMenu);
  }

  function setupJoystick(areaEl, stickEl, stateObj, isAim) {
    const maxDist = 38;

    function updateStick(clientX, clientY) {
      const dx = clientX - stateObj.originX;
      const dy = clientY - stateObj.originY;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, maxDist);
      const angle = Math.atan2(dy, dx);

      const sx = dist > 0 ? Math.cos(angle) * clamped : 0;
      const sy = dist > 0 ? Math.sin(angle) * clamped : 0;
      stickEl.style.transform = `translate(${sx}px, ${sy}px)`;

      const sens = isAim ? sound.settings.sensitivity : 1;
      const mag = Math.min(1, (clamped / maxDist) * sens);
      stateObj.dx = dist > 0 ? Math.cos(angle) * mag : 0;
      stateObj.dy = dist > 0 ? Math.sin(angle) * mag : 0;

      if (isAim) {
        stateObj.firing = clamped > 14;
      }
    }

    areaEl.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (stateObj.active) return;
      const touch = e.changedTouches[0];
      const rect = areaEl.getBoundingClientRect();
      stateObj.active = true;
      stateObj.touchId = touch.identifier;
      stateObj.originX = rect.left + rect.width / 2;
      stateObj.originY = rect.top + rect.height / 2;
      updateStick(touch.clientX, touch.clientY);
    }, { passive: false });

    areaEl.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (!stateObj.active) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === stateObj.touchId) {
          updateStick(t.clientX, t.clientY);
          break;
        }
      }
    }, { passive: false });

    const endTouch = (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === stateObj.touchId) {
          stateObj.active = false;
          stateObj.touchId = null;
          stateObj.dx = 0;
          stateObj.dy = 0;
          if (isAim) stateObj.firing = false;
          stickEl.style.transform = 'translate(0px, 0px)';
          break;
        }
      }
    };

    areaEl.addEventListener('touchend', endTouch);
    areaEl.addEventListener('touchcancel', endTouch);
  }

  function handleResize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    updateTouchVisibility();
  }

  // ==========================================================================
  // LOOP PRINCIPAL (REQUESTANIMATIONFRAME)
  // ==========================================================================
  let lastTime = performance.now();

  function gameLoop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (gameMode === 'menu') {
      updateMenuBackground(dt, now / 1000);
    } else if (gameMode === 'playing') {
      updatePlaying(dt);
    }
    // Em 'paused' e 'gameover', a simulação fica congelada enquanto o menu está aberto

    render();
    window.requestAnimationFrame(gameLoop);
  }

  // ==========================================================================
  // INICIALIZAÇÃO DA APLICAÇÃO
  // ==========================================================================
  function bootstrap() {
    handleResize();
    buildMap();
    loadSettings();
    loadLoadout();
    dom.menuHighScore.textContent = `${highScore.toLocaleString('pt-BR')} PTS`;
    bindEvents();
    window.requestAnimationFrame(gameLoop);
  }

  bootstrap();
})();
