import { brand } from '../../config/brand';

export function BrandLogo({ decorative = false, className = '' }: { decorative?: boolean; className?: string }) {
  return (
    <img
      src={brand.logo}
      alt={decorative ? '' : 'Tea Party — Cheers with us'}
      width={192}
      height={185}
      className={`brand-logo ${className}`}
      decoding="async"
    />
  );
}
