import {useEffect, useRef} from 'react';
import {sitePath} from '../paths';

export function EarthBackdrop() {
  const backdrop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = backdrop.current;
    if (!element) return;
    let visible = true;
    const update = () => { element.dataset.paused = String(!visible || document.hidden); };
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      update();
    }) : null;
    observer?.observe(element);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return <div className="earth-backdrop" ref={backdrop} aria-hidden="true">
    <img className="earth-backdrop__globe" src={sitePath('/assets/space/earth.png')} alt="" width="1254" height="1254" decoding="async" />
  </div>;
}
