import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ACADEMY_PROGRAMS, ServiceScopeId } from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';

interface BookingSectionProps {
  preselectedService: ServiceScopeId;
  referenceProjectTitle: string | null;
}

type InquiryType = 'cohort-application' | 'portfolio-review' | 'studio-commission';

interface ApplicationReceipt {
  referenceId: string;
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  experienceLevel: string;
  programTitle: string;
  portfolioUrl?: string;
  preferredDate: string;
  cohortIntake: string;
}

const EXPERIENCE_LEVELS = [
  'Architecture Student',
  'Practicing Architect',
  '3D Artist / Generalist',
  'Studio / Corporate Team',
];

export function BookingSection({
  preselectedService,
  referenceProjectTitle,
}: BookingSectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('cohort-application');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[1]);
  const [programId, setProgramId] = useState<ServiceScopeId>(preselectedService);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ApplicationReceipt | null>(null);

  useEffect(() => {
    setProgramId(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (referenceProjectTitle) {
      setNotes(`Inspired by: ${referenceProjectTitle}`);
    }
  }, [referenceProjectTitle]);

  const selectedProgram = useMemo(
    () => ACADEMY_PROGRAMS.find((p) => p.id === programId) ?? ACADEMY_PROGRAMS[0],
    [programId]
  );

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPortfolio = portfolioUrl.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedPortfolio) {
      try {
        const parsed = new URL(trimmedPortfolio);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          throw new Error('Invalid protocol');
        }
      } catch {
        setErrorMsg('Portfolio link must start with https:// or http://.');
        return;
      }
    }
    if (!preferredDate) {
      setErrorMsg('Please select a preferred review or cohort call date.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType,
          fullName: trimmedName,
          email: trimmedEmail,
          experienceLevel,
          programTitle: selectedProgram.title,
          portfolioUrl: trimmedPortfolio,
          preferredDate,
          notes: notes.trim(),
          cohortIntake: selectedProgram.intakeDate,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit application.');
      }

      setReceipt(data as ApplicationReceipt);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setReceipt(null);
    setErrorMsg(null);
    setFullName('');
    setEmail('');
    setPortfolioUrl('');
    setNotes('');
  };

  const inquiryLabel =
    inquiryType === 'portfolio-review'
      ? 'Portfolio Review Call'
      : inquiryType === 'studio-commission'
      ? 'Corporate / Studio Training'
      : 'Cohort Application';

  return (
    <section className="bg-[#F7F6F3] dark:bg-[#0B0C0E] py-14 lg:py-20 transition-colors duration-200">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <KineticReveal>
            <h1 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
              Admissions &amp; Portfolio Review
            </h1>
          </KineticReveal>
          <span className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">
            admissions@brenderacademy.com
          </span>
        </div>

        <ArchitecturalDivider className="mt-6" />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] p-6 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {receipt ? (
              <motion.div
                key="application-receipt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A7228] dark:text-[#C69C4E]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Application Received · {receipt.referenceId}</span>
                </div>

                <dl className="grid grid-cols-1 gap-4 border-y border-black/10 dark:border-white/10 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <dt className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">Applicant</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED]">
                      {receipt.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">Program Track</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED]">
                      {receipt.programTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">Intake</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED]">
                      {receipt.cohortIntake}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">Review Date</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED] tabular-nums">
                      {receipt.preferredDate}
                    </dd>
                  </div>
                </dl>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={resetForm}
                  className="min-h-[44px] border border-black/20 dark:border-white/20 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#9A7228] dark:hover:border-[#C69C4E] hover:text-[#9A7228] dark:hover:text-[#C69C4E] cursor-pointer"
                >
                  Submit Another Inquiry
                </motion.button>
              </motion.div>
            ) : (
              <motion.form
                key="application-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                {/* Mode Selector */}
                <div
                  className="inline-flex flex-wrap items-center gap-1 border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] p-1"
                  role="tablist"
                  aria-label="Application type"
                >
                  {(
                    [
                      { id: 'cohort-application', label: 'Cohort Application' },
                      { id: 'portfolio-review', label: '1-on-1 Portfolio Review' },
                      { id: 'studio-commission', label: 'Team / Studio Training' },
                    ] as const
                  ).map((mode) => {
                    const active = inquiryType === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setInquiryType(mode.id)}
                        className={`relative min-h-[36px] px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'text-[#0B0C0E]'
                            : 'text-[#5E5B54] dark:text-[#9E9A90] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="admissionsTypeTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-[#C69C4E]"
                          />
                        )}
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {errorMsg && (
                    <motion.div
                      key="booking-error"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      role="alert"
                      className="flex items-center gap-2.5 border border-[#B84A2E]/60 bg-[#5C220E]/15 dark:bg-[#5C220E]/40 px-4 py-3 text-xs font-medium text-[#752C13] dark:text-[#F4F2ED]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#B84A2E] dark:text-[#E58A6E]" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="mt-2 min-h-[44px] w-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5E5B54]/60 dark:placeholder:text-[#9E9A90]/50 focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-email"
                      className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@studio.com"
                      className="mt-2 min-h-[44px] w-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5E5B54]/60 dark:placeholder:text-[#9E9A90]/50 focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-experience"
                      className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                    >
                      Background / Experience
                    </label>
                    <select
                      id="apply-experience"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="mt-2 min-h-[44px] w-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                    >
                      {EXPERIENCE_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <label
                      htmlFor="apply-program"
                      className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                    >
                      Program Track
                    </label>
                    <select
                      id="apply-program"
                      value={programId}
                      onChange={(e) => setProgramId(e.target.value as ServiceScopeId)}
                      className="mt-2 min-h-[44px] w-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                    >
                      {ACADEMY_PROGRAMS.map((program) => (
                        <option key={program.id} value={program.id}>
                          {program.title} ({program.intakeDate})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="apply-portfolio"
                      className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                    >
                      Portfolio / Behance Link
                    </label>
                    <input
                      id="apply-portfolio"
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://behance.net/yourwork"
                      className="mt-2 min-h-[44px] w-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5E5B54]/60 dark:placeholder:text-[#9E9A90]/50 focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-date"
                      className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                    >
                      Preferred Call / Review Date *
                    </label>
                    <input
                      id="apply-date"
                      type="date"
                      required
                      min={minDate}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-2 min-h-[44px] w-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none dark:[color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-notes"
                    className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                  >
                    Learning Goals / Software Background
                  </label>
                  <textarea
                    id="apply-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your current software tools (SketchUp, Revit, 3ds Max, Unreal) and goals..."
                    className="mt-2 w-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5E5B54]/60 dark:placeholder:text-[#9E9A90]/50 focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                    {selectedProgram.title} · {selectedProgram.seatsRemaining}
                  </span>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    disabled={isSubmitting}
                    className="min-h-[44px] border border-[#8E3B1D]/60 bg-[#5C220E] px-8 py-3 text-xs font-bold uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#752C13] disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? 'Submitting...' : `Submit ${inquiryLabel}`}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
