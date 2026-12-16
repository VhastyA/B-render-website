import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQItem, ServiceScopeId, StudioServicePackage } from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';
import { FAQSection } from './FAQSection';

interface BookingSectionProps {
  services: StudioServicePackage[];
  faqs: FAQItem[];
  preselectedService: ServiceScopeId;
  referenceProjectTitle: string | null;
}

type InquiryType = 'still-visualization' | 'film-realtime' | 'competition-retainer';

interface CommissionReceipt {
  referenceId: string;
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  firmName: string;
  serviceTitle: string;
  referenceUrl?: string;
  preferredDate: string;
  turnaroundEstimate: string;
}

const CLIENT_TYPES = [
  'Architecture Practice',
  'Real Estate Developer',
  'Interior Design Studio',
  'Hospitality / Brand',
  'Private Client',
];

export function BookingSection({
  services,
  faqs,
  preselectedService,
  referenceProjectTitle,
}: BookingSectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('still-visualization');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [firmName, setFirmName] = useState(CLIENT_TYPES[0]);
  const [serviceId, setServiceId] = useState<ServiceScopeId>(preselectedService);
  const [referenceUrl, setReferenceUrl] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<CommissionReceipt | null>(null);

  useEffect(() => {
    setServiceId(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (referenceProjectTitle) {
      setNotes(`Reference style: ${referenceProjectTitle}`);
    }
  }, [referenceProjectTitle]);

  const selectedService = useMemo(
    () => services.find((s) => s.id === serviceId) ?? services[0],
    [services, serviceId]
  );

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedReference = referenceUrl.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedReference) {
      try {
        const parsed = new URL(trimmedReference);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          throw new Error('Invalid protocol');
        }
      } catch {
        setErrorMsg('Brief or CAD link must start with https:// or http://.');
        return;
      }
    }
    if (!preferredDate) {
      setErrorMsg('Please select a target delivery or consultation date.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType,
          fullName: trimmedName,
          email: trimmedEmail,
          firmName,
          serviceTitle: selectedService?.title ?? 'Exterior Architectural Stills',
          referenceUrl: trimmedReference,
          preferredDate,
          notes: notes.trim(),
          turnaroundEstimate: selectedService?.turnaround ?? '5–8 Business Days',
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit project inquiry.');
      }

      setReceipt(data as CommissionReceipt);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit project inquiry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setReceipt(null);
    setErrorMsg(null);
    setFullName('');
    setEmail('');
    setReferenceUrl('');
    setNotes('');
  };

  const inquiryLabel =
    inquiryType === 'film-realtime'
      ? 'Film & Real-Time Inquiry'
      : inquiryType === 'competition-retainer'
      ? 'Competition / Retainer Brief'
      : 'Project Inquiry';

  return (
    <section className="bg-white dark:bg-[#111214] py-16 lg:py-24 transition-colors duration-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <KineticReveal>
            <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
              Start a Commission
            </div>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-4xl">
              Commission &amp; Project Inquiry
            </h1>
          </KineticReveal>
          <span className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E] tabular-nums">
            b.render343@gmail.com · 0552638169
          </span>
        </div>

        <ArchitecturalDivider className="mt-8" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-[20px] border border-black/12 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#17181C] p-6 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {receipt ? (
              <motion.div
                key="commission-receipt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Project Brief Received · {receipt.referenceId}</span>
                </div>

                <dl className="grid grid-cols-1 gap-4 border-y border-black/10 dark:border-white/10 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <dt className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">Client</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED]">
                      {receipt.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">Render Scope</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED]">
                      {receipt.serviceTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">Est. Turnaround</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED]">
                      {receipt.turnaroundEstimate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">Target Date</dt>
                    <dd className="mt-1 font-medium text-[#141414] dark:text-[#F4F2ED] tabular-nums">
                      {receipt.preferredDate}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={resetForm}
                  className="min-h-[44px] rounded-full border border-[#141414] dark:border-white/25 bg-white dark:bg-[#111214] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] transition-colors hover:border-[#B8503F] hover:text-[#B8503F] cursor-pointer"
                >
                  Submit Another Brief
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="commission-form"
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
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-[#111214] p-1"
                  role="tablist"
                  aria-label="Commission type"
                >
                  {(
                    [
                      { id: 'still-visualization', label: 'Still Visualization' },
                      { id: 'film-realtime', label: 'Film & Real-Time' },
                      { id: 'competition-retainer', label: 'Competition / Studio Retainer' },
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
                        className={`min-h-[36px] rounded-md px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#1B1B1B] dark:bg-[#B8503F] text-white'
                            : 'text-[#5A5A5A] dark:text-[#9E9E9E] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                        }`}
                      >
                        {mode.label}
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
                      className="flex items-center gap-2.5 rounded-lg border border-[#B8503F]/60 bg-[#B8503F]/10 px-4 py-3 text-xs font-medium text-[#8C2B1C] dark:text-[#F4F2ED]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#B8503F]" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="block text-xs text-[#5A5A5A] dark:text-[#9E9E9E]"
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
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#111214] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5A5A5A]/60 focus:border-[#B8503F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-email"
                      className="block text-xs text-[#5A5A5A] dark:text-[#9E9E9E]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@practice.com"
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#111214] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5A5A5A]/60 focus:border-[#B8503F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-client-type"
                      className="block text-xs text-[#5A5A5A] dark:text-[#9E9E9E]"
                    >
                      Organization / Practice
                    </label>
                    <select
                      id="apply-client-type"
                      value={firmName}
                      onChange={(e) => setFirmName(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#111214] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#B8503F] focus:outline-none"
                    >
                      {CLIENT_TYPES.map((lvl) => (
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
                      className="block text-xs text-[#5A5A5A] dark:text-[#9E9E9E]"
                    >
                      Visualization Scope
                    </label>
                    <select
                      id="apply-program"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value as ServiceScopeId)}
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#111214] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#B8503F] focus:outline-none"
                    >
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title} ({service.turnaround})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="apply-reference"
                      className="block text-xs text-[#5A5A5A] dark:text-[#9E9E9E]"
                    >
                      CAD Drawings / Moodboard Link
                    </label>
                    <input
                      id="apply-reference"
                      type="url"
                      value={referenceUrl}
                      onChange={(e) => setReferenceUrl(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#111214] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5A5A5A]/60 focus:border-[#B8503F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-date"
                      className="block text-xs text-[#5A5A5A] dark:text-[#9E9E9E]"
                    >
                      Target Delivery / Kickoff Date *
                    </label>
                    <input
                      id="apply-date"
                      type="date"
                      required
                      min={minDate}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#111214] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#B8503F] focus:outline-none dark:[color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-notes"
                    className="block text-xs text-[#5A5A5A] dark:text-[#9E9E9E]"
                  >
                    Project Brief, View Count &amp; Deliverable Notes
                  </label>
                  <textarea
                    id="apply-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share project typology, number of camera views, model status (Revit/Rhino/SketchUp/DWG), and deadline..."
                    className="mt-2 w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#111214] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#5A5A5A]/60 focus:border-[#B8503F] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#5A5A5A] dark:text-[#9E9E9E]">
                    {selectedService?.title ?? 'Exterior Architectural Stills'} ·{' '}
                    {selectedService?.availability ?? 'Open for Commissions'}
                  </span>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[46px] rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] px-8 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#B8503F] dark:hover:bg-[#EB6B11] disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : `Submit ${inquiryLabel}`}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        <FAQSection faqs={faqs} compactSpacing />
      </div>
    </section>
  );
}
