export type SpaceMode = 'earth' | 'deep-space';
export const SPACE_MODE_KEY = 'hp-portfolio-space-mode';

export function getSpaceMode(): SpaceMode {
  return document.documentElement.dataset.spaceMode === 'deep-space' ? 'deep-space' : 'earth';
}

export function applySpaceMode(mode: SpaceMode, persist = true) {
  document.documentElement.dataset.spaceMode = mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'deep-space' ? '#090b18' : '#090b0c');
  if (persist) {
    try { localStorage.setItem(SPACE_MODE_KEY, mode); } catch { /* The switch still works without storage. */ }
  }
  window.dispatchEvent(new Event('portfolio-space-mode-change'));
}
