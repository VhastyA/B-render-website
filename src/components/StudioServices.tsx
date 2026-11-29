import { useState } from 'react';
import { Calendar, Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ACADEMY_PROGRAMS,
  CRITIQUE_SESSIONS,
  STARTER_RESOURCES,
  ServiceScopeId,
} from '../data/projects';
import {
  ArchitecturalDivider,
  KineticReveal,
  Tilt3DCard,
} from './MotionPrimitives';

interface StudioServicesProps {
  onSelectServiceForBooking: (serviceId: ServiceScopeId) => void;
}

export function StudioServices({ onSelectServiceForBooking }: StudioServicesProps) {
  const [expandedSyllabus, setExpandedSyllabus] = useState<ServiceScopeId | null>(
    'archviz-foundations'
  );
  const [resourceTab, setResourceTab] = useState<'critiques' | 'guides'>('critiques');
  const [reservedCritiques, setReservedCritiques] = useState<string[]>([]);
  const [copiedGuideId, setCopiedGuideId] = useState<string | null>(null);

  const toggleSyllabus = (id: ServiceScopeId) => {
    setExpandedSyllabus((prev) => (prev === id ? null : id));
  };

  const toggleCritiqueRsvp = (id: string) => {
    setReservedCritiques((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyChecklist = async (guideId: string, title: string, lines: string[]) => {
    const content = `${title}\n${lines.map((line, i) => `${i + 1}. ${line}`).join('\n')}`;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedGuideId(guideId);
      window.setTimeout(() => setCopiedGuideId(null), 2000);
    } catch {
      setCopiedGuideId(guideId);
      window.setTimeout(() => setCopiedGuideId(null), 2000);
    }
  };

  return (
    <section className="bg-[#F7F6F3] dark:bg-[#0B0C0E] py-14 lg:py-20 transition-colors duration-200">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <KineticReveal>
            <h1 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
              Academy Programs &amp; Cohorts
            </h1>
          </KineticReveal>
          <span className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">
            Small live cohorts · Max 14 students per track
          </span>
        </div>

        <ArchitecturalDivider className="mt-6" />

        {/* 2x2 Program Tracks with Expandable Weekly Syllabus */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACADEMY_PROGRAMS.map((program, idx) => {
            const isSyllabusOpen = expandedSyllabus === program.id;
            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <Tilt3DCard className="h-full">
                  <div className="flex h-full flex-col justify-between border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-6 sm:p-8 transition-colors hover:border-[#9A7228] dark:hover:border-[#C69C4E]/60">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 dark:border-white/10 pb-4">
                        <span className="text-xs font-bold text-[#9A7228] dark:text-[#C69C4E] tabular-nums">
                          {program.index} · {program.duration}
                        </span>
                        <span className="text-xs text-[#5E5B54] dark:text-[#9E9A90] tabular-nums">
                          {program.intakeDate} · {program.seatsRemaining}
                        </span>
                      </div>

                      <h2 className="mt-5 text-lg font-bold text-[#141414] dark:text-[#F4F2ED]">
                        {program.title}
                      </h2>

                      <p className="mt-1.5 text-xs font-medium text-[#5E5B54] dark:text-[#9E9A90]">
                        {program.softwareStack}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {program.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-[#5E5B54] dark:text-[#9E9A90]"
                          >
                            <Check
                              className="h-4 w-4 shrink-0 text-[#9A7228] dark:text-[#C69C4E]"
                              strokeWidth={2}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Expandable Weekly Syllabus */}
                      <div className="mt-5 border-t border-black/10 dark:border-white/10 pt-3">
                        <button
                          type="button"
                          onClick={() => toggleSyllabus(program.id)}
                          aria-expanded={isSyllabusOpen}
                          className="flex w-full items-center justify-between py-1 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] hover:text-[#9A7228] dark:hover:text-[#C69C4E] cursor-pointer"
                        >
                          <span>Weekly Syllabus</span>
                          {isSyllabusOpen ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>

                        <AnimatePresence initial={false}>
                          {isSyllabusOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 space-y-2.5 border-t border-black/5 dark:border-white/5 pt-3">
                                {program.syllabus.map((mod) => (
                                  <div
                                    key={mod.week}
                                    className="text-xs leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]"
                                  >
                                    <span className="font-bold text-[#141414] dark:text-[#F4F2ED] tabular-nums">
                                      {mod.week}:{' '}
                                    </span>
                                    <span className="font-medium text-[#141414] dark:text-[#F4F2ED]">
                                      {mod.topic}
                                    </span>
                                    <span> — {mod.outcome}</span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-black/10 dark:border-white/10 pt-4">
                      <motion.button
                        type="button"
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                        onClick={() => onSelectServiceForBooking(program.id)}
                        className="text-xs font-bold uppercase tracking-wider text-[#9A7228] dark:text-[#C69C4E] hover:text-[#141414] dark:hover:text-[#F4F2ED] cursor-pointer"
                      >
                        Apply for Cohort
                      </motion.button>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>

        {/* Live Critique Schedule & Starter Resource Library */}
        <div className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <KineticReveal>
              <h2 className="text-xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-2xl">
                Critique Sessions &amp; Starter Resources
              </h2>
            </KineticReveal>

            <div
              className="flex items-center gap-1 border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-1 self-start"
              role="tablist"
              aria-label="Academy resources"
            >
              <button
                type="button"
                role="tab"
                aria-selected={resourceTab === 'critiques'}
                onClick={() => setResourceTab('critiques')}
                className={`relative min-h-[36px] px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  resourceTab === 'critiques'
                    ? 'text-[#0B0C0E]'
                    : 'text-[#5E5B54] dark:text-[#9E9A90] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                }`}
              >
                {resourceTab === 'critiques' && (
                  <motion.span
                    layoutId="academyResourceTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#C69C4E]"
                  />
                )}
                <span className="relative z-10">Live Critique Schedule</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={resourceTab === 'guides'}
                onClick={() => setResourceTab('guides')}
                className={`relative min-h-[36px] px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  resourceTab === 'guides'
                    ? 'text-[#0B0C0E]'
                    : 'text-[#5E5B54] dark:text-[#9E9A90] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                }`}
              >
                {resourceTab === 'guides' && (
                  <motion.span
                    layoutId="academyResourceTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#C69C4E]"
                  />
                )}
                <span className="relative z-10">Starter Guides</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {resourceTab === 'critiques' ? (
              <motion.div
                key="critiques-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
              >
                {CRITIQUE_SESSIONS.map((session) => {
                  const isReserved = reservedCritiques.includes(session.id);
                  return (
                    <div
                      key={session.id}
                      className="flex flex-col justify-between border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-6"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#9A7228] dark:text-[#C69C4E] tabular-nums">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>
                            {session.date} · {session.time}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                          {session.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                          {session.mentor} · {session.format}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-black/10 dark:border-white/10 pt-4">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => toggleCritiqueRsvp(session.id)}
                          className={`min-h-[38px] border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            isReserved
                              ? 'border-[#9A7228] dark:border-[#C69C4E] bg-[#C69C4E]/15 text-[#9A7228] dark:text-[#C69C4E]'
                              : 'border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] text-[#141414] dark:text-[#F4F2ED] hover:border-[#9A7228] dark:hover:border-[#C69C4E]'
                          }`}
                        >
                          {isReserved ? 'Seat Reserved' : 'Reserve Open Seat'}
                        </motion.button>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="guides-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
              >
                {STARTER_RESOURCES.map((guide) => {
                  const isCopied = copiedGuideId === guide.id;
                  return (
                    <div
                      key={guide.id}
                      className="flex flex-col justify-between border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-6"
                    >
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#9A7228] dark:text-[#C69C4E]">
                          {guide.code} · {guide.category}
                        </div>
                        <h3 className="mt-3 text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                          {guide.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]">
                          {guide.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 border-t border-black/10 dark:border-white/10 pt-3">
                          {guide.checklist.map((item) => (
                            <li
                              key={item}
                              className="text-xs leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]"
                            >
                              · {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-black/10 dark:border-white/10 pt-4">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() =>
                            handleCopyChecklist(guide.id, guide.title, guide.checklist)
                          }
                          className="inline-flex min-h-[38px] items-center gap-2 border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#9A7228] dark:hover:border-[#C69C4E] cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{isCopied ? 'Checklist Copied' : 'Copy Checklist'}</span>
                        </motion.button>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
