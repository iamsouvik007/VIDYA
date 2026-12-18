import type {
  CreatorStepId,
  EducationEntry,
  ExperienceEntry,
  ExtractedResumeData,
  PersonalInfo,
  ProjectEntry,
} from '../../types/resume';
import { MAX_RESUME_FILE_BYTES } from '../constants/resumeConfig';
import {
  createEmptyEducation,
  createEmptyExperience,
  createEmptyPersonalInfo,
  createEmptyProject,
} from '../utils/resumeHelpers';

export interface FileValidationResult {
  valid: boolean;
  fileType: 'pdf' | 'docx' | null;
  error?: string;
}

export function validateResumeFile(file: File): FileValidationResult {
  if (!file) {
    return { valid: false, fileType: null, error: 'No file selected.' };
  }
  if (file.size === 0) {
    return { valid: false, fileType: null, error: 'The selected file is empty (0 bytes).' };
  }
  if (file.size > MAX_RESUME_FILE_BYTES) {
    return {
      valid: false,
      fileType: null,
      error: `File exceeds the ${Math.round(MAX_RESUME_FILE_BYTES / (1024 * 1024))} MB limit.`,
    };
  }

  const lower = file.name.toLowerCase();
  if (lower.endsWith('.pdf') || file.type === 'application/pdf') {
    return { valid: true, fileType: 'pdf' };
  }
  if (
    lower.endsWith('.docx') ||
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return { valid: true, fileType: 'docx' };
  }
  if (lower.endsWith('.doc')) {
    return {
      valid: false,
      fileType: null,
      error: 'Legacy .doc binary format is not supported in the browser. Please save as .docx or .pdf.',
    };
  }
  return {
    valid: false,
    fileType: null,
    error: 'Unsupported file type. Upload a text-based PDF (.pdf) or Word document (.docx).',
  };
}

interface RawTextItem {
  str?: string;
  transform?: number[];
}

export async function extractTextFromPdf(
  file: File,
  onProgress?: (pct: number) => void
): Promise<{ text: string; pageCount: number }> {
  const [pdfjs, workerModule] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]);

  pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;

  const data = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjs.getDocument({ data });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;
  const pages: string[] = [];

  for (let p = 1; p <= pageCount; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const linesMap = new Map<number, Array<{ x: number; text: string }>>();

    for (const rawItem of content.items as RawTextItem[]) {
      const str = (rawItem.str ?? '').trim();
      if (!str) continue;
      const x = rawItem.transform ? rawItem.transform[4] : 0;
      const y = rawItem.transform ? Math.round(rawItem.transform[5] / 3) * 3 : 0;
      const bucket = linesMap.get(y) ?? [];
      bucket.push({ x, text: str });
      linesMap.set(y, bucket);
    }

    const sortedYs = Array.from(linesMap.keys()).sort((a, b) => b - a);
    const pageLines = sortedYs.map((y) =>
      (linesMap.get(y) ?? [])
        .sort((a, b) => a.x - b.x)
        .map((chunk) => chunk.text)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    );

    pages.push(pageLines.filter(Boolean).join('\n'));
    onProgress?.(Math.min(82, Math.round(20 + (p / pageCount) * 62)));
  }

  return { text: pages.join('\n\n').trim(), pageCount };
}

export async function extractTextFromDocx(
  file: File,
  onProgress?: (pct: number) => void
): Promise<{ text: string; pageCount?: number }> {
  onProgress?.(35);
  const mammoth = await import('mammoth/mammoth.browser.js');
  const arrayBuffer = await file.arrayBuffer();
  onProgress?.(60);
  const result = await mammoth.extractRawText({ arrayBuffer });
  onProgress?.(82);
  return { text: (result.value ?? '').trim() };
}

type SectionKey = 'summary' | 'experience' | 'education' | 'projects' | 'skills' | 'other';

const HEADING_PATTERNS: Array<{ section: SectionKey; regex: RegExp }> = [
  {
    section: 'summary',
    regex: /^(?:professional\s+summary|summary|profile|objective|career\s+objective|about(?:\s+me)?)$/i,
  },
  {
    section: 'experience',
    regex: /^(?:work\s+experience|professional\s+experience|experience|employment(?:\s+history)?|internships?|career\s+history)$/i,
  },
  {
    section: 'education',
    regex: /^(?:education|academic\s+background|academics|qualifications|educational\s+qualifications)$/i,
  },
  {
    section: 'projects',
    regex: /^(?:projects?|personal\s+projects?|academic\s+projects?|selected\s+projects?|key\s+projects?)$/i,
  },
  {
    section: 'skills',
    regex: /^(?:skills?|technical\s+skills?|core\s+competencies|technologies|tech\s+stack|tools?\s*&\s*technologies|proficiencies)$/i,
  },
  {
    section: 'other',
    regex: /^(?:certifications?|awards?|achievements?|publications?|languages?|interests?|hobbies|references?|volunteer(?:ing)?|activities)$/i,
  },
];

function classifyHeading(line: string): SectionKey | null {
  const cleaned = line
    .replace(/^[\s•\-*#|]+/, '')
    .replace(/[:\s\-_]+$/, '')
    .trim();
  if (!cleaned || cleaned.length > 42) return null;
  for (const entry of HEADING_PATTERNS) {
    if (entry.regex.test(cleaned)) return entry.section;
  }
  return null;
}

const DATE_RANGE_REGEX =
  /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{1,2}\/\d{4}|\b(?:19|20)\d{2}\b)\s*(?:[-–—]|to)\s*(Present|Current|Now|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{1,2}\/\d{4}|\b(?:19|20)\d{2}\b)/i;

function splitHeaderContact(headerLines: string[]): PersonalInfo {
  const info = createEmptyPersonalInfo();
  const joined = headerLines.join(' \n ');

  const emailMatch = joined.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) info.email = emailMatch[0];

  const phoneMatch = joined.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{4}/);
  if (phoneMatch) {
    const candidate = phoneMatch[0].trim();
    if (candidate.replace(/\D/g, '').length >= 7 && candidate.replace(/\D/g, '').length <= 15) {
      info.phone = candidate;
    }
  }

  const linkedinMatch = joined.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  if (linkedinMatch) info.linkedin = linkedinMatch[0];

  const urlMatches = joined.match(/(?:https?:\/\/)?(?:www\.)?(?!linkedin\.com)[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/[^\s|,;]*)?/gi) ?? [];
  const siteCandidate = urlMatches.find(
    (u) => !u.includes('@') && !/\.(?:png|jpg|pdf|docx)$/i.test(u)
  );
  if (siteCandidate) info.website = siteCandidate;

  const firstClean = headerLines.find(
    (ln) =>
      !ln.includes('@') &&
      !ln.toLowerCase().includes('linkedin.com') &&
      ln.length >= 2 &&
      ln.length <= 52 &&
      !/^\+?\d[\d\s\-()]+$/.test(ln)
  );
  if (firstClean) {
    info.fullName = firstClean.replace(/\s*[|•].*$/, '').trim();
  }

  const titleLine = headerLines.find(
    (ln) =>
      ln !== firstClean &&
      !ln.includes('@') &&
      !ln.toLowerCase().includes('linkedin.com') &&
      !/(?:\+?\d{1,3}[\s.-]?)?\d{3,5}[\s.-]?\d{3,4}[\s.-]?\d{3,4}/.test(ln) &&
      ln.length >= 4 &&
      ln.length <= 68
  );
  if (titleLine) {
    const segments = titleLine.split(/\s*[|•]\s*/).map((s) => s.trim()).filter(Boolean);
    if (segments[0]) info.professionalTitle = segments[0];
    if (segments[1] && !info.location) info.location = segments[1];
  }

  if (!info.location) {
    const locMatch = joined.match(/\b([A-Z][a-zA-Z.\s]+,\s*(?:[A-Z]{2}|[A-Z][a-zA-Z]+))\b/);
    if (locMatch && !locMatch[1].toLowerCase().includes(info.fullName.toLowerCase())) {
      info.location = locMatch[1].trim();
    }
  }

  return info;
}

function parseExperienceLines(lines: string[]): ExperienceEntry[] {
  const entries: ExperienceEntry[] = [];
  let current: ExperienceEntry | null = null;

  const flush = () => {
    if (current && (current.company || current.jobTitle || current.description || current.achievements.length > 0)) {
      entries.push(current);
    }
    current = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    const isBullet = /^[-•*▪◦▸]\s+/.test(line);
    const dateMatch = !isBullet ? line.match(DATE_RANGE_REGEX) : null;

    if (dateMatch) {
      if (
        current &&
        (current.startDate || current.achievements.length > 0 || current.description.length > 0)
      ) {
        flush();
      }
      if (!current) current = createEmptyExperience();
      current.startDate = dateMatch[1].trim();
      if (/present|current|now/i.test(dateMatch[2])) {
        current.currentlyWorking = true;
        current.endDate = '';
      } else {
        current.endDate = dateMatch[2].trim();
      }

      const remainder = line.replace(dateMatch[0], '').replace(/[|•–—,\-\s]+$/g, '').trim();
      if (remainder) {
        const parts = remainder.split(/\s*(?:\||@| at |—|–| - )\s*/i).map((p) => p.trim()).filter(Boolean);
        if (!current.jobTitle && parts[0]) current.jobTitle = parts[0];
        if (!current.company && parts[1]) current.company = parts[1];
      }
      continue;
    }

    if (isBullet) {
      if (!current) current = createEmptyExperience();
      current.achievements.push(line.replace(/^[-•*▪◦▸]\s+/, '').trim());
      continue;
    }

    if (!current) {
      current = createEmptyExperience();
      const parts = line.split(/\s*(?:\||—|–| - | at )\s*/i).map((p) => p.trim()).filter(Boolean);
      current.jobTitle = parts[0] ?? line;
      current.company = parts[1] ?? '';
      if (parts[2]) current.location = parts[2];
    } else if (!current.company && line.length <= 60) {
      current.company = line;
    } else if (current.description.length < 280) {
      current.description = current.description ? `${current.description} ${line}` : line;
    } else {
      current.achievements.push(line);
    }
  }

  flush();
  return entries;
}

function parseEducationLines(lines: string[]): EducationEntry[] {
  const entries: EducationEntry[] = [];
  let current: EducationEntry | null = null;

  const flush = () => {
    if (current && (current.institution || current.degree)) {
      entries.push(current);
    }
    current = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    const degreeHit = /\b(B\.?Tech|M\.?Tech|B\.?E\.?|M\.?E\.?|B\.?Sc|M\.?Sc|BCA|MCA|MBA|Ph\.?D|Bachelor|Master|Diploma|Associate)\b/i.test(line);
    const instHit = /\b(University|Institute|College|School|Academy|Polytechnic)\b/i.test(line);
    const dateMatch = line.match(DATE_RANGE_REGEX);
    const gradeMatch = line.match(/(?:CGPA|GPA|Percentage|Score)\s*[:\-]?\s*([0-9.]+\s*(?:\/\s*[0-9.]+|%)?)/i);

    if ((instHit || degreeHit) && current && current.institution && current.degree) {
      flush();
    }
    if (!current) current = createEmptyEducation();

    if (dateMatch) {
      current.startDate = dateMatch[1].trim();
      if (/present|current|now/i.test(dateMatch[2])) {
        current.currentlyStudying = true;
      } else {
        current.endDate = dateMatch[2].trim();
      }
    }
    if (gradeMatch) {
      current.grade = gradeMatch[0].trim();
    }

    let clean = line;
    if (dateMatch) clean = clean.replace(dateMatch[0], '');
    if (gradeMatch) clean = clean.replace(gradeMatch[0], '');
    clean = clean
      .replace(/\s*\|\s*(?:\|\s*)+/g, ' | ')
      .replace(/^[|,\-\s]+|[|,\-\s]+$/g, '')
      .trim();
    if (!clean) continue;

    if (instHit && !current.institution) {
      current.institution = clean;
    } else if (degreeHit && !current.degree) {
      current.degree = clean;
    } else if (!current.institution) {
      current.institution = clean;
    } else if (!current.degree) {
      current.degree = clean;
    } else {
      current.details = current.details ? `${current.details} ${clean}` : clean;
    }
  }

  flush();
  return entries;
}

function parseProjectLines(lines: string[]): ProjectEntry[] {
  const entries: ProjectEntry[] = [];
  let current: ProjectEntry | null = null;

  const flush = () => {
    if (current && (current.name || current.description)) {
      entries.push(current);
    }
    current = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    const isBullet = /^[-•*▪◦▸]\s+/.test(line);
    const ghMatch = line.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s|,)]+/i);

    if (!isBullet && line.includes('|') && current) {
      flush();
    }

    if (!current) {
      current = createEmptyProject();
      const parts = line.split(/\s*\|\s*/).map((p) => p.trim()).filter(Boolean);
      current.name = parts[0] ?? line;
      if (parts[1]) {
        current.technologies = parts[1].split(/\s*,\s*/).map((t) => t.trim()).filter(Boolean);
      }
      if (ghMatch) current.githubUrl = ghMatch[0];
      continue;
    }

    if (ghMatch && !current.githubUrl) {
      current.githubUrl = ghMatch[0];
    }

    const cleaned = line.replace(/^[-•*▪◦▸]\s+/, '').trim();
    current.description = current.description ? `${current.description} ${cleaned}` : cleaned;
  }

  flush();
  return entries;
}

function parseSkillsLines(lines: string[]): string[] {
  const tokens: string[] = [];
  for (const raw of lines) {
    const withoutLabel = raw.replace(/^[A-Za-z &/]+:\s*/, '').trim();
    const parts = withoutLabel
      .split(/[,|•·;\/]+/)
      .map((p) => p.replace(/^[-•*]\s+/, '').trim())
      .filter((p) => p.length >= 1 && p.length <= 38);
    tokens.push(...parts);
  }
  return Array.from(new Set(tokens)).slice(0, 48);
}

export function parseResumeText(rawText: string, pageCount?: number): ExtractedResumeData {
  const trimmed = rawText.trim();
  const nonWsChars = trimmed.replace(/\s+/g, '').length;

  if (nonWsChars < 40) {
    return {
      personalInfo: createEmptyPersonalInfo(),
      summary: '',
      experience: [],
      education: [],
      projects: [],
      skills: [],
      rawText: trimmed,
      pageCount,
      parseStatus: 'scanned-no-text',
      sectionConfidence: {
        personal: 'missing',
        summary: 'missing',
        experience: 'missing',
        education: 'missing',
        projects: 'missing',
        skills: 'missing',
      },
      detectedHeadings: [],
      unmappedLines: [],
      warnings: [
        'Little or no selectable text could be extracted from this document. It appears to be a scanned/image-only PDF or empty file. Please review and enter details manually in the Resume Creator.',
      ],
    };
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const buckets: Record<SectionKey, string[]> = {
    summary: [],
    experience: [],
    education: [],
    projects: [],
    skills: [],
    other: [],
  };
  const headerLines: string[] = [];
  const detectedHeadings: string[] = [];
  let activeSection: SectionKey | 'header' = 'header';

  for (const line of lines) {
    const matchedHeading = classifyHeading(line);
    if (matchedHeading) {
      activeSection = matchedHeading;
      detectedHeadings.push(line);
      continue;
    }
    if (activeSection === 'header') {
      if (headerLines.length < 10) {
        headerLines.push(line);
      } else {
        buckets.other.push(line);
      }
    } else {
      buckets[activeSection].push(line);
    }
  }

  const personalInfo = splitHeaderContact(headerLines);
  const summary = buckets.summary.join(' ').replace(/\s+/g, ' ').trim();
  const experience = parseExperienceLines(buckets.experience);
  const education = parseEducationLines(buckets.education);
  const projects = parseProjectLines(buckets.projects);
  const skills = parseSkillsLines(buckets.skills);

  const warnings: string[] = [];
  if (detectedHeadings.length === 0) {
    warnings.push(
      'No standard section headings (Summary, Experience, Education, Projects, Skills) were detected. Please review extracted lines and map fields manually.'
    );
  }
  if (buckets.other.length > 0) {
    warnings.push(
      `${buckets.other.length} extra line(s) from unrecognized sections were preserved in the raw text view so nothing is lost.`
    );
  }
  if (!personalInfo.fullName || !personalInfo.email) {
    warnings.push('Please double-check extracted contact details (name and email) before saving.');
  }

  const confidence: Record<CreatorStepId, 'high' | 'medium' | 'low' | 'missing'> = {
    personal:
      personalInfo.fullName && personalInfo.email
        ? 'high'
        : personalInfo.fullName || personalInfo.email
          ? 'medium'
          : 'missing',
    summary: summary.length >= 40 ? 'high' : summary.length > 0 ? 'medium' : 'missing',
    experience:
      experience.length > 0 && experience.some((e) => e.company && e.jobTitle)
        ? 'high'
        : experience.length > 0
          ? 'low'
          : 'missing',
    education:
      education.length > 0 && education.some((e) => e.institution && e.degree)
        ? 'high'
        : education.length > 0
          ? 'low'
          : 'missing',
    projects: projects.length > 0 ? 'medium' : 'missing',
    skills: skills.length >= 4 ? 'high' : skills.length > 0 ? 'medium' : 'missing',
  };

  const foundSections = Object.values(confidence).filter((c) => c !== 'missing').length;
  const parseStatus: ExtractedResumeData['parseStatus'] =
    foundSections >= 3 && detectedHeadings.length > 0 ? 'parsed' : 'partial';

  return {
    personalInfo,
    summary,
    experience,
    education,
    projects,
    skills,
    rawText: trimmed,
    pageCount,
    parseStatus,
    sectionConfidence: confidence,
    detectedHeadings,
    unmappedLines: buckets.other,
    warnings,
  };
}

export async function parseResumeFile(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ExtractedResumeData> {
  const validation = validateResumeFile(file);
  if (!validation.valid || !validation.fileType) {
    throw new Error(validation.error || 'Invalid file.');
  }

  onProgress?.(10);
  try {
    const extracted =
      validation.fileType === 'pdf'
        ? await extractTextFromPdf(file, onProgress)
        : await extractTextFromDocx(file, onProgress);

    onProgress?.(92);
    const parsed = parseResumeText(extracted.text, extracted.pageCount);
    onProgress?.(100);
    return parsed;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to read this file. It may be corrupted or encrypted.';
    return {
      personalInfo: createEmptyPersonalInfo(),
      summary: '',
      experience: [],
      education: [],
      projects: [],
      skills: [],
      rawText: '',
      parseStatus: 'failed',
      sectionConfidence: {
        personal: 'missing',
        summary: 'missing',
        experience: 'missing',
        education: 'missing',
        projects: 'missing',
        skills: 'missing',
      },
      detectedHeadings: [],
      unmappedLines: [],
      warnings: [
        `Text extraction failed: ${message}. You can still save the resume and fill in fields manually.`,
      ],
    };
  }
}
