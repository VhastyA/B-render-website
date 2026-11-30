import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FAQItem,
  PRODUCTION_PIPELINE,
  ServiceScopeId,
  StudioServicePackage,
} from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';
import { FAQSection } from './FAQSection';

interface StudioServicesProps {
  services: StudioServicePackage[];
  faqs: FAQItem[];
  onSelectServiceForBooking: (serviceId: ServiceScopeId) => void;
}

export function StudioServices({
  services,
  faqs,
  onSelectServiceForBooking,
}: StudioServicesProps) {
  const [expandedWorkflow, setExpandedWorkflow] = useState<ServiceScopeId | null>(
    'exterior-stills'
  );

  const toggleWorkflow = (id: ServiceScopeId) => {
    setExpandedWorkflow((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-white dark:bg-[#111214] py-16 lg:py-24 transition-colors duration-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <KineticReveal>
            <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
              Deliverables &amp; Timelines
            </div>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-4xl">
              Visualization Services &amp; Deliverables
            </h1>
          </KineticReveal>
          <span className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
            Direct studio production · Fixed milestone schedule
          </span>
        </div>

        <ArchitecturalDivider className="mt-8" />

        {/* 2x2 Service Packages with Expandable Production Schedule */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.map((service, idx) => {
            const isOpen = expandedWorkflow === service.id;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex h-full flex-col justify-between rounded-[20px] border border-black/12 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 dark:border-white/10 pb-4">
                    <span className="text-xs font-bold text-[#B8503F] dark:text-[#EB6B11] tabular-nums">
                      {service.index} · {service.turnaround}
                    </span>
                    <span className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E] tabular-nums">
                      {service.outputFormat} · {service.availability}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-[#141414] dark:text-[#F4F2ED]">
                    {service.title}
                  </h2>

                  <p className="mt-1.5 text-xs font-medium text-[#5A5A5A] dark:text-[#9E9E9E]">
                    {service.softwareStack}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#2B2B2B] dark:text-[#D6D6D6]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#B8503F] dark:text-[#EB6B11]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Milestone Schedule */}
                  <div className="mt-6 border-t border-black/12 dark:border-white/12 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleWorkflow(service.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-1.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] hover:text-[#B8503F] dark:hover:text-[#EB6B11] cursor-pointer"
                    >
                      <span>Production Milestones</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 space-y-2.5 border-t border-black/8 dark:border-white/8 pt-3">
                            {service.workflowPhases.map((mod) => (
                              <div
                                key={mod.phase}
                                className="text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]"
                              >
                                <span className="font-bold text-[#141414] dark:text-[#F4F2ED] tabular-nums">
                                  {mod.phase}:{' '}
                                </span>
                                <span className="font-medium text-[#141414] dark:text-[#F4F2ED]">
                                  {mod.title}
                                </span>
                                <span> — {mod.deliverable}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-7 border-t border-black/10 dark:border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service.id)}
                    className="inline-flex min-h-[42px] items-center rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] px-6 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#B8503F] dark:hover:bg-[#EB6B11] cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Studio Production Pipeline (Charcoal Contrast Band) */}
        <div className="mt-16 rounded-[20px] border-t-2 border-[#C69C4E] bg-[#1B1B1B] p-8 sm:p-12 text-white">
          <KineticReveal>
            <h2 className="text-2xl font-normal tracking-tight text-white sm:text-3xl">
              Studio Production Pipeline
            </h2>
          </KineticReveal>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRODUCTION_PIPELINE.map((stage) => (
              <div key={stage.id} className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#EB6B11]">
                  {stage.step}
                </div>
                <h3 className="text-lg font-medium text-white">
                  {stage.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#D6D6D6]">
                  {stage.summary}
                </p>
                <ul className="space-y-1.5 border-t border-white/10 pt-3">
                  {stage.checklist.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-[#BDBDBD]"
                    >
                      · {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <FAQSection faqs={faqs} />
      </div>
    </section>
  );
}
