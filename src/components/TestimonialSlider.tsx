import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PageRoute, TestimonialItem } from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';

interface TestimonialSliderProps {
  testimonials: TestimonialItem[];
  onNavigate: (page: PageRoute) => void;
}

export function TestimonialSlider({
  testimonials,
  onNavigate,
}: TestimonialSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const safeIndex =
    testimonials.length > 0 ? activeIndex % testimonials.length : 0;
  const activeItem = testimonials[safeIndex];

  const handlePrev = () => {
    if (testimonials.length <= 1) return;
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    if (testimonials.length <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handleSelectIndex = (idx: number) => {
    if (idx === safeIndex) return;
    setDirection(idx > safeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <section
      aria-label="Client testimonials"
      className="mt-16"
    >
      <ArchitecturalDivider />

      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <KineticReveal>
          <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
            Client Feedback
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
            Client &amp; Project Testimonials
          </h2>
        </KineticReveal>

        {testimonials.length > 1 && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#5A5A5A] dark:text-[#9E9E9E] tabular-nums">
              {String(safeIndex + 1).padStart(2, '0')} /{' '}
              {String(testimonials.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] dark:hover:border-[#EB6B11] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] dark:hover:border-[#EB6B11] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {testimonials.length === 0 || !activeItem ? (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
              No Client Testimonials Published Yet
            </h3>
            <p className="mt-1 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
              Client quotes and project endorsements added in the Admin Portal appear in this interactive slider.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-black/20 dark:border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] hover:text-[#B8503F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Add Testimonial in Admin</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-[20px] border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-6 sm:p-10 shadow-sm">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeItem.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] text-white">
                  <Quote className="h-4 w-4" />
                </span>

                <span className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
                  Project · {activeItem.projectTitle}
                </span>
              </div>

              <blockquote className="text-base font-normal leading-relaxed text-[#141414] dark:text-[#F4F2ED] sm:text-xl">
                &ldquo;{activeItem.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 dark:border-white/10 pt-5">
                <div>
                  <div className="text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                    {activeItem.clientName}
                  </div>
                  {activeItem.clientRole && (
                    <div className="mt-0.5 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                      {activeItem.clientRole}
                    </div>
                  )}
                </div>

                {testimonials.length > 1 && (
                  <div
                    className="flex items-center gap-2"
                    role="tablist"
                    aria-label="Select testimonial slide"
                  >
                    {testimonials.map((item, idx) => {
                      const isCurrent = idx === safeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Testimonial ${idx + 1}: ${item.clientName}`}
                          onClick={() => handleSelectIndex(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            isCurrent
                              ? 'w-7 bg-[#B8503F] dark:bg-[#EB6B11]'
                              : 'w-2 bg-black/20 dark:bg-white/25 hover:bg-black/40 dark:hover:bg-white/45'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
