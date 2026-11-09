// Polyphonic Synthesizer with 8-Voice FIFO Voice Stealing and Click-Free Release

export const MAX_VOICES = 8;

export class PolyphonicSynth {
  constructor() {
    this.context = null;
    this.masterGain = null;
    this.analyser = null;
    this.voices = new Map(); // Preserves FIFO insertion order: midi -> voice
    this.masterVolume = 0.5;
    this.waveform = 'triangle'; // Rich harmonics without harshness
    this.disposed = false;
  }

  ensureContext() {
    if (this.disposed) throw new Error('PolyphonicSynth has been disposed');

    if (!this.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Web Audio API is not supported in this browser');

      const context = new AudioContextClass();
      const master = context.createGain();
      const analyser = context.createAnalyser();

      analyser.fftSize = 512;
      master.gain.value = this.masterVolume;
      master.connect(analyser);
      analyser.connect(context.destination);

      this.context = context;
      this.masterGain = master;
      this.analyser = analyser;
    }

    return this.context;
  }

  async resumeContext() {
    if (this.disposed) return;
    const context = this.ensureContext();
    if (context.state === 'suspended') {
      try {
        await context.resume();
      } catch (err) {
        console.warn('AudioContext resume deferred until user gesture:', err);
      }
    }
  }

  setMasterVolume(volume) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    if (this.masterGain && this.context && this.context.state === 'running') {
      this.masterGain.gain.setTargetAtTime(this.masterVolume, this.context.currentTime, 0.015);
    }
  }

  setWaveform(type) {
    this.waveform = type;
  }

  noteOn(midi, freqHz) {
    if (this.disposed) return;
    const context = this.ensureContext();
    void this.resumeContext();

    // If note is already active, release it cleanly first
    if (this.voices.has(midi)) {
      this.noteOff(midi, true);
    }

    // R06: FIFO Voice Stealing — if 8 voices are active, evict the oldest (first key in Map)
    if (this.voices.size >= MAX_VOICES) {
      const oldestMidi = this.voices.keys().next().value;
      if (oldestMidi !== undefined) {
        this.noteOff(oldestMidi, true); // Immediate eviction release
      }
    }

    const now = context.currentTime;
    const osc = context.createOscillator();
    const voiceGain = context.createGain();

    osc.type = this.waveform;
    osc.frequency.setValueAtTime(freqHz, now);

    // Click-free exponential attack envelope: start from 0.0001 to prevent speaker pop
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.exponentialRampToValueAtTime(0.28, now + 0.012);
    voiceGain.gain.exponentialRampToValueAtTime(0.18, now + 0.12);

    osc.connect(voiceGain);
    voiceGain.connect(this.masterGain);

    const voice = {
      midi,
      freqHz,
      osc,
      gain: voiceGain,
      startTime: now,
    };

    osc.onended = () => {
      try {
        osc.disconnect();
        voiceGain.disconnect();
      } catch {
        // Safe disconnection fallback
      }
    };

    osc.start(now);
    this.voices.set(midi, voice);
  }

  noteOff(midi, immediate = false) {
    if (this.disposed || !this.voices.has(midi)) return;

    const voice = this.voices.get(midi);
    this.voices.delete(midi);

    const context = this.context;
    if (!context || context.state === 'closed') return;

    const now = context.currentTime;
    const releaseDuration = immediate ? 0.025 : 0.18; // Seconds

    // R07: Click-free release ramp down to 0.0001
    try {
      voice.gain.gain.cancelScheduledValues(now);
      const currentGain = Math.max(0.0001, voice.gain.gain.value);
      voice.gain.gain.setValueAtTime(currentGain, now);
      voice.gain.gain.exponentialRampToValueAtTime(0.0001, now + releaseDuration);
      voice.osc.stop(now + releaseDuration + 0.01);
    } catch {
      try {
        voice.osc.stop();
      } catch {
        // Ignored if already stopped
      }
    }
  }

  stopAllVoices() {
    for (const midi of Array.from(this.voices.keys())) {
      this.noteOff(midi, true);
    }
    this.voices.clear();
  }

  getActiveVoicesCount() {
    return this.voices.size;
  }

  getActiveMidis() {
    return Array.from(this.voices.keys());
  }

  async dispose() {
    if (this.disposed) return;
    this.disposed = true;

    this.stopAllVoices();

    if (this.masterGain) {
      try { this.masterGain.disconnect(); } catch { /* Ignore */ }
      this.masterGain = null;
    }

    if (this.analyser) {
      try { this.analyser.disconnect(); } catch { /* Ignore */ }
      this.analyser = null;
    }

    if (this.context && this.context.state !== 'closed') {
      try {
        await this.context.close();
      } catch {
        // Ignore close race
      }
      this.context = null;
    }
  }
}
