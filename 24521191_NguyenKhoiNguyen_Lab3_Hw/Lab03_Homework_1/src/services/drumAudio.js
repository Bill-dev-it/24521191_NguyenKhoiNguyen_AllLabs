// dBFS: digital signal level, NOT a calibrated sound-pressure meter (dB SPL).
export class DrumAudioEngine {
  constructor() {
    this.context = null;
    this.master = null;
    this.analyser = null;
    this.timeData = null;
    this.volume = 0.65;
    this.buffers = new Map();
    this.pending = new Map();
    this.active = new Set();
    this.abortController = new AbortController();
    this.disposed = false;
  }

  ensureContext() {
    if (this.disposed) throw new Error('Audio engine has been disposed');
    if (!this.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Web Audio API is not supported');

      const context = new AudioContextClass();
      const master = context.createGain();
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      master.gain.value = this.volume;
      master.connect(analyser);
      analyser.connect(context.destination);

      this.context = context;
      this.master = master;
      this.analyser = analyser;
      this.timeData = new Float32Array(analyser.fftSize);
    }
    return this.context;
  }

  async loadSample(pad) {
    if (this.buffers.has(pad.id)) return this.buffers.get(pad.id);
    if (this.pending.has(pad.id)) return this.pending.get(pad.id);

    const context = this.ensureContext();
    const loading = (async () => {
      const response = await fetch(pad.sampleUrl, {
        signal: this.abortController.signal,
      });
      if (!response.ok) throw new Error(`Could not load ${pad.sampleUrl}: HTTP ${response.status}`);
      const bytes = await response.arrayBuffer();
      if (this.disposed || context.state === 'closed') throw new Error('Audio was disposed before sample loaded');
      const audioBuffer = await context.decodeAudioData(bytes);
      if (this.disposed) throw new Error('Audio was disposed before sample loaded');
      this.buffers.set(pad.id, audioBuffer);
      return audioBuffer;
    })();

    this.pending.set(pad.id, loading);
    try {
      return await loading;
    } finally {
      this.pending.delete(pad.id);
    }
  }

  async preload(pads) {
    const results = await Promise.allSettled(pads.map((pad) => this.loadSample(pad)));
    if (!this.disposed) {
      const failures = results.filter((result) => result.status === 'rejected');
      if (failures.length) console.warn(`${failures.length} drum sample(s) failed to preload`);
    }
  }

  async play(pad) {
    if (this.disposed) return;
    const context = this.ensureContext();
    // Resume is invoked during the pointer/keyboard gesture, before awaiting samples.
    const resume = (async () => {
      if (context.state === 'suspended') {
        try {
          await context.resume();
        } catch (err) {
          console.warn('AudioContext resume deferred until user interaction:', err);
        }
      }
    })();
    const [, buffer] = await Promise.all([resume, this.loadSample(pad)]);
    if (this.disposed || !this.master || !this.context || this.context.state === 'closed') return;

    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(this.master);
    this.active.add(source);
    source.onended = () => {
      this.active.delete(source);
      source.disconnect();
    };
    source.start();
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.master && this.context && this.context.state === 'running') {
      this.master.gain.setTargetAtTime(this.volume, this.context.currentTime, 0.015);
    }
  }

  getDecibels() {
    if (!this.analyser || !this.timeData || this.context?.state !== 'running') return -60;
    this.analyser.getFloatTimeDomainData(this.timeData);
    let sumSquares = 0;
    for (const sample of this.timeData) sumSquares += sample * sample;
    const rms = Math.sqrt(sumSquares / this.timeData.length);
    return Math.max(-60, Math.min(0, Math.round(20 * Math.log10(Math.max(rms, 0.001)))));
  }

  async dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.abortController.abort();
    for (const source of this.active) {
      source.onended = null;
      try { source.stop(); } catch { /* It may have stopped already. */ }
      source.disconnect();
    }
    this.active.clear();
    this.buffers.clear();
    this.pending.clear();
    this.master?.disconnect();
    this.analyser?.disconnect();
    const context = this.context;
    this.context = null;
    if (context && context.state !== 'closed') await context.close();
  }
}
