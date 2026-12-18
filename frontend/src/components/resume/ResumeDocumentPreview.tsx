import React, { useEffect, useState } from 'react';
import { Globe, Link2, Mail, MapPin, Phone } from 'lucide-react';
import type { ResumeDocument } from '../../types/resume';
import { getProfileImageBlob } from '../../resume/services/resumeStorage.service';
import {
  formatDateRange,
  normalizeDisplayUrl,
  toSafeHref,
} from '../../resume/utils/resumeHelpers';

interface ResumeDocumentPreviewProps {
  resume: ResumeDocument;
  paperRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

function useProfileImageUrl(blobKey?: string): string | null {
  const [loaded, setLoaded] = useState<{ blobKey: string; url: string } | null>(null);

  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;

    if (!blobKey) return;

    getProfileImageBlob(blobKey).then((blob) => {
      if (!active || !blob) return;
      createdUrl = URL.createObjectURL(blob);
      setLoaded({ blobKey, url: createdUrl });
    });

    return () => {
      active = false;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [blobKey]);

  return blobKey && loaded?.blobKey === blobKey ? loaded.url : null;
}

export default function ResumeDocumentPreview({
  resume,
  paperRef,
  className = '',
}: ResumeDocumentPreviewProps) {
  const photoUrl = useProfileImageUrl(resume.profileImage?.blobKey);
  const accent = resume.accentColor || '#2563EB';
  const info = resume.personalInfo;

  const hasContact = Boolean(
    info.email.trim() ||
      info.phone.trim() ||
      info.location.trim() ||
      info.linkedin.trim() ||
      info.website.trim()
  );

  const visibleExperience = resume.experience.filter(
    (e) => e.company.trim() || e.jobTitle.trim() || e.description.trim() || e.achievements.length > 0
  );
  const visibleEducation = resume.education.filter(
    (ed) => ed.institution.trim() || ed.degree.trim() || ed.fieldOfStudy.trim()
  );
  const visibleProjects = resume.projects.filter(
    (p) => p.name.trim() || p.description.trim()
  );
  const hasAnyContent = Boolean(
    info.fullName.trim() ||
      info.professionalTitle.trim() ||
      hasContact ||
      resume.summary.trim() ||
      visibleExperience.length > 0 ||
      visibleEducation.length > 0 ||
      visibleProjects.length > 0 ||
      resume.skills.length > 0
  );

  const renderSectionHeading = (title: string) => {
    if (resume.template === 'classic') {
      return (
        <h3
          className="resume-heading text-[12px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5 border-b"
          style={{ color: accent, borderColor: `${accent}70` }}
        >
          {title}
        </h3>
      );
    }
    if (resume.template === 'modern') {
      return (
        <h3 className="resume-heading flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] mb-2.5 text-[#111827]">
          <span
            className="inline-block h-3.5 w-1 rounded-full shrink-0"
            style={{ backgroundColor: accent }}
          />
          <span style={{ color: accent }}>{title}</span>
          <span className="h-px flex-1" style={{ backgroundColor: `${accent}30` }} />
        </h3>
      );
    }
    if (resume.template === 'minimal-image') {
      return (
        <h3
          className="resume-heading text-[11px] font-bold uppercase tracking-[0.16em] pb-1.5 mb-2.5 border-b"
          style={{ color: accent, borderColor: '#E5E7EB' }}
        >
          {title}
        </h3>
      );
    }
    // minimal
    return (
      <h3
        className="resume-heading text-[10.5px] font-bold uppercase tracking-[0.18em] mb-2 text-[#111827]"
        style={{ color: accent }}
      >
        {title}
      </h3>
    );
  };

  const contactItems = (showIcons: boolean) => (
    <div
      className={`flex flex-wrap gap-x-3.5 gap-y-1 text-[10.5px] text-[#374151] ${
        resume.template === 'classic' ? 'justify-center' : ''
      }`}
    >
      {info.email.trim() && (
        <a href={`mailto:${info.email.trim()}`} className="inline-flex items-center gap-1">
          {showIcons && <Mail size={10.5} style={{ color: accent }} />}
          <span>{info.email.trim()}</span>
        </a>
      )}
      {info.phone.trim() && (
        <span className="inline-flex items-center gap-1">
          {showIcons && <Phone size={10.5} style={{ color: accent }} />}
          <span>{info.phone.trim()}</span>
        </span>
      )}
      {info.location.trim() && (
        <span className="inline-flex items-center gap-1">
          {showIcons && <MapPin size={10.5} style={{ color: accent }} />}
          <span>{info.location.trim()}</span>
        </span>
      )}
      {info.linkedin.trim() && (
        <a
          href={toSafeHref(info.linkedin)}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1"
        >
          {showIcons && <Link2 size={10.5} style={{ color: accent }} />}
          <span>{normalizeDisplayUrl(info.linkedin)}</span>
        </a>
      )}
      {info.website.trim() && (
        <a
          href={toSafeHref(info.website)}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1"
        >
          {showIcons && <Globe size={10.5} style={{ color: accent }} />}
          <span>{normalizeDisplayUrl(info.website)}</span>
        </a>
      )}
    </div>
  );

  const renderHeader = () => {
    const displayName = info.fullName.trim() || 'Your Name';

    if (resume.template === 'classic') {
      return (
        <header className="text-center pb-4 mb-5 border-b-2" style={{ borderColor: accent }}>
          <h1 className="text-[24px] font-bold tracking-tight text-[#111827] leading-tight">
            {displayName}
          </h1>
          {info.professionalTitle.trim() && (
            <p className="mt-1 text-[12.5px] font-medium" style={{ color: accent }}>
              {info.professionalTitle.trim()}
            </p>
          )}
          {hasContact && <div className="mt-2.5">{contactItems(false)}</div>}
        </header>
      );
    }

    if (resume.template === 'modern') {
      return (
        <header className="pb-4 mb-5 border-b border-[#E5E7EB]">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div
                className="h-1 w-12 rounded-full mb-2.5"
                style={{ backgroundColor: accent }}
              />
              <h1 className="text-[25px] font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                {displayName}
              </h1>
              {info.professionalTitle.trim() && (
                <p
                  className="mt-0.5 text-[13px] font-semibold tracking-tight"
                  style={{ color: accent }}
                >
                  {info.professionalTitle.trim()}
                </p>
              )}
            </div>
          </div>
          {hasContact && <div className="mt-3">{contactItems(true)}</div>}
        </header>
      );
    }

    if (resume.template === 'minimal-image') {
      return (
        <header
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-5 mb-5 border-b-2"
          style={{ borderColor: accent }}
        >
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={`${displayName} portrait`}
              className="w-20 h-20 rounded-full object-cover object-top shrink-0 border-2"
              style={{ borderColor: `${accent}60` }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-full shrink-0 flex items-center justify-center font-bold text-xl border-2"
              style={{
                borderColor: `${accent}45`,
                backgroundColor: `${accent}12`,
                color: accent,
              }}
              aria-hidden="true"
            >
              {displayName
                .split(/\s+/)
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase() ?? '')
                .join('')}
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-1.5">
            <h1 className="text-[23px] font-bold tracking-[-0.02em] text-[#0F172A] leading-tight">
              {displayName}
            </h1>
            {info.professionalTitle.trim() && (
              <p className="text-[12.5px] font-semibold" style={{ color: accent }}>
                {info.professionalTitle.trim()}
              </p>
            )}
            {hasContact && <div className="pt-0.5">{contactItems(true)}</div>}
          </div>
        </header>
      );
    }

    // minimal
    return (
      <header className="pb-4 mb-4 border-b border-[#D1D5DB]">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#111827] leading-tight">
            {displayName}
          </h1>
          {info.professionalTitle.trim() && (
            <span className="text-[11.5px] font-medium" style={{ color: accent }}>
              {info.professionalTitle.trim()}
            </span>
          )}
        </div>
        {hasContact && <div className="mt-2">{contactItems(false)}</div>}
      </header>
    );
  };

  return (
    <div
      ref={paperRef}
      className={`resume-paper ${
        resume.template === 'classic' ? 'resume-paper-classic' : ''
      } p-7 sm:p-10 text-[#1F2937] ${className}`}
    >
      {!hasAnyContent ? (
        <div className="h-full min-h-[700px] flex flex-col items-center justify-center text-center px-6 text-[#6B7280] space-y-2">
          <div className="text-sm font-semibold text-[#111827]">
            Your A4 resume preview will appear here
          </div>
          <p className="text-xs max-w-xs leading-relaxed">
            Start entering your personal details, summary, experience, education, projects, or skills on the left. Empty sections stay hidden automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {renderHeader()}

          {/* Summary */}
          {resume.summary.trim() && (
            <section className="resume-section-block">
              {renderSectionHeading('Professional Summary')}
              <p className="text-[11px] leading-[1.6] text-[#374151] whitespace-pre-line">
                {resume.summary.trim()}
              </p>
            </section>
          )}

          {/* Experience */}
          {visibleExperience.length > 0 && (
            <section className="resume-section-block">
              {renderSectionHeading('Experience')}
              <div className="space-y-3.5">
                {visibleExperience.map((exp) => {
                  const dates = formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking);
                  const bullets = exp.achievements.filter((a) => a.trim());
                  return (
                    <div key={exp.id} className="resume-entry-block space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-[12px] font-bold text-[#111827]">
                          {exp.jobTitle || 'Role Title'}
                          {exp.company && (
                            <span className="font-semibold" style={{ color: accent }}>
                              {' '}· {exp.company}
                            </span>
                          )}
                        </div>
                        {dates && (
                          <span className="text-[10px] font-medium text-[#4B5563] whitespace-nowrap">
                            {dates}
                          </span>
                        )}
                      </div>
                      {exp.location && (
                        <div className="text-[10px] text-[#6B7280]">{exp.location}</div>
                      )}
                      {exp.description.trim() && (
                        <p className="text-[10.8px] leading-[1.55] text-[#374151] whitespace-pre-line">
                          {exp.description.trim()}
                        </p>
                      )}
                      {bullets.length > 0 && (
                        <ul className="list-disc pl-4 space-y-0.5 text-[10.8px] leading-[1.5] text-[#374151]">
                          {bullets.map((b, idx) => (
                            <li key={idx}>{b.trim()}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Projects */}
          {visibleProjects.length > 0 && (
            <section className="resume-section-block">
              {renderSectionHeading('Projects')}
              <div className="space-y-3">
                {visibleProjects.map((prj) => (
                  <div key={prj.id} className="resume-entry-block space-y-0.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-[11.8px] font-bold text-[#111827]">
                        {prj.name || 'Project Name'}
                        {prj.category && (
                          <span className="font-normal text-[#6B7280]"> · {prj.category}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2.5 text-[9.8px]" style={{ color: accent }}>
                        {prj.projectUrl.trim() && (
                          <a href={toSafeHref(prj.projectUrl)} target="_blank" rel="noreferrer noopener">
                            Live Demo
                          </a>
                        )}
                        {prj.githubUrl.trim() && (
                          <a href={toSafeHref(prj.githubUrl)} target="_blank" rel="noreferrer noopener">
                            Source
                          </a>
                        )}
                      </div>
                    </div>
                    {prj.description.trim() && (
                      <p className="text-[10.8px] leading-[1.52] text-[#374151] whitespace-pre-line">
                        {prj.description.trim()}
                      </p>
                    )}
                    {prj.technologies.length > 0 && (
                      <div className="text-[9.8px] text-[#4B5563]">
                        <span className="font-semibold text-[#111827]">Stack: </span>
                        {prj.technologies.join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {visibleEducation.length > 0 && (
            <section className="resume-section-block">
              {renderSectionHeading('Education')}
              <div className="space-y-2.5">
                {visibleEducation.map((ed) => {
                  const dates = formatDateRange(ed.startDate, ed.endDate, ed.currentlyStudying);
                  return (
                    <div key={ed.id} className="resume-entry-block">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-[11.8px] font-bold text-[#111827]">
                          {ed.degree || 'Degree'}
                          {ed.fieldOfStudy && (
                            <span className="font-normal text-[#374151]"> in {ed.fieldOfStudy}</span>
                          )}
                        </div>
                        {dates && (
                          <span className="text-[10px] font-medium text-[#4B5563] whitespace-nowrap">
                            {dates}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[10.6px] text-[#374151]">
                        <span className="font-medium" style={{ color: accent }}>
                          {ed.institution}
                          {ed.location ? `, ${ed.location}` : ''}
                        </span>
                        {ed.grade && <span className="text-[#4B5563]">{ed.grade}</span>}
                      </div>
                      {ed.details.trim() && (
                        <p className="mt-0.5 text-[10.4px] leading-[1.48] text-[#4B5563]">
                          {ed.details.trim()}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Skills */}
          {resume.skills.length > 0 && (
            <section className="resume-section-block">
              {renderSectionHeading('Skills')}
              {resume.template === 'modern' || resume.template === 'minimal-image' ? (
                <div className="flex flex-wrap gap-1.5">
                  {resume.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded px-2 py-0.5 text-[10.2px] font-medium border"
                      style={{
                        borderColor: `${accent}38`,
                        backgroundColor: `${accent}0E`,
                        color: '#1F2937',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[10.8px] leading-[1.6] text-[#374151]">
                  {resume.skills.join('  ·  ')}
                </p>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
