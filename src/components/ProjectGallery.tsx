import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ProjectCategory,
  RENDER_PROJECTS,
  RenderProject,
  ServiceScopeId,
  ShowcaseAuthorGroup,
} from '../data/projects';
import {
  ArchitecturalDivider,
  KineticReveal,
  Tilt3DCard,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface ProjectGalleryProps {
  onCommissionScope: (scope: ServiceScopeId, projectTitle: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Exterior',
  'Interior',
  'Civic',
  'Hospitality',
];

const AUTHOR_GROUPS: ShowcaseAuthorGroup[] = [
  'All',
  'Student Capstone',
  'Faculty Work',
];

export function ProjectGallery({ onCommissionScope }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [authorGroup, setAuthorGroup] = useState<ShowcaseAuthorGroup>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<number>(1);

  const filteredProjects = useMemo(() => {
    return RENDER_PROJECTS.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const authorMatch = authorGroup === 'All' || p.authorGroup === authorGroup;
      return catMatch && authorMatch;
    });
  }, [activeCategory, authorGroup]);

  const activeProject: RenderProject | null =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSlideDirection(-1);
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const showNext = useCallback(() => {
    setSlideDirection(1);
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  return (
    <section className="bg-[#F7F6F3] dark:bg-[#0B0C0E] py-14 lg:py-20 transition-colors duration-200">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header + Filters */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <KineticReveal>
            <h1 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
              Student Capstones &amp; Faculty Breakdowns
            </h1>
          </KineticReveal>

          <div className="flex flex-wrap items-center gap-3">
            {/* Student / Faculty Filter */}
            <div
              className="flex flex-wrap items-center gap-1 border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-1"
              role="tablist"
              aria-label="Filter by creator"
            >
              {AUTHOR_GROUPS.map((group) => {
                const isActive = authorGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setAuthorGroup(group);
                      setSelectedIndex(null);
                    }}
                    className={`relative min-h-[36px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-[#0B0C0E]'
                        : 'text-[#5E5B54] dark:text-[#9E9A90] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeAuthorGroupTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#C69C4E]"
                      />
                    )}
                    <span className="relative z-10">{group}</span>
                  </button>
                );
              })}
            </div>

            {/* Category Filter */}
            <div
              className="flex flex-wrap items-center gap-1 border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-1"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedIndex(null);
                    }}
                    className={`relative min-h-[36px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-[#0B0C0E]'
                        : 'text-[#5E5B54] dark:text-[#9E9A90] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeGalleryTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#C69C4E]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ArchitecturalDivider className="mt-6" />

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-10 text-center">
            <p className="text-sm font-medium text-[#141414] dark:text-[#F4F2ED]">
              No matching student or faculty studies in this filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setAuthorGroup('All');
              }}
              className="mt-4 border-b border-[#9A7228] dark:border-[#C69C4E] pb-0.5 text-xs font-bold uppercase tracking-wider text-[#9A7228] dark:text-[#C69C4E] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Tilt3DCard>
                  <div className="group flex flex-col border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] transition-colors duration-200 hover:border-[#9A7228] dark:hover:border-[#C69C4E]/60">
                    <button
                      type="button"
                      onClick={() => {
                        setSlideDirection(1);
                        setSelectedIndex(idx);
                      }}
                      className="relative w-full overflow-hidden text-left focus-visible:outline-none cursor-pointer"
                      aria-label={`Inspect breakdown for ${project.title}`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-black/15 dark:border-white/15 bg-[#EFECE6] dark:bg-[#0B0C0E]">
                        <ResilientImage
                          src={project.image}
                          alt={`${project.title} architectural 3D render`}
                          fallbackTitle={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        />
                      </div>
                    </button>

                    <div className="flex items-center justify-between gap-4 px-5 py-4">
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                          {project.title}
                        </h2>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                          <span className="text-[#9A7228] dark:text-[#C69C4E] font-medium">
                            {project.authorGroup}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{project.artist}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.specs.engine}</span>
                        </div>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                        onClick={() => {
                          setSlideDirection(1);
                          setSelectedIndex(idx);
                        }}
                        className="text-xs font-medium text-[#9A7228] dark:text-[#C69C4E] hover:text-[#141414] dark:hover:text-[#F4F2ED] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        View
                      </motion.button>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 dark:bg-[#0B0C0E]/95 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto border border-black/20 dark:border-white/15 bg-white dark:bg-[#121417]"
            >
              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.18 }}
                onClick={closeModal}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center border border-black/20 dark:border-white/20 bg-white/90 dark:bg-[#0B0C0E]/85 text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#9A7228] dark:hover:border-[#C69C4E] hover:text-[#9A7228] dark:hover:text-[#C69C4E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE6] dark:bg-[#0B0C0E] shrink-0">
                <AnimatePresence mode="wait" custom={slideDirection}>
                  <motion.div
                    key={activeProject.id}
                    custom={slideDirection}
                    initial={{ opacity: 0, x: slideDirection * 48, scale: 0.985 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: slideDirection * -48, scale: 0.985 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <ResilientImage
                      src={activeProject.image}
                      alt={activeProject.title}
                      fallbackTitle={activeProject.title}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {filteredProjects.length > 1 && (
                  <>
                    <motion.button
                      type="button"
                      whileHover={{ x: -2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={showPrev}
                      aria-label="Previous render"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#0B0C0E]/75 text-[#F4F2ED] transition-colors hover:border-[#C69C4E] cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={showNext}
                      aria-label="Next render"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#0B0C0E]/75 text-[#F4F2ED] transition-colors hover:border-[#C69C4E] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </motion.button>
                  </>
                )}
              </div>

              <div className="border-t border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] px-6 py-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <h3 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                      {activeProject.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                      <span className="text-[#9A7228] dark:text-[#C69C4E] font-medium">
                        {activeProject.artist}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.cohortLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.specs.engine}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.specs.lens}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.specs.lighting}</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]">
                      {activeProject.breakdownNote}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      const scope = activeProject.programId;
                      const title = activeProject.title;
                      closeModal();
                      onCommissionScope(scope, title);
                    }}
                    className="min-h-[38px] border border-[#8E3B1D]/60 bg-[#5C220E] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#752C13] cursor-pointer"
                  >
                    Learn This Workflow
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
