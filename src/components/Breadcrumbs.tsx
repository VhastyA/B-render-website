import { ChevronRight } from 'lucide-react';
import { PageRoute } from '../data/projects';

interface BreadcrumbsProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const PAGE_LABELS: Record<PageRoute, string> = {
  home: 'Home',
  work: 'Portfolio Archive',
  about: 'About Studio',
  services: 'Visualization Services',
  contact: 'Project Inquiry',
  admin: 'Admin Portal',
};

export function Breadcrumbs({ currentPage, onNavigate }: BreadcrumbsProps) {
  if (currentPage === 'home') {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-black/10 dark:border-white/10 bg-[#F7F7F7] dark:bg-[#141518] transition-colors duration-200"
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-6 py-3 text-xs sm:px-10 lg:px-14">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="text-[#5A5A5A] dark:text-[#9E9E9E] transition-colors hover:text-[#141414] dark:hover:text-[#F4F2ED]"
        >
          Home
        </a>
        <ChevronRight
          className="h-3.5 w-3.5 text-[#5A5A5A]/60 dark:text-[#9E9E9E]/60"
          aria-hidden="true"
        />
        <span
          aria-current="page"
          className="font-medium text-[#141414] dark:text-[#F4F2ED]"
        >
          {PAGE_LABELS[currentPage]}
        </span>
      </div>
    </nav>
  );
}
