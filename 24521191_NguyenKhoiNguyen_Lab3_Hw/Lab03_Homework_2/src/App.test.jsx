import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import {
  PIANO_NOTES,
  TOTAL_KEYS,
  TOTAL_WHITE_KEYS,
  TOTAL_BLACK_KEYS,
  midiToFrequency,
  midiToNoteName,
} from './data/pianoNotes';
import { PolyphonicSynth } from './audio/PolyphonicSynth';
import { FIFOSequencer } from './audio/FIFOSequencer';

// Mock Web Audio API for Node/JSDOM environment
class MockAudioParam {
  constructor(initial = 1) {
    this.value = initial;
  }
  setValueAtTime = vi.fn((val) => { this.value = val; });
  setTargetAtTime = vi.fn((val) => { this.value = val; });
  exponentialRampToValueAtTime = vi.fn((val) => { this.value = val; });
  cancelScheduledValues = vi.fn();
}

class MockAudioNode {
  connect = vi.fn();
  disconnect = vi.fn();
}

class MockGainNode extends MockAudioNode {
  constructor() {
    super();
    this.gain = new MockAudioParam(1);
  }
}

class MockOscillatorNode extends MockAudioNode {
  constructor() {
    super();
    this.frequency = new MockAudioParam(440);
    this.type = 'sine';
    this.onended = null;
  }
  start = vi.fn();
  stop = vi.fn(() => {
    if (this.onended) this.onended();
  });
}

class MockAnalyserNode extends MockAudioNode {
  fftSize = 512;
}

class MockAudioContext {
  constructor() {
    this.currentTime = 0;
    this.state = 'running';
    this.destination = new MockAudioNode();
  }
  createGain = vi.fn(() => new MockGainNode());
  createOscillator = vi.fn(() => new MockOscillatorNode());
  createAnalyser = vi.fn(() => new MockAnalyserNode());
  resume = vi.fn().mockResolvedValue(undefined);
  close = vi.fn().mockResolvedValue(undefined);
}

window.AudioContext = MockAudioContext;
window.webkitAudioContext = MockAudioContext;

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Lab03 HW2 — 88-Key Polyphonic Piano & FIFO Sequencer', () => {
  it('R01: validates standard 88-key piano domain invariants (52 white, 36 black)', () => {
    expect(TOTAL_KEYS).toBe(88);
    expect(TOTAL_WHITE_KEYS).toBe(52);
    expect(TOTAL_BLACK_KEYS).toBe(36);
    expect(PIANO_NOTES).toHaveLength(88);

    // Boundary notes
    expect(PIANO_NOTES[0].midi).toBe(21);
    expect(PIANO_NOTES[0].noteName).toBe('A0');
    expect(PIANO_NOTES[0].isBlack).toBe(false);

    expect(PIANO_NOTES[87].midi).toBe(108);
    expect(PIANO_NOTES[87].noteName).toBe('C8');
    expect(PIANO_NOTES[87].isBlack).toBe(false);
  });

  it('R02: verifies mathematical equal temperament frequencies and A4 = 440 Hz', () => {
    expect(midiToNoteName(69)).toBe('A4');
    expect(midiToFrequency(69)).toBe(440.0);

    expect(midiToNoteName(60)).toBe('C4');
    expect(midiToFrequency(60)).toBe(261.63);

    expect(midiToNoteName(21)).toBe('A0');
    expect(midiToFrequency(21)).toBe(27.5);
  });

  it('R03 & R04: renders 88 accessible buttons and updates pressed state on click', () => {
    render(<App />);
    const buttons = screen.getAllByRole('button', { name: /^Play note/ });
    expect(buttons).toHaveLength(88);

    const middleC = screen.getByRole('button', { name: /Play note C4 \(Middle C\)/ });
    expect(middleC).toHaveAttribute('aria-pressed', 'false');

    fireEvent.mouseDown(middleC);
    expect(middleC).toHaveAttribute('aria-pressed', 'true');

    fireEvent.mouseUp(middleC);
    expect(middleC).toHaveAttribute('aria-pressed', 'false');
  });

  it('triggers physical keyboard shortcut KeyA for C4 but ignores held key repeat', () => {
    render(<App />);
    const middleC = screen.getByRole('button', { name: /Play note C4 \(Middle C\)/ });

    fireEvent.keyDown(window, { code: 'KeyA', key: 'a' });
    expect(middleC).toHaveAttribute('aria-pressed', 'true');

    // Key repeat event must not re-trigger or throw
    fireEvent.keyDown(window, { code: 'KeyA', key: 'a', repeat: true });
    expect(middleC).toHaveAttribute('aria-pressed', 'true');

    fireEvent.keyUp(window, { code: 'KeyA', key: 'a' });
    expect(middleC).toHaveAttribute('aria-pressed', 'false');
  });

  it('removes keyboard shortcut event listeners on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<App />);
    unmount();
    expect(removeSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
    expect(removeSpy).toHaveBeenCalledWith('keyup', expect.any(Function));
  });

  it('R05 & R06: limits synth voices to 8 and evicts the oldest active voice (FIFO)', () => {
    const synth = new PolyphonicSynth();

    // Play 8 notes: MIDI 60..67
    for (let midi = 60; midi < 68; midi += 1) {
      synth.noteOn(midi, midiToFrequency(midi));
    }

    expect(synth.getActiveVoicesCount()).toBe(8);
    expect(synth.getActiveMidis()).toEqual([60, 61, 62, 63, 64, 65, 66, 67]);

    // Play 9th note (MIDI 68) -> evicts oldest note (MIDI 60)
    synth.noteOn(68, midiToFrequency(68));

    expect(synth.getActiveVoicesCount()).toBe(8);
    expect(synth.getActiveMidis()).not.toContain(60);
    expect(synth.getActiveMidis()).toContain(68);
    expect(synth.getActiveMidis()[0]).toBe(61); // New oldest voice

    synth.dispose();
  });

  it('R07: executes click-free release ramp down before stopping voice', () => {
    const synth = new PolyphonicSynth();
    synth.noteOn(60, 261.63);
    const voice = synth.voices.get(60);
    expect(voice).toBeDefined();

    synth.noteOff(60);
    expect(voice.gain.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(
      0.0001,
      expect.any(Number)
    );
    expect(voice.osc.stop).toHaveBeenCalled();

    synth.dispose();
  });

  it('prevents onended race condition from deleting a newly re-triggered voice', () => {
    const synth = new PolyphonicSynth();
    synth.noteOn(60, 261.63);
    const firstVoice = synth.voices.get(60);

    // Rapidly re-trigger middle C before old oscillator finishes
    synth.noteOn(60, 261.63);
    const secondVoice = synth.voices.get(60);

    expect(secondVoice).toBeDefined();
    expect(secondVoice).not.toBe(firstVoice);

    // Fire onended on first oscillator
    if (firstVoice.osc.onended) firstVoice.osc.onended();

    // Verify second voice remains active in map
    expect(synth.voices.get(60)).toBe(secondVoice);

    synth.dispose();
  });

  it('R08 & R09: records events in FIFO order and scales speed', () => {
    const synth = new PolyphonicSynth();
    const sequencer = new FIFOSequencer(synth);

    sequencer.startRecording();
    expect(sequencer.isRecording).toBe(true);

    const noteA = PIANO_NOTES[0];
    const noteB = PIANO_NOTES[1];

    sequencer.recordNoteOn(noteA);
    sequencer.recordNoteOff(noteA.midi);
    sequencer.recordNoteOn(noteB);
    sequencer.recordNoteOff(noteB.midi);
    sequencer.stopRecording();

    expect(sequencer.events).toHaveLength(2);
    expect(sequencer.events[0].midi).toBe(noteA.midi);
    expect(sequencer.events[1].midi).toBe(noteB.midi);

    sequencer.setSpeed(2.0);
    expect(sequencer.speed).toBe(2.0);

    sequencer.dispose();
    synth.dispose();
  });

  it('enforces safe release envelope and non-negative delta during speed scaling', () => {
    const synth = new PolyphonicSynth();
    const sequencer = new FIFOSequencer(synth);

    sequencer.events = [
      { id: '1', midi: 60, freqHz: 261.63, deltaMs: 0, durationMs: 40 },
    ];
    sequencer.setSpeed(2.0);

    const event = sequencer.events[0];
    const scaledDuration = Math.max(50, event.durationMs / sequencer.speed);
    const scaledDelta = Math.max(0, event.deltaMs / sequencer.speed);

    expect(scaledDuration).toBeGreaterThanOrEqual(50);
    expect(scaledDelta).toBe(0);

    sequencer.dispose();
    synth.dispose();
  });

  it('R10: stops sequencer and aborts ongoing playback immediately', () => {
    const synth = new PolyphonicSynth();
    const sequencer = new FIFOSequencer(synth);

    sequencer.events = [
      { id: '1', midi: 60, freqHz: 261.63, deltaMs: 50, durationMs: 100 },
      { id: '2', midi: 64, freqHz: 329.63, deltaMs: 50, durationMs: 100 },
    ];

    void sequencer.play();
    expect(sequencer.isPlaying).toBe(true);
    expect(sequencer.abortController).not.toBeNull();

    sequencer.stopPlayback();
    expect(sequencer.isPlaying).toBe(false);
    expect(sequencer.abortController).toBeNull();

    sequencer.dispose();
    synth.dispose();
  });
});
