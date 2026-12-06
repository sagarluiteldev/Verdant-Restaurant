import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LenisProvider, useLenis } from './hooks/useLenis';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ReservationPage } from './pages/ReservationPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { LicensingPage } from './pages/LicensingPage';
import { StyleGuidePage } from './pages/StyleGuidePage';
import { ChangelogPage } from './pages/ChangelogPage';
import { NotFoundPage } from './pages/NotFoundPage';

const RouteScrollManager: React.FC = () => {
  const { pathname } = useLocation();
  const { lenis, startScroll } = useLenis();

  useEffect(() => {
    // Clear any scroll lock carried over from an unmounted page overlay
    startScroll();

    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
      if (window.scrollY !== 0) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        lenis.reset();
      }
      lenis.resize();
    } else {
      window.scrollTo(0, 0);
    }

    // Refresh ScrollTrigger measurements after new route mounts & images paint
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(timer);
    };
  }, [pathname, lenis, startScroll]);

  return null;
};

export const App: React.FC = () => {
  return (
    <LenisProvider>
      <RouteScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/post/:slug" element={<BlogPostPage />} />
        <Route path="/template-info/licensing" element={<LicensingPage />} />
        <Route path="/template-info/style-guide" element={<StyleGuidePage />} />
        <Route path="/template-info/changelog" element={<ChangelogPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </LenisProvider>
  );
};

export default App;
