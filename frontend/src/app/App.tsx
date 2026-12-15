import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { HomePage } from '../pages/HomePage';
import { StoryPage } from '../pages/StoryPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { MenuPage, OutletsPage, GalleryPage, FranchisePage, ContactPage, OrderPage } from '../pages/BrandPages';
import { MotionProvider } from './MotionProvider';
import { BrandLoadingGate } from '../components/brand/LoadingScreen';
import { navigation } from '../config/brand';

function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const label = navigation.find(link => link.to === pathname)?.label ?? (pathname === '/order' ? 'Order Now' : 'Page not found');
    document.title = pathname === '/' ? 'Tea Party | Cheers With Us' : label + ' | Tea Party';
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrandLoadingGate>
      <MotionProvider>
        <PageTitle />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="our-story" element={<StoryPage />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="outlets" element={<OutletsPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="franchise" element={<FranchisePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="order" element={<OrderPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </MotionProvider>
    </BrandLoadingGate>
  );
}
