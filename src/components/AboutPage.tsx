import { motion } from 'motion/react';
import {
  CLIENT_COLLABORATORS,
  FACULTY_MENTORS,
  PageRoute,
} from '../data/projects';
import {
  ArchitecturalDivider,
  KineticReveal,
  Tilt3DCard,
} from './MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const ACADEMY_METRICS = [
  { value: '94%', label: 'Graduate Studio Placement' },
  { value: '14', label: 'Max Students Per Cohort' },
  { value: '8K', label: 'Capstone Render Standard' },
  { value: '18', label: 'Partner Hiring Cities' },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <section className="bg-white dark:bg-[#0B0C0E] py-14 lg:py-20 transition-colors duration-200">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Academy Mission */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <KineticReveal>
              <h1 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
                About B-Render Architectural Academy
              </h1>
            </KineticReveal>
            <KineticReveal delay={0.08}>
              <motion.button
                type="button"
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => onNavigate('contact')}
                className="mt-6 inline-block border-b border-[#141414] dark:border-[#C69C4E] pb-0.5 text-sm font-medium text-[#141414] dark:text-[#C69C4E] transition-colors hover:text-[#9A7228] dark:hover:text-[#F4F2ED] cursor-pointer"
              >
                Apply / Book Portfolio Review
              </motion.button>
            </KineticReveal>
          </div>

          <KineticReveal
            delay={0.12}
            className="md:col-span-7 space-y-5 text-sm leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]"
          >
            <p>
              Founded inside an active visualization practice, B-Render Academy trains architects,
              interior designers, and 3D generalists using real studio project files, production
              deadlines, and direct director-level critique.
            </p>
            <p>
              Instead of pre-recorded button-pushing tutorials, students work through full scene
              assembly—from CAD cleanup and perspective framing to Corona, V-Ray, and Unreal
              Engine 5 color grading.
            </p>
          </KineticReveal>
        </div>

        <ArchitecturalDivider className="mt-14" />

        {/* Verified Academy Metrics */}
        <div className="grid grid-cols-2 gap-6 border-b border-black/10 dark:border-white/10 py-10 md:grid-cols-4">
          {ACADEMY_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="text-2xl font-bold tracking-tight text-[#9A7228] dark:text-[#C69C4E] tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Faculty & Mentors (3-column grid) */}
        <div className="mt-16">
          <KineticReveal>
            <h2 className="text-xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-2xl">
              Faculty &amp; Studio Mentors
            </h2>
          </KineticReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FACULTY_MENTORS.map((mentor, idx) => (
              <motion.div
                key={mentor.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Tilt3DCard className="h-full">
                  <div className="flex h-full flex-col justify-between border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#121417] p-6 transition-colors hover:border-[#9A7228] dark:hover:border-[#C69C4E]/60">
                    <div>
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-black/15 dark:border-white/15 bg-white dark:bg-[#0B0C0E] text-sm font-bold tracking-wider text-[#9A7228] dark:text-[#C69C4E]">
                          {mentor.initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                            {mentor.name}
                          </h3>
                          <div className="mt-0.5 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                            {mentor.role}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-y border-black/10 dark:border-white/10 py-2.5 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                        <span className="font-medium text-[#9A7228] dark:text-[#C69C4E]">
                          {mentor.experience}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{mentor.specialty}</span>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]">
                        {mentor.bio}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hiring Partners & Alumni Studios */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12">
          <KineticReveal className="md:col-span-4">
            <h2 className="text-xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED]">
              Hiring Partners &amp; Alumni Studios
            </h2>
          </KineticReveal>

          <div className="md:col-span-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {CLIENT_COLLABORATORS.map((client, idx) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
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
      </div>
    </section>
  );
}
