import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  HERO_RENDER,
  PageRoute,
  PartnerItem,
  RenderProject,
  ServiceScopeId,
  StudioDirector,
  TestimonialItem,
} from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { TeamSection } from './TeamSection';
import { TrustedBySection } from './TrustedBySection';

interface HeroSectionProps {
  onNavigate: (page: PageRoute) => void;
  onSelectServiceForCommission: (serviceId: ServiceScopeId) => void;
  partners: PartnerItem[];
  testimonials: TestimonialItem[];
  projects: RenderProject[];
  team: StudioDirector[];
}

const SLIDE_INTERVAL_MS = 6800;

const PROCESS_STEPS = [
  {
    title: 'Contact',
    body: 'Share your CAD drawings, Revit/Rhino/SketchUp models, or architectural brief. Our directors review scope, view count, and target launch dates to map out the exact deliverables.',
  },
  {
    title: 'CAD Audit & Angle Lock',
    body: 'Before shaders or foliage begin, we clean the 3D architectural geometry and return calibrated clay perspective previews so every camera focal length and framing is locked early.',
  },
  {
    title: 'Your Proposal',
    body: 'Every commission receives a tailored milestone schedule and transparent deliverable breakdown—covering camera angles, daylight studies, revision windows, and 8K mastering dates.',
  },
  {
    title: 'Daylight & Materiality',
    body: 'Our lookdev team translates your finish boards into physically accurate stone, timber, concrete, and glazing calibrated under natural daylight, golden-hour, or blue-hour atmospheres.',
  },
  {
    title: 'Structured Revisions',
    body: 'Two consolidated review milestones keep feedback focused and predictable—refining landscape scatter, interior styling, Kelvin lighting balance, and atmospheric contrast.',
  },
  {
    title: '8K Delivery & Licensing',
    body: 'Receive uncompressed 8K stills, layered 16-bit EXR post passes, or graded 4K Unreal Engine films with full commercial marketing rights ready for investor decks and press.',
  },
];

export function HeroSection({
  onNavigate,
  onSelectServiceForCommission,
  partners,
  testimonials,
  projects,
  team,
}: HeroSectionProps) {
  const heroSlides = useMemo(
    () => [
      {
        id: 'aburi-hero',
        image: HERO_RENDER.image,
        alt: HERO_RENDER.alt,
        title: 'Aburi Horizon Villa',
        location: 'Aburi Ridge · Private Coastal Commission',
        serviceId: 'exterior-stills' as ServiceScopeId,
      },
      ...projects.map((project) => ({
        id: project.id,
        image: project.image,
        alt: `${project.title} — ${project.location}`,
        title: project.title,
        location: `${project.location} · ${project.projectType}`,
        serviceId: project.serviceId,
      })),
    ],
    [projects]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    heroSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, [heroSlides]);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  const safeIndex = activeIndex % heroSlides.length;
  const currentSlide = heroSlides[safeIndex] ?? heroSlides[0];
  const showcaseProjects = useMemo(() => projects.slice(0, 4), [projects]);

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const visibleTestimonials = useMemo(() => {
    if (testimonials.length === 0) return [];
    const count = Math.min(4, testimonials.length);
    const items: TestimonialItem[] = [];
    for (let i = 0; i < count; i += 1) {
      items.push(testimonials[(testimonialIdx + i) % testimonials.length]);
    }
    return items;
  }, [testimonials, testimonialIdx]);

  return (
    <div className="bg-white dark:bg-[#111214] transition-colors duration-200">
      {/* 1. Full-Bleed Architectural Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#141414]">
        <div className="relative h-[72vh] min-h-[480px] max-h-[820px] w-full overflow-hidden">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 1.035,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: {
                  opacity: {
                    duration: shouldReduceMotion ? 0.3 : 2.0,
                    ease: 'easeInOut',
                  },
                  scale: {
                    duration: shouldReduceMotion ? 0 : 9.0,
                    ease: 'easeOut',
                  },
                },
              }}
              exit={{
                opacity: 0,
                transition: {
                  duration: shouldReduceMotion ? 0.3 : 2.0,
                  ease: 'easeInOut',
                },
              }}
              className="absolute inset-0 will-change-transform"
            >
              <ResilientImage
                src={currentSlide.image}
                alt={currentSlide.alt}
                fallbackTitle={`B-Render — ${currentSlide.title}`}
                className="h-full w-full object-cover object-center"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10"
          />

          {/* Bottom Stage Bar: Title + Outline-Only Apply Now CTA + Slide Controls */}
          <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-8 sm:px-10 sm:pb-12 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[44px]">
                  {currentSlide.title}
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm text-white/85">
                  {currentSlide.location}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
                    )
                  }
                  aria-label="Previous render"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-black/25 text-white transition-colors hover:border-[#EB6B11] hover:text-[#EB6B11] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % heroSlides.length)
                  }
                  aria-label="Next render"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-black/25 text-white transition-colors hover:border-[#EB6B11] hover:text-[#EB6B11] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    onSelectServiceForCommission(currentSlide.serviceId)
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/85 bg-transparent px-6 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#EB6B11] hover:text-[#EB6B11] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Centered Editorial Statement & Client Testimonials */}
      <section className="bg-white dark:bg-[#111214] py-16 sm:py-24 transition-colors duration-200">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mx-auto max-w-4xl text-center">
            <KineticReveal>
              <h2 className="text-2xl font-bold tracking-tight text-[#EB6B11] sm:text-4xl lg:text-[40px] lg:leading-[1.18]">
                Precision by Design. Renders like none other.
                <br />
                Photorealistic Visualization with Purpose.
              </h2>
              <p className="mt-2 text-2xl font-normal tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl lg:text-[36px] lg:leading-[1.2]">
                Crafted to align with your architecture—and the light around it.
              </p>
            </KineticReveal>

            <h3 className="mt-7 text-base font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-lg">
              What Our Clients Say
            </h3>
          </div>

          <div className="mt-10">
            {testimonials.length === 0 ? (
              <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 rounded-xl border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] px-6 py-6 sm:flex-row sm:items-center">
                <div>
                  <div className="text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                    No Client Testimonials Published Yet
                  </div>
                  <p className="mt-1 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                    Client quotes and project reviews added in the Admin Portal appear here.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-black/20 dark:border-white/20 px-4 py-1.5 text-xs font-medium text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] hover:text-[#B8503F] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Add Testimonial in Admin</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div>
                <div className="relative flex items-center gap-4">
                  <div
                    className={`grid flex-1 gap-5 ${
                      visibleTestimonials.length === 1
                        ? 'mx-auto max-w-xl grid-cols-1'
                        : visibleTestimonials.length === 2
                        ? 'mx-auto max-w-4xl grid-cols-1 md:grid-cols-2'
                        : visibleTestimonials.length === 3
                        ? 'grid-cols-1 md:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    }`}
                  >
                    {visibleTestimonials.map((item) => {
                      const initials = item.clientName
                        .split(/\s+/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((part) => part[0]?.toUpperCase() ?? '')
                        .join('');

                      return (
                        <article
                          key={item.id}
                          className="flex flex-col justify-between rounded-xl border border-black/8 dark:border-white/12 bg-[#FAFAFA] dark:bg-[#17181C] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
                        >
                          <div>
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] text-xs font-bold text-white">
                                {initials || 'BR'}
                              </div>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                                  {item.clientName}
                                </div>
                                <div className="truncate text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                                  {item.clientRole || item.projectTitle}
                                </div>
                              </div>
                            </div>

                            <p className="mt-4 text-xs leading-relaxed text-[#2B2B2B] dark:text-[#D6D6D6]">
                              &ldquo;{item.quote}&rdquo;
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-black/8 dark:border-white/10 pt-3 text-[11px] font-medium text-[#B8503F] dark:text-[#EB6B11]">
                            <span className="truncate">{item.projectTitle}</span>
                            <Quote className="h-3.5 w-3.5 shrink-0 opacity-70" />
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {testimonials.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIdx((prev) => (prev + 1) % testimonials.length)
                      }
                      aria-label="Next testimonial"
                      className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9E9E9E]/75 text-white transition-colors hover:bg-[#141414] dark:bg-white/20 dark:hover:bg-[#EB6B11] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {testimonials.length > 1 && (
                  <div className="mt-6 flex items-center justify-center gap-2">
                    {testimonials.map((t, idx) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTestimonialIdx(idx)}
                        aria-label={`Show testimonial ${idx + 1}`}
                        className={`h-2 w-2 rounded-full transition-colors cursor-pointer ${
                          testimonialIdx % testimonials.length === idx
                            ? 'bg-[#141414] dark:bg-[#EB6B11]'
                            : 'bg-black/20 dark:bg-white/25 hover:bg-black/40'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. 2-Column Architectural Works Grid with Hairline Accordions */}
      <section className="bg-white dark:bg-[#111214] pb-16 sm:pb-24 transition-colors duration-200">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {showcaseProjects.length === 0 ? (
            <div className="rounded-[20px] border border-black/10 dark:border-white/15 bg-[#F7F7F7] dark:bg-[#17181C] p-8 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
              No architectural works published yet. Add projects in the Admin Portal.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
              {showcaseProjects.map((project, idx) => {
                const specKey = `${project.id}-specs`;
                const notesKey = `${project.id}-notes`;
                const specsOpen = openAccordion === specKey;
                const notesOpen = openAccordion === notesKey;

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('work')}
                      aria-label={`Inspect ${project.title}`}
                      className="group aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#EAEAEA] dark:bg-[#17181C] text-left cursor-pointer"
                    >
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </button>

                    <h2 className="mt-5 text-xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-2xl">
                      {project.title}
                    </h2>

                    <div className="mt-4 border-t border-black/15 dark:border-white/15">
                      {/* Accordion Row 1: Technical Specifications */}
                      <div className="border-b border-black/15 dark:border-white/15">
                        <button
                          type="button"
                          onClick={() => toggleAccordion(specKey)}
                          aria-expanded={specsOpen}
                          className="flex w-full items-center justify-between py-3.5 text-left text-sm font-normal text-[#141414] dark:text-[#F4F2ED] transition-colors hover:text-[#B8503F] dark:hover:text-[#EB6B11] cursor-pointer"
                        >
                          <span>Technical Specifications</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                              specsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {specsOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pb-4 text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]">
                                {project.category} · {project.location} ·{' '}
                                {project.specs.engine} · {project.specs.lens} ·{' '}
                                {project.specs.lighting} · {project.specs.resolution}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Accordion Row 2: Production & Scope */}
                      <div className="border-b border-black/15 dark:border-white/15">
                        <button
                          type="button"
                          onClick={() => toggleAccordion(notesKey)}
                          aria-expanded={notesOpen}
                          className="flex w-full items-center justify-between py-3.5 text-left text-sm font-normal text-[#141414] dark:text-[#F4F2ED] transition-colors hover:text-[#B8503F] dark:hover:text-[#EB6B11] cursor-pointer"
                        >
                          <span>Production &amp; Scope</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                              notesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {notesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-2 pb-4 text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]">
                                <p>{project.breakdownNote}</p>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onSelectServiceForCommission(project.serviceId)
                                  }
                                  className="inline-flex items-center gap-1 font-medium text-[#B8503F] dark:text-[#EB6B11] hover:underline cursor-pointer"
                                >
                                  <span>Request Similar Scope</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-1.5 border-b border-[#141414] dark:border-[#F4F2ED] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] hover:border-[#B8503F] hover:text-[#B8503F] cursor-pointer"
            >
              <span>View All Works</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Architectural Gold Rule + "Our Process. Start to Finish." */}
      <ArchitecturalDivider />

      <section className="bg-[#F5F5F5] dark:bg-[#16181C] py-16 sm:py-24 transition-colors duration-200">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-6 text-center md:grid-cols-2">
            <KineticReveal>
              <h2 className="text-3xl font-normal tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-5xl">
                Our Process.
              </h2>
            </KineticReveal>
            <KineticReveal delay={0.08}>
              <h2 className="text-3xl font-normal tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-5xl">
                Start to Finish.
              </h2>
            </KineticReveal>
          </div>
        </div>
      </section>

      {/* 5. Deep Charcoal 6-Block Process Section */}
      <section className="border-t-2 border-[#C69C4E] bg-[#1B1B1B] py-20 text-[#F4F2ED]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-3">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <h3 className="text-2xl font-normal tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#D6D6D6]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Studio Team & Members on Home */}
      <TeamSection team={team} />

      {/* 7. Static Trusted By Partnerships on Home */}
      <TrustedBySection partners={partners} onNavigate={onNavigate} />

      {/* 8. Full-Bleed White (Light Mode) / Black (Dark Mode) CTA Band */}
      <section className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0C0E] py-24 sm:py-28 text-[#141414] dark:text-[#F4F2ED] transition-colors duration-200">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <KineticReveal>
              <h2 className="text-3xl font-normal leading-[1.12] tracking-tight text-[#141414] dark:text-white sm:text-5xl">
                Let&apos;s Visualize Something Great Together
              </h2>
            </KineticReveal>
            <p className="mt-5 text-sm leading-relaxed text-[#5A5A5A] dark:text-[#D6D6D6] sm:text-base">
              We&apos;re ready to start a new collaboration with you. Share your CAD
              drawings or project brief and we&apos;ll prepare a custom production
              schedule.
            </p>

            <button
              type="button"
              onClick={() =>
                onSelectServiceForCommission('exterior-stills')
              }
              className="mt-10 inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#141414] text-white hover:bg-[#B8503F] dark:bg-white dark:text-[#141414] dark:hover:bg-[#E8E8E8] px-12 py-3.5 text-sm font-medium transition-colors cursor-pointer"
            >
              Book Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
