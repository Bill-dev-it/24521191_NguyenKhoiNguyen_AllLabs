// The legacy A/S/D/F/J/K/L mapping is intentionally replaced by W/A/S/D/J/K/L.
export const DRUM_PADS = Object.freeze([
  { id: 'kick',  soundId: 'kick',  label: 'Kick',   code: 'KeyW', keyLabel: 'W', sampleUrl: '/sounds/kick.wav' },
  { id: 'snare', soundId: 'snare', label: 'Snare',  code: 'KeyA', keyLabel: 'A', sampleUrl: '/sounds/snare.wav' },
  { id: 'hihat', soundId: 'hihat', label: 'Hi-Hat', code: 'KeyS', keyLabel: 'S', sampleUrl: '/sounds/hihat.wav' },
  { id: 'clap',  soundId: 'clap',  label: 'Clap',   code: 'KeyD', keyLabel: 'D', sampleUrl: '/sounds/clap.wav' },
  { id: 'tom',   soundId: 'tom',   label: 'Tom',    code: 'KeyJ', keyLabel: 'J', sampleUrl: '/sounds/tom.wav' },
  { id: 'crash', soundId: 'crash', label: 'Crash',  code: 'KeyK', keyLabel: 'K', sampleUrl: '/sounds/crash.wav' },
  { id: 'ride',  soundId: 'ride',  label: 'Ride',   code: 'KeyL', keyLabel: 'L', sampleUrl: '/sounds/ride.wav' },
]);

export const PAD_BY_CODE = new Map(DRUM_PADS.map((pad) => [pad.code, pad]));
