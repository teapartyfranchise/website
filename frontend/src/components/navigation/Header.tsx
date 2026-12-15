import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from '../brand/BrandLogo';
import { Button, ButtonLink } from '../ui/Button';
import { brand, navigation } from '../../config/brand';

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return navigation.map(({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      end={to === '/'}
      onClick={onNavigate}
      className={({ isActive }) => `tp-nav-link ${isActive ? 'is-active' : ''}`}
    >{label}</NavLink>
  ));
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const breakpoint = window.matchMedia('(min-width: 1200px)');
    const closeDesktop = () => { if (breakpoint.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    breakpoint.addEventListener('change', closeDesktop);
    return () => {
      window.removeEventListener('keydown', onKey);
      breakpoint.removeEventListener('change', closeDesktop);
    };
  }, [open]);

  return (
    <header className="tp-header">
      <div className="tp-container tp-header-row">
        <Link to="/" className="tp-brand-link" aria-label="Tea Party home">
          <BrandLogo decorative />
          <span><span className="tp-wordmark">TEA PARTY</span><span className="tp-tagline">{brand.tagline}</span></span>
        </Link>
        <nav className="tp-desktop-nav" aria-label="Main navigation"><NavItems /></nav>
        <div className="tp-desktop-order"><ButtonLink to="/order">Order Now <span aria-hidden="true">↗</span></ButtonLink></div>
        <Button
          ref={toggle}
          variant="ghost"
          className="tp-menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(value => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        ><span aria-hidden="true" className={`tp-hamburger ${open ? 'is-open' : ''}`}><span /><span /></span><span>Menu</span></Button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`tp-mobile-nav ${open ? 'is-open' : ''}`}
        inert={!open}
        aria-hidden={!open}
      >
        <div className="tp-mobile-inner">
          <div className="tp-container tp-mobile-links">
            <NavItems onNavigate={() => setOpen(false)} />
            <ButtonLink to="/order" onClick={() => setOpen(false)}>Order Now</ButtonLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
