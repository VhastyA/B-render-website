import { ArrowUpRight } from 'lucide-react';
import { PageRoute, PartnerItem } from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface TrustedBySectionProps {
  partners: PartnerItem[];
  onNavigate: (page: PageRoute) => void;
}

function isSafeExternalUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function TrustedBySection({ partners, onNavigate }: TrustedBySectionProps) {
  return (
    <section
      aria-label="Trusted by partners"
      className="bg-[#F7F7F7] dark:bg-[#141518] py-16 sm:py-20 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <ArchitecturalDivider />

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <KineticReveal>
            <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
              Trusted By
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
              Studio Partnerships &amp; Collaborators
            </h2>
          </KineticReveal>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto border-b border-[#141414] dark:border-[#F4F2ED] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] hover:border-[#B8503F] hover:text-[#B8503F] cursor-pointer"
          >
            <span>About Our Studio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {partners.length === 0 ? (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#17181C] p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                No Partnerships Published Yet
              </h3>
              <p className="mt-1 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                Partners added from the Admin Portal appear here statically with their image and partnership details.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-black/20 dark:border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] hover:text-[#B8503F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Add Partnership in Admin</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => {
              const safeWebsite = isSafeExternalUrl(partner.websiteUrl)
                ? partner.websiteUrl
                : undefined;

              return (
                <article
                  key={partner.id}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#17181C]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#EAEAEA] dark:bg-[#111214]">
                    <ResilientImage
                      src={partner.imageUrl}
                      alt={partner.name}
                      fallbackTitle={partner.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
                        {partner.sector}
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                        {partner.name}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]">
                        {partner.details}
                      </p>
                    </div>

                    {safeWebsite && (
                      <div className="mt-4 border-t border-black/10 dark:border-white/10 pt-3">
                        <a
                          href={safeWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] hover:text-[#B8503F]"
                        >
                          <span>Visit Partner</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
