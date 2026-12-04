import {useEffect, useState} from 'react';
import {applySpaceMode, getSpaceMode, SPACE_MODE_KEY} from '../spaceMode';

export function SpaceToggle() {
  const [mode, setMode] = useState(getSpaceMode);
  const deep = mode === 'deep-space';

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== SPACE_MODE_KEY && event.key !== null) return;
      const next = event.newValue === 'deep-space' ? 'deep-space' : 'earth';
      applySpaceMode(next, false);
      setMode(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return <button
    type="button"
    className="space-toggle"
    role="switch"
    aria-checked={deep}
    aria-label="Deep Space mode"
    onClick={() => {
      const next = deep ? 'earth' : 'deep-space';
      applySpaceMode(next);
      setMode(next);
    }}
  >
    <span className="space-toggle__label" aria-hidden="true" data-selected={!deep}>Earth</span>
    <span className="space-toggle__orbit" aria-hidden="true"><span className="space-toggle__planet" /><span className="space-toggle__spark">✦</span></span>
    <span className="space-toggle__label" aria-hidden="true" data-selected={deep}>Deep Space</span>
  </button>;
}
