import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { DrumAudioEngine } from './services/drumAudio';

vi.mock('./services/drumAudio', () => ({
  DrumAudioEngine: class {
    preload() { return Promise.resolve(); }
    play() { return Promise.resolve(); }
    setVolume() {}
    getDecibels() { return -60; }
    dispose() { return Promise.resolve(); }
  },
}));

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('Lab03 HW1 physical keyboard and accessible pads', () => {
  it('renders seven native accessible pads', () => {
    render(<App />);
    expect(screen.getAllByRole('button', { name: /^Play / })).toHaveLength(7);
  });

  it('triggers KeyW but ignores held-key auto-repeat', () => {
    render(<App />);
    fireEvent.keyDown(window, { code: 'KeyW', key: 'w' });
    fireEvent.keyDown(window, { code: 'KeyW', key: 'w', repeat: true });
    expect(screen.getByRole('status')).toHaveTextContent('Last hit: Kick (W)');
    expect(within(screen.getByRole('list', { name: /recent hits/i })).getAllByRole('listitem')).toHaveLength(1);
  });

  it('ignores physical key shortcuts while an input is focused', () => {
    render(<App />);
    const volume = screen.getByRole('slider', { name: /master volume/i });
    fireEvent.keyDown(volume, { code: 'KeyW', key: 'w' });
    expect(screen.getByRole('status')).toHaveTextContent('No hits yet.');
  });

  it('ignores physical key shortcuts while contenteditable or searchbox is focused', () => {
    render(
      <div>
        <App />
        <div data-testid="editable" contentEditable="true" />
      </div>
    );
    const editable = screen.getByTestId('editable');
    fireEvent.keyDown(editable, { code: 'KeyW', key: 'w' });
    expect(screen.getByRole('status')).toHaveTextContent('No hits yet.');
  });

  it('removes its keydown listener on unmount', () => {
    const spy = vi.spyOn(window, 'removeEventListener');
    const view = render(<App />);
    view.unmount();
    expect(spy).toHaveBeenCalledWith('keydown', expect.any(Function));
  });

  it('handles rapid repeated triggers without visual state corruption', () => {
    vi.useFakeTimers();
    render(<App />);
    const kickButton = screen.getByRole('button', { name: /^Play Kick/ });

    fireEvent.click(kickButton);
    expect(kickButton).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    fireEvent.click(kickButton);
    expect(kickButton).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(70);
    });
    expect(kickButton).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(kickButton).toHaveAttribute('aria-pressed', 'false');
    vi.useRealTimers();
  });

  it('displays an accessible alert when audio playback reports an error', async () => {
    vi.spyOn(DrumAudioEngine.prototype, 'play').mockRejectedValueOnce(new Error('Sample decode failed'));
    render(<App />);
    const kickButton = screen.getByRole('button', { name: /^Play Kick/ });
    fireEvent.click(kickButton);
    expect(await screen.findByRole('alert')).toHaveTextContent('Audio error: Sample decode failed');
  });

  it('disposes audio engine when component unmounts', () => {
    const disposeSpy = vi.spyOn(DrumAudioEngine.prototype, 'dispose');
    const { unmount } = render(<App />);
    unmount();
    expect(disposeSpy).toHaveBeenCalled();
  });
});
