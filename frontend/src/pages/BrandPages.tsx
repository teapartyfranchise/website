import { PageIntro } from '../components/ui/PageIntro';
import { Card } from '../components/ui/Card';
import { Heading } from '../components/ui/Typography';
import { ButtonLink, ExternalButton } from '../components/ui/Button';
import { brand } from '../config/brand';

const categories = [
  'Tea, Coffee & Beverages', 'Fresh Juices & Milkshakes', 'Snacks & Fried Items',
  'Shawarma & Rolls', 'South Indian Specialities', 'Chicken, Mutton & Special Biryanis',
  'Chinese Rice & Noodles', 'Tandoori, BBQ & Kebabs', 'Starters, Soups & Main Course',
  'Desserts & Special Sweets',
];

export function MenuPage() {
  return <PageIntro eyebrow="Our menu" title="Flavours for every moment" description="Explore our food and beverage categories. Individual items, prices and outlet availability will be added when confirmed.">
    <div className="tp-grid">{categories.map(category => <Card key={category}><Heading as="h2">{category}</Heading></Card>)}</div>
  </PageIntro>;
}

export function OutletsPage() {
  return <PageIntro eyebrow="Our outlets" title="Find your Tea Party" description="With 8+ existing outlets, Tea Party is growing across India. Confirmed branch addresses and operating hours will be added to the directory.">
    <div className="tp-grid">{brand.locations.map(location => <Card key={location}><Heading as="h2">{location}</Heading></Card>)}</div>
  </PageIntro>;
}

export function GalleryPage() {
  return <PageIntro eyebrow="Gallery" title="Moments worth sharing" description="Our gallery will feature approved outlet photography and product visuals. Follow Tea Party on Instagram to explore the brand.">
    <ExternalButton href={brand.instagram}>Visit Instagram</ExternalButton>
  </PageIntro>;
}

export function FranchisePage() {
  return <PageIntro eyebrow="Franchise opportunities" title="Brew your future with Tea Party" description="Become a partner in our pan-India expansion.">
    <div className="tp-grid">
      <Card><Heading as="h2">Café</Heading><p>Franchise fee: ₹3,50,000</p><p>Total investment: ₹8–10 lakhs</p><p>Minimum area: 300 sq. ft. · Ideal: 500 sq. ft.</p></Card>
      <Card><Heading as="h2">Café & Restaurant</Heading><p>Franchise fee: ₹5,50,000</p><p>Contact our team for total investment and space requirements.</p></Card>
    </div>
    <div className="tp-actions"><ExternalButton href={brand.franchiseTel}>Call franchise team</ExternalButton><ExternalButton variant="outline" href={brand.whatsapp}>WhatsApp us</ExternalButton></div>
  </PageIntro>;
}

export function ContactPage() {
  return <PageIntro eyebrow="Contact us" title="Let's connect" description="For franchise enquiries and information, contact our Tea Party team.">
    <div className="tp-grid">
      <Card><Heading as="h2">Call us</Heading><a className="tp-text-link" href={brand.franchiseTel}>{brand.franchisePhone}</a></Card>
      <Card><Heading as="h2">Email</Heading><a className="tp-text-link" href={'mailto:' + brand.email}>{brand.email}</a></Card>
      <Card><Heading as="h2">WhatsApp</Heading><a className="tp-text-link" href={brand.whatsapp}>+91 9150751414</a></Card>
    </div>
  </PageIntro>;
}

export function OrderPage() {
  return <PageIntro eyebrow="Order online" title="Your favourites, delivered" description="Ordering through Swiggy and Zomato is planned. Verified outlet-specific links have not been supplied yet.">
    <div className="tp-grid"><Card><Heading as="h2">Swiggy</Heading><p>Outlet ordering links pending.</p></Card><Card><Heading as="h2">Zomato</Heading><p>Outlet ordering links pending.</p></Card></div>
    <div className="tp-actions"><ButtonLink to="/outlets">Explore outlets</ButtonLink><ButtonLink variant="outline" to="/menu">Browse categories</ButtonLink></div>
  </PageIntro>;
}
