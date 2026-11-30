import { motion } from 'motion/react';
import {
  PageRoute,
  PartnerItem,
  StudioDirector,
  TestimonialItem,
} from '../data/projects';
import {
  ArchitecturalDivider,
  KineticReveal,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { TeamSection } from './TeamSection';
import { TestimonialSlider } from './TestimonialSlider';

interface AboutPageProps {
  partners: PartnerItem[];
  testimonials: TestimonialItem[];
  team: StudioDirector[];
  onNavigate: (page: PageRoute) => void;
}

const STUDIO_METRICS = [
  { value: '120+', label: 'Delivered Commissions' },
  { value: '8K', label: 'Master Output Standard' },
  { value: '5–10', label: 'Day Typical Turnaround' },
  { value: '18', label: 'Cities Worldwide' },
];

export function AboutPage({
  partners,
  testimonials,
  team,
  onNavigate,
}: AboutPageProps) {
  return (
    <section className="bg-white dark:bg-[#111214] py-16 lg:py-24 transition-colors duration-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Studio Practice Overview */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <KineticReveal>
              <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
                Studio Practice
              </div>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-4xl">
                About B-Render Portfolio
              </h1>
            </KineticReveal>
            <KineticReveal delay={0.08}>
              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => onNavigate('contact')}
                className="mt-7 inline-block border-b-2 border-[#141414] dark:border-[#F4F2ED] pb-1 text-sm font-medium text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] hover:text-[#B8503F] cursor-pointer"
              >
                Apply / Commission a Project
              </motion.button>
            </KineticReveal>
          </div>

          <KineticReveal
            delay={0.12}
            className="md:col-span-7 space-y-5 text-sm leading-relaxed text-[#5A5A5A] dark:text-[#B5B5B5] sm:text-base"
          >
            <p>
              B-Render Portfolio showcases architectural visualization work created for
              architects, property developers, and hospitality brands—translating CAD and BIM
              drawings into photorealistic stills, aerial perspectives, and real-time launch films.
            </p>
            <p>
              Every commission is handled end-to-end by senior visualization directors—from
              architectural modeling and perspective framing to physically calibrated Corona,
              V-Ray, and Unreal Engine 5 finishing ready for competitions, investor presentations,
              and pre-sales campaigns.
            </p>
          </KineticReveal>
        </div>

        <ArchitecturalDivider className="mt-16" />

        {/* Studio Metrics */}
        <div className="grid grid-cols-2 gap-8 border-b border-black/10 dark:border-white/10 py-12 md:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="text-3xl font-bold tracking-tight text-[#EB6B11] tabular-nums sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs text-[#5A5A5A] dark:text-[#9E9E9E] sm:text-sm">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team & Studio Members */}
        <TeamSection team={team} standalone={false} />

        {/* Client Testimonial Slider */}
        <TestimonialSlider testimonials={testimonials} onNavigate={onNavigate} />

        {/* Studio Partnerships */}
        <div className="mt-16 border-t border-black/10 dark:border-white/10 pt-14 grid grid-cols-1 gap-10 md:grid-cols-12">
          <KineticReveal className="md:col-span-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
              Collaborations
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED]">
              Studio Partnerships &amp; Collaborators
            </h2>
          </KineticReveal>

          <div className="md:col-span-8">
            {partners.length === 0 ? (
              <div className="rounded-[20px] border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-6 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                No partnerships added yet. Publish real partnerships with images and collaboration details from the Admin Portal.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="flex flex-col overflow-hidden rounded-[20px] border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-black/10 dark:border-white/10">
                      <ResilientImage
                        src={partner.imageUrl}
                        alt={partner.name}
                        fallbackTitle={partner.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
                        {partner.sector}
                      </div>
                      <div className="mt-1 text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                        {partner.name}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]">
                        {partner.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
