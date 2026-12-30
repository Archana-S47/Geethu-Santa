/* Procedural Web Audio Comedy Soundboard for INDIE SANTA */
(function () {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.muted = false;
      this.musicTimer = null;
      this.musicStep = 0;
      this.musicIntensity = 0; // 0..1 based on chasers
      this.musicPlaying = false;
      this.lastSqueak = 0;
    }

    ensure() {
      if (!this.ctx) {
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.36;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setMuted(flag) {
      this.muted = !!flag;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.36, this.ctx.currentTime, 0.02);
      }
    }

    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }

    // Small helper to play a shaped oscillator
    tone(freqStart, freqEnd, dur, type = "triangle", vol = 0.25, delay = 0) {
      const ctx = this.ensure();
      if (!ctx || this.muted) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(30, freqStart), now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + Math.min(0.015, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    noise(dur, filterFreq = 1200, vol = 0.16, type = "bandpass", delay = 0) {
      const ctx = this.ensure();
      if (!ctx || this.muted) return;
      const now = ctx.currentTime + delay;
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.setValueAtTime(filterFreq, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start(now);
      src.stop(now + dur + 0.02);
    }

    // Squeaky shopping cart wheel!
    cartSqueak(speedRatio = 1) {
      const ctx = this.ensure();
      if (!ctx || this.muted) return;
      const now = performance.now();
      const interval = Math.max(150, 420 - speedRatio * 240);
      if (now - this.lastSqueak < interval) return;
      this.lastSqueak = now;
      const base = 1850 + Math.random() * 550;
      this.tone(base, base * (0.86 + Math.random() * 0.28), 0.055, "sine", 0.045);
    }

    // Cartoon slide whistle YOINK!
    yoink() {
      this.tone(360, 1280, 0.14, "triangle", 0.28);
      this.tone(680, 1520, 0.11, "sine", 0.15, 0.04);
    }

    // Festive delivery chord + jingle!
    deliver(combo = 1) {
      const boost = Math.min(combo - 1, 6) * 40;
      const notes = [523.25 + boost, 659.25 + boost, 783.99 + boost, 1046.5 + boost];
      notes.forEach((n, i) => {
        this.tone(n, n * 1.01, 0.18, "triangle", 0.22, i * 0.055);
      });
      this.noise(0.18, 5200, 0.08, "highpass", 0.08);
    }

    // Hollow comedy BONK!
    bonk() {
      this.tone(520, 190, 0.1, "square", 0.24);
      this.tone(860, 260, 0.08, "triangle", 0.22, 0.01);
      this.noise(0.06, 900, 0.14, "bandpass");
    }

    // Yeet throw whoosh
    yeet() {
      this.tone(300, 620, 0.1, "sine", 0.14);
      this.noise(0.11, 1400, 0.12, "bandpass");
    }

    // Belly slide whoosh
    slide() {
      this.noise(0.24, 950, 0.2, "lowpass");
      this.tone(440, 210, 0.16, "triangle", 0.15);
    }

    // Slurp instant ramen + MSG Overdrive fanfare!
    ramenSlurp() {
      this.noise(0.22, 2400, 0.16, "bandpass");
      this.tone(240, 740, 0.2, "sawtooth", 0.09, 0.05);
      const fanfare = [523, 659, 784, 1046, 1318];
      fanfare.forEach((f, i) => this.tone(f, f, 0.12, "square", 0.11, 0.22 + i * 0.05));
    }

    // Neighbor spotted alert!
    alert(type = "karen") {
      if (type === "dog") {
        this.tone(620, 420, 0.06, "sawtooth", 0.14);
        this.tone(720, 440, 0.07, "sawtooth", 0.14, 0.085);
      } else if (type === "cop") {
        // Pea whistle trill
        for (let i = 0; i < 4; i++) {
          this.tone(2100, 2550, 0.04, "sine", 0.09, i * 0.045);
        }
      } else if (type === "reindeer") {
        this.tone(280, 150, 0.16, "sawtooth", 0.14);
      } else {
        this.tone(480, 920, 0.09, "triangle", 0.16);
      }
    }

    // Bowling pin bash while in Ramen Overdrive
    bowl() {
      this.tone(320, 960, 0.08, "square", 0.2);
      this.tone(180, 60, 0.18, "triangle", 0.3);
      this.noise(0.14, 3400, 0.18, "highpass");
    }

    // Slip on ice
    slip() {
      this.tone(900, 320, 0.14, "sine", 0.14);
      this.tone(360, 820, 0.12, "sine", 0.12, 0.12);
    }

    // Getting tackled (lose 1 dignity)
    hurt() {
      this.tone(220, 85, 0.22, "sawtooth", 0.24);
      this.noise(0.15, 650, 0.22, "lowpass");
      this.tone(540, 180, 0.18, "triangle", 0.18, 0.04);
    }

    // Shift complete jingle
    shiftWin() {
      const seq = [523.25, 659.25, 783.99, 659.25, 1046.5];
      const times = [0, 0.1, 0.2, 0.31, 0.42];
      seq.forEach((f, i) => {
        this.tone(f, f, i === seq.length - 1 ? 0.38 : 0.12, "triangle", 0.22, times[i]);
      });
      this.noise(0.25, 5800, 0.08, "highpass", 0.4);
    }

    // Sad trombone wah-wah-wah-WAAAAH
    gameOver() {
      const notes = [
        [293.66, 285, 0.26, 0.0],
        [277.18, 268, 0.26, 0.29],
        [261.63, 250, 0.26, 0.58],
        [246.94, 210, 0.72, 0.87],
      ];
      notes.forEach(([a, b, d, t]) => {
        this.tone(a, b, d, "sawtooth", 0.14, t);
        this.tone(a * 0.5, b * 0.5, d, "triangle", 0.12, t);
      });
    }

    // Dynamic festive chase groove!
    setMusicIntensity(level) {
      this.musicIntensity = Math.max(0, Math.min(1, level));
    }

    startMusic() {
      if (this.musicPlaying) return;
      this.ensure();
      this.musicPlaying = true;
      this.musicStep = 0;

      // Mischievous Christmas heist melody (Jingle Bells in sneaky swing!)
      const melody = [
        659, 659, 659, 0,
        659, 659, 659, 0,
        659, 784, 523, 587,
        659, 0, 0, 0,
        698, 698, 698, 698,
        698, 659, 659, 659,
        784, 784, 698, 587,
        523, 0, 392, 0,
      ];
      const bass = [
        131, 0, 196, 0,
        131, 0, 196, 0,
        131, 0, 196, 0,
        131, 0, 165, 196,
        175, 0, 131, 0,
        131, 0, 196, 0,
        196, 0, 147, 0,
        131, 0, 196, 131,
      ];

      const tick = () => {
        if (!this.musicPlaying) return;
        const step = this.musicStep % melody.length;
        if (!this.muted && this.ctx && this.ctx.state === "running") {
          const m = melody[step];
          const b = bass[step];
          if (b) this.tone(b, b * 0.98, 0.14, "triangle", 0.085);
          if (m && (this.musicIntensity > 0.15 || step % 2 === 0)) {
            this.tone(m, m, 0.09, "square", 0.032 + this.musicIntensity * 0.015);
          }
          // Sleigh bell hi-hat pulse
          if (step % 2 === 1 || this.musicIntensity > 0.55) {
            this.noise(0.035, 6800, 0.022 + this.musicIntensity * 0.025, "highpass");
          }
        }
        this.musicStep++;
        const tempoMs = Math.round(190 - this.musicIntensity * 48);
        this.musicTimer = setTimeout(tick, tempoMs);
      };
      tick();
    }

    stopMusic() {
      this.musicPlaying = false;
      if (this.musicTimer) {
        clearTimeout(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  window.sound = new SoundEngine();
})();
