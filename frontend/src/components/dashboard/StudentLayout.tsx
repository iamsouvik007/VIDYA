import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Code2,
  Mic,
  Sparkles,
  FileText,
  GitBranch,
  Target,
  FolderKanban,
  Lock,
  Menu,
  X,
  ArrowLeft,
  ChevronRight,
  User,
  LayoutDashboard,
} from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';
import '../../styles/app-theme.css';

interface StudentLayoutProps {
  children: React.ReactNode;
  activeModule?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  canvasClassName?: string;
}

export interface NavigationModule {
  id: string;
  name: string;
  icon: typeof BookOpen;
  status: 'unlocked' | 'coming-soon';
  path: string;
  colorAccent: string;
}

export const DASHBOARD_MODULES: NavigationModule[] = [
  {
    id: 'learn',
    name: 'Learn',
    icon: BookOpen,
    status: 'unlocked',
    path: '/learn',
    colorAccent: '#60A5FA',
  },
  {
    id: 'practice',
    name: 'Practice',
    icon: Code2,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#22D3EE',
  },
  {
    id: 'interview',
    name: 'Interview',
    icon: Mic,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#60A5FA',
  },
  {
    id: 'ai-tutor',
    name: 'AI Tutor',
    icon: Sparkles,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#A78BFA',
  },
  {
    id: 'resume-builder',
    name: 'Resume Builder',
    icon: FileText,
    status: 'unlocked',
    path: '/resume',
    colorAccent: '#60A5FA',
  },
  {
    id: 'roadmap-builder',
    name: 'Roadmap Builder',
    icon: GitBranch,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#3B82F6',
  },
  {
    id: 'tests',
    name: 'Tests',
    icon: Target,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#F59E0B',
  },
  {
    id: 'projects',
    name: 'Projects',
    icon: FolderKanban,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#34D399',
  },
];

export default function StudentLayout({
  children,
  activeModule,
  breadcrumbs = [],
  canvasClassName = 'app-canvas-bg',
}: StudentLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="app-deep-slate min-h-screen bg-[#080B14] text-[#CBD5E1] flex flex-col antialiased selection:bg-[#2563EB]/28 selection:text-[#F1F5F9]">
      {/* Matte Obsidian Header */}
      <header className="sticky top-0 z-30 h-16 bg-[#080D17] border-b border-[#1E293B] px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#111827] border border-[#1E293B] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <VidyaLogo size={26} showWordmark={true} />
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider uppercase text-[#60A5FA] bg-[#2563EB]/14 border border-[#2563EB]/32 font-medium">
              STUDENT APP
            </span>
          </Link>

          {breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="hidden lg:flex items-center gap-1.5 text-xs font-mono pl-4 border-l border-[#1E293B] min-w-0"
            >
              <Link to="/dashboard" className="text-[#64748B] hover:text-[#F1F5F9] transition-colors shrink-0">
                Dashboard
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight size={12} className="text-[#475569] shrink-0" />
                  {crumb.href ? (
                    <Link to={crumb.href} className="text-[#64748B] hover:text-[#F1F5F9] transition-colors shrink-0">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#F1F5F9] font-medium truncate">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#0F172A] hover:bg-[#172033] border border-[#1E293B] hover:border-[#334155] text-xs font-medium text-[#94A3B8] hover:text-[#F1F5F9] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Public Website</span>
          </Link>

          <div className="flex items-center gap-2.5 pl-3 border-l border-[#1E293B]">
            <div className="w-9 h-9 rounded-lg bg-[#18162C] border border-[#8B5CF6]/32 flex items-center justify-center text-[#8B5CF6]">
              <User size={16} />
            </div>
            <div className="hidden xl:block text-left text-xs font-mono leading-tight">
              <div className="text-[#F1F5F9] font-semibold">Student Account</div>
              <div className="text-[10.5px] text-[#34D399] mt-0.5">Ready to Learn</div>
            </div>
          </div>
        </div>
      </header>

      {/* App Shell Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Persistent Matte Bluish-Obsidian Sidebar */}
        <aside className="app-learn-sidebar hidden md:flex flex-col w-64 border-r shrink-0 justify-between select-none">
          <div className="p-4 space-y-6">
            <Link
              to="/dashboard"
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] transition-colors ${location.pathname === '/dashboard'
                ? 'bg-[#111E36] text-[#F1F5F9] border border-[#2563EB]/45 border-l-2 border-l-[#60A5FA] font-semibold shadow-[inset_0_1px_0_rgba(147,197,253,0.08)]'
                : 'border border-transparent text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#0F172A]'
                }`}
            >
              <LayoutDashboard
                size={16}
                className={location.pathname === '/dashboard' ? 'text-[#60A5FA]' : 'text-[#64748B]'}
              />
              <span>Dashboard Overview</span>
            </Link>

            <div className="space-y-2">
              <div className="px-3 flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#64748B] font-semibold">
                  Modules
                </span>
                <span className="text-[10px] font-mono text-[#64748B] tabular-nums">
                  {DASHBOARD_MODULES.length}
                </span>
              </div>

              <div className="space-y-1">
                {DASHBOARD_MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const isUnlocked = mod.status === 'unlocked';
                  const isActive =
                    (mod.id === 'learn' &&
                      (location.pathname.startsWith('/learn') ||
                        location.pathname.startsWith('/dashboard/learn') ||
                        activeModule === 'learn')) ||
                    (mod.id === 'resume-builder' &&
                      (location.pathname.startsWith('/resume') ||
                        location.pathname.startsWith('/dashboard/resume') ||
                        activeModule === 'resume-builder'));

                  if (isUnlocked) {
                    return (
                      <Link
                        key={mod.id}
                        to={mod.path}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] transition-all ${isActive
                          ? 'bg-[#111E36] text-[#F1F5F9] border border-[#2563EB]/45 border-l-2 border-l-[#60A5FA] font-semibold shadow-[inset_0_1px_0_rgba(147,197,253,0.08),0_6px_16px_rgba(0,0,0,0.34)]'
                          : 'border border-transparent text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#0F172A]'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`w-6 h-6 rounded-md border flex items-center justify-center ${isActive
                            ? 'bg-[#2563EB]/18 border-[#60A5FA]/36 text-[#60A5FA]'
                            : 'bg-[#0F172A] border-[#1E293B] text-[#94A3B8]'
                            }`}>
                            <Icon size={13.5} />
                          </span>
                          <span>{mod.name}</span>
                        </div>
                        <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#34D399]/14 text-[#6EE7B7] border border-[#34D399]/32 font-semibold">
                          ACTIVE
                        </span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={mod.id}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-[12.5px] text-[#64748B] cursor-not-allowed select-none"
                      title={`${mod.name} is coming soon`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-md bg-[#0B1120] border border-[#1E293B] flex items-center justify-center">
                          <Icon size={13} style={{ color: mod.colorAccent, opacity: 0.72 }} />
                        </span>
                        <span>{mod.name}</span>
                      </div>
                      <span className="flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#0B1120] border border-[#1E293B] text-[#475569]">
                        <Lock size={8.5} />
                        <span>SOON</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#1E293B]">
            <div className="p-3.5 rounded-xl bg-[#0F172A] border border-[#273449] text-[11px] font-mono space-y-1.5 shadow-[inset_0_1px_0_rgba(241,245,249,0.04)]">
              <div className="text-[#60A5FA] font-semibold flex items-center gap-1.5">
                <BookOpen size={12.5} className="shrink-0" />
                <span>CS-301 &amp; Resume Studio</span>
              </div>
              <p className="text-[#64748B] leading-relaxed">
                Operating Systems workspace &amp; Resume Studio unlocked. Other modules Coming Soon.
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-[#080B14]/85 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="app-learn-sidebar relative w-72 max-w-[82vw] border-r p-5 flex flex-col justify-between z-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#1E293B]">
                  <VidyaLogo size={24} showWordmark={true} />
                  <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 rounded-md text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#172033]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-1">
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium ${location.pathname === '/dashboard'
                      ? 'bg-[#111E36] text-[#F1F5F9] border border-[#2563EB]/45 border-l-2 border-l-[#60A5FA]'
                      : 'text-[#94A3B8] hover:bg-[#0F172A]'
                      }`}
                  >
                    <LayoutDashboard size={16} className={location.pathname === '/dashboard' ? 'text-[#60A5FA]' : 'text-[#64748B]'} />
                    <span>Dashboard Overview</span>
                  </Link>

                  <div className="pt-3 pb-1 px-2 text-[10px] font-mono text-[#64748B] font-semibold uppercase tracking-[0.14em]">
                    Modules
                  </div>

                  {DASHBOARD_MODULES.map((mod) => {
                    const Icon = mod.icon;
                    const isUnlocked = mod.status === 'unlocked';

                    if (isUnlocked) {
                      const isMobileActive =
                        (mod.id === 'learn' &&
                          (location.pathname.startsWith('/learn') ||
                            location.pathname.startsWith('/dashboard/learn') ||
                            activeModule === 'learn')) ||
                        (mod.id === 'resume-builder' &&
                          (location.pathname.startsWith('/resume') ||
                            location.pathname.startsWith('/dashboard/resume') ||
                            activeModule === 'resume-builder'));
                      return (
                        <Link
                          key={mod.id}
                          to={mod.path}
                          onClick={() => setMobileSidebarOpen(false)}
                          className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-medium ${isMobileActive
                            ? 'text-[#F1F5F9] bg-[#111E36] border border-[#2563EB]/45 border-l-2 border-l-[#60A5FA]'
                            : 'border border-transparent text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#0F172A]'
                            }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon size={16} className={isMobileActive ? 'text-[#60A5FA]' : 'text-[#94A3B8]'} />
                            <span>{mod.name}</span>
                          </div>
                          <span className="text-[9.5px] font-mono font-semibold text-[#34D399]">ACTIVE</span>
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={mod.id}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-[12.5px] text-[#64748B]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={15} style={{ color: mod.colorAccent, opacity: 0.72 }} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="flex items-center gap-1 text-[9.5px] font-mono text-[#475569]">
                          <Lock size={10} />
                          <span>SOON</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1E293B]">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-xs text-[#94A3B8] hover:text-[#F1F5F9]"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Website</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Main Scrollable Content Container */}
        <main className={`${canvasClassName} flex-1 overflow-y-auto min-h-0`}>{children}</main>
      </div>
    </div>
  );
}
