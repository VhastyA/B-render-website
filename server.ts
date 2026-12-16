import crypto from 'crypto';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const distDir = path.resolve(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');
const dataDir = path.resolve(__dirname, 'data');
const storePath = path.resolve(dataDir, 'studio-store.json');
const uploadsDir = path.resolve(__dirname, 'uploads');

const isDevMode =
  process.argv.includes('--dev') || process.env.npm_lifecycle_event === 'dev';
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (!isDevMode && fs.existsSync(distIndex));

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

interface PartnerRecord {
  id: string;
  name: string;
  sector: string;
  details: string;
  imageUrl: string;
  websiteUrl?: string;
  createdAt: string;
}

interface ProjectRecord {
  id: string;
  title: string;
  location: string;
  clientOrLead: string;
  projectType: 'Commissioned' | 'Studio R&D';
  scopeLabel: string;
  category: 'Exterior' | 'Interior' | 'Civic' | 'Hospitality';
  serviceId:
    | 'exterior-stills'
    | 'interior-materiality'
    | 'masterplan-aerials'
    | 'realtime-walkthroughs';
  year: string;
  image: string;
  specs: {
    engine: string;
    lens: string;
    lighting: string;
    resolution: string;
  };
  breakdownNote: string;
}

interface ServiceOverrideRecord {
  turnaround?: string;
  availability?: string;
  outputFormat?: string;
}

interface FAQRecord {
  id: string;
  category: 'Project Timelines' | 'Licensing & Rights';
  question: string;
  answer: string;
  keyDetail: string;
}

interface ProjectInquiryRecord {
  referenceId: string;
  inquiryType: string;
  fullName: string;
  email: string;
  firmName: string;
  serviceTitle: string;
  referenceUrl?: string;
  preferredDate: string;
  notes?: string;
  turnaroundEstimate: string;
  createdAt: string;
}

interface TestimonialRecord {
  id: string;
  quote: string;
  clientName: string;
  clientRole?: string;
  projectTitle: string;
  createdAt: string;
}

interface TeamMemberRecord {
  id: string;
  initials: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  imageUrl?: string;
}

interface SocialLinksRecord {
  whatsapp?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
}

interface StudioStore {
  adminPasswordHash?: string;
  brandLogoUrl?: string;
  socialLinks: SocialLinksRecord;
  partners: PartnerRecord[];
  testimonials: TestimonialRecord[];
  customTeam: TeamMemberRecord[];
  removedTeamIds: string[];
  customProjects: ProjectRecord[];
  removedProjectIds: string[];
  serviceOverrides: Record<string, ServiceOverrideRecord>;
  customFaqs: FAQRecord[];
  removedFaqIds: string[];
  inquiries: ProjectInquiryRecord[];
}

const DEFAULT_STORE: StudioStore = {
  socialLinks: {},
  partners: [],
  testimonials: [],
  customTeam: [],
  removedTeamIds: [],
  customProjects: [],
  removedProjectIds: [],
  serviceOverrides: {},
  customFaqs: [],
  removedFaqIds: [],
  inquiries: [],
};

function ensureDirs(): void {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
}

function readStore(): StudioStore {
  ensureDirs();
  if (!storePath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid store path configuration');
  }
  if (!fs.existsSync(storePath)) {
    return { ...DEFAULT_STORE };
  }
  try {
    const raw = fs.readFileSync(storePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StudioStore> & {
      applications?: ProjectInquiryRecord[];
      programOverrides?: Record<string, ServiceOverrideRecord>;
    };
    return {
      adminPasswordHash:
        typeof parsed.adminPasswordHash === 'string'
          ? parsed.adminPasswordHash
          : undefined,
      brandLogoUrl:
        typeof parsed.brandLogoUrl === 'string' &&
        isSafeMediaUrl(parsed.brandLogoUrl)
          ? parsed.brandLogoUrl
          : undefined,
      socialLinks: sanitizeSocialLinks(parsed.socialLinks),
      partners: Array.isArray(parsed.partners) ? parsed.partners : [],
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : [],
      customTeam: Array.isArray(parsed.customTeam) ? parsed.customTeam : [],
      removedTeamIds: Array.isArray(parsed.removedTeamIds)
        ? parsed.removedTeamIds
        : [],
      customProjects: Array.isArray(parsed.customProjects)
        ? parsed.customProjects
        : [],
      removedProjectIds: Array.isArray(parsed.removedProjectIds)
        ? parsed.removedProjectIds
        : [],
      serviceOverrides:
        parsed.serviceOverrides && typeof parsed.serviceOverrides === 'object'
          ? parsed.serviceOverrides
          : parsed.programOverrides && typeof parsed.programOverrides === 'object'
          ? parsed.programOverrides
          : {},
      customFaqs: Array.isArray(parsed.customFaqs) ? parsed.customFaqs : [],
      removedFaqIds: Array.isArray(parsed.removedFaqIds)
        ? parsed.removedFaqIds
        : [],
      inquiries: Array.isArray(parsed.inquiries)
        ? parsed.inquiries
        : Array.isArray(parsed.applications)
        ? parsed.applications
        : [],
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

function writeStore(nextStore: StudioStore): void {
  ensureDirs();
  if (!storePath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid store path configuration');
  }
  const tmpPath = path.resolve(dataDir, `studio-store.${crypto.randomUUID()}.tmp`);
  if (!tmpPath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid temp store path');
  }
  fs.writeFileSync(tmpPath, JSON.stringify(nextStore, null, 2), 'utf8');
  fs.renameSync(tmpPath, storePath);
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isSafeMediaUrl(raw: string): boolean {
  if (raw.startsWith('/uploads/') && !raw.includes('..')) {
    return /^\/uploads\/[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/.test(raw);
  }
  return isSafeHttpUrl(raw);
}

function normalizeSocialLink(
  platform: keyof SocialLinksRecord,
  raw: unknown
): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim().slice(0, 300);
  if (!trimmed) return undefined;

  if (platform === 'whatsapp' && !/^https?:\/\//i.test(trimmed)) {
    const digits = trimmed.replace(/[^\d]/g, '');
    if (digits.length >= 7 && digits.length <= 15) {
      return `https://wa.me/${digits}`;
    }
    if (/^(wa\.me|api\.whatsapp\.com)\//i.test(trimmed)) {
      const candidate = `https://${trimmed}`;
      return isSafeHttpUrl(candidate) ? candidate : undefined;
    }
    return undefined;
  }

  const candidate =
    !/^https?:\/\//i.test(trimmed) && /^[a-z0-9.-]+\.[a-z]{2,}\//i.test(trimmed)
      ? `https://${trimmed}`
      : trimmed;

  return isSafeHttpUrl(candidate) ? candidate : undefined;
}

function sanitizeSocialLinks(raw: unknown): SocialLinksRecord {
  if (!raw || typeof raw !== 'object') return {};
  const obj = raw as Record<string, unknown>;
  const cleaned: SocialLinksRecord = {};
  const keys: (keyof SocialLinksRecord)[] = [
    'whatsapp',
    'instagram',
    'youtube',
    'tiktok',
  ];
  for (const key of keys) {
    const normalized = normalizeSocialLink(key, obj[key]);
    if (normalized) {
      cleaned[key] = normalized;
    }
  }
  return cleaned;
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyScryptHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function verifyEnvPasscode(submitted: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(submitted).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + TOKEN_TTL_MS,
      jti: crypto.randomUUID(),
    }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return (
      decoded.role === 'admin' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

const failedAttempts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || entry.resetAt <= now) return true;
  return entry.count < 15;
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    failedAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  } else {
    entry.count += 1;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired admin session.' });
    return;
  }
  next();
}

interface InquiryPayload {
  inquiryType?: string;
  fullName?: string;
  email?: string;
  firmName?: string;
  serviceTitle?: string;
  referenceUrl?: string;
  preferredDate?: string;
  notes?: string;
  turnaroundEstimate?: string;
}

async function startServer() {
  ensureDirs();
  const app = express();
  app.use(express.json({ limit: '6mb' }));
  app.use('/uploads', express.static(uploadsDir, { maxAge: '7d' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'b-render-architectural-studio' });
  });

  // Public studio content endpoint (never exposes admin hash or client inquiries)
  app.get('/api/content', (_req: Request, res: Response) => {
    const store = readStore();
    res.json({
      brandLogoUrl: store.brandLogoUrl,
      socialLinks: store.socialLinks,
      partners: store.partners,
      testimonials: store.testimonials,
      customTeam: store.customTeam,
      removedTeamIds: store.removedTeamIds,
      customProjects: store.customProjects,
      removedProjectIds: store.removedProjectIds,
      serviceOverrides: store.serviceOverrides,
      customFaqs: store.customFaqs,
      removedFaqIds: store.removedFaqIds,
    });
  });

  // Admin auth status + first-run bootstrap / login
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const store = readStore();
    res.json({
      configured: Boolean(envPasscode || store.adminPasswordHash),
      usesEnvPasscode: Boolean(envPasscode),
    });
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const store = readStore();

    if (envPasscode || store.adminPasswordHash) {
      res.status(409).json({ error: 'Admin password is already configured.' });
      return;
    }

    const password =
      typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password.length < 8 || password.length > 128) {
      res
        .status(400)
        .json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    store.adminPasswordHash = hashPassword(password);
    writeStore(store);

    res.status(201).json({ token: signAdminToken() });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res
        .status(429)
        .json({ error: 'Too many login attempts. Please try again later.' });
      return;
    }

    const password =
      typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const store = readStore();

    if (!envPasscode && !store.adminPasswordHash) {
      res.status(409).json({
        error: 'Admin password has not been set up yet.',
      });
      return;
    }

    const isValid = envPasscode
      ? verifyEnvPasscode(password, envPasscode)
      : Boolean(
          store.adminPasswordHash &&
            verifyScryptHash(password, store.adminPasswordHash)
        );

    if (!isValid) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }

    res.json({ token: signAdminToken() });
  });

  // Protected Image Upload (PNG / JPEG / WEBP only, max 4MB, magic-byte checked)
  app.post('/api/admin/upload', requireAdmin, (req: Request, res: Response) => {
    const dataUrl =
      typeof req.body?.dataUrl === 'string' ? req.body.dataUrl.trim() : '';
    const match = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(
      dataUrl
    );
    if (!match) {
      res.status(400).json({
        error: 'Only PNG, JPG, or WEBP image uploads are supported.',
      });
      return;
    }

    const mimeSubtype = match[1].toLowerCase();
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');

    if (buffer.length === 0 || buffer.length > 4 * 1024 * 1024) {
      res.status(400).json({ error: 'Image must be 4 MB or smaller.' });
      return;
    }

    const isPng =
      buffer.length >= 4 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47;
    const isJpeg =
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;
    const isWebp =
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';

    let ext: 'png' | 'jpg' | 'webp' | null = null;
    if (mimeSubtype === 'png' && isPng) ext = 'png';
    if ((mimeSubtype === 'jpeg' || mimeSubtype === 'jpg') && isJpeg) ext = 'jpg';
    if (mimeSubtype === 'webp' && isWebp) ext = 'webp';

    if (!ext) {
      res.status(400).json({
        error: 'Uploaded file header does not match a valid PNG, JPG, or WEBP image.',
      });
      return;
    }

    ensureDirs();
    const filename = `${crypto.randomUUID()}.${ext}`;
    const targetPath = path.resolve(uploadsDir, filename);
    if (!targetPath.startsWith(uploadsDir + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({ imageUrl: `/uploads/${filename}` });
  });

  // Admin: Partnerships CRUD
  app.post('/api/admin/partners', requireAdmin, (req: Request, res: Response) => {
    const name =
      typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 120) : '';
    const sector =
      typeof req.body?.sector === 'string'
        ? req.body.sector.trim().slice(0, 80)
        : '';
    const details =
      typeof req.body?.details === 'string'
        ? req.body.details.trim().slice(0, 600)
        : '';
    const imageUrl =
      typeof req.body?.imageUrl === 'string'
        ? req.body.imageUrl.trim().slice(0, 400)
        : '';
    const websiteUrl =
      typeof req.body?.websiteUrl === 'string'
        ? req.body.websiteUrl.trim().slice(0, 300)
        : '';

    if (!name || !details || !imageUrl) {
      res.status(400).json({
        error: 'Partner name, partnership image, and partnership details are required.',
      });
      return;
    }
    if (!isSafeMediaUrl(imageUrl)) {
      res.status(400).json({
        error: 'Partnership image must be an uploaded image or valid http(s) URL.',
      });
      return;
    }
    if (websiteUrl && !isSafeHttpUrl(websiteUrl)) {
      res.status(400).json({
        error: 'Website URL must start with https:// or http://.',
      });
      return;
    }

    const store = readStore();
    const partner: PartnerRecord = {
      id: `partner-${crypto.randomUUID().slice(0, 8)}`,
      name,
      sector: sector || 'Architecture & Development Partner',
      details,
      imageUrl,
      websiteUrl: websiteUrl || undefined,
      createdAt: new Date().toISOString(),
    };
    store.partners.unshift(partner);
    writeStore(store);
    res.status(201).json(partner);
  });

  app.delete(
    '/api/admin/partners/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const { id } = req.params;
      const store = readStore();
      const target = store.partners.find((p) => p.id === id);
      if (!target) {
        res.status(404).json({ error: 'Partnership not found.' });
        return;
      }
      store.partners = store.partners.filter((p) => p.id !== id);
      writeStore(store);

      if (target.imageUrl.startsWith('/uploads/')) {
        const fileName = path.basename(target.imageUrl);
        const filePath = path.resolve(uploadsDir, fileName);
        if (
          filePath.startsWith(uploadsDir + path.sep) &&
          fs.existsSync(filePath)
        ) {
          fs.unlinkSync(filePath);
        }
      }
      res.json({ deleted: id });
    }
  );

  // Admin: Projects CRUD
  app.post('/api/admin/projects', requireAdmin, (req: Request, res: Response) => {
    const title =
      typeof req.body?.title === 'string'
        ? req.body.title.trim().slice(0, 120)
        : '';
    const location =
      typeof req.body?.location === 'string'
        ? req.body.location.trim().slice(0, 100)
        : '';
    const clientOrLead =
      typeof req.body?.clientOrLead === 'string'
        ? req.body.clientOrLead.trim().slice(0, 100)
        : '';
    const image =
      typeof req.body?.image === 'string'
        ? req.body.image.trim().slice(0, 400)
        : '';
    const breakdownNote =
      typeof req.body?.breakdownNote === 'string'
        ? req.body.breakdownNote.trim().slice(0, 500)
        : '';

    const validCategories = ['Exterior', 'Interior', 'Civic', 'Hospitality'] as const;
    const category = validCategories.includes(req.body?.category)
      ? req.body.category
      : 'Exterior';

    const projectType =
      req.body?.projectType === 'Studio R&D' ? 'Studio R&D' : 'Commissioned';

    const validServices = [
      'exterior-stills',
      'interior-materiality',
      'masterplan-aerials',
      'realtime-walkthroughs',
    ] as const;
    const serviceId = validServices.includes(req.body?.serviceId)
      ? req.body.serviceId
      : 'exterior-stills';

    if (!title || !location || !clientOrLead || !image || !isSafeMediaUrl(image)) {
      res.status(400).json({
        error: 'Valid title, location, client/typology, and uploaded/http(s) image are required.',
      });
      return;
    }

    const project: ProjectRecord = {
      id: `proj-${crypto.randomUUID().slice(0, 8)}`,
      title,
      location,
      clientOrLead,
      projectType,
      scopeLabel:
        typeof req.body?.scopeLabel === 'string' && req.body.scopeLabel.trim()
          ? req.body.scopeLabel.trim().slice(0, 100)
          : `${category} Visualization`,
      category,
      serviceId,
      year:
        typeof req.body?.year === 'string' && req.body.year.trim()
          ? req.body.year.trim().slice(0, 10)
          : String(new Date().getFullYear()),
      image,
      specs: {
        engine:
          typeof req.body?.engine === 'string' && req.body.engine.trim()
            ? req.body.engine.trim().slice(0, 60)
            : 'V-Ray 7',
        lens:
          typeof req.body?.lens === 'string' && req.body.lens.trim()
            ? req.body.lens.trim().slice(0, 60)
            : '24mm Tilt-Shift',
        lighting:
          typeof req.body?.lighting === 'string' && req.body.lighting.trim()
            ? req.body.lighting.trim().slice(0, 60)
            : 'Natural Daylight',
        resolution:
          typeof req.body?.resolution === 'string' && req.body.resolution.trim()
            ? req.body.resolution.trim().slice(0, 30)
            : '8K',
      },
      breakdownNote: breakdownNote || 'Architectural visualization commission.',
    };

    const store = readStore();
    store.customProjects.unshift(project);
    writeStore(store);
    res.status(201).json(project);
  });

  app.delete(
    '/api/admin/projects/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const { id } = req.params;
      const store = readStore();
      const customMatch = store.customProjects.find((p) => p.id === id);
      if (customMatch) {
        store.customProjects = store.customProjects.filter((p) => p.id !== id);
        if (customMatch.image.startsWith('/uploads/')) {
          const fileName = path.basename(customMatch.image);
          const filePath = path.resolve(uploadsDir, fileName);
          if (
            filePath.startsWith(uploadsDir + path.sep) &&
            fs.existsSync(filePath)
          ) {
            fs.unlinkSync(filePath);
          }
        }
      } else if (!store.removedProjectIds.includes(id)) {
        store.removedProjectIds.push(id);
      }
      writeStore(store);
      res.json({ deleted: id });
    }
  );

  // Admin: Studio Service turnaround & availability updates
  app.put(
    '/api/admin/services/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const { id } = req.params;
      const validIds = [
        'exterior-stills',
        'interior-materiality',
        'masterplan-aerials',
        'realtime-walkthroughs',
      ];
      if (!validIds.includes(id)) {
        res.status(404).json({ error: 'Service scope not found.' });
        return;
      }

      const store = readStore();
      const current = store.serviceOverrides[id] || {};
      const nextOverride: ServiceOverrideRecord = { ...current };

      if (typeof req.body?.turnaround === 'string' && req.body.turnaround.trim()) {
        nextOverride.turnaround = req.body.turnaround.trim().slice(0, 60);
      }
      if (
        typeof req.body?.availability === 'string' &&
        req.body.availability.trim()
      ) {
        nextOverride.availability = req.body.availability.trim().slice(0, 60);
      }
      if (
        typeof req.body?.outputFormat === 'string' &&
        req.body.outputFormat.trim()
      ) {
        nextOverride.outputFormat = req.body.outputFormat.trim().slice(0, 60);
      }

      store.serviceOverrides[id] = nextOverride;
      writeStore(store);
      res.json({ id, ...nextOverride });
    }
  );

  // Admin: FAQ CRUD
  app.post('/api/admin/faqs', requireAdmin, (req: Request, res: Response) => {
    const question =
      typeof req.body?.question === 'string'
        ? req.body.question.trim().slice(0, 200)
        : '';
    const answer =
      typeof req.body?.answer === 'string'
        ? req.body.answer.trim().slice(0, 800)
        : '';
    const keyDetail =
      typeof req.body?.keyDetail === 'string'
        ? req.body.keyDetail.trim().slice(0, 80)
        : '';
    const category =
      req.body?.category === 'Licensing & Rights'
        ? 'Licensing & Rights'
        : 'Project Timelines';

    if (!question || !answer) {
      res.status(400).json({ error: 'Question and answer are required.' });
      return;
    }

    const faq: FAQRecord = {
      id: `faq-${crypto.randomUUID().slice(0, 8)}`,
      category,
      question,
      answer,
      keyDetail: keyDetail || category,
    };

    const store = readStore();
    store.customFaqs.unshift(faq);
    writeStore(store);
    res.status(201).json(faq);
  });

  app.delete('/api/admin/faqs/:id', requireAdmin, (req: Request, res: Response) => {
    const { id } = req.params;
    const store = readStore();
    if (store.customFaqs.some((f) => f.id === id)) {
      store.customFaqs = store.customFaqs.filter((f) => f.id !== id);
    } else if (!store.removedFaqIds.includes(id)) {
      store.removedFaqIds.push(id);
    }
    writeStore(store);
    res.json({ deleted: id });
  });

  // Admin: Client Testimonials CRUD
  app.post(
    '/api/admin/testimonials',
    requireAdmin,
    (req: Request, res: Response) => {
      const quote =
        typeof req.body?.quote === 'string'
          ? req.body.quote.trim().slice(0, 600)
          : '';
      const clientName =
        typeof req.body?.clientName === 'string'
          ? req.body.clientName.trim().slice(0, 120)
          : '';
      const clientRole =
        typeof req.body?.clientRole === 'string'
          ? req.body.clientRole.trim().slice(0, 120)
          : '';
      const projectTitle =
        typeof req.body?.projectTitle === 'string'
          ? req.body.projectTitle.trim().slice(0, 140)
          : '';

      if (!quote || !clientName || !projectTitle) {
        res.status(400).json({
          error: 'Project quote, client name, and project title are required.',
        });
        return;
      }

      const testimonial: TestimonialRecord = {
        id: `test-${crypto.randomUUID().slice(0, 8)}`,
        quote,
        clientName,
        clientRole: clientRole || undefined,
        projectTitle,
        createdAt: new Date().toISOString(),
      };

      const store = readStore();
      store.testimonials.unshift(testimonial);
      writeStore(store);
      res.status(201).json(testimonial);
    }
  );

  app.delete(
    '/api/admin/testimonials/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const { id } = req.params;
      const store = readStore();
      const target = store.testimonials.find((t) => t.id === id);
      if (!target) {
        res.status(404).json({ error: 'Testimonial not found.' });
        return;
      }
      store.testimonials = store.testimonials.filter((t) => t.id !== id);
      writeStore(store);
      res.json({ deleted: id });
    }
  );

  // Admin: Team & Staff CRUD
  app.post('/api/admin/team', requireAdmin, (req: Request, res: Response) => {
    const name =
      typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 120) : '';
    const role =
      typeof req.body?.role === 'string' ? req.body.role.trim().slice(0, 120) : '';
    const experience =
      typeof req.body?.experience === 'string'
        ? req.body.experience.trim().slice(0, 80)
        : '';
    const specialty =
      typeof req.body?.specialty === 'string'
        ? req.body.specialty.trim().slice(0, 140)
        : '';
    const bio =
      typeof req.body?.bio === 'string' ? req.body.bio.trim().slice(0, 500) : '';
    const imageUrl =
      typeof req.body?.imageUrl === 'string'
        ? req.body.imageUrl.trim().slice(0, 400)
        : '';

    if (!name || !role || !bio) {
      res.status(400).json({
        error: 'Member name, role, and bio are required.',
      });
      return;
    }

    if (imageUrl && !isSafeMediaUrl(imageUrl)) {
      res.status(400).json({
        error: 'Member photo must be an uploaded image or valid http(s) URL.',
      });
      return;
    }

    const parts = name.split(/\s+/).filter(Boolean);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : name.slice(0, 2).toUpperCase();

    const member: TeamMemberRecord = {
      id: `team-${crypto.randomUUID().slice(0, 8)}`,
      initials,
      name,
      role,
      experience: experience || 'Studio Team',
      specialty: specialty || 'Architectural Visualization',
      bio,
      imageUrl: imageUrl || undefined,
    };

    const store = readStore();
    store.customTeam.push(member);
    writeStore(store);
    res.status(201).json(member);
  });

  app.delete(
    '/api/admin/team/:id',
    requireAdmin,
    (req: Request, res: Response) => {
      const { id } = req.params;
      const store = readStore();
      const customMatch = store.customTeam.find((m) => m.id === id);
      if (customMatch) {
        store.customTeam = store.customTeam.filter((m) => m.id !== id);
        if (customMatch.imageUrl && customMatch.imageUrl.startsWith('/uploads/')) {
          const fileName = path.basename(customMatch.imageUrl);
          const filePath = path.resolve(uploadsDir, fileName);
          if (
            filePath.startsWith(uploadsDir + path.sep) &&
            fs.existsSync(filePath)
          ) {
            fs.unlinkSync(filePath);
          }
        }
      } else if (!store.removedTeamIds.includes(id)) {
        store.removedTeamIds.push(id);
      }
      writeStore(store);
      res.json({ deleted: id });
    }
  );

  // Admin: Brand Logo override (never touches existing default STUDIO_LOGO unless updated via Admin)
  app.put('/api/admin/brand', requireAdmin, (req: Request, res: Response) => {
    const logoUrl =
      typeof req.body?.logoUrl === 'string'
        ? req.body.logoUrl.trim().slice(0, 400)
        : '';

    if (!logoUrl || !isSafeMediaUrl(logoUrl)) {
      res.status(400).json({
        error: 'Logo must be an uploaded PNG/JPG/WEBP image or valid http(s) URL.',
      });
      return;
    }

    const store = readStore();
    if (
      store.brandLogoUrl &&
      store.brandLogoUrl !== logoUrl &&
      store.brandLogoUrl.startsWith('/uploads/')
    ) {
      const oldFile = path.basename(store.brandLogoUrl);
      const oldPath = path.resolve(uploadsDir, oldFile);
      if (oldPath.startsWith(uploadsDir + path.sep) && fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }
    store.brandLogoUrl = logoUrl;
    writeStore(store);
    res.json({ brandLogoUrl: logoUrl });
  });

  app.delete('/api/admin/brand', requireAdmin, (_req: Request, res: Response) => {
    const store = readStore();
    if (store.brandLogoUrl && store.brandLogoUrl.startsWith('/uploads/')) {
      const oldFile = path.basename(store.brandLogoUrl);
      const oldPath = path.resolve(uploadsDir, oldFile);
      if (oldPath.startsWith(uploadsDir + path.sep) && fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }
    delete store.brandLogoUrl;
    writeStore(store);
    res.json({ reset: true });
  });

  // Admin: Social Links (WhatsApp, Instagram, YouTube, TikTok)
  app.put('/api/admin/social', requireAdmin, (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const platforms: (keyof SocialLinksRecord)[] = [
      'whatsapp',
      'instagram',
      'youtube',
      'tiktok',
    ];
    const nextLinks: SocialLinksRecord = {};

    for (const platform of platforms) {
      const rawVal = typeof body[platform] === 'string' ? body[platform].trim() : '';
      if (!rawVal) continue;
      const normalized = normalizeSocialLink(platform, rawVal);
      if (!normalized) {
        res.status(400).json({
          error: `Please provide a valid http(s) URL${
            platform === 'whatsapp' ? ' or WhatsApp phone number' : ''
          } for ${platform}.`,
        });
        return;
      }
      nextLinks[platform] = normalized;
    }

    const store = readStore();
    store.socialLinks = nextLinks;
    writeStore(store);
    res.json({ socialLinks: nextLinks });
  });

  // Admin: Client Project Inquiries inbox
  app.get(
    '/api/admin/inquiries',
    requireAdmin,
    (_req: Request, res: Response) => {
      const store = readStore();
      res.json({ inquiries: store.inquiries });
    }
  );

  app.delete(
    '/api/admin/inquiries/:referenceId',
    requireAdmin,
    (req: Request, res: Response) => {
      const { referenceId } = req.params;
      const store = readStore();
      store.inquiries = store.inquiries.filter(
        (item) => item.referenceId !== referenceId
      );
      writeStore(store);
      res.json({ deleted: referenceId });
    }
  );

  // Public project commission inquiry -> persisted to server store
  app.post('/api/inquiries', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as InquiryPayload;

    const fullName =
      typeof body.fullName === 'string' ? body.fullName.trim().slice(0, 120) : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const preferredDate =
      typeof body.preferredDate === 'string' ? body.preferredDate.trim().slice(0, 40) : '';
    const referenceUrl =
      typeof body.referenceUrl === 'string' ? body.referenceUrl.trim().slice(0, 300) : '';
    const notes =
      typeof body.notes === 'string' ? body.notes.trim().slice(0, 800) : '';
    const inquiryType =
      body.inquiryType === 'film-realtime' ||
      body.inquiryType === 'competition-retainer'
        ? body.inquiryType
        : 'still-visualization';

    if (
      !fullName ||
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !preferredDate
    ) {
      res.status(400).json({
        error: 'Valid full name, email address, and target date are required.',
      });
      return;
    }

    if (referenceUrl && !isSafeHttpUrl(referenceUrl)) {
      res.status(400).json({
        error: 'CAD / reference link must be a valid http:// or https:// URL.',
      });
      return;
    }

    const code = Math.floor(1000 + Math.random() * 9000);
    const record: ProjectInquiryRecord = {
      referenceId: `BR-2026-${code}`,
      inquiryType,
      fullName,
      email,
      firmName:
        typeof body.firmName === 'string' && body.firmName.trim()
          ? body.firmName.trim().slice(0, 100)
          : 'Architecture Practice',
      serviceTitle:
        typeof body.serviceTitle === 'string' && body.serviceTitle.trim()
          ? body.serviceTitle.trim().slice(0, 140)
          : 'Exterior Architectural Stills',
      referenceUrl: referenceUrl || undefined,
      preferredDate,
      notes: notes || undefined,
      turnaroundEstimate:
        typeof body.turnaroundEstimate === 'string' && body.turnaroundEstimate.trim()
          ? body.turnaroundEstimate.trim().slice(0, 80)
          : '5–8 Business Days',
      createdAt: new Date().toISOString(),
    };

    const store = readStore();
    store.inquiries.unshift(record);
    writeStore(store);

    res.status(201).json(record);
  });

  if (isProduction && fs.existsSync(distIndex)) {
    app.use(express.static(distDir, { maxAge: '7d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`B-Render Architectural Studio listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
