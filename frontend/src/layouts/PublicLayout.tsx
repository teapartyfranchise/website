import { Outlet } from 'react-router-dom';
import { Header } from '../components/navigation/Header';
import { Footer } from '../components/navigation/Footer';
import { PageTransition } from '../components/navigation/PageTransition';

export function PublicLayout() {
  return (
    <div className="tp-shell">
      <a href="#main-content" className="tp-skip-link">Skip to content</a>
      <Header />
      <PageTransition><Outlet /></PageTransition>
      <Footer />
    </div>
  );
}
