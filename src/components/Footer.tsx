import { PageRoute } from '../data/projects';
import { BRenderLogo } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  logoUrl?: string;
}

export function Footer({ onNavigate, logoUrl }: FooterProps) {
  return (
    <footer className="bg-[#181818] text-[#F4F2ED] py-16 transition-colors duration-200">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-3 lg:px-14">
        {/* Column 1: Navigation Links */}
        <div>
          <h2 className="text-lg font-medium tracking-tight text-white">
            Explore
          </h2>
          <nav
            className="mt-5 flex flex-col items-start gap-2.5 text-sm text-[#D6D6D6]"
            aria-label="Footer navigation"
          >
            {(
              [
                { label: 'Home', page: 'home', href: '/' },
                { label: 'Work', page: 'work', href: '/work' },
                { label: 'About', page: 'about', href: '/about' },
                { label: 'Services', page: 'services', href: '/services' },
                { label: 'Contact', page: 'contact', href: '/contact' },
                { label: 'Admin', page: 'admin', href: '/admin' },
              ] as const
            ).map((item) => (
              <a
                key={item.page}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.page);
                }}
                className="underline underline-offset-4 decoration-white/35 transition-colors hover:text-[#EB6B11] hover:decoration-[#EB6B11]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Column 2: Studio Info & Contact */}
        <div className="space-y-4">
          <div className="text-sm font-medium uppercase tracking-wider text-white">
            B-RENDER
          </div>
          <div className="space-y-2 text-sm text-[#D6D6D6]">
            <p>Architectural Visualization &amp; Real-Time Films</p>
            <p>Accra · International Commissions</p>
            <p className="pt-1">
              <a
                href="mailto:b.render343@gmail.com"
                className="underline underline-offset-4 decoration-white/35 transition-colors hover:text-[#EB6B11] hover:decoration-[#EB6B11]"
              >
                b.render343@gmail.com
              </a>
            </p>
            <p>
              <a
                href="tel:0552638169"
                className="underline underline-offset-4 decoration-white/35 transition-colors hover:text-[#EB6B11] hover:decoration-[#EB6B11] tabular-nums"
              >
                0552638169
              </a>
            </p>
          </div>
          <p className="pt-2 text-xs text-[#9E9E9E]">
            &copy; 2026 B-Render. All Rights Reserved.
          </p>
        </div>

        {/* Column 3: Brand Mark & Disciplines */}
        <div className="flex flex-col items-start lg:items-end justify-between gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            aria-label="B-Render home"
            className="inline-block"
          >
            <BRenderLogo src={logoUrl} className="h-12 w-auto" forceWhite />
          </a>

          <p className="text-xs leading-relaxed text-[#9E9E9E] lg:text-right">
            Exterior Architectural Stills · Interior Materiality
            <br />
            Masterplan Aerials · Unreal Engine 5 Walkthroughs
          </p>
        </div>
      </div>
    </footer>
  );
}
