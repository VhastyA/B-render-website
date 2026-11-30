import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ProjectCategory,
  RenderProject,
  ServiceScopeId,
  ShowcaseProjectType,
} from '../data/projects';
import {
  ArchitecturalDivider,
  KineticReveal,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface ProjectGalleryProps {
  projects: RenderProject[];
  onCommissionScope: (scope: ServiceScopeId, projectTitle: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Exterior',
  'Interior',
  'Civic',
  'Hospitality',
];

const PROJECT_TYPES: ShowcaseProjectType[] = [
  'All',
  'Commissioned',
  'Studio R&D',
];

export function ProjectGallery({
  projects,
  onCommissionScope,
}: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [projectType, setProjectType] = useState<ShowcaseProjectType>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<number>(1);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const typeMatch = projectType === 'All' || p.projectType === projectType;
      return catMatch && typeMatch;
    });
  }, [projects, activeCategory, projectType]);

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
    <section className="bg-white dark:bg-[#111214] py-16 lg:py-24 transition-colors duration-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header + Filters */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <KineticReveal>
            <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
              Architectural Archive
            </div>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-4xl">
              Selected Architectural Works
            </h1>
          </KineticReveal>

          <div className="flex flex-wrap items-center gap-3">
            {/* Project Type Filter */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-lg border border-black/10 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#17181C] p-1"
              role="tablist"
              aria-label="Filter by work type"
            >
              {PROJECT_TYPES.map((typeOption) => {
                const isActive = projectType === typeOption;
                return (
                  <button
                    key={typeOption}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setProjectType(typeOption);
                      setSelectedIndex(null);
                    }}
                    className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1B1B1B] dark:bg-[#B8503F] text-white'
                        : 'text-[#5A5A5A] dark:text-[#9E9E9E] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                    }`}
                  >
                    {typeOption}
                  </button>
                );
              })}
            </div>

            {/* Category Filter */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-lg border border-black/10 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#17181C] p-1"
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
                    className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1B1B1B] dark:bg-[#B8503F] text-white'
                        : 'text-[#5A5A5A] dark:text-[#9E9E9E] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ArchitecturalDivider className="mt-8" />

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-[20px] border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-10 text-center">
            <p className="text-sm font-medium text-[#141414] dark:text-[#F4F2ED]">
              No matching works in this filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setProjectType('All');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-full border border-[#141414] dark:border-white/30 px-5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
          >
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSlideDirection(1);
                    setSelectedIndex(idx);
                  }}
                  className="relative w-full overflow-hidden rounded-[20px] bg-[#EAEAEA] dark:bg-[#17181C] text-left cursor-pointer"
                  aria-label={`Inspect project ${project.title}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResilientImage
                      src={project.image}
                      alt={`${project.title} architectural 3D render`}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="mt-4 flex items-start justify-between gap-4 border-b border-black/15 dark:border-white/15 pb-4">
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold text-[#141414] dark:text-[#F4F2ED] sm:text-xl">
                      {project.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                      <span className="font-medium text-[#B8503F] dark:text-[#EB6B11]">
                        {project.projectType}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.specs.engine}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSlideDirection(1);
                      setSelectedIndex(idx);
                    }}
                    className="mt-1 text-xs font-medium text-[#141414] dark:text-[#F4F2ED] underline underline-offset-4 hover:text-[#B8503F] dark:hover:text-[#EB6B11] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inspect
                  </button>
                </div>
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
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto rounded-[20px] border border-black/20 dark:border-white/15 bg-white dark:bg-[#17181C] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 dark:border-white/20 bg-white/90 dark:bg-[#111214]/90 text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] hover:text-[#B8503F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEAEA] dark:bg-[#111214] shrink-0">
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
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous render"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#111214]/75 text-white transition-colors hover:border-[#EB6B11] cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next render"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#111214]/75 text-white transition-colors hover:border-[#EB6B11] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-black/15 dark:border-white/15 bg-white dark:bg-[#17181C] px-6 py-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <h3 className="text-lg font-bold text-[#141414] dark:text-[#F4F2ED]">
                      {activeProject.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                      <span className="text-[#B8503F] dark:text-[#EB6B11] font-medium">
                        {activeProject.clientOrLead}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.scopeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.specs.engine}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.specs.lens}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.specs.lighting}</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]">
                      {activeProject.breakdownNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const scope = activeProject.serviceId;
                      const title = activeProject.title;
                      closeModal();
                      onCommissionScope(scope, title);
                    }}
                    className="min-h-[42px] rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#B8503F] dark:hover:bg-[#EB6B11] cursor-pointer"
                  >
                    Commission Similar Scope
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
