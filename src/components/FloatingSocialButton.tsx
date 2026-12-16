import { ReactElement, useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DEFAULT_SOCIAL_LINKS, SocialLinks } from '../data/projects';

interface FloatingSocialButtonProps {
  socialLinks: SocialLinks;
}

function isSafeSocialHref(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 20.5l1.35-3.9A8.5 8.5 0 1 1 7.6 19.65L3 20.5z" />
      <path d="M9.4 8.8c.2-.3.5-.3.7-.1l1.1 1.2c.2.2.2.5 0 .7l-.5.6c.4.8 1.1 1.5 1.9 1.9l.6-.5c.2-.2.5-.2.7 0l1.2 1.1c.2.2.2.5-.1.7-.6.6-1.5.9-2.4.6-2.1-.6-4.2-2.7-4.8-4.8-.3-.9 0-1.8.6-2.4z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GmailIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="14" x="3" y="5" rx="2.2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  );
}

function ContactIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="14" x="2" y="5" rx="4" />
      <polygon points="10 9.5 15.5 12 10 14.5 10 9.5" />
    </svg>
  );
}

function TikTokIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

interface FloatingItem {
  key: string;
  label: string;
  href: string;
  external: boolean;
  icon: ReactElement;
}

export function FloatingSocialButton({
  socialLinks,
}: FloatingSocialButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const items: FloatingItem[] = [
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      href: isSafeSocialHref(socialLinks.whatsapp) ?? DEFAULT_SOCIAL_LINKS.whatsapp,
      external: true,
      icon: <WhatsAppIcon className="h-5 w-5" />,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      href: isSafeSocialHref(socialLinks.instagram) ?? DEFAULT_SOCIAL_LINKS.instagram,
      external: true,
      icon: <InstagramIcon className="h-5 w-5" />,
    },
    {
      key: 'email',
      label: 'Gmail',
      href: `mailto:${DEFAULT_SOCIAL_LINKS.email}`,
      external: false,
      icon: <GmailIcon className="h-5 w-5" />,
    },
    {
      key: 'phone',
      label: 'Contact',
      href: DEFAULT_SOCIAL_LINKS.telHref,
      external: false,
      icon: <ContactIcon className="h-5 w-5" />,
    },
  ];

  const youtubeHref = isSafeSocialHref(socialLinks.youtube);
  if (youtubeHref) {
    items.push({
      key: 'youtube',
      label: 'YouTube',
      href: youtubeHref,
      external: true,
      icon: <YouTubeIcon className="h-5 w-5" />,
    });
  }

  const tiktokHref = isSafeSocialHref(socialLinks.tiktok);
  if (tiktokHref) {
    items.push({
      key: 'tiktok',
      label: 'TikTok',
      href: tiktokHref,
      external: true,
      icon: <TikTokIcon className="h-5 w-5" />,
    });
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="floating-social-menu"
            role="menu"
            aria-label="Studio contact and social links"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center gap-1 overflow-hidden rounded-full border border-[#C69C4E]/80 bg-[#1B1B1B] dark:bg-[#17181C] px-3 py-1.5 pl-5 shadow-2xl"
          >
            {/* Subtle left crescent accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 top-1/2 h-9 w-5 -translate-y-1/2 rounded-full bg-[#C69C4E]"
            />

            {items.map((item) => (
              <motion.a
                key={item.key}
                role="menuitem"
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                onClick={() => window.setTimeout(() => setOpen(false), 180)}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.12 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.14 }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-[#C69C4E] cursor-pointer"
              >
                {item.icon}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        aria-expanded={open}
        aria-controls="floating-social-menu"
        aria-label={open ? 'Close contact menu' : 'Reach Us'}
        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-black/10 dark:border-[#C69C4E]/60 bg-white dark:bg-[#17181C] px-6 py-2.5 text-sm font-semibold text-[#141414] dark:text-[#F4F2ED] ring-4 ring-black/5 dark:ring-white/5 shadow-xl transition-colors hover:border-[#C69C4E] cursor-pointer"
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-[#C69C4E]" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4 text-[#C69C4E]" aria-hidden="true" />
            <span>Reach Us</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
