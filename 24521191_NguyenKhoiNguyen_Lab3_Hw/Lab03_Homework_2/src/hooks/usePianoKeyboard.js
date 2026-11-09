import { useEffect } from 'react';

// Physical keyboard mapping for Middle C octave (C4 to C5)
export const KEYBOARD_SHORTCUTS = Object.freeze({
  KeyA: 60, // C4
  KeyW: 61, // C#4
  KeyS: 62, // D4
  KeyE: 63, // D#4
  KeyD: 64, // E4
  KeyF: 65, // F4
  KeyT: 66, // F#4
  KeyG: 67, // G4
  KeyY: 68, // G#4
  KeyH: 69, // A4 (440Hz)
  KeyU: 70, // A#4
  KeyJ: 71, // B4
  KeyK: 72, // C5
});

export function usePianoKeyboard(onNoteOn, onNoteOff, isEnabled = true) {
  useEffect(() => {
    if (!isEnabled) return undefined;

    function handleKeyDown(event) {
      if (
        event.repeat ||
        event.isComposing ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey
      ) {
        return;
      }

      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [role="textbox"], [contenteditable]:not([contenteditable="false"])')
      ) {
        return;
      }

      const midi = KEYBOARD_SHORTCUTS[event.code];
      if (midi === undefined) return;

      event.preventDefault();
      onNoteOn(midi);
    }

    function handleKeyUp(event) {
      const midi = KEYBOARD_SHORTCUTS[event.code];
      if (midi === undefined) return;

      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [role="textbox"], [contenteditable]:not([contenteditable="false"])')
      ) {
        return;
      }

      event.preventDefault();
      onNoteOff(midi);
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onNoteOn, onNoteOff, isEnabled]);
}
