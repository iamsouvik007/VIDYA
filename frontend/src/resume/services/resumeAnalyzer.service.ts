import type {
  AnalysisCheck,
  AnalysisRecommendation,
  AnalysisReport,
  CreatorStepId,
  JobDescriptionMatch,
  ResumeDocument,
} from '../../types/resume';
import {
  KNOWN_TECH_TERMS,
  STRONG_ACTION_VERBS,
  VAGUE_PHRASES,
} from '../constants/resumeConfig';
import {
  computeOverallCompleteness,
  countResumeWords,
  isValidEmail,
} from '../utils/resumeHelpers';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'will', 'have',
  'are', 'you', 'our', 'about', 'work', 'working', 'team', 'years', 'year',
  'experience', 'role', 'position', 'strong', 'good', 'great', 'ability',
  'knowledge', 'skills', 'using', 'build', 'building', 'required', 'preferred',
  'plus', 'must', 'should', 'would', 'they', 'their', 'what', 'when', 'where',
  'who', 'how', 'into', 'across', 'other', 'more', 'most', 'some', 'such',
  'able', 'well', 'also', 'both', 'been', 'being', 'over', 'under', 'within',
  'including', 'related', 'responsibilities', 'requirements', 'qualifications',
  'looking', 'seeking', 'join', 'help', 'company', 'product', 'software',
  'engineer', 'developer', 'job', 'description', 'apply', 'candidate', 'day',
]);

function flattenResumeText(resume: ResumeDocument): string {
  return [
    resume.personalInfo.fullName,
    resume.personalInfo.professionalTitle,
    resume.personalInfo.location,
    resume.personalInfo.linkedin,
    resume.personalInfo.website,
    resume.summary,
    ...resume.experience.flatMap((e) => [
      e.company,
      e.jobTitle,
      e.description,
      ...e.achievements,
    ]),
    ...resume.education.flatMap((ed) => [
      ed.institution,
      ed.degree,
      ed.fieldOfStudy,
      ed.details,
    ]),
    ...resume.projects.flatMap((p) => [
      p.name,
      p.category,
      p.description,
      ...p.technologies,
    ]),
    ...resume.skills,
  ]
    .join(' \n ')
    .toLowerCase();
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function termInText(textLower: string, term: string): boolean {
  const escaped = escapeRegex(term.toLowerCase());
  const pattern = new RegExp(`(?:^|[^a-z0-9+])${escaped}(?:$|[^a-z0-9+])`, 'i');
  return pattern.test(textLower);
}

export function matchJobDescription(
  resume: ResumeDocument,
  rawJobDescription: string
): JobDescriptionMatch {
  const jd = rawJobDescription.trim();
  const disclaimer =
    'Keyword overlap compares exact text mentions between your resume and the pasted job description. It does not measure actual job suitability or guarantee hiring outcomes—never add skills you do not genuinely possess.';

  if (!jd) {
    return {
      hasJobDescription: false,
      extractedKeywords: [],
      matchedKeywords: [],
      missingKeywords: [],
      missingSkills: [],
      overlapPct: 0,
      guidance: [],
      disclaimer,
    };
  }

  const jdLower = jd.toLowerCase();
  const resumeLower = flattenResumeText(resume);
  const existingSkillsLower = new Set(resume.skills.map((s) => s.toLowerCase()));

  // 1. Pull recognized technical & domain terms present in the JD
  const techHits = KNOWN_TECH_TERMS.filter((term) => termInText(jdLower, term));

  // 2. Pull frequent meaningful general words (>= 4 chars) to catch role-specific terms
  const freq = new Map<string, number>();
  const words = jdLower.match(/[a-z][a-z0-9+#.-]{3,}/g) ?? [];
  for (const w of words) {
    const cleaned = w.replace(/[.,]+$/, '');
    if (cleaned.length < 4 || STOP_WORDS.has(cleaned)) continue;
    freq.set(cleaned, (freq.get(cleaned) ?? 0) + 1);
  }
  const topGeneral = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([w]) => w);

  const combined = Array.from(new Set([...techHits, ...topGeneral])).slice(0, 28);
  const matchedKeywords = combined.filter((kw) => termInText(resumeLower, kw));
  const missingKeywords = combined.filter((kw) => !termInText(resumeLower, kw));
  const missingSkills = techHits.filter(
    (term) => !termInText(resumeLower, term) && !existingSkillsLower.has(term.toLowerCase())
  );

  const overlapPct =
    combined.length > 0 ? Math.round((matchedKeywords.length / combined.length) * 100) : 0;

  const guidance: string[] = [];
  if (missingSkills.length > 0) {
    guidance.push(
      `Review missing technical terms (${missingSkills.slice(0, 6).join(', ')}). Only add ones you have genuinely used.`
    );
  }
  const inBodyNotSkills = techHits.filter(
    (t) => termInText(resumeLower, t) && !existingSkillsLower.has(t.toLowerCase())
  );
  if (inBodyNotSkills.length > 0) {
    guidance.push(
      `These terms appear in your descriptions but not your Skills list: ${inBodyNotSkills.slice(0, 5).join(', ')}. Consider mirroring them in Skills for faster scanning.`
    );
  }
  if (overlapPct >= 65) {
    guidance.push(
      'Strong keyword alignment on paper—now double-check that your top experience bullets demonstrate concrete outcomes for these skills.'
    );
  }

  return {
    hasJobDescription: true,
    extractedKeywords: combined,
    matchedKeywords,
    missingKeywords,
    missingSkills,
    overlapPct,
    guidance,
    disclaimer,
  };
}

export function analyzeResumeLocally(
  resume: ResumeDocument,
  jobDescription?: string
): AnalysisReport {
  const checks: AnalysisCheck[] = [];
  const recommendations: AnalysisRecommendation[] = [];
  const addRec = (rec: AnalysisRecommendation) => {
    if (!recommendations.some((r) => r.id === rec.id)) recommendations.push(rec);
  };

  const fullTextLower = flattenResumeText(resume);
  const wordCount = countResumeWords(resume);

  /* ── 1. Contact Details ── */
  const hasName = Boolean(resume.personalInfo.fullName.trim());
  checks.push({
    id: 'contact-name',
    category: 'contact',
    title: 'Full Name Present',
    status: hasName ? 'pass' : 'issue',
    detail: hasName ? resume.personalInfo.fullName : 'Missing full name.',
    reason: 'Recruiters and parsers rely on a clear top-level name header.',
    linkedStep: 'personal',
    actionLabel: 'Add name',
  });
  if (!hasName) {
    addRec({
      id: 'rec-name',
      priority: 'high',
      title: 'Add your full name',
      detail: 'Complete the Personal Information header so your resume identifies you clearly.',
      linkedStep: 'personal',
      actionLabel: 'Open Personal Info',
    });
  }

  const emailOk = isValidEmail(resume.personalInfo.email);
  checks.push({
    id: 'contact-email',
    category: 'contact',
    title: 'Valid Email Address',
    status: emailOk ? 'pass' : 'issue',
    detail: emailOk
      ? resume.personalInfo.email
      : resume.personalInfo.email
        ? 'Email format looks invalid.'
        : 'Missing email address.',
    reason: 'Email is the primary contact method for interview invitations.',
    linkedStep: 'personal',
    actionLabel: 'Fix email',
  });
  if (!emailOk) {
    addRec({
      id: 'rec-email',
      priority: 'high',
      title: 'Provide a valid email address',
      detail: 'Ensure your contact email uses a valid format (e.g. name@domain.com).',
      linkedStep: 'personal',
      actionLabel: 'Edit Email',
    });
  }

  const hasPhone = resume.personalInfo.phone.replace(/\D/g, '').length >= 7;
  checks.push({
    id: 'contact-phone',
    category: 'contact',
    title: 'Phone Number',
    status: hasPhone ? 'pass' : 'warning',
    detail: hasPhone ? resume.personalInfo.phone : 'No phone number listed.',
    reason: 'Adding a reachable phone number speeds up recruiter screening calls.',
    linkedStep: 'personal',
    actionLabel: 'Add phone',
  });

  const hasLinkedin = Boolean(resume.personalInfo.linkedin.trim());
  checks.push({
    id: 'contact-linkedin',
    category: 'contact',
    title: 'LinkedIn Profile',
    status: hasLinkedin ? 'pass' : 'warning',
    detail: hasLinkedin ? resume.personalInfo.linkedin : 'No LinkedIn profile added.',
    reason: 'Engineering hiring teams frequently cross-check LinkedIn profiles.',
    linkedStep: 'personal',
    actionLabel: 'Add LinkedIn',
  });
  if (!hasLinkedin) {
    addRec({
      id: 'rec-linkedin',
      priority: 'low',
      title: 'Add your LinkedIn profile URL',
      detail: 'Include a clean LinkedIn link so reviewers can verify your timeline.',
      linkedStep: 'personal',
      actionLabel: 'Open Personal Info',
    });
  }

  const hasWebsite = Boolean(resume.personalInfo.website.trim());
  checks.push({
    id: 'contact-website',
    category: 'contact',
    title: 'Portfolio / Website',
    status: hasWebsite ? 'pass' : 'info',
    detail: hasWebsite ? resume.personalInfo.website : 'Optional—helpful for software & design roles.',
    reason: 'A live portfolio or GitHub page lets reviewers inspect shipped work directly.',
    linkedStep: 'personal',
    actionLabel: 'Add website',
  });

  /* ── 2. Resume Structure ── */
  const summaryWords = resume.summary.trim().split(/\s+/).filter(Boolean).length;
  const hasExp = resume.experience.some((e) => e.company.trim() || e.jobTitle.trim());
  const hasEdu = resume.education.some((ed) => ed.institution.trim() || ed.degree.trim());
  const hasProjects = resume.projects.some((p) => p.name.trim());
  const hasSkills = resume.skills.length > 0;

  const extractedSections: CreatorStepId[] = [];
  if (hasName || emailOk) extractedSections.push('personal');
  if (summaryWords > 0) extractedSections.push('summary');
  if (hasExp) extractedSections.push('experience');
  if (hasEdu) extractedSections.push('education');
  if (hasProjects) extractedSections.push('projects');
  if (hasSkills) extractedSections.push('skills');

  checks.push({
    id: 'struct-summary',
    category: 'structure',
    title: 'Professional Summary',
    status: summaryWords >= 20 && summaryWords <= 85 ? 'pass' : summaryWords > 0 ? 'warning' : 'issue',
    detail:
      summaryWords === 0
        ? 'No professional summary present.'
        : summaryWords < 20
          ? `Short summary (${summaryWords} words). Target roughly 25–70 words.`
          : summaryWords > 85
            ? `Long summary (${summaryWords} words). Trim to 2–4 concise sentences.`
            : `Concise summary (${summaryWords} words).`,
    reason: 'Reviewers spend seconds scanning the top of a resume before deciding to read deeper.',
    linkedStep: 'summary',
    actionLabel: 'Edit Summary',
  });
  if (summaryWords === 0) {
    addRec({
      id: 'rec-summary',
      priority: 'high',
      title: 'Add a professional summary',
      detail: 'Summarize your target role, core strengths, and key domain experience in 2–4 sentences.',
      linkedStep: 'summary',
      actionLabel: 'Write Summary',
    });
  } else if (summaryWords > 85 || summaryWords < 20) {
    addRec({
      id: 'rec-summary-len',
      priority: 'medium',
      title: summaryWords < 20 ? 'Expand your summary slightly' : 'Tighten your summary length',
      detail: 'Aim for 25–70 words highlighting concrete domain focus and capabilities.',
      linkedStep: 'summary',
      actionLabel: 'Refine Summary',
    });
  }

  checks.push({
    id: 'struct-experience',
    category: 'structure',
    title: 'Experience Section',
    status: hasExp ? 'pass' : 'warning',
    detail: hasExp
      ? `${resume.experience.length} role(s) listed.`
      : 'No work or internship experience listed.',
    reason: 'Even internships, freelance work, or teaching assistantships add strong context.',
    linkedStep: 'experience',
    actionLabel: 'Add Experience',
  });
  if (!hasExp) {
    addRec({
      id: 'rec-exp',
      priority: 'medium',
      title: 'Add experience or internships',
      detail: 'Include roles, internships, or campus engineering positions with clear outcomes.',
      linkedStep: 'experience',
      actionLabel: 'Open Experience',
    });
  }

  checks.push({
    id: 'struct-education',
    category: 'structure',
    title: 'Education Section',
    status: hasEdu ? 'pass' : 'issue',
    detail: hasEdu ? `${resume.education.length} entry/entries listed.` : 'Missing education section.',
    reason: 'Most employers and campus recruiters check degree, field, and graduation year.',
    linkedStep: 'education',
    actionLabel: 'Add Education',
  });
  if (!hasEdu) {
    addRec({
      id: 'rec-edu',
      priority: 'high',
      title: 'Include a missing education section',
      detail: 'Add your institution, degree, field of study, and expected/completed dates.',
      linkedStep: 'education',
      actionLabel: 'Open Education',
    });
  }

  checks.push({
    id: 'struct-projects',
    category: 'structure',
    title: 'Projects Section',
    status: hasProjects ? 'pass' : 'warning',
    detail: hasProjects ? `${resume.projects.length} project(s) listed.` : 'No projects added yet.',
    reason: 'Projects demonstrate hands-on problem solving especially for students and early-career engineers.',
    linkedStep: 'projects',
    actionLabel: 'Add Projects',
  });
  if (!hasProjects) {
    addRec({
      id: 'rec-projects',
      priority: 'medium',
      title: 'Showcase key technical projects',
      detail: 'Add 2–3 relevant builds explaining the problem solved, tech stack, and outcome.',
      linkedStep: 'projects',
      actionLabel: 'Open Projects',
    });
  }

  checks.push({
    id: 'struct-skills',
    category: 'structure',
    title: 'Skills Section',
    status: resume.skills.length >= 6 ? 'pass' : resume.skills.length > 0 ? 'warning' : 'issue',
    detail:
      resume.skills.length === 0
        ? 'No skills listed.'
        : `${resume.skills.length} skill(s) listed.`,
    reason: 'A focused list of 6–18 genuine skills makes technical stack scanning effortless.',
    linkedStep: 'skills',
    actionLabel: 'Edit Skills',
  });
  if (resume.skills.length < 6) {
    addRec({
      id: 'rec-skills',
      priority: resume.skills.length === 0 ? 'high' : 'medium',
      title: 'Curate relevant technical & soft skills',
      detail: 'List genuine languages, frameworks, tools, and collaborative strengths relevant to your target role.',
      linkedStep: 'skills',
      actionLabel: 'Open Skills',
    });
  }

  /* ── 3. Content Quality ── */
  const allBullets = resume.experience.flatMap((e) => e.achievements.filter((a) => a.trim()));
  const weakVerbBullets = allBullets.filter((b) => {
    const firstWord = b.trim().replace(/^[-•*]\s*/, '').split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, '');
    return firstWord ? !STRONG_ACTION_VERBS.has(firstWord) : false;
  });

  if (allBullets.length > 0) {
    checks.push({
      id: 'content-action-verbs',
      category: 'content',
      title: 'Action-Verb Bullet Openers',
      status: weakVerbBullets.length <= Math.floor(allBullets.length * 0.35) ? 'pass' : 'warning',
      detail: `${allBullets.length - weakVerbBullets.length}/${allBullets.length} bullets start with strong action verbs.`,
      reason: 'Starting bullets with verbs like Built, Optimized, or Reduced emphasizes ownership.',
      linkedStep: 'experience',
      actionLabel: 'Strengthen Bullets',
    });
  }

  const quantifiedPattern = /\b\d+(?:\.\d+)?(?:\s*%|\+|x|k|m|ms|s|hrs?|hours?|days?|users?|requests?|req\/s)?\b/i;
  const quantifiedBullets = allBullets.filter((b) => quantifiedPattern.test(b));
  const quantifiedProjects = resume.projects.filter((p) => quantifiedPattern.test(p.description));

  checks.push({
    id: 'content-metrics',
    category: 'content',
    title: 'Measurable Achievements',
    status:
      quantifiedBullets.length + quantifiedProjects.length >= 2
        ? 'pass'
        : hasExp || hasProjects
          ? 'warning'
          : 'info',
    detail:
      quantifiedBullets.length + quantifiedProjects.length >= 1
        ? `${quantifiedBullets.length} bullet(s) and ${quantifiedProjects.length} project(s) include numeric metrics.`
        : 'No numeric outcomes detected yet.',
    reason: 'Quantifying scale, latency, accuracy, or time saved makes achievements concrete and credible.',
    linkedStep: hasExp ? 'experience' : 'projects',
    actionLabel: 'Add Metrics',
  });
  if ((hasExp || hasProjects) && quantifiedBullets.length + quantifiedProjects.length < 2) {
    addRec({
      id: 'rec-metrics',
      priority: 'medium',
      title: 'Add measurable achievements to experience or projects',
      detail: 'Quantify concrete impact where truthful (e.g. response time, test coverage, user count, or time saved).',
      linkedStep: hasExp ? 'experience' : 'projects',
      actionLabel: 'Add Outcomes',
    });
  }

  const missingDatesCount =
    resume.experience.filter((e) => e.company.trim() && !e.startDate.trim()).length +
    resume.education.filter((ed) => ed.institution.trim() && !ed.startDate.trim() && !ed.endDate.trim()).length;

  checks.push({
    id: 'content-dates',
    category: 'content',
    title: 'Date Completeness & Consistency',
    status: missingDatesCount === 0 ? 'pass' : 'warning',
    detail:
      missingDatesCount === 0
        ? 'All listed roles and education entries include dates.'
        : `${missingDatesCount} entry/entries are missing dates.`,
    reason: 'Consistent Month Year ranges help reviewers evaluate tenure and progression.',
    linkedStep: 'experience',
    actionLabel: 'Review Dates',
  });
  if (missingDatesCount > 0) {
    addRec({
      id: 'rec-dates',
      priority: 'medium',
      title: 'Improve date formatting and completeness',
      detail: `${missingDatesCount} experience or education entry/entries lack clear dates.`,
      linkedStep: 'experience',
      actionLabel: 'Fix Dates',
    });
  }

  const longParagraphBlocks = [
    ...resume.experience.map((e) => e.description),
    ...resume.projects.map((p) => p.description),
  ].filter((d) => d.trim().split(/\s+/).filter(Boolean).length > 65);

  checks.push({
    id: 'content-density',
    category: 'content',
    title: 'Concise Descriptions',
    status: longParagraphBlocks.length === 0 ? 'pass' : 'warning',
    detail:
      longParagraphBlocks.length === 0
        ? 'No overly dense paragraph blocks found.'
        : `${longParagraphBlocks.length} description block(s) exceed 65 words.`,
    reason: 'Breaking long prose into concise 1–2 line bullets improves scannability.',
    linkedStep: 'experience',
    actionLabel: 'Trim Paragraphs',
  });
  if (longParagraphBlocks.length > 0) {
    addRec({
      id: 'rec-dense',
      priority: 'low',
      title: 'Break dense paragraphs into concise bullet points',
      detail: 'Descriptions over 65 words are hard to skim; turn key points into crisp single-line bullets.',
      linkedStep: 'experience',
      actionLabel: 'Edit Descriptions',
    });
  }

  const matchedVague = VAGUE_PHRASES.filter((phrase) => fullTextLower.includes(phrase));
  checks.push({
    id: 'content-vague',
    category: 'content',
    title: 'Specificity (Vague Wording Check)',
    status: matchedVague.length === 0 ? 'pass' : 'warning',
    detail:
      matchedVague.length === 0
        ? 'No cliché or vague filler phrases detected.'
        : `Found vague phrase(s): ${matchedVague.slice(0, 4).join(', ')}.`,
    reason: 'Specific actions and results outperform generic claims like "worked on" or "responsible for".',
    linkedStep: 'experience',
    actionLabel: 'Refine Wording',
  });

  /* ── 4. Formatting & Readability ── */
  const hasExtractableSource =
    !resume.sourceDocument || resume.sourceDocument.parseStatus !== 'scanned-no-text';
  checks.push({
    id: 'fmt-extractable',
    category: 'formatting',
    title: 'Selectable / Extractable Text',
    status: hasExtractableSource ? 'pass' : 'issue',
    detail: hasExtractableSource
      ? 'Text is structured in real HTML and exports as selectable PDF text.'
      : 'Original uploaded PDF contained little or no selectable text (likely scanned).',
    reason: 'Scanned images cannot be read by most automated resume screening tools.',
    linkedStep: 'personal',
    actionLabel: 'Review Content',
  });

  checks.push({
    id: 'fmt-density',
    category: 'formatting',
    title: 'Overall Length & Balance',
    status: wordCount >= 120 && wordCount <= 750 ? 'pass' : wordCount > 0 ? 'warning' : 'issue',
    detail: `${wordCount} total words (recommended range for 1–2 pages: 180–650 words).`,
    reason: 'Overly sparse resumes feel incomplete; overly dense pages overwhelm readers.',
    linkedStep: wordCount < 120 ? 'experience' : 'summary',
    actionLabel: 'Adjust Content',
  });

  const completenessPct = computeOverallCompleteness(resume);
  const jdMatch = matchJobDescription(resume, jobDescription ?? resume.targetJobDescription ?? '');

  // Transparent local heuristic quality indicator (NOT a guaranteed ATS score)
  const checkPoints = checks.reduce((acc, c) => {
    if (c.status === 'pass') return acc + 1;
    if (c.status === 'info') return acc + 0.8;
    if (c.status === 'warning') return acc + 0.45;
    return acc;
  }, 0);
  const heuristicScore = checks.length > 0 ? Math.round((checkPoints / checks.length) * 100) : 0;

  const positiveFindings = checks
    .filter((c) => c.status === 'pass')
    .map((c) => `${c.title}: ${c.detail}`);
  const issues = checks.filter((c) => c.status === 'issue' || c.status === 'warning');

  const parsingQuality: AnalysisReport['parsingQuality'] = resume.sourceDocument
    ? resume.sourceDocument.parseStatus === 'parsed'
      ? 'good'
      : resume.sourceDocument.parseStatus === 'partial'
        ? 'fair'
        : 'limited'
    : 'manual';

  return {
    resumeId: resume.id,
    resumeName: resume.name,
    analyzedAt: new Date().toISOString(),
    heuristicScore,
    completenessPct,
    wordCount,
    parsingQuality,
    extractedSections,
    checks,
    positiveFindings,
    issues,
    recommendations,
    jobDescriptionMatch: jdMatch,
    disclaimer:
      'This report is generated entirely in your browser using VIDYA local heuristics. The indicator is a transparency guide—not a guaranteed ATS pass rate or hiring probability, because every ATS parses documents differently.',
  };
}
