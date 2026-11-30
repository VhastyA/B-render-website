import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PageRoute, STUDIO_LOGO } from '../data/projects';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  logoUrl?: string;
}

const NAV_LINKS: { label: string; page: PageRoute; href: string }[] = [
  { label: 'Home', page: 'home', href: '/' },
  { label: 'Work', page: 'work', href: '/work' },
  { label: 'About', page: 'about', href: '/about' },
  { label: 'Services', page: 'services', href: '/services' },
  { label: 'Contact', page: 'contact', href: '/contact' },
];

export function BRenderLogo({
  src,
  className = 'h-12 w-auto',
  forceWhite = false,
}: {
  src?: string;
  className?: string;
  forceWhite?: boolean;
}) {
  const activeSrc = src || STUDIO_LOGO;
  const isDefaultStudioLogo = activeSrc === STUDIO_LOGO;

  return (
    <img
      src={activeSrc}
      alt="B-Render Portfolio"
      referrerPolicy="no-referrer"
      className={`${className} object-contain select-none transition-[filter] duration-200 ${
        isDefaultStudioLogo && !forceWhite ? 'invert dark:invert-0' : ''
      }`}
    />
  );
}

export function Navbar({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  logoUrl,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#B8503F] bg-[#EAEAEA]/90 dark:bg-[#141518]/92 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-20 sm:h-24 max-w-[1440px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-14">
        {/* Zone 1: Enlarged Brand Logo (clean, unboxed) */}
        <motion.a
          href="/"
          whileHover={{ opacity: 0.85 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center py-1 shrink-0"
          aria-label="B-Render Portfolio home"
        >
          <BRenderLogo src={logoUrl} className="h-12 sm:h-14 w-auto" />
        </motion.a>

        {/* Zone 2 & 3: Single-line Horizontal Navigation + Minimal Theme Control */}
        <div className="flex items-center gap-7 sm:gap-9 shrink-0">
          <nav
            className="hidden md:flex items-center gap-7 lg:gap-9"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.page);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative py-1.5 text-[15px] font-normal tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#141414] dark:text-[#F4F2ED] font-medium'
                      : 'text-[#2B2B2B]/80 dark:text-[#F4F2ED]/80 hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141414] dark:bg-[#F4F2ED]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141414] dark:bg-[#F4F2ED] scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              className="inline-flex h-10 w-10 items-center justify-center text-[#141414] dark:text-[#F4F2ED] transition-colors hover:text-[#B8503F] dark:hover:text-[#EB6B11] cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-[18px] w-[18px]" />
                  ) : (
                    <Moon className="h-[18px] w-[18px]" />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center text-[#141414] dark:text-[#F4F2ED] transition-colors hover:text-[#B8503F] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#141518] px-6 py-4"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item, idx) => {
                const isActive = currentPage === item.page;
                return (
                  <motion.a
                    key={item.page}
                    href={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18, delay: idx * 0.03 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.page);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between border-b border-black/5 dark:border-white/5 text-sm font-medium last:border-b-0 ${
                      isActive
                        ? 'text-[#B8503F] dark:text-[#EB6B11]'
                        : 'text-[#141414]/90 dark:text-[#F4F2ED]/90'
                    }`}
                  >
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
