import { ChevronRight } from 'lucide-react';
import { PageRoute } from '../data/projects';

interface BreadcrumbsProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const PAGE_LABELS: Record<PageRoute, string> = {
  home: 'Home',
  work: 'Student & Studio Work',
  about: 'About & Faculty',
  services: 'Programs & Resources',
  contact: 'Admissions & Review',
};

export function Breadcrumbs({ currentPage, onNavigate }: BreadcrumbsProps) {
  if (currentPage === 'home') {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-black/10 dark:border-white/10 bg-[#F7F6F3] dark:bg-[#0B0C0E] transition-colors duration-200"
    >
      <div className="mx-auto flex max-w-[1320px] items-center gap-2 px-6 py-3 text-xs lg:px-10">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="text-[#5E5B54] dark:text-[#9E9A90] transition-colors hover:text-[#141414] dark:hover:text-[#F4F2ED]"
        >
          Home
        </a>
        <ChevronRight
          className="h-3.5 w-3.5 text-[#5E5B54]/60 dark:text-[#9E9A90]/60"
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
