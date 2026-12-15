import { Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { HomePage } from '../pages/HomePage';
import { StoryPage } from '../pages/StoryPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { MotionProvider } from './MotionProvider';

export function App() {
  return (
    <MotionProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="our-story" element={<StoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </MotionProvider>
  );
}
