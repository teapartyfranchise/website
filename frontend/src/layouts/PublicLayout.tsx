import { NavLink, Outlet } from 'react-router-dom';

const links = [{ to: '/', label: 'Home' }, { to: '/our-story', label: 'Our Story' }];

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:p-4">Skip to content</a>
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <NavLink to="/" className="font-display text-xl tracking-widest">TEA PARTY</NavLink>
          <nav aria-label="Main navigation" className="flex gap-5">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) =>
                isActive ? 'font-semibold text-white underline underline-offset-8' : 'text-white/75 hover:text-white'
              }>{label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" className="flex flex-1 flex-col"><Outlet /></main>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/75">
        <p className="font-display tracking-widest text-white">CHEERS WITH US</p>
        <p className="mt-2">© {new Date().getFullYear()} Tea Party.</p>
      </footer>
    </div>
  );
}
