import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  CLIENT_COLLABORATORS,
  HERO_RENDER,
  PageRoute,
  RENDER_PROJECTS,
} from '../data/projects';
import {
  ArchitecturalDivider,
  KineticReveal,
  Tilt3DCard,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (page: PageRoute) => void;
}

const HERO_SLIDES = [
  {
    id: 'aburi-hero',
    image: HERO_RENDER.image,
    alt: HERO_RENDER.alt,
    title: 'Aburi Horizon Villa Terrace',
  },
  ...RENDER_PROJECTS.map((project) => ({
    id: project.id,
    image: project.image,
    alt: `${project.title} — ${project.location}`,
    title: project.title,
  })),
];

const SLIDE_INTERVAL_MS = 6800;

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const heroContainerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['0%', '12%']
  );
  const heroParallaxScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.06]
  );

  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];
  const featuredPair = [RENDER_PROJECTS[0], RENDER_PROJECTS[2]];

  return (
    <div className="bg-white dark:bg-[#0B0C0E] transition-colors duration-200">
      {/* 1. Full-width unobstructed automatically transitioning architectural render showcase */}
      <section
        ref={heroContainerRef}
        className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFECE6] dark:bg-[#121417] overflow-hidden"
      >
        <motion.div
          style={{ y: heroParallaxY, scale: heroParallaxScale }}
          className="relative aspect-[16/9] max-h-[76vh] w-full overflow-hidden will-change-transform"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 1.045,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: {
                  opacity: {
                    duration: shouldReduceMotion ? 0.3 : 2.2,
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
                  duration: shouldReduceMotion ? 0.3 : 2.2,
                  ease: 'easeInOut',
                },
              }}
              className="absolute inset-0 will-change-transform"
            >
              <ResilientImage
                src={currentSlide.image}
                alt={currentSlide.alt}
                fallbackTitle={`B-Render Architectural Academy — ${currentSlide.title}`}
                className="h-full w-full object-cover object-center"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 2. Two-column editorial academy statement band */}
      <section className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <KineticReveal>
              <h1 className="text-base font-normal leading-relaxed text-[#141414] dark:text-[#F4F2ED]">
                B-Render Architectural Studio &amp; Academy trains architects and 3D artists in
                studio-grade visualization.
              </h1>
            </KineticReveal>

            <KineticReveal delay={0.08}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <motion.button
                  type="button"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  onClick={() => onNavigate('services')}
                  className="inline-block border-b border-[#141414] dark:border-[#C69C4E] pb-0.5 text-sm font-medium text-[#141414] dark:text-[#C69C4E] transition-colors hover:border-[#9A7228] hover:text-[#9A7228] dark:hover:text-[#F4F2ED] cursor-pointer"
                >
                  Explore Programs
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  onClick={() => onNavigate('contact')}
                  className="inline-block border-b border-black/30 dark:border-white/30 pb-0.5 text-sm font-medium text-[#5E5B54] dark:text-[#9E9A90] transition-colors hover:border-[#9A7228] hover:text-[#141414] dark:hover:text-[#F4F2ED] cursor-pointer"
                >
                  Apply / Portfolio Review
                </motion.button>
              </div>
            </KineticReveal>
          </div>

          <KineticReveal
            delay={0.12}
            className="md:col-span-7 md:pl-8 space-y-5 text-sm leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]"
          >
            <p>
              Taught directly by practicing visualization directors, our cohorts bridge architectural
              design intent with photorealistic still imagery, real-time walkthroughs, and editorial
              lighting critique.
            </p>
            <p>
              Small 10–14 person cohorts ensure every student graduates with portfolio-ready
              architectural breakdowns built to international studio standards.
            </p>
          </KineticReveal>
        </div>
      </section>

      {/* 3. "Student & Studio Works" + 50/50 Side-by-side architectural renders */}
      <section className="pt-4">
        <div className="mx-auto max-w-[1320px] px-6 pb-6 lg:px-10">
          <KineticReveal>
            <motion.button
              type="button"
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => onNavigate('work')}
              className="border-b border-[#141414] dark:border-[#C69C4E] pb-0.5 text-sm font-medium text-[#141414] dark:text-[#F4F2ED] transition-colors hover:text-[#9A7228] dark:hover:text-[#C69C4E] cursor-pointer"
            >
              Student &amp; Faculty Works
            </motion.button>
          </KineticReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-y border-black/10 dark:border-white/10">
          {featuredPair.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={idx === 0 ? 'md:border-r md:border-black/10 dark:md:border-white/10' : ''}
            >
              <Tilt3DCard className="h-full">
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="group relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer block"
                  aria-label={`View ${project.title}`}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.title}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-5 left-6 right-6 transition-transform duration-300 group-hover:translate-x-2">
                    <div className="text-xs text-[#E4C27A] font-medium">
                      {project.authorGroup} · {project.artist}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-white">
                      {project.title}
                    </div>
                  </div>
                </button>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. "About & Faculty" & "Hiring Partners & Alumni Studios" band */}
      <section className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <KineticReveal>
          <motion.button
            type="button"
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            onClick={() => onNavigate('about')}
            className="border-b border-[#141414] dark:border-[#C69C4E] pb-0.5 text-sm font-medium text-[#141414] dark:text-[#F4F2ED] transition-colors hover:text-[#9A7228] dark:hover:text-[#C69C4E] cursor-pointer"
          >
            Faculty &amp; Outcomes
          </motion.button>
        </KineticReveal>

        <ArchitecturalDivider className="mt-10" />

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <KineticReveal className="md:col-span-4">
            <h2 className="text-xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED]">
              Hiring Partners &amp; Alumni Studios
            </h2>
          </KineticReveal>

          <div className="md:col-span-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {CLIENT_COLLABORATORS.map((client, idx) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Tilt3DCard>
                  <div className="flex flex-col items-start justify-center border border-black/10 dark:border-white/10 bg-[#F7F6F3] dark:bg-[#121417] px-4 py-5 transition-colors hover:border-[#9A7228]/60 dark:hover:border-[#C69C4E]/60">
                    <span className="text-lg font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED]">
                      {client.code}
                    </span>
                    <span className="mt-1 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                      {client.name}
                    </span>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
