import type {
  CreatorStepId,
  EducationEntry,
  ExperienceEntry,
  PersonalInfo,
  ProjectEntry,
  ResumeDocument,
} from '../../types/resume';
import { RESUME_SCHEMA_VERSION } from '../constants/resumeConfig';

export function createId(prefix = 'res'): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createEmptyPersonalInfo(): PersonalInfo {
  return {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    professionalTitle: '',
    linkedin: '',
    website: '',
  };
}

export function createEmptyExperience(): ExperienceEntry {
  return {
    id: createId('exp'),
    company: '',
    jobTitle: '',
    location: '',
    startDate: '',
    endDate: '',
    currentlyWorking: false,
    description: '',
    achievements: [],
  };
}

export function createEmptyEducation(): EducationEntry {
  return {
    id: createId('edu'),
    institution: '',
    degree: '',
    fieldOfStudy: '',
    location: '',
    startDate: '',
    endDate: '',
    currentlyStudying: false,
    grade: '',
    details: '',
  };
}

export function createEmptyProject(): ProjectEntry {
  return {
    id: createId('prj'),
    name: '',
    category: '',
    description: '',
    technologies: [],
    projectUrl: '',
    githubUrl: '',
  };
}

export function createEmptyResume(name = 'Untitled Resume'): ResumeDocument {
  const now = new Date().toISOString();
  return {
    id: createId('resume'),
    name: name.trim() || 'Untitled Resume',
    template: 'modern',
    accentColor: '#0D9488',
    visibility: 'private',
    personalInfo: createEmptyPersonalInfo(),
    summary: '',
    experience: [],
    education: [],
    projects: [],
    skills: [],
    lastEditedStep: 'personal',
    schemaVersion: RESUME_SCHEMA_VERSION,
    createdAt: now,
    updatedAt: now,
  };
}

export function normalizeResume(input: Partial<ResumeDocument>): ResumeDocument {
  const base = createEmptyResume(input.name);
  return {
    ...base,
    ...input,
    id: input.id || base.id,
    name: (input.name || base.name).trim(),
    template:
      input.template === 'classic' ||
      input.template === 'modern' ||
      input.template === 'minimal-image' ||
      input.template === 'minimal'
        ? input.template
        : 'modern',
    accentColor: input.accentColor || '#0D9488',
    visibility: input.visibility === 'public' ? 'public' : 'private',
    personalInfo: {
      ...base.personalInfo,
      ...(input.personalInfo ?? {}),
    },
    summary: typeof input.summary === 'string' ? input.summary : '',
    experience: Array.isArray(input.experience)
      ? input.experience.map((e) => ({
          ...createEmptyExperience(),
          ...e,
          id: e.id || createId('exp'),
          achievements: Array.isArray(e.achievements) ? e.achievements.filter(Boolean) : [],
        }))
      : [],
    education: Array.isArray(input.education)
      ? input.education.map((ed) => ({
          ...createEmptyEducation(),
          ...ed,
          id: ed.id || createId('edu'),
        }))
      : [],
    projects: Array.isArray(input.projects)
      ? input.projects.map((p) => ({
          ...createEmptyProject(),
          ...p,
          id: p.id || createId('prj'),
          technologies: Array.isArray(p.technologies) ? p.technologies.filter(Boolean) : [],
        }))
      : [],
    skills: Array.isArray(input.skills)
      ? Array.from(new Set(input.skills.map((s) => s.trim()).filter(Boolean)))
      : [],
    schemaVersion: RESUME_SCHEMA_VERSION,
    createdAt: input.createdAt || base.createdAt,
    updatedAt: input.updatedAt || base.updatedAt,
  };
}

export function isValidEmail(value: string): boolean {
  if (!value.trim()) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

export function normalizeDisplayUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return trimmed.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

export function toSafeHref(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '#';
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}

export function validatePersonalInfo(info: PersonalInfo): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!info.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }
  if (!info.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(info.email)) {
    errors.email = 'Enter a valid email address (e.g. name@domain.com).';
  }
  if (info.linkedin.trim() && !isValidUrl(info.linkedin)) {
    errors.linkedin = 'Enter a valid LinkedIn URL (e.g. linkedin.com/in/username).';
  }
  if (info.website.trim() && !isValidUrl(info.website)) {
    errors.website = 'Enter a valid website URL (e.g. yoursite.dev).';
  }
  return errors;
}

export function formatMonthDate(raw: string): string {
  const value = raw.trim();
  if (!value) return '';
  const ym = value.match(/^(\d{4})-(\d{2})$/);
  if (ym) {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const mIdx = Number(ym[2]) - 1;
    if (mIdx >= 0 && mIdx < 12) return `${monthNames[mIdx]} ${ym[1]}`;
  }
  return value;
}

export function formatDateRange(start: string, end: string, isCurrent: boolean): string {
  const s = formatMonthDate(start);
  const e = isCurrent ? 'Present' : formatMonthDate(end);
  if (s && e) return `${s} – ${e}`;
  if (s && !e) return s;
  if (!s && e) return e;
  return '';
}

export function moveArrayItem<T>(items: T[], fromIdx: number, toIdx: number): T[] {
  if (toIdx < 0 || toIdx >= items.length || fromIdx === toIdx) return items;
  const copy = [...items];
  const [moved] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, moved);
  return copy;
}

export function parseDateSortKey(raw: string): number {
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  if (/present|current|now/i.test(trimmed)) return 999912;
  const ym = trimmed.match(/^(\d{4})-(\d{2})/);
  if (ym) return Number(ym[1]) * 100 + Number(ym[2]);
  const yr = trimmed.match(/\b((?:19|20)\d{2})\b/);
  if (yr) return Number(yr[1]) * 100 + 1;
  return 0;
}

export function sortExperienceChronologically(entries: ExperienceEntry[]): ExperienceEntry[] {
  return [...entries].sort((a, b) => {
    if (a.currentlyWorking && !b.currentlyWorking) return -1;
    if (!a.currentlyWorking && b.currentlyWorking) return 1;
    const endDiff = parseDateSortKey(b.endDate) - parseDateSortKey(a.endDate);
    if (endDiff !== 0) return endDiff;
    return parseDateSortKey(b.startDate) - parseDateSortKey(a.startDate);
  });
}

export function computeStepCompletion(resume: ResumeDocument): Record<CreatorStepId, boolean> {
  const personalOk =
    Boolean(resume.personalInfo.fullName.trim()) &&
    isValidEmail(resume.personalInfo.email);
  const summaryOk = resume.summary.trim().split(/\s+/).filter(Boolean).length >= 12;
  const experienceOk = resume.experience.some(
    (e) => Boolean(e.company.trim()) && Boolean(e.jobTitle.trim())
  );
  const educationOk = resume.education.some(
    (ed) => Boolean(ed.institution.trim()) && Boolean(ed.degree.trim())
  );
  const projectsOk = resume.projects.some(
    (p) => Boolean(p.name.trim()) && Boolean(p.description.trim())
  );
  const skillsOk = resume.skills.length >= 3;

  return {
    personal: personalOk,
    summary: summaryOk,
    experience: experienceOk,
    education: educationOk,
    projects: projectsOk,
    skills: skillsOk,
  };
}

export function computeOverallCompleteness(resume: ResumeDocument): number {
  const steps = computeStepCompletion(resume);
  const weights: Record<CreatorStepId, number> = {
    personal: 24,
    summary: 16,
    experience: 24,
    education: 16,
    projects: 10,
    skills: 10,
  };
  let score = 0;
  (Object.keys(weights) as CreatorStepId[]).forEach((k) => {
    if (steps[k]) score += weights[k];
  });
  return Math.min(100, score);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatRelativeDate(iso: string): string {
  try {
    const date = new Date(iso);
    const diffMs = Date.now() - date.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 7) return `${diffDay}d ago`;
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return iso;
  }
}

export function countResumeWords(resume: ResumeDocument): number {
  const parts: string[] = [
    resume.personalInfo.fullName,
    resume.personalInfo.professionalTitle,
    resume.summary,
    ...resume.experience.flatMap((e) => [e.company, e.jobTitle, e.description, ...e.achievements]),
    ...resume.education.flatMap((ed) => [ed.institution, ed.degree, ed.fieldOfStudy, ed.details]),
    ...resume.projects.flatMap((p) => [p.name, p.category, p.description, ...p.technologies]),
    ...resume.skills,
  ];
  return parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
}
