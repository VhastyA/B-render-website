import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { BookingSection } from './components/BookingSection';
import { Breadcrumbs } from './components/Breadcrumbs';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ProjectGallery } from './components/ProjectGallery';
import { StudioServices } from './components/StudioServices';
import { PageRoute, ServiceScopeId } from './data/projects';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  work: '/work',
  about: '/about',
  services: '/programs',
  contact: '/apply',
};

function getRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/work' || clean === '/projects') return 'work';
  if (clean === '/about') return 'about';
  if (clean === '/programs' || clean === '/services') return 'services';
  if (clean === '/apply' || clean === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    getRouteFromPath(window.location.pathname)
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('brender-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'light';
  });
  const [preselectedService, setPreselectedService] =
    useState<ServiceScopeId>('archviz-foundations');
  const [referenceProjectTitle, setReferenceProjectTitle] = useState<string | null>(
    null
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('brender-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToPage = useCallback((page: PageRoute) => {
    const targetPath = ROUTE_PATHS[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCommissionScope = useCallback(
    (scope: ServiceScopeId, projectTitle: string) => {
      setPreselectedService(scope);
      setReferenceProjectTitle(projectTitle);
      navigateToPage('contact');
    },
    [navigateToPage]
  );

  const handleSelectServiceForBooking = useCallback(
    (serviceId: ServiceScopeId) => {
      setPreselectedService(serviceId);
      setReferenceProjectTitle(null);
      navigateToPage('contact');
    },
    [navigateToPage]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#141414] dark:bg-[#0B0C0E] dark:text-[#F4F2ED] transition-colors duration-200">
        <Navbar
          currentPage={currentPage}
          onNavigate={navigateToPage}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <ScrollProgressBar />

        <main className="flex-1">
          <Breadcrumbs currentPage={currentPage} onNavigate={navigateToPage} />
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 14, scale: 0.992 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.994 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && <HeroSection onNavigate={navigateToPage} />}
              {currentPage === 'work' && (
                <ProjectGallery onCommissionScope={handleCommissionScope} />
              )}
              {currentPage === 'about' && <AboutPage onNavigate={navigateToPage} />}
              {currentPage === 'services' && (
                <StudioServices
                  onSelectServiceForBooking={handleSelectServiceForBooking}
                />
              )}
              {currentPage === 'contact' && (
                <BookingSection
                  preselectedService={preselectedService}
                  referenceProjectTitle={referenceProjectTitle}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateToPage} />
      </div>
    </MotionConfig>
  );
}
