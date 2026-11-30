import { useMemo, useState } from 'react';
import { ChevronDown, Clock, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQCategory, FAQItem } from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';

const FAQ_CATEGORIES: FAQCategory[] = [
  'All',
  'Project Timelines',
  'Licensing & Rights',
];

interface FAQSectionProps {
  faqs: FAQItem[];
  compactSpacing?: boolean;
}

export function FAQSection({ faqs, compactSpacing = false }: FAQSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('All');
  const [openId, setOpenId] = useState<string | null>(() => faqs[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    if (activeCategory === 'All') return faqs;
    return faqs.filter((item) => item.category === activeCategory);
  }, [faqs, activeCategory]);

  const handleCategoryChange = (category: FAQCategory) => {
    setActiveCategory(category);
    const nextList =
      category === 'All'
        ? faqs
        : faqs.filter((item) => item.category === category);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0].id);
    }
  };

  return (
    <div className={compactSpacing ? 'mt-14' : 'mt-16'}>
      <ArchitecturalDivider />

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <KineticReveal>
            <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
              Studio Terms
            </div>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
              Project Timelines &amp; Licensing FAQ
            </h2>
          </KineticReveal>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-black/10 dark:border-white/15 bg-[#F5F5F5] dark:bg-[#17181C] p-1 self-start"
          role="tablist"
          aria-label="Filter frequently asked questions"
        >
          {FAQ_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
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

      {filteredFaqs.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-8 text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
          No FAQ entries published for this category yet.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            const isTimeline = item.category === 'Project Timelines';
            const Icon = isTimeline ? Clock : ShieldCheck;

            return (
              <div
                key={item.id}
                className="border-b border-black/15 dark:border-white/15 self-start"
              >
                <button
                  type="button"
                  onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left cursor-pointer group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-normal text-[#5A5A5A] dark:text-[#9E9E9E] normal-case tracking-normal">
                        {item.keyDetail}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#141414] dark:text-[#F4F2ED] group-hover:text-[#B8503F] dark:group-hover:text-[#EB6B11] sm:text-base">
                      {item.question}
                    </h3>
                  </div>

                  <ChevronDown
                    aria-hidden="true"
                    className={`mt-1 h-4 w-4 shrink-0 text-[#141414] dark:text-[#F4F2ED] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B8503F]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E] sm:text-sm">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
