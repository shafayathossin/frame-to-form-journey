export const kitchenAdvanceMs = 2500;

export function allowAutomaticPlayback(reducedMotion: boolean, saveData: boolean) {
  return !reducedMotion && !saveData;
}

export function mostVisibleVideo(entries: ReadonlyMap<HTMLVideoElement, number>) {
  let selected: HTMLVideoElement | null = null;
  let visibility = 0.5;
  for (const [video, ratio] of entries) {
    if (ratio >= visibility) {
      selected = video;
      visibility = ratio;
    }
  }
  return selected;
}