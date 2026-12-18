import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Lock, ArrowLeft, Cpu, ArrowRight } from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import { findSubjectBySlug } from '../data/subjectsCatalog';

export default function LockedSubjectPage() {
  const { subjectSlug } = useParams<{ subjectSlug: string }>();
  const matched = findSubjectBySlug(subjectSlug);

  return (
    <StudentLayout
      activeModule="learn"
      breadcrumbs={[
        { label: 'Learn', href: '/learn' },
        { label: matched ? matched.title : 'Unavailable Subject' },
      ]}
      canvasClassName="app-workspace-bg"
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="app-card rounded-2xl p-8 sm:p-10 text-center space-y-6">
          <div className="w-14 h-14 rounded-xl bg-[#172033] border border-[#273449] flex items-center justify-center text-[#94A3B8] mx-auto">
            <Lock size={24} />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111827] border border-[#F59E0B]/36 text-[11px] font-mono uppercase tracking-wider text-[#F59E0B] font-semibold">
              {matched ? `${matched.code} · Coming Soon` : 'Unavailable Route'}
            </span>

            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
              {matched ? `${matched.title} Is Locked` : 'Subject Curriculum Unavailable'}
            </h1>

            <p className="text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
              {matched
                ? `${matched.title} (${matched.code}) is currently under curriculum development and locked. Only Operating Systems (CS-301) is accessible at this stage.`
                : 'The requested subject path does not exist or has not been unlocked yet. Currently only Operating Systems (CS-301) is unlocked.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/learn/operating-systems"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg btn-metallic-teal font-display font-bold text-xs uppercase tracking-wide"
            >
              <Cpu size={14} />
              <span>Open Operating Systems</span>
              <ArrowRight size={14} />
            </Link>

            <Link
              to="/learn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#172033] hover:bg-[#1E293B] text-[#F8FAFC] border border-[#273449] hover:border-[#334155] text-xs font-display font-semibold transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Subjects</span>
            </Link>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}
