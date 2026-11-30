import { motion } from 'motion/react';
import { StudioDirector } from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface TeamSectionProps {
  team: StudioDirector[];
  standalone?: boolean;
}

export function TeamSection({ team, standalone = true }: TeamSectionProps) {
  const content = (
    <>
      {standalone ? <ArchitecturalDivider /> : <ArchitecturalDivider className="mt-14" />}

      <div className={standalone ? 'mt-14' : 'mt-14'}>
        <KineticReveal>
          <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
            Our People
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
            Team &amp; Studio Members
          </h2>
        </KineticReveal>

        {team.length === 0 ? (
          <div className="mt-8 rounded-[20px] border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-8 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
            No team members listed yet. Add studio members from the Admin Portal.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member, idx) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between border-t border-black/15 dark:border-white/15 pt-6"
              >
                <div>
                  <div className="flex items-center gap-4">
                    {member.imageUrl ? (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-black/10 dark:border-white/15 bg-[#EFECE6] dark:bg-[#17181C]">
                        <ResilientImage
                          src={member.imageUrl}
                          alt={member.name}
                          fallbackTitle={member.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] text-sm font-bold tracking-wider text-white">
                        {member.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                        {member.name}
                      </h3>
                      <div className="mt-0.5 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                        {member.role}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                    <span className="font-medium text-[#B8503F] dark:text-[#EB6B11]">
                      {member.experience}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{member.specialty}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A5A5A] dark:text-[#B5B5B5]">
                    {member.bio}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </>
  );

  if (!standalone) {
    return content;
  }

  return (
    <section
      aria-label="Team and studio members"
      className="bg-white dark:bg-[#111214] py-16 sm:py-20 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {content}
      </div>
    </section>
  );
}
