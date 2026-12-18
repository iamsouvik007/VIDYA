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
    colorAccent: '#6FB2AE',
  },
  {
    id: 'practice',
    name: 'Practice',
    icon: Code2,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#75A8CC',
  },
  {
    id: 'interview',
    name: 'Interview',
    icon: Mic,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#6FB2AE',
  },
  {
    id: 'ai-tutor',
    name: 'AI Tutor',
    icon: Sparkles,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#9B8AE5',
  },
  {
    id: 'resume-builder',
    name: 'Resume Builder',
    icon: FileText,
    status: 'unlocked',
    path: '/resume',
    colorAccent: '#6FB2AE',
  },
  {
    id: 'roadmap-builder',
    name: 'Roadmap Builder',
    icon: GitBranch,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#379E91',
  },
  {
    id: 'tests',
    name: 'Tests',
    icon: Target,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#D9A66C',
  },
  {
    id: 'projects',
    name: 'Projects',
    icon: FolderKanban,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#72A386',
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
    <div className="app-deep-slate min-h-screen bg-[#04070A] text-[#CBD3DC] flex flex-col antialiased selection:bg-[#2D7D7B]/28 selection:text-[#EEF2F6]">
      {/* Matte Obsidian Header */}
      <header className="sticky top-0 z-30 h-16 bg-[#050A0E] border-b border-[#1A2832] px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#95A2B0] hover:text-[#EEF2F6] hover:bg-[#0B151D] border border-[#1A2832] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <VidyaLogo size={26} showWordmark={true} />
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider uppercase text-[#6FB2AE] bg-[#2D7D7B]/14 border border-[#2D7D7B]/32 font-medium">
              STUDENT APP
            </span>
          </Link>

          {breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="hidden lg:flex items-center gap-1.5 text-xs font-mono pl-4 border-l border-[#1A2832] min-w-0"
            >
              <Link to="/dashboard" className="text-[#6C7A89] hover:text-[#EEF2F6] transition-colors shrink-0">
                Dashboard
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight size={12} className="text-[#4E5E6D] shrink-0" />
                  {crumb.href ? (
                    <Link to={crumb.href} className="text-[#6C7A89] hover:text-[#EEF2F6] transition-colors shrink-0">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#EEF2F6] font-medium truncate">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#0A131A] hover:bg-[#101D27] border border-[#1A2832] hover:border-[#243644] text-xs font-medium text-[#95A2B0] hover:text-[#EEF2F6] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Public Website</span>
          </Link>

          <div className="flex items-center gap-2.5 pl-3 border-l border-[#1A2832]">
            <div className="w-9 h-9 rounded-lg bg-[#141323] border border-[#9687DC]/32 flex items-center justify-center text-[#9687DC]">
              <User size={16} />
            </div>
            <div className="hidden xl:block text-left text-xs font-mono leading-tight">
              <div className="text-[#EEF2F6] font-semibold">Student Account</div>
              <div className="text-[10.5px] text-[#72A386] mt-0.5">Ready to Learn</div>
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
                ? 'bg-[#0C1D24] text-[#E2F4F2] border border-[#2D7D7B]/45 border-l-2 border-l-[#6FB2AE] font-semibold shadow-[inset_0_1px_0_rgba(140,200,196,0.08)]'
                : 'border border-transparent text-[#8596A6] hover:text-[#E2F4F2] hover:bg-[#0A101E]'
                }`}
            >
              <LayoutDashboard
                size={16}
                className={location.pathname === '/dashboard' ? 'text-[#6FB2AE]' : 'text-[#6C7A89]'}
              />
              <span>Dashboard Overview</span>
            </Link>

            <div className="space-y-2">
              <div className="px-3 flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#6C7A89] font-semibold">
                  Modules
                </span>
                <span className="text-[10px] font-mono text-[#566675] tabular-nums">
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
                          ? 'bg-[#0C1D24] text-[#E2F4F2] border border-[#2D7D7B]/45 border-l-2 border-l-[#6FB2AE] font-semibold shadow-[inset_0_1px_0_rgba(140,200,196,0.08),0_6px_16px_rgba(0,0,0,0.34)]'
                          : 'border border-transparent text-[#9BAAB8] hover:text-[#E2F4F2] hover:bg-[#0A101E]'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`w-6 h-6 rounded-md border flex items-center justify-center ${
                            isActive
                              ? 'bg-[#2D7D7B]/18 border-[#6FB2AE]/36 text-[#6FB2AE]'
                              : 'bg-[#0A131A] border-[#1A2832] text-[#6FB2AE]/80'
                          }`}>
                            <Icon size={13.5} />
                          </span>
                          <span>{mod.name}</span>
                        </div>
                        <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#72A386]/14 text-[#94C0A6] border border-[#72A386]/32 font-semibold">
                          ACTIVE
                        </span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={mod.id}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-[12.5px] text-[#7A8B9A] cursor-not-allowed select-none"
                      title={`${mod.name} is coming soon`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-md bg-[#081016] border border-[#16222C] flex items-center justify-center">
                          <Icon size={13} style={{ color: mod.colorAccent, opacity: 0.72 }} />
                        </span>
                        <span>{mod.name}</span>
                      </div>
                      <span className="flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#081016] border border-[#1A2832] text-[#526270]">
                        <Lock size={8.5} />
                        <span>SOON</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#1A2832]">
            <div className="p-3.5 rounded-xl bg-[#0A131A] border border-[#1B2B36] text-[11px] font-mono space-y-1.5 shadow-[inset_0_1px_0_rgba(238,242,246,0.03)]">
              <div className="text-[#6FB2AE] font-semibold flex items-center gap-1.5">
                <BookOpen size={12.5} className="shrink-0" />
                <span>CS-301 &amp; Resume Studio</span>
              </div>
              <p className="text-[#6C7A89] leading-relaxed">
                Operating Systems workspace &amp; Resume Studio unlocked. Other modules Coming Soon.
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-[#04070A]/85 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="app-learn-sidebar relative w-72 max-w-[82vw] border-r p-5 flex flex-col justify-between z-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#1A2832]">
                  <VidyaLogo size={24} showWordmark={true} />
                  <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 rounded-md text-[#95A2B0] hover:text-[#EEF2F6] hover:bg-[#0F1B24]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-1">
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium ${location.pathname === '/dashboard'
                      ? 'bg-[#0C1D24] text-[#E2F4F2] border border-[#2D7D7B]/45 border-l-2 border-l-[#6FB2AE]'
                      : 'text-[#95A2B0] hover:bg-[#0A101E]'
                      }`}
                  >
                    <LayoutDashboard size={16} className={location.pathname === '/dashboard' ? 'text-[#6FB2AE]' : 'text-[#6C7A89]'} />
                    <span>Dashboard Overview</span>
                  </Link>

                  <div className="pt-3 pb-1 px-2 text-[10px] font-mono text-[#6C7A89] font-semibold uppercase tracking-[0.14em]">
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
                          className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-medium ${
                            isMobileActive
                              ? 'text-[#E2F4F2] bg-[#0C1D24] border border-[#2D7D7B]/45 border-l-2 border-l-[#6FB2AE]'
                              : 'border border-transparent text-[#9BAAB8] hover:text-[#E2F4F2] hover:bg-[#0A101E]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon size={16} className={isMobileActive ? 'text-[#6FB2AE]' : 'text-[#6FB2AE]/80'} />
                            <span>{mod.name}</span>
                          </div>
                          <span className="text-[9.5px] font-mono font-semibold text-[#72A386]">ACTIVE</span>
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={mod.id}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-[12.5px] text-[#6C7A89]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={15} style={{ color: mod.colorAccent, opacity: 0.72 }} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="flex items-center gap-1 text-[9.5px] font-mono text-[#526270]">
                          <Lock size={10} />
                          <span>SOON</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1A2832]">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-xs text-[#95A2B0] hover:text-[#EEF2F6]"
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
