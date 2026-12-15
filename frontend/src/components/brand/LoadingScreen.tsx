import { useEffect, useState, type ReactNode } from 'react';
import { BrandLogo } from './BrandLogo';
import { brand } from '../../config/brand';

// Wait for real critical branding assets, never a fabricated progress percentage.
export function BrandLoadingGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const logo = new Image();
    logo.src = brand.logo;
    const finish = () => { if (active) setReady(true); };
    // Safety deadline if an asset fails or a network stalls.
    const timeout = window.setTimeout(finish, 3000);
    void Promise.allSettled([
      logo.decode(),
      document.fonts.load('600 24px Cinzel'),
      document.fonts.load('400 16px Manrope'),
    ]).then(() => { window.clearTimeout(timeout); finish(); });
    return () => { active = false; window.clearTimeout(timeout); };
  }, []);

  if (ready) return <>{children}</>;
  return (
    <div className="tp-loading" role="status" aria-live="polite">
      <BrandLogo decorative className="tp-loading-logo" />
      <p className="tp-wordmark">TEA PARTY</p>
      <p className="tp-tagline">{brand.tagline}</p>
      <div className="tp-loading-track" aria-hidden="true"><span /></div>
      <p className="text-sm text-white/80">Loading the Tea Party experience…</p>
    </div>
  );
}
