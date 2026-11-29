import { MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { PageRoute } from '../data/projects';
import { BRenderLogo } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <footer className="bg-[#2C2D30] dark:bg-[#121417] text-[#F4F2ED] border-t border-black/15 dark:border-white/10 py-14 transition-colors duration-200">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-10 px-6 sm:flex-row sm:items-start sm:justify-between lg:px-10">
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="B-Render Architectural Academy home"
              className="inline-block"
            >
              <BRenderLogo className="h-9 w-auto" forceWhite />
            </a>

            <p className="text-xs text-[#F4F2ED]/75">
              Architectural Visualization Academy | Still Renders | Real-Time Films
            </p>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="border-b border-[#F4F2ED] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#F4F2ED] transition-colors hover:border-[#C69C4E] hover:text-[#C69C4E] cursor-pointer"
              >
                Apply / Portfolio Review
              </button>
            </div>

            <p className="pt-2 text-xs text-[#F4F2ED]/60">
              &copy; 2026 B-Render Architectural Studio &amp; Academy. All Rights Reserved.
            </p>
          </div>

          <div className="space-y-4 sm:text-right">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F4F2ED]">
              Admissions &amp; Studio
            </div>

            <nav
              className="flex flex-wrap items-center gap-6 text-xs text-[#F4F2ED]/80 sm:justify-end"
              aria-label="Footer navigation"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="transition-colors hover:text-[#C69C4E]"
              >
                Home
              </a>
              <a
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('work');
                }}
                className="transition-colors hover:text-[#C69C4E]"
              >
                Work
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="transition-colors hover:text-[#C69C4E]"
              >
                About
              </a>
              <a
                href="/programs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="transition-colors hover:text-[#C69C4E]"
              >
                Programs
              </a>
              <a
                href="/apply"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="transition-colors hover:text-[#C69C4E]"
              >
                Apply
              </a>
            </nav>

            <p className="text-xs text-[#F4F2ED]/60">admissions@brenderacademy.com</p>
          </div>
        </div>
      </footer>

      <motion.button
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => onNavigate('contact')}
        aria-label="Let's Chat - Open Admissions & Portfolio Review"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 border border-white/20 bg-[#141414] dark:bg-[#1E2127] px-5 py-3 text-xs font-medium text-white shadow-lg transition-colors duration-150 hover:border-[#C69C4E] hover:bg-[#5C220E] cursor-pointer"
      >
        <MessageSquare className="h-4 w-4 text-white" />
        <span>Let&apos;s Chat!</span>
      </motion.button>
    </>
  );
}
