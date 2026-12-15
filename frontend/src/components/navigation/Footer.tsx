import { Link } from 'react-router-dom';
import { brand, navigation } from '../../config/brand';
import { BrandLogo } from '../brand/BrandLogo';

export function Footer() {
  return (
    <footer className="tp-footer">
      <div className="tp-container">
        <div className="tp-footer-grid">
          <div>
            <Link to="/" className="tp-brand-link" aria-label="Tea Party home">
              <BrandLogo decorative />
              <span><span className="tp-wordmark">TEA PARTY</span><span className="tp-tagline">{brand.tagline}</span></span>
            </Link>
            <p className="mt-5 max-w-xs text-white/80">Good tea. Great food. Better moments. A multi-cuisine café and restaurant franchise since 2023.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="tp-footer-title">Explore</h2>
            <ul>{navigation.filter(link => link.to !== '/').map(link => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className="tp-footer-title">Connect</h2>
            <ul>
              <li><a href={brand.franchiseTel}>{brand.franchisePhone}</a></li>
              <li><a href={'mailto:' + brand.email}>{brand.email}</a></li>
              <li><a href={brand.whatsapp}>WhatsApp</a></li>
              <li><a href={brand.instagram}>Instagram</a></li>
              <li><Link to="/order">Order online</Link></li>
            </ul>
          </div>
        </div>
        <div className="tp-footer-bottom">
          <p>© {new Date().getFullYear()} Tea Party. All rights reserved.</p>
          <p>{brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
