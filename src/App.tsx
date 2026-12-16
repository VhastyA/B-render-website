import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { AdminPage } from './components/AdminPage';
import { BookingSection } from './components/BookingSection';
import { Breadcrumbs } from './components/Breadcrumbs';
import { FloatingSocialButton } from './components/FloatingSocialButton';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ProjectGallery } from './components/ProjectGallery';
import { StudioServices } from './components/StudioServices';
import {
  FAQ_ITEMS,
  FAQItem,
  PageRoute,
  PartnerItem,
  RENDER_PROJECTS,
  RenderProject,
  ServiceScopeId,
  SocialLinks,
  STUDIO_DIRECTORS,
  STUDIO_SERVICES,
  StudioDirector,
  StudioServicePackage,
  TestimonialItem,
} from './data/projects';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  work: '/work',
  about: '/about',
  services: '/services',
  contact: '/contact',
  admin: '/admin',
};

function getRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/work' || clean === '/projects') return 'work';
  if (clean === '/about') return 'about';
  if (clean === '/services' || clean === '/programs') return 'services';
  if (clean === '/contact' || clean === '/apply') return 'contact';
  if (clean === '/admin') return 'admin';
  return 'home';
}

interface DynamicContentState {
  brandLogoUrl?: string;
  socialLinks: SocialLinks;
  partners: PartnerItem[];
  testimonials: TestimonialItem[];
  customTeam: StudioDirector[];
  removedTeamIds: string[];
  customProjects: RenderProject[];
  removedProjectIds: string[];
  serviceOverrides: Record<string, Partial<StudioServicePackage>>;
  customFaqs: FAQItem[];
  removedFaqIds: string[];
}

const EMPTY_CONTENT: DynamicContentState = {
  brandLogoUrl: undefined,
  socialLinks: {},
  partners: [],
  testimonials: [],
  customTeam: [],
  removedTeamIds: [],
  customProjects: [],
  removedProjectIds: [],
  serviceOverrides: {},
  customFaqs: [],
  removedFaqIds: [],
};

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
    useState<ServiceScopeId>('exterior-stills');
  const [referenceProjectTitle, setReferenceProjectTitle] = useState<string | null>(
    null
  );
  const [dynamicContent, setDynamicContent] =
    useState<DynamicContentState>(EMPTY_CONTENT);

  const fetchContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content');
      if (!res.ok) return;
      const data = (await res.json()) as Partial<DynamicContentState>;
      setDynamicContent({
        brandLogoUrl:
          typeof data.brandLogoUrl === 'string' && data.brandLogoUrl.trim()
            ? data.brandLogoUrl
            : undefined,
        socialLinks:
          data.socialLinks && typeof data.socialLinks === 'object'
            ? data.socialLinks
            : {},
        partners: Array.isArray(data.partners) ? data.partners : [],
        testimonials: Array.isArray(data.testimonials) ? data.testimonials : [],
        customTeam: Array.isArray(data.customTeam) ? data.customTeam : [],
        removedTeamIds: Array.isArray(data.removedTeamIds)
          ? data.removedTeamIds
          : [],
        customProjects: Array.isArray(data.customProjects)
          ? data.customProjects
          : [],
        removedProjectIds: Array.isArray(data.removedProjectIds)
          ? data.removedProjectIds
          : [],
        serviceOverrides:
          data.serviceOverrides && typeof data.serviceOverrides === 'object'
            ? data.serviceOverrides
            : {},
        customFaqs: Array.isArray(data.customFaqs) ? data.customFaqs : [],
        removedFaqIds: Array.isArray(data.removedFaqIds)
          ? data.removedFaqIds
          : [],
      });
    } catch {
      // Retain existing state if API is unreachable
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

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

  const projects = useMemo<RenderProject[]>(() => {
    const removed = new Set(dynamicContent.removedProjectIds);
    return [
      ...dynamicContent.customProjects,
      ...RENDER_PROJECTS.filter((p) => !removed.has(p.id)),
    ];
  }, [dynamicContent.customProjects, dynamicContent.removedProjectIds]);

  const services = useMemo<StudioServicePackage[]>(() => {
    return STUDIO_SERVICES.map((base) => ({
      ...base,
      ...(dynamicContent.serviceOverrides[base.id] ?? {}),
    }));
  }, [dynamicContent.serviceOverrides]);

  const faqs = useMemo<FAQItem[]>(() => {
    const removed = new Set(dynamicContent.removedFaqIds);
    return [
      ...dynamicContent.customFaqs,
      ...FAQ_ITEMS.filter((f) => !removed.has(f.id)),
    ];
  }, [dynamicContent.customFaqs, dynamicContent.removedFaqIds]);

  const team = useMemo<StudioDirector[]>(() => {
    const removed = new Set(dynamicContent.removedTeamIds);
    return [
      ...STUDIO_DIRECTORS.filter((m) => !removed.has(m.id)),
      ...dynamicContent.customTeam,
    ];
  }, [dynamicContent.customTeam, dynamicContent.removedTeamIds]);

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
          logoUrl={dynamicContent.brandLogoUrl}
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
              {currentPage === 'home' && (
                <HeroSection
                  onNavigate={navigateToPage}
                  onSelectServiceForCommission={handleSelectServiceForBooking}
                  partners={dynamicContent.partners}
                  testimonials={dynamicContent.testimonials}
                  projects={projects}
                  team={team}
                />
              )}
              {currentPage === 'work' && (
                <ProjectGallery
                  projects={projects}
                  onCommissionScope={handleCommissionScope}
                />
              )}
              {currentPage === 'about' && (
                <AboutPage
                  partners={dynamicContent.partners}
                  testimonials={dynamicContent.testimonials}
                  team={team}
                  onNavigate={navigateToPage}
                />
              )}
              {currentPage === 'services' && (
                <StudioServices
                  services={services}
                  faqs={faqs}
                  onSelectServiceForBooking={handleSelectServiceForBooking}
                />
              )}
              {currentPage === 'contact' && (
                <BookingSection
                  services={services}
                  faqs={faqs}
                  preselectedService={preselectedService}
                  referenceProjectTitle={referenceProjectTitle}
                />
              )}
              {currentPage === 'admin' && (
                <AdminPage
                  brandLogoUrl={dynamicContent.brandLogoUrl}
                  socialLinks={dynamicContent.socialLinks}
                  partners={dynamicContent.partners}
                  testimonials={dynamicContent.testimonials}
                  team={team}
                  projects={projects}
                  services={services}
                  faqs={faqs}
                  onContentUpdated={fetchContent}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigateToPage}
          logoUrl={dynamicContent.brandLogoUrl}
        />

        <FloatingSocialButton socialLinks={dynamicContent.socialLinks} />
      </div>
    </MotionConfig>
  );
}
