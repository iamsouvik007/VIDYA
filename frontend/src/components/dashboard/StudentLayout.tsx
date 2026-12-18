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
    colorAccent: '#63BFB2',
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
    colorAccent: '#63BFB2',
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
    status: 'coming-soon',
    path: '#',
    colorAccent: '#8E9FE0',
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
    colorAccent: '#78AE8D',
  },
];

export default function StudentLayout({
  children,
  activeModule,
  breadcrumbs = [],
}: StudentLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="app-deep-slate min-h-screen bg-[#080E14] text-[#D5DEE4] flex flex-col antialiased selection:bg-[#379E91]/28 selection:text-[#E8EEF2]">
      {/* Matte Obsidian Aurora Application Header */}
      <header className="sticky top-0 z-30 h-16 bg-[#09131A] border-b border-[#293A48] px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#AEBBC5] hover:text-[#E8EEF2] hover:bg-[#182735] border border-[#293A48] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <VidyaLogo size={26} showWordmark={true} />
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider uppercase text-[#63BFB2] bg-[#379E91]/14 border border-[#379E91]/32 font-medium">
              STUDENT APP
            </span>
          </Link>

          {breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="hidden lg:flex items-center gap-1.5 text-xs font-mono pl-4 border-l border-[#293A48] min-w-0"
            >
              <Link to="/dashboard" className="text-[#82919D] hover:text-[#E8EEF2] transition-colors shrink-0">
                Dashboard
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight size={12} className="text-[#647482] shrink-0" />
                  {crumb.href ? (
                    <Link to={crumb.href} className="text-[#82919D] hover:text-[#E8EEF2] transition-colors shrink-0">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#E8EEF2] font-medium truncate">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#101B25] hover:bg-[#1D2E3D] border border-[#293A48] hover:border-[#344653] text-xs font-medium text-[#AEBBC5] hover:text-[#E8EEF2] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Public Website</span>
          </Link>

          <div className="flex items-center gap-2.5 pl-3 border-l border-[#293A48]">
            <div className="w-9 h-9 rounded-lg bg-[#17192B] border border-[#9B8AE5]/35 flex items-center justify-center text-[#9B8AE5]">
              <User size={16} />
            </div>
            <div className="hidden xl:block text-left text-xs font-mono leading-tight">
              <div className="text-[#E8EEF2] font-semibold">Student Account</div>
              <div className="text-[10.5px] text-[#78AE8D] mt-0.5">Ready to Learn</div>
            </div>
          </div>
        </div>
      </header>

      {/* App Shell Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Persistent Matte Obsidian Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-[#09131A] border-r border-[#293A48] shrink-0 justify-between select-none">
          <div className="p-4 space-y-6">
            <Link
              to="/dashboard"
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] transition-colors ${
                location.pathname === '/dashboard'
                  ? 'bg-[#182735] text-[#E8EEF2] border border-[#344653] border-l-2 border-l-[#E8EEF2] font-semibold'
                  : 'border border-transparent text-[#82919D] hover:text-[#E8EEF2] hover:bg-[#131E29]'
              }`}
            >
              <LayoutDashboard
                size={16}
                className={location.pathname === '/dashboard' ? 'text-[#63BFB2]' : 'text-[#82919D]'}
              />
              <span>Dashboard Overview</span>
            </Link>

            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#647482] font-semibold">
                Modules (8)
              </div>

              <div className="space-y-1">
                {DASHBOARD_MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const isUnlocked = mod.status === 'unlocked';
                  const isActive =
                    mod.id === 'learn' &&
                    (location.pathname.startsWith('/learn') ||
                      location.pathname.startsWith('/dashboard/learn') ||
                      activeModule === 'learn');

                  if (isUnlocked) {
                    return (
                      <Link
                        key={mod.id}
                        to={mod.path}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[13px] transition-colors ${
                          isActive
                            ? 'bg-[#182735] text-[#E8EEF2] border border-[#344653] border-l-2 border-l-[#E8EEF2] font-semibold'
                            : 'border border-transparent text-[#AEBBC5] hover:text-[#E8EEF2] hover:bg-[#131E29]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={16} className={isActive ? 'text-[#63BFB2]' : 'text-[#63BFB2]/80'} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#78AE8D]/16 text-[#78AE8D] border border-[#78AE8D]/32 font-semibold">
                          ACTIVE
                        </span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={mod.id}
                      className="flex items-center justify-between px-3.5 py-2 rounded-lg text-[12.5px] text-[#82919D] cursor-not-allowed select-none"
                      title={`${mod.name} is coming soon`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={15} style={{ color: mod.colorAccent, opacity: 0.72 }} />
                        <span>{mod.name}</span>
                      </div>
                      <span className="flex items-center gap-1 text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#101B25] border border-[#293A48] text-[#647482]">
                        <Lock size={9} />
                        <span>SOON</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#293A48]">
            <div className="p-3.5 rounded-xl bg-[#101B25] border border-[#293A48] text-[11px] font-mono space-y-1.5">
              <div className="text-[#63BFB2] font-semibold flex items-center gap-1.5">
                <BookOpen size={12.5} className="shrink-0" />
                <span>CS-301 Active</span>
              </div>
              <p className="text-[#82919D] leading-relaxed">
                Operating Systems workspace &amp; notes unlocked. Other modules Coming Soon.
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-[#05090D]/80 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-72 max-w-[82vw] bg-[#09131A] border-r border-[#293A48] p-5 flex flex-col justify-between z-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#293A48]">
                  <VidyaLogo size={24} showWordmark={true} />
                  <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 rounded-md text-[#AEBBC5] hover:text-[#E8EEF2] hover:bg-[#182735]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-1">
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium ${
                      location.pathname === '/dashboard'
                        ? 'bg-[#182735] text-[#E8EEF2] border border-[#344653] border-l-2 border-l-[#E8EEF2]'
                        : 'text-[#AEBBC5] hover:bg-[#131E29]'
                    }`}
                  >
                    <LayoutDashboard size={16} className={location.pathname === '/dashboard' ? 'text-[#63BFB2]' : 'text-[#82919D]'} />
                    <span>Dashboard Overview</span>
                  </Link>

                  <div className="pt-3 pb-1 px-2 text-[10px] font-mono text-[#647482] uppercase tracking-wider">
                    Modules
                  </div>

                  {DASHBOARD_MODULES.map((mod) => {
                    const Icon = mod.icon;
                    const isUnlocked = mod.status === 'unlocked';

                    if (isUnlocked) {
                      return (
                        <Link
                          key={mod.id}
                          to={mod.path}
                          onClick={() => setMobileSidebarOpen(false)}
                          className="flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] font-medium text-[#E8EEF2] bg-[#182735] border border-[#344653] border-l-2 border-l-[#E8EEF2]"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon size={16} className="text-[#63BFB2]" />
                            <span>{mod.name}</span>
                          </div>
                          <span className="text-[9.5px] font-mono font-semibold text-[#78AE8D]">ACTIVE</span>
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={mod.id}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-[12.5px] text-[#82919D]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={15} style={{ color: mod.colorAccent, opacity: 0.72 }} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="flex items-center gap-1 text-[9.5px] font-mono text-[#647482]">
                          <Lock size={10} />
                          <span>SOON</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#293A48]">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-xs text-[#AEBBC5] hover:text-[#E8EEF2]"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Website</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Main Scrollable Content Container */}
        <main className="app-canvas-bg flex-1 overflow-y-auto min-h-0">{children}</main>
      </div>
    </div>
  );
}
