import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../../app/motion';

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const firstPath = useRef(pathname);

  useLayoutEffect(() => {
    if (!main.current) return;
    const node = main.current;
    if (firstPath.current !== pathname) {
      node.focus({ preventScroll: true });
      firstPath.current = pathname;
    }
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const tween = gsap.fromTo(node, { opacity: 0.75, y: 12 }, {
        opacity: 1, y: 0, duration: 0.35, ease: 'power2.out',
        clearProps: 'opacity,transform', onComplete: () => ScrollTrigger.refresh(),
      });
      return () => { tween.kill(); gsap.set(node, { clearProps: 'opacity,transform' }); };
    });
    return () => motion.revert();
  }, [pathname]);

  return <main id="main-content" tabIndex={-1} ref={main} className={pathname === '/' ? 'tp-main tp-main--dark' : 'tp-main tp-main--light'}>{children}</main>;
}
