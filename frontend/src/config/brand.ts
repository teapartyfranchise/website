export const brand = {
  name: 'Tea Party',
  tagline: 'CHEERS WITH US',
  logo: '/branding/logo.webp',
  founded: 2023,
  founder: 'Ragupathi Murugesan',
  franchisePhone: '+91 9385831418',
  franchiseTel: 'tel:+919385831418',
  whatsapp: 'https://wa.me/919150751414',
  email: 'admin@teapartyfranchise.com',
  instagram: 'https://www.instagram.com/teaparty__official/',
  locations: ['Dharmapuri', 'Krishnagiri', 'Bengaluru', 'Vellore'],
} as const;

export const navigation = [
  { to: '/', label: 'Home' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/menu', label: 'Our Menu' },
  { to: '/outlets', label: 'Our Outlets' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/franchise', label: 'Franchise' },
  { to: '/contact', label: 'Contact Us' },
] as const;
