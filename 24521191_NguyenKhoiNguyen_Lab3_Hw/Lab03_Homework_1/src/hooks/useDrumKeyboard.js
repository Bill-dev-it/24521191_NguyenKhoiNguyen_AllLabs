import { useEffect } from 'react';

export function useDrumKeyboard(padMap, onTriggerPad, isEnabled = true) {
  useEffect(() => {
    if (!isEnabled) return undefined;

    function onKeyDown(event) {
      if (
        event.repeat || event.isComposing ||
        event.ctrlKey || event.altKey || event.metaKey
      ) return;

      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [role="textbox"], [role="searchbox"], [role="combobox"], [contenteditable]:not([contenteditable="false"])')
      ) return;

      const pad = padMap.get(event.code);
      if (!pad) return;

      event.preventDefault();
      onTriggerPad(pad);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [padMap, onTriggerPad, isEnabled]);
}
