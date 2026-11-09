// FIFO Sequencer with Abortable Asynchronous Replay and Speed Scaling

export function abortableSleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const timerId = setTimeout(() => {
      resolve();
    }, ms);

    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timerId);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true }
    );
  });
}

export class FIFOSequencer {
  constructor(synth) {
    this.synth = synth;
    this.events = [];
    this.isRecording = false;
    this.isPlaying = false;
    this.speed = 1.0; // 0.5x, 1x, 2x
    this.recordStartTime = 0;
    this.lastEventTime = 0;
    this.pendingNotes = new Map(); // midi -> startTime
    this.abortController = null;
    this.onStateChange = null;
    this.onActiveNoteChange = null;
    this.disposed = false;
  }

  setSpeed(speed) {
    this.speed = Math.max(0.25, Math.min(4, speed));
  }

  startRecording() {
    if (this.disposed || this.isPlaying) return;
    this.stopPlayback();
    this.events = [];
    this.pendingNotes.clear();
    this.isRecording = true;
    this.recordStartTime = performance.now();
    this.lastEventTime = this.recordStartTime;
    this.notifyState();
  }

  stopRecording() {
    if (!this.isRecording) return;
    this.isRecording = false;
    this.pendingNotes.clear();
    this.notifyState();
  }

  clearEvents() {
    this.stopPlayback();
    this.events = [];
    this.pendingNotes.clear();
    this.notifyState();
  }

  recordNoteOn(note) {
    if (!this.isRecording || this.disposed) return;
    const now = performance.now();
    this.pendingNotes.set(note.midi, {
      startTime: now,
      deltaMs: Math.max(0, Math.round(now - this.lastEventTime)),
      note,
    });
    this.lastEventTime = now;
  }

  recordNoteOff(midi) {
    if (!this.isRecording || this.disposed) return;
    const pending = this.pendingNotes.get(midi);
    if (!pending) return;

    this.pendingNotes.delete(midi);
    const now = performance.now();
    const durationMs = Math.max(60, Math.round(now - pending.startTime));

    const event = {
      id: `evt-${this.events.length + 1}-${midi}`,
      midi: pending.note.midi,
      noteName: pending.note.noteName,
      freqHz: pending.note.freqHz,
      deltaMs: pending.deltaMs,
      durationMs,
    };

    this.events.push(Object.freeze(event));
    this.notifyState();
  }

  async play() {
    if (this.disposed || this.events.length === 0 || this.isPlaying) return;

    if (this.isRecording) {
      this.stopRecording();
    }

    this.isPlaying = true;
    this.abortController = new AbortController();
    const signal = this.abortController.signal;
    this.notifyState();

    try {
      for (let i = 0; i < this.events.length; i += 1) {
        if (signal.aborted) break;

        const event = this.events[i];
        // R09: Scale both interval delta and duration by current playback speed
        // Enforce safe minimum duration of 50ms to prevent click artifacts
        const scaledDelta = Math.max(0, event.deltaMs / this.speed);
        const scaledDuration = Math.max(50, event.durationMs / this.speed);

        if (scaledDelta > 0) {
          await abortableSleep(scaledDelta, signal);
        }

        if (signal.aborted) break;

        // Trigger note in audio synth and visual UI
        this.synth?.noteOn(event.midi, event.freqHz);
        this.onActiveNoteChange?.(event.midi, true);

        // Schedule note off after scaled duration (non-blocking for polyphonic overlap)
        void abortableSleep(scaledDuration, signal)
          .then(() => {
            this.synth?.noteOff(event.midi);
            this.onActiveNoteChange?.(event.midi, false);
          })
          .catch(() => {
            this.synth?.noteOff(event.midi);
            this.onActiveNoteChange?.(event.midi, false);
          });
      }

      // Allow tail release before finalizing playback status
      if (!signal.aborted) {
        await abortableSleep(400, signal);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Sequencer playback error:', err);
      }
    } finally {
      this.isPlaying = false;
      this.abortController = null;
      this.synth?.stopAllVoices();
      this.notifyState();
    }
  }

  stopPlayback() {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    this.isPlaying = false;
    this.synth?.stopAllVoices();
    this.notifyState();
  }

  notifyState() {
    this.onStateChange?.({
      isRecording: this.isRecording,
      isPlaying: this.isPlaying,
      eventCount: this.events.length,
      events: [...this.events],
      speed: this.speed,
    });
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.stopPlayback();
    this.stopRecording();
    this.events = [];
    this.pendingNotes.clear();
    this.onStateChange = null;
    this.onActiveNoteChange = null;
  }
}
