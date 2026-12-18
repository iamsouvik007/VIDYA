export type ResumeTemplateId = 'classic' | 'modern' | 'minimal-image' | 'minimal';

export type ResumeVisibility = 'private' | 'public';

export type CreatorStepId =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'projects'
  | 'skills';

export type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'failed';

export interface ProfileImageReference {
  /** IndexedDB key in `profileImages` store (never stored inline as large base64 in localStorage) */
  blobKey: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  width?: number;
  height?: number;
  updatedAt: string;
}

export interface SourceDocumentMeta {
  /** IndexedDB key in `sourceFiles` store */
  blobKey: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  pageCount?: number;
  extractedText: string;
  uploadedAt: string;
  parseStatus: 'parsed' | 'partial' | 'scanned-no-text' | 'failed';
  warnings: string[];
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  professionalTitle: string;
  linkedin: string;
  website: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  jobTitle: string;
  location: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
  achievements: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  currentlyStudying: boolean;
  grade: string;
  details: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  projectUrl: string;
  githubUrl: string;
}

export interface ResumeDocument {
  id: string;
  name: string;
  template: ResumeTemplateId;
  accentColor: string;
  visibility: ResumeVisibility;
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  projects: ProjectEntry[];
  skills: string[];
  profileImage?: ProfileImageReference;
  sourceDocument?: SourceDocumentMeta;
  targetJobDescription?: string;
  lastEditedStep?: CreatorStepId;
  schemaVersion: number;
  createdAt: string;
  updatedAt: string;
}

export interface AccentColorOption {
  id: string;
  label: string;
  hex: string;
  softBg: string;
}

export interface ResumeTemplateMeta {
  id: ResumeTemplateId;
  name: string;
  description: string;
  atsNote: string;
  supportsPhoto: boolean;
}

export interface CreatorStepMeta {
  id: CreatorStepId;
  index: number;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ExtractedResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  projects: ProjectEntry[];
  skills: string[];
  rawText: string;
  pageCount?: number;
  parseStatus: 'parsed' | 'partial' | 'scanned-no-text' | 'failed';
  sectionConfidence: Record<CreatorStepId, 'high' | 'medium' | 'low' | 'missing'>;
  detectedHeadings: string[];
  unmappedLines: string[];
  warnings: string[];
}

export type CheckSeverity = 'pass' | 'warning' | 'issue' | 'info';

export interface AnalysisCheck {
  id: string;
  category: 'contact' | 'structure' | 'content' | 'formatting';
  title: string;
  status: CheckSeverity;
  detail: string;
  reason: string;
  linkedStep?: CreatorStepId;
  actionLabel?: string;
}

export interface AnalysisRecommendation {
  id: string;
  priority: 'high' | 'medium' | 'low';
  title: string;
  detail: string;
  linkedStep: CreatorStepId;
  actionLabel: string;
}

export interface JobDescriptionMatch {
  hasJobDescription: boolean;
  extractedKeywords: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  missingSkills: string[];
  overlapPct: number;
  guidance: string[];
  disclaimer: string;
}

export interface AnalysisReport {
  resumeId: string;
  resumeName: string;
  analyzedAt: string;
  /** Clearly labelled transparent local heuristic indicator, NOT a guaranteed ATS score */
  heuristicScore: number;
  completenessPct: number;
  wordCount: number;
  parsingQuality: 'good' | 'fair' | 'limited' | 'manual';
  extractedSections: CreatorStepId[];
  checks: AnalysisCheck[];
  positiveFindings: string[];
  issues: AnalysisCheck[];
  recommendations: AnalysisRecommendation[];
  jobDescriptionMatch: JobDescriptionMatch;
  disclaimer: string;
}

/* ─── Future AI Service Abstraction Types (Provider-Independent) ─── */

export type ResumeAIFeature =
  | 'enhance-summary'
  | 'rewrite-experience-bullet'
  | 'suggest-action-verbs'
  | 'improve-achievement'
  | 'deep-quality-analysis'
  | 'tailor-job-description'
  | 'explain-skill-gaps'
  | 'recommendations';

export interface ResumeAIStatus {
  configured: boolean;
  provider: string | null;
  mode: 'backend-proxy' | 'unavailable';
  message: string;
  envPlaceholder: string[];
}

export interface ResumeAIRequest {
  feature: ResumeAIFeature;
  resume: Pick<
    ResumeDocument,
    'personalInfo' | 'summary' | 'experience' | 'education' | 'projects' | 'skills'
  >;
  targetText?: string;
  jobDescription?: string;
}

export interface ResumeAIResponse<T = string> {
  ok: boolean;
  status: 'configured' | 'unavailable' | 'error';
  data?: T;
  message: string;
}
