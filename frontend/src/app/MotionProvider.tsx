import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './motion';

export function MotionProvider({ children }: { children: ReactNode }) {
  const instance = useRef<Lenis | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};
    const configure = () => {
      cleanup();
      if (preference.matches) {
        instance.current = null;
        cleanup = () => {};
        return;
      }
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true });
      instance.current = lenis;
      const onScroll = () => ScrollTrigger.update();
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on('scroll', onScroll);
      gsap.ticker.add(tick);
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.off('scroll', onScroll);
        lenis.destroy();
        instance.current = null;
      };
    };
    configure();
    preference.addEventListener('change', configure);
    return () => {
      preference.removeEventListener('change', configure);
      cleanup();
    };
  }, []);

  useEffect(() => {
    if (instance.current) instance.current.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return <>{children}</>;
}
