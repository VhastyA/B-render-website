import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_SOCIAL_LINKS,
  FAQItem,
  PartnerItem,
  ProjectInquiryRecord,
  RenderProject,
  ServiceScopeId,
  SocialLinks,
  STUDIO_LOGO,
  StudioDirector,
  StudioServicePackage,
  TestimonialItem,
} from '../data/projects';
import { ArchitecturalDivider, KineticReveal } from './MotionPrimitives';

interface AdminPageProps {
  brandLogoUrl?: string;
  socialLinks: SocialLinks;
  partners: PartnerItem[];
  testimonials: TestimonialItem[];
  team: StudioDirector[];
  projects: RenderProject[];
  services: StudioServicePackage[];
  faqs: FAQItem[];
  onContentUpdated: () => Promise<void>;
}

type AdminTab =
  | 'partners'
  | 'team'
  | 'testimonials'
  | 'projects'
  | 'services'
  | 'faqs'
  | 'brand'
  | 'social'
  | 'inquiries';

async function fileToImageDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read selected file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export function AdminPage({
  brandLogoUrl,
  socialLinks,
  partners,
  testimonials,
  team,
  projects,
  services,
  faqs,
  onContentUpdated,
}: AdminPageProps) {
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<{
    loaded: boolean;
    configured: boolean;
    usesEnvPasscode: boolean;
  }>({ loaded: false, configured: true, usesEnvPasscode: false });
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('partners');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Partnerships Form
  const [partnerName, setPartnerName] = useState('');
  const [partnerSector, setPartnerSector] = useState('');
  const [partnerDetails, setPartnerDetails] = useState('');
  const [partnerImageUrl, setPartnerImageUrl] = useState('');
  const [partnerWebsiteUrl, setPartnerWebsiteUrl] = useState('');
  const [uploadingPartnerImg, setUploadingPartnerImg] = useState(false);

  // Projects Form
  const [projTitle, setProjTitle] = useState('');
  const [projLocation, setProjLocation] = useState('');
  const [projClient, setProjClient] = useState('');
  const [projType, setProjType] = useState<'Commissioned' | 'Studio R&D'>(
    'Commissioned'
  );
  const [projCategory, setProjCategory] = useState<
    'Exterior' | 'Interior' | 'Civic' | 'Hospitality'
  >('Exterior');
  const [projServiceId, setProjServiceId] =
    useState<ServiceScopeId>('exterior-stills');
  const [projEngine, setProjEngine] = useState('V-Ray 7');
  const [projLens, setProjLens] = useState('24mm Tilt-Shift');
  const [projLighting, setProjLighting] = useState('Natural Daylight');
  const [projImageUrl, setProjImageUrl] = useState('');
  const [projNotes, setProjNotes] = useState('');
  const [uploadingProjImg, setUploadingProjImg] = useState(false);

  // Service Packages Editor State
  const [serviceEdits, setServiceEdits] = useState<
    Record<string, { turnaround: string; availability: string; outputFormat: string }>
  >({});

  // FAQ Form
  const [faqCategory, setFaqCategory] = useState<
    'Project Timelines' | 'Licensing & Rights'
  >('Project Timelines');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqKeyDetail, setFaqKeyDetail] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');

  // Testimonials Form
  const [testimonialQuote, setTestimonialQuote] = useState('');
  const [testimonialClientName, setTestimonialClientName] = useState('');
  const [testimonialClientRole, setTestimonialClientRole] = useState('');
  const [testimonialProjectTitle, setTestimonialProjectTitle] = useState('');

  // Team Members Form
  const [teamName, setTeamName] = useState('');
  const [teamRole, setTeamRole] = useState('');
  const [teamExperience, setTeamExperience] = useState('');
  const [teamSpecialty, setTeamSpecialty] = useState('');
  const [teamBio, setTeamBio] = useState('');
  const [teamImageUrl, setTeamImageUrl] = useState('');
  const [uploadingTeamImg, setUploadingTeamImg] = useState(false);

  // Brand Logo Form
  const [brandLogoInput, setBrandLogoInput] = useState(brandLogoUrl ?? '');
  const [uploadingBrandImg, setUploadingBrandImg] = useState(false);

  // Social Links Form
  const [whatsappInput, setWhatsappInput] = useState(
    socialLinks.whatsapp ?? DEFAULT_SOCIAL_LINKS.whatsapp
  );
  const [instagramInput, setInstagramInput] = useState(
    socialLinks.instagram ?? DEFAULT_SOCIAL_LINKS.instagram
  );
  const [youtubeInput, setYoutubeInput] = useState(socialLinks.youtube ?? '');
  const [tiktokInput, setTiktokInput] = useState(socialLinks.tiktok ?? '');

  useEffect(() => {
    setBrandLogoInput(brandLogoUrl ?? '');
  }, [brandLogoUrl]);

  useEffect(() => {
    setWhatsappInput(socialLinks.whatsapp ?? DEFAULT_SOCIAL_LINKS.whatsapp);
    setInstagramInput(socialLinks.instagram ?? DEFAULT_SOCIAL_LINKS.instagram);
    setYoutubeInput(socialLinks.youtube ?? '');
    setTiktokInput(socialLinks.tiktok ?? '');
  }, [socialLinks]);

  // Project Inquiries Inbox
  const [inquiries, setInquiries] = useState<ProjectInquiryRecord[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  useEffect(() => {
    const initial: Record<
      string,
      { turnaround: string; availability: string; outputFormat: string }
    > = {};
    services.forEach((s) => {
      initial[s.id] = {
        turnaround: s.turnaround,
        availability: s.availability,
        outputFormat: s.outputFormat,
      };
    });
    setServiceEdits(initial);
  }, [services]);

  const loadAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/status');
      const data = await res.json();
      setAuthStatus({
        loaded: true,
        configured: Boolean(data.configured),
        usesEnvPasscode: Boolean(data.usesEnvPasscode),
      });
    } catch {
      setAuthStatus({ loaded: true, configured: true, usesEnvPasscode: false });
    }
  }, []);

  useEffect(() => {
    loadAuthStatus();
  }, [loadAuthStatus]);

  const loadInquiries = useCallback(async (authToken: string) => {
    setLoadingInquiries(true);
    try {
      const res = await fetch('/api/admin/inquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data.inquiries)) {
        setInquiries(data.inquiries);
      }
    } catch {
      // Ignore transient errors
    } finally {
      setLoadingInquiries(false);
    }
  }, []);

  useEffect(() => {
    if (token && activeTab === 'inquiries') {
      loadInquiries(token);
    }
  }, [token, activeTab, loadInquiries]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!authStatus.configured) {
      if (passwordInput.trim().length < 8) {
        setAuthError('Please choose a password of at least 8 characters.');
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const endpoint = authStatus.configured
        ? '/api/admin/login'
        : '/api/admin/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Authentication failed.');
      }
      setToken(data.token);
      setPasswordInput('');
      setConfirmPasswordInput('');
      setAuthStatus((prev) => ({ ...prev, configured: true }));
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleImageUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    target: 'partner' | 'project' | 'team' | 'brand'
  ) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setFeedback({
        type: 'error',
        message: 'Only PNG, JPG, or WEBP images can be uploaded.',
      });
      return;
    }

    if (target === 'partner') setUploadingPartnerImg(true);
    else if (target === 'team') setUploadingTeamImg(true);
    else if (target === 'brand') setUploadingBrandImg(true);
    else setUploadingProjImg(true);
    setFeedback(null);

    try {
      const dataUrl = await fileToImageDataUrl(file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ dataUrl }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.imageUrl) {
        throw new Error(data.error || 'Image upload failed.');
      }
      if (target === 'partner') setPartnerImageUrl(data.imageUrl);
      else if (target === 'team') setTeamImageUrl(data.imageUrl);
      else if (target === 'brand') setBrandLogoInput(data.imageUrl);
      else setProjImageUrl(data.imageUrl);
      setFeedback({ type: 'success', message: 'Image uploaded.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Image upload failed.',
      });
    } finally {
      if (target === 'partner') setUploadingPartnerImg(false);
      else if (target === 'team') setUploadingTeamImg(false);
      else if (target === 'brand') setUploadingBrandImg(false);
      else setUploadingProjImg(false);
      e.target.value = '';
    }
  };

  const handleAddPartner = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);

    try {
      const res = await fetch('/api/admin/partners', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: partnerName,
          sector: partnerSector,
          details: partnerDetails,
          imageUrl: partnerImageUrl,
          websiteUrl: partnerWebsiteUrl,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add partnership.');
      setPartnerName('');
      setPartnerSector('');
      setPartnerDetails('');
      setPartnerImageUrl('');
      setPartnerWebsiteUrl('');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Partnership added and published.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to add partnership.',
      });
    }
  };

  const handleDeletePartner = async (id: string) => {
    if (!token) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/partners/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Partnership removed.' });
    }
  };

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: projTitle,
          location: projLocation,
          clientOrLead: projClient,
          projectType: projType,
          category: projCategory,
          serviceId: projServiceId,
          engine: projEngine,
          lens: projLens,
          lighting: projLighting,
          image: projImageUrl,
          breakdownNote: projNotes,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add project.');
      setProjTitle('');
      setProjLocation('');
      setProjClient('');
      setProjImageUrl('');
      setProjNotes('');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Architectural work published.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to add project.',
      });
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!token) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Project removed.' });
    }
  };

  const handleSaveService = async (id: string) => {
    if (!token) return;
    setFeedback(null);
    const draft = serviceEdits[id];
    if (!draft) return;

    const res = await fetch(`/api/admin/services/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(draft),
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Service schedule updated.' });
    }
  };

  const handleAddFaq = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/faqs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          category: faqCategory,
          question: faqQuestion,
          keyDetail: faqKeyDetail,
          answer: faqAnswer,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add FAQ.');
      setFaqQuestion('');
      setFaqKeyDetail('');
      setFaqAnswer('');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'FAQ item published.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to add FAQ.',
      });
    }
  };

  const handleDeleteFaq = async (id: string) => {
    if (!token) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/faqs/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'FAQ item removed.' });
    }
  };

  const handleDeleteInquiry = async (referenceId: string) => {
    if (!token) return;
    const res = await fetch(
      `/api/admin/inquiries/${encodeURIComponent(referenceId)}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      setInquiries((prev) =>
        prev.filter((item) => item.referenceId !== referenceId)
      );
      setFeedback({ type: 'success', message: 'Inquiry archived.' });
    }
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/testimonials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          quote: testimonialQuote,
          clientName: testimonialClientName,
          clientRole: testimonialClientRole,
          projectTitle: testimonialProjectTitle,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add testimonial.');
      setTestimonialQuote('');
      setTestimonialClientName('');
      setTestimonialClientRole('');
      setTestimonialProjectTitle('');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Client testimonial published.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to add testimonial.',
      });
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!token) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/testimonials/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Testimonial removed.' });
    }
  };

  const handleAddTeamMember = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/team', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: teamName,
          role: teamRole,
          experience: teamExperience,
          specialty: teamSpecialty,
          bio: teamBio,
          imageUrl: teamImageUrl,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add team member.');
      setTeamName('');
      setTeamRole('');
      setTeamExperience('');
      setTeamSpecialty('');
      setTeamBio('');
      setTeamImageUrl('');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Team member published.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to add team member.',
      });
    }
  };

  const handleDeleteTeamMember = async (id: string) => {
    if (!token) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/team/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Team member removed.' });
    }
  };

  const handleSaveBrandLogo = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/brand', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ logoUrl: brandLogoInput }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update studio logo.');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Studio logo updated.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to update studio logo.',
      });
    }
  };

  const handleResetBrandLogo = async () => {
    if (!token) return;
    setFeedback(null);
    const res = await fetch('/api/admin/brand', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (res.ok) {
      setBrandLogoInput('');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Studio logo restored to default.' });
    }
  };

  const handleSaveSocialLinks = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/social', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          whatsapp: whatsappInput,
          instagram: instagramInput,
          youtube: youtubeInput,
          tiktok: tiktokInput,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save social links.');
      await onContentUpdated();
      setFeedback({ type: 'success', message: 'Social channel links updated.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Failed to save social links.',
      });
    }
  };

  if (!authStatus.loaded) {
    return (
      <section className="bg-[#F7F6F3] dark:bg-[#0B0C0E] py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 text-sm text-[#5E5B54] dark:text-[#9E9A90]">
          Checking admin configuration...
        </div>
      </section>
    );
  }

  if (!token) {
    return (
      <section className="bg-[#F7F6F3] dark:bg-[#0B0C0E] py-14 lg:py-20">
        <div className="mx-auto max-w-[560px] px-4 sm:px-6">
          <div className="rounded-[28px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-8 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] text-[#9A7228] dark:text-[#C69C4E]">
              <Lock className="h-5 w-5" />
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED]">
              {authStatus.configured
                ? 'Studio Admin Sign In'
                : 'Claim Studio Admin Access'}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]">
              {authStatus.configured
                ? 'Enter your admin passcode to manage partnerships, projects, services, FAQs, and project inquiries.'
                : 'First-run setup: set your studio admin password once (or configure ADMIN_PASSCODE in Render environment variables).'}
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-xl border border-[#B84A2E]/60 bg-[#B84A2E]/10 px-4 py-3 text-xs font-medium text-[#752C13] dark:text-[#F4F2ED]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#B84A2E]" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                >
                  {authStatus.configured ? 'Admin Password' : 'Choose Admin Password *'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password"
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                />
              </div>

              {!authStatus.configured && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]"
                  >
                    Confirm Password *
                  </label>
                  <input
                    id="admin-password-confirm"
                    type="password"
                    required
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    placeholder="Repeat password"
                    className="mt-2 min-h-[44px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#141414] dark:text-[#F4F2ED] focus:border-[#9A7228] dark:focus:border-[#C69C4E] focus:outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="min-h-[44px] w-full rounded-full border border-black/15 dark:border-[#C69C4E] bg-[#141414] dark:bg-[#C69C4E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white dark:text-[#0B0C0E] transition-colors hover:bg-[#2B2B2B] dark:hover:bg-[#d8b168] disabled:opacity-60 cursor-pointer"
              >
                {authSubmitting
                  ? 'Verifying...'
                  : authStatus.configured
                  ? 'Sign In'
                  : 'Claim Admin Access'}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F7F6F3] dark:bg-[#0B0C0E] py-14 lg:py-20 transition-colors duration-200">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <KineticReveal>
            <h1 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] sm:text-3xl">
              Studio Admin Portal
            </h1>
          </KineticReveal>

          <button
            type="button"
            onClick={() => setToken(null)}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#121417] px-4 py-1.5 text-xs font-bold text-[#141414] dark:text-[#F4F2ED] hover:border-[#9A7228] dark:hover:border-[#C69C4E] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        <ArchitecturalDivider className="mt-6" />

        {/* Section Tabs */}
        <div
          className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-[#17181C] p-1"
          role="tablist"
        >
          {(
            [
              { id: 'partners', label: `Partnerships (${partners.length})` },
              { id: 'team', label: `Team (${team.length})` },
              { id: 'testimonials', label: `Testimonials (${testimonials.length})` },
              { id: 'projects', label: `Projects (${projects.length})` },
              { id: 'services', label: 'Services' },
              { id: 'faqs', label: `FAQs (${faqs.length})` },
              { id: 'brand', label: 'Studio Logo' },
              { id: 'social', label: 'Social Links' },
              { id: 'inquiries', label: 'Project Inquiries' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setFeedback(null);
                }}
                className={`min-h-[36px] rounded-md px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#1B1B1B] dark:bg-[#B8503F] text-white font-bold'
                    : 'text-[#5A5A5A] dark:text-[#9E9E9E] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            role="status"
            className={`mt-5 flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-medium ${
              feedback.type === 'success'
                ? 'border-[#9A7228]/50 bg-[#C69C4E]/15 text-[#141414] dark:text-[#F4F2ED]'
                : 'border-[#B84A2E]/60 bg-[#B84A2E]/10 text-[#752C13] dark:text-[#F4F2ED]'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-[#9A7228] dark:text-[#C69C4E]" />
            ) : (
              <AlertCircle className="h-4 w-4 text-[#B84A2E]" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        {/* TAB 1: PARTNERSHIPS */}
        {activeTab === 'partners' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddPartner}
              className="lg:col-span-5 space-y-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-6 shadow-sm self-start"
            >
              <h2 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                Add Partnership
              </h2>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Partner / Firm Name *
                </label>
                <input
                  type="text"
                  required
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="Architecture firm or client name"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Sector / Location
                </label>
                <input
                  type="text"
                  value={partnerSector}
                  onChange={(e) => setPartnerSector(e.target.value)}
                  placeholder="e.g. Architecture Practice · Accra"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Partnership Image * (Upload PNG/JPG/WEBP or paste https:// URL)
                </label>
                <div className="mt-1.5 flex flex-col gap-2">
                  <label className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-dashed border-black/25 dark:border-white/25 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-4 py-2 text-xs font-medium text-[#141414] dark:text-[#F4F2ED] hover:border-[#9A7228] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {uploadingPartnerImg ? 'Uploading...' : 'Upload Partnership Image'}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => handleImageUpload(e, 'partner')}
                      className="sr-only"
                    />
                  </label>

                  <input
                    type="text"
                    required
                    value={partnerImageUrl}
                    onChange={(e) => setPartnerImageUrl(e.target.value)}
                    placeholder="Or paste https://... image URL"
                    className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Partnership Details *
                </label>
                <textarea
                  required
                  rows={3}
                  value={partnerDetails}
                  onChange={(e) => setPartnerDetails(e.target.value)}
                  placeholder="Describe the collaboration, commissioned scope, or ongoing studio partnership..."
                  className="mt-1.5 w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Partner Website (Optional)
                </label>
                <input
                  type="url"
                  value={partnerWebsiteUrl}
                  onChange={(e) => setPartnerWebsiteUrl(e.target.value)}
                  placeholder="https://partnerstudio.com"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-black/15 dark:border-[#C69C4E] bg-[#141414] dark:bg-[#C69C4E] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white dark:text-[#0B0C0E] hover:bg-[#2B2B2B] dark:hover:bg-[#d8b168] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Publish Partnership</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {partners.length === 0 ? (
                <div className="rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-8 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  No partnerships added yet. Publish a partnership on the left to display it in the Trusted By section.
                </div>
              ) : (
                partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="flex flex-col gap-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={partner.imageUrl}
                        alt={partner.name}
                        className="h-16 w-24 shrink-0 rounded-xl border border-black/10 dark:border-white/10 object-cover"
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A7228] dark:text-[#C69C4E]">
                          {partner.sector}
                        </div>
                        <div className="truncate text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                          {partner.name}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                          {partner.details}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeletePartner(partner.id)}
                      aria-label={`Remove ${partner.name}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 text-[#5E5B54] dark:text-[#9E9A90] hover:border-[#B84A2E] hover:text-[#B84A2E] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddProject}
              className="lg:col-span-5 space-y-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-6 shadow-sm self-start"
            >
              <h2 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                Add Project
              </h2>

              <input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Project Title *"
                className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={projLocation}
                  onChange={(e) => setProjLocation(e.target.value)}
                  placeholder="Location *"
                  className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
                <input
                  type="text"
                  required
                  value={projClient}
                  onChange={(e) => setProjClient(e.target.value)}
                  placeholder="Client / Typology *"
                  className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={projType}
                  onChange={(e) =>
                    setProjType(e.target.value as 'Commissioned' | 'Studio R&D')
                  }
                  className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                >
                  <option value="Commissioned">Commissioned</option>
                  <option value="Studio R&D">Studio R&amp;D</option>
                </select>
                <select
                  value={projCategory}
                  onChange={(e) =>
                    setProjCategory(
                      e.target.value as
                        | 'Exterior'
                        | 'Interior'
                        | 'Civic'
                        | 'Hospitality'
                    )
                  }
                  className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                >
                  <option value="Exterior">Exterior</option>
                  <option value="Interior">Interior</option>
                  <option value="Civic">Civic</option>
                  <option value="Hospitality">Hospitality</option>
                </select>
              </div>

              <select
                value={projServiceId}
                onChange={(e) => setProjServiceId(e.target.value as ServiceScopeId)}
                className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={projEngine}
                  onChange={(e) => setProjEngine(e.target.value)}
                  placeholder="Engine"
                  className="min-h-[40px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-2 text-xs text-[#141414] dark:text-[#F4F2ED]"
                />
                <input
                  type="text"
                  value={projLens}
                  onChange={(e) => setProjLens(e.target.value)}
                  placeholder="Lens"
                  className="min-h-[40px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-2 text-xs text-[#141414] dark:text-[#F4F2ED]"
                />
                <input
                  type="text"
                  value={projLighting}
                  onChange={(e) => setProjLighting(e.target.value)}
                  placeholder="Lighting"
                  className="min-h-[40px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-2 text-xs text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-dashed border-black/25 dark:border-white/25 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-4 py-2 text-xs font-medium text-[#141414] dark:text-[#F4F2ED] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {uploadingProjImg ? 'Uploading...' : 'Upload Render Image'}
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageUpload(e, 'project')}
                    className="sr-only"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={projImageUrl}
                  onChange={(e) => setProjImageUrl(e.target.value)}
                  placeholder="Or paste https://... render URL *"
                  className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <textarea
                rows={2}
                value={projNotes}
                onChange={(e) => setProjNotes(e.target.value)}
                placeholder="Production breakdown & lighting note..."
                className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
              />

              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-black/15 dark:border-[#C69C4E] bg-[#141414] dark:bg-[#C69C4E] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white dark:text-[#0B0C0E] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Publish Work</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex items-center justify-between gap-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="h-16 w-24 shrink-0 rounded-none object-cover"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#9A7228] dark:text-[#C69C4E]">
                        {proj.projectType} · {proj.category}
                      </div>
                      <div className="truncate text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                        {proj.title}
                      </div>
                      <div className="truncate text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                        {proj.clientOrLead} · {proj.location}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(proj.id)}
                    aria-label={`Remove ${proj.title}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 text-[#5E5B54] hover:border-[#B84A2E] hover:text-[#B84A2E] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: STUDIO SERVICES */}
        {activeTab === 'services' && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service) => {
              const draft = serviceEdits[service.id] ?? {
                turnaround: service.turnaround,
                availability: service.availability,
                outputFormat: service.outputFormat,
              };
              return (
                <div
                  key={service.id}
                  className="space-y-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-6"
                >
                  <div className="text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                    {service.index} · {service.title}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className="block text-[11px] text-[#5E5B54] dark:text-[#9E9A90]">
                        Turnaround
                      </label>
                      <input
                        type="text"
                        value={draft.turnaround}
                        onChange={(e) =>
                          setServiceEdits((prev) => ({
                            ...prev,
                            [service.id]: { ...draft, turnaround: e.target.value },
                          }))
                        }
                        className="mt-1 min-h-[38px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-1.5 text-xs text-[#141414] dark:text-[#F4F2ED]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#5E5B54] dark:text-[#9E9A90]">
                        Output Format
                      </label>
                      <input
                        type="text"
                        value={draft.outputFormat}
                        onChange={(e) =>
                          setServiceEdits((prev) => ({
                            ...prev,
                            [service.id]: { ...draft, outputFormat: e.target.value },
                          }))
                        }
                        className="mt-1 min-h-[38px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-1.5 text-xs text-[#141414] dark:text-[#F4F2ED]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#5E5B54] dark:text-[#9E9A90]">
                        Availability
                      </label>
                      <input
                        type="text"
                        value={draft.availability}
                        onChange={(e) =>
                          setServiceEdits((prev) => ({
                            ...prev,
                            [service.id]: {
                              ...draft,
                              availability: e.target.value,
                            },
                          }))
                        }
                        className="mt-1 min-h-[38px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-1.5 text-xs text-[#141414] dark:text-[#F4F2ED]"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSaveService(service.id)}
                    className="inline-flex min-h-[38px] items-center rounded-full border border-black/15 dark:border-[#C69C4E] bg-[#141414] dark:bg-[#C69C4E] px-5 py-1.5 text-xs font-bold uppercase tracking-wider text-white dark:text-[#0B0C0E] cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: FAQs */}
        {activeTab === 'faqs' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddFaq}
              className="lg:col-span-5 space-y-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-6 self-start"
            >
              <h2 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                Add FAQ Entry
              </h2>
              <select
                value={faqCategory}
                onChange={(e) =>
                  setFaqCategory(
                    e.target.value as 'Project Timelines' | 'Licensing & Rights'
                  )
                }
                className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
              >
                <option value="Project Timelines">Project Timelines</option>
                <option value="Licensing & Rights">Licensing &amp; Rights</option>
              </select>
              <input
                type="text"
                required
                value={faqQuestion}
                onChange={(e) => setFaqQuestion(e.target.value)}
                placeholder="Question *"
                className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
              />
              <input
                type="text"
                value={faqKeyDetail}
                onChange={(e) => setFaqKeyDetail(e.target.value)}
                placeholder="Key Summary Tag (e.g. 5–10 Business Days)"
                className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
              />
              <textarea
                required
                rows={3}
                value={faqAnswer}
                onChange={(e) => setFaqAnswer(e.target.value)}
                placeholder="Detailed Answer *"
                className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
              />
              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-black/15 dark:border-[#C69C4E] bg-[#141414] dark:bg-[#C69C4E] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white dark:text-[#0B0C0E] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Publish FAQ</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="flex items-start justify-between gap-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-5"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A7228] dark:text-[#C69C4E]">
                      {faq.category} · {faq.keyDetail}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                      {faq.question}
                    </div>
                    <p className="mt-1 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                      {faq.answer}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFaq(faq.id)}
                    aria-label="Remove FAQ"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 text-[#5E5B54] hover:border-[#B84A2E] hover:text-[#B84A2E] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PROJECT INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="mt-8 space-y-4">
            {loadingInquiries ? (
              <div className="rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-8 text-xs text-[#5E5B54]">
                Loading submitted project inquiries...
              </div>
            ) : inquiries.length === 0 ? (
              <div className="rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-8 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                No client project inquiries submitted yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.referenceId}
                  className="flex flex-col justify-between gap-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-6 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#9A7228] dark:text-[#C69C4E]">
                      {inq.referenceId} · {inq.serviceTitle} · {inq.preferredDate}
                    </div>
                    <div className="text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                      {inq.fullName} ({inq.email})
                    </div>
                    <div className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                      {inq.firmName} · {inq.inquiryType}
                    </div>
                    {inq.notes && (
                      <p className="text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                        {inq.notes}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteInquiry(inq.referenceId)}
                    aria-label={`Archive ${inq.referenceId}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 text-[#5E5B54] hover:border-[#B84A2E] hover:text-[#B84A2E] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
        {/* TAB 6: CLIENT TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddTestimonial}
              className="lg:col-span-5 space-y-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-6 shadow-sm self-start"
            >
              <h2 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                Add Client Testimonial
              </h2>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  value={testimonialClientName}
                  onChange={(e) => setTestimonialClientName(e.target.value)}
                  placeholder="Client full name"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Role / Firm (Optional)
                </label>
                <input
                  type="text"
                  value={testimonialClientRole}
                  onChange={(e) => setTestimonialClientRole(e.target.value)}
                  placeholder="e.g. Principal Architect, Studio Name"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={testimonialProjectTitle}
                  onChange={(e) => setTestimonialProjectTitle(e.target.value)}
                  placeholder="Referenced architectural project"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Project Quote *
                </label>
                <textarea
                  required
                  rows={4}
                  value={testimonialQuote}
                  onChange={(e) => setTestimonialQuote(e.target.value)}
                  placeholder="Enter client quote about the visualization delivery..."
                  className="mt-1.5 w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-black/15 dark:border-[#C69C4E] bg-[#141414] dark:bg-[#C69C4E] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white dark:text-[#0B0C0E] hover:bg-[#2B2B2B] dark:hover:bg-[#d8b168] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Publish Testimonial</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {testimonials.length === 0 ? (
                <div className="rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-8 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  No client testimonials added yet. Publish a client quote on the left to feature it in the About page slider.
                </div>
              ) : (
                testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-5"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A7228] dark:text-[#C69C4E]">
                        Project · {item.projectTitle}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#141414] dark:text-[#F4F2ED]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-2 text-xs font-bold text-[#5E5B54] dark:text-[#9E9A90]">
                        {item.clientName}
                        {item.clientRole ? ` · ${item.clientRole}` : ''}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(item.id)}
                      aria-label={`Remove testimonial from ${item.clientName}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 text-[#5E5B54] dark:text-[#9E9A90] hover:border-[#B84A2E] hover:text-[#B84A2E] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 7: TEAM & STUDIO MEMBERS */}
        {activeTab === 'team' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddTeamMember}
              className="lg:col-span-5 space-y-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-6 shadow-sm self-start"
            >
              <h2 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                Add Team Member
              </h2>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Member full name"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Role / Title *
                </label>
                <input
                  type="text"
                  required
                  value={teamRole}
                  onChange={(e) => setTeamRole(e.target.value)}
                  placeholder="e.g. Senior Lighting & Lookdev Artist"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={teamExperience}
                    onChange={(e) => setTeamExperience(e.target.value)}
                    placeholder="e.g. 7+ Years"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                    Specialty
                  </label>
                  <input
                    type="text"
                    value={teamSpecialty}
                    onChange={(e) => setTeamSpecialty(e.target.value)}
                    placeholder="e.g. Corona & Post"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Portrait Photo (Optional — Upload PNG/JPG/WEBP or paste https:// URL)
                </label>
                <div className="mt-1.5 flex flex-col gap-2">
                  <label className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-dashed border-black/25 dark:border-white/25 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-4 py-2 text-xs font-medium text-[#141414] dark:text-[#F4F2ED] hover:border-[#9A7228] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {uploadingTeamImg ? 'Uploading...' : 'Upload Portrait Photo'}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => handleImageUpload(e, 'team')}
                      className="sr-only"
                    />
                  </label>

                  <input
                    type="text"
                    value={teamImageUrl}
                    onChange={(e) => setTeamImageUrl(e.target.value)}
                    placeholder="Or paste https://... portrait URL"
                    className="min-h-[42px] w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  Short Bio *
                </label>
                <textarea
                  required
                  rows={3}
                  value={teamBio}
                  onChange={(e) => setTeamBio(e.target.value)}
                  placeholder="Background, software focus, or notable studio commissions..."
                  className="mt-1.5 w-full rounded-xl border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-black/15 dark:border-[#C69C4E] bg-[#141414] dark:bg-[#C69C4E] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white dark:text-[#0B0C0E] hover:bg-[#2B2B2B] dark:hover:bg-[#d8b168] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Publish Team Member</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {team.length === 0 ? (
                <div className="rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-8 text-xs text-[#5E5B54] dark:text-[#9E9A90]">
                  No team members currently listed. Add a studio member on the left to feature them on Home and About.
                </div>
              ) : (
                team.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-start justify-between gap-4 rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#121417] p-5"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      {member.imageUrl ? (
                        <img
                          src={member.imageUrl}
                          alt={member.name}
                          className="h-12 w-12 shrink-0 rounded-full border border-black/10 dark:border-white/10 object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 bg-[#F7F6F3] dark:bg-[#0B0C0E] text-xs font-bold text-[#9A7228] dark:text-[#C69C4E]">
                          {member.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
                          {member.name}
                        </div>
                        <div className="text-xs text-[#9A7228] dark:text-[#C69C4E] font-medium">
                          {member.role} · {member.experience}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5E5B54] dark:text-[#9E9A90]">
                          {member.bio}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteTeamMember(member.id)}
                      aria-label={`Remove ${member.name}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 dark:border-white/15 text-[#5E5B54] dark:text-[#9E9A90] hover:border-[#B84A2E] hover:text-[#B84A2E] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 8: STUDIO LOGO */}
        {activeTab === 'brand' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveBrandLogo}
              className="lg:col-span-6 space-y-4 rounded-[20px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#17181C] p-6 self-start"
            >
              <h2 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                Update Studio Logo
              </h2>
              <p className="text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]">
                Upload a transparent PNG or WEBP logo to replace the header and footer mark across B-Render.
              </p>

              <div className="flex flex-col gap-2">
                <label className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-dashed border-black/25 dark:border-white/25 bg-[#F7F7F7] dark:bg-[#111214] px-4 py-2 text-xs font-medium text-[#141414] dark:text-[#F4F2ED] hover:border-[#B8503F] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {uploadingBrandImg ? 'Uploading...' : 'Upload Studio Logo'}
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageUpload(e, 'brand')}
                    className="sr-only"
                  />
                </label>

                <input
                  type="text"
                  required
                  value={brandLogoInput}
                  onChange={(e) => setBrandLogoInput(e.target.value)}
                  placeholder="Or paste https://... logo URL"
                  className="min-h-[42px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-[#F7F7F7] dark:bg-[#111214] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] px-6 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#B8503F] dark:hover:bg-[#EB6B11] cursor-pointer"
                >
                  <span>Save Studio Logo</span>
                </button>

                {brandLogoUrl && (
                  <button
                    type="button"
                    onClick={handleResetBrandLogo}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-black/20 dark:border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#F4F2ED] hover:border-[#B8503F] cursor-pointer"
                  >
                    Restore Default
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-6 rounded-[20px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#17181C] p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#B8503F] dark:text-[#EB6B11]">
                Active Brand Mark Preview
              </div>
              <div className="mt-4 flex min-h-[120px] items-center justify-center rounded-xl border border-black/10 dark:border-white/10 bg-[#EAEAEA] dark:bg-[#111214] p-6">
                <img
                  src={brandLogoUrl || STUDIO_LOGO}
                  alt="Active B-Render logo preview"
                  className={`h-14 w-auto object-contain ${
                    !brandLogoUrl ? 'invert dark:invert-0' : ''
                  }`}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: SOCIAL LINKS */}
        {activeTab === 'social' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveSocialLinks}
              className="lg:col-span-7 space-y-4 rounded-[20px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#17181C] p-6 self-start"
            >
              <h2 className="text-base font-bold text-[#141414] dark:text-[#F4F2ED]">
                Floating Social Channel Links
              </h2>
              <p className="text-xs leading-relaxed text-[#5A5A5A] dark:text-[#9E9E9E]">
                Connect WhatsApp, Instagram, YouTube, and TikTok URLs for the floating social button across the site. Leave any field blank to clear it.
              </p>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="social-whatsapp"
                    className="block text-xs font-medium text-[#141414] dark:text-[#F4F2ED]"
                  >
                    WhatsApp (URL or Phone Number)
                  </label>
                  <input
                    id="social-whatsapp"
                    type="text"
                    value={whatsappInput}
                    onChange={(e) => setWhatsappInput(e.target.value)}
                    placeholder="https://wa.me/233... or +233 50 000 0000"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-[#F7F7F7] dark:bg-[#111214] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="social-instagram"
                    className="block text-xs font-medium text-[#141414] dark:text-[#F4F2ED]"
                  >
                    Instagram URL
                  </label>
                  <input
                    id="social-instagram"
                    type="url"
                    value={instagramInput}
                    onChange={(e) => setInstagramInput(e.target.value)}
                    placeholder="https://instagram.com/..."
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-[#F7F7F7] dark:bg-[#111214] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="social-youtube"
                    className="block text-xs font-medium text-[#141414] dark:text-[#F4F2ED]"
                  >
                    YouTube URL
                  </label>
                  <input
                    id="social-youtube"
                    type="url"
                    value={youtubeInput}
                    onChange={(e) => setYoutubeInput(e.target.value)}
                    placeholder="https://youtube.com/@..."
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-[#F7F7F7] dark:bg-[#111214] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="social-tiktok"
                    className="block text-xs font-medium text-[#141414] dark:text-[#F4F2ED]"
                  >
                    TikTok URL
                  </label>
                  <input
                    id="social-tiktok"
                    type="url"
                    value={tiktokInput}
                    onChange={(e) => setTiktokInput(e.target.value)}
                    placeholder="https://tiktok.com/@..."
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 dark:border-white/15 bg-[#F7F7F7] dark:bg-[#111214] px-3.5 py-2 text-sm text-[#141414] dark:text-[#F4F2ED]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#1B1B1B] dark:bg-[#B8503F] px-6 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#B8503F] dark:hover:bg-[#EB6B11] cursor-pointer"
              >
                <span>Save Social Links</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
