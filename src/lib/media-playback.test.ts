import { describe, expect, it } from 'vitest';
import { allowAutomaticPlayback, kitchenAdvanceMs, mostVisibleVideo } from './media-playback';

describe('Automatic media playback', () => {
  it('advances kitchen highlights every 2.5 seconds', () => expect(kitchenAdvanceMs).toBe(2500));
  it('disables automatic playback for reduced motion', () => expect(allowAutomaticPlayback(true, false)).toBe(false));
  it('disables automatic playback for data saving', () => expect(allowAutomaticPlayback(false, true)).toBe(false));
  it('allows ordinary automatic playback', () => expect(allowAutomaticPlayback(false, false)).toBe(true));
  it('selects only the most visible video', () => {
    const first = {} as HTMLVideoElement;
    const second = {} as HTMLVideoElement;
    expect(mostVisibleVideo(new Map([[first, 0.6], [second, 0.9]]))).toBe(second);
  });
  it('plays no video below half visibility', () => expect(mostVisibleVideo(new Map([[{} as HTMLVideoElement, 0.4]]))).toBe(null));
});