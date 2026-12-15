import { BrandLogo } from '../components/brand/BrandLogo';
import { ButtonLink } from '../components/ui/Button';
import { Eyebrow, Heading, Lead } from '../components/ui/Typography';

export function HomePage() {
  return (
    <section className="tp-hero tp-container">
      <div>
        <Eyebrow>EST. 2023 · CHEERS WITH US</Eyebrow>
        <Heading>Every sip.<br />A little celebration.</Heading>
        <Lead>Freshly brewed moments, delicious flavours and unforgettable experiences.</Lead>
        <div className="tp-actions">
          <ButtonLink to="/order">Order Now <span aria-hidden="true">↗</span></ButtonLink>
          <ButtonLink variant="outline" to="/menu">Explore Menu</ButtonLink>
        </div>
      </div>
      <div className="tp-hero-brand"><BrandLogo className="tp-hero-logo" /><p>GOOD TEA. GREAT FOOD. BETTER MOMENTS.</p></div>
    </section>
  );
}
