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
    colorAccent: '#20C9B7',
  },
  {
    id: 'practice',
    name: 'Practice',
    icon: Code2,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#38BDF8',
  },
  {
    id: 'interview',
    name: 'Interview',
    icon: Mic,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#34D399',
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
    status: 'coming-soon',
    path: '#',
    colorAccent: '#38BDF8',
  },
  {
    id: 'roadmap-builder',
    name: 'Roadmap Builder',
    icon: GitBranch,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#20C9B7',
  },
  {
    id: 'tests',
    name: 'Tests',
    icon: Target,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#FB7185',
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
}: StudentLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#080D0E] text-[#F5F7F7] flex flex-col antialiased selection:bg-[#20C9B7]/25 selection:text-[#36E0CC]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-[#080D0E]/92 backdrop-blur-md border-b border-[rgba(150,190,185,0.13)] px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden p-2 rounded-lg text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] border border-[rgba(150,190,185,0.14)]"
            aria-label="Toggle navigation menu"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link to="/" className="flex items-center gap-2 group">
            <VidyaLogo size={26} showWordmark={true} />
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase text-[#20C9B7] bg-[#20C9B7]/10 border border-[rgba(32,201,183,0.28)]">
              STUDENT APP
            </span>
          </Link>

          {breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="hidden lg:flex items-center gap-1.5 text-xs font-mono pl-4 border-l border-[rgba(150,190,185,0.14)]"
            >
              <Link to="/dashboard" className="text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors">
                Dashboard
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight size={12} className="text-[#748483]" />
                  {crumb.href ? (
                    <Link to={crumb.href} className="text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#36E0CC] font-semibold">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D1415] border border-[rgba(150,190,185,0.15)] text-xs font-medium text-[#A3B1B0] hover:text-[#F5F7F7] hover:border-[rgba(32,201,183,0.4)] transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Public Website</span>
          </Link>

          <div className="flex items-center gap-2 pl-2 border-l border-[rgba(150,190,185,0.13)]">
            <div className="w-8 h-8 rounded-full bg-[#142021] border border-[rgba(32,201,183,0.3)] flex items-center justify-center text-[#20C9B7] font-mono text-xs font-bold shadow-xs">
              <User size={15} />
            </div>
            <div className="hidden xl:block text-left text-xs font-mono">
              <div className="text-[#F5F7F7] font-semibold">Student Account</div>
              <div className="text-[10px] text-[#20C9B7]">Ready to Learn</div>
            </div>
          </div>
        </div>
      </header>

      {/* App Shell Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Persistent Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-[#0D1415] border-r border-[rgba(150,190,185,0.13)] shrink-0 justify-between select-none">
          <div className="p-4 space-y-6">
            <Link
              to="/dashboard"
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                location.pathname === '/dashboard'
                  ? 'bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.38)] font-semibold shadow-xs'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#101819]'
              }`}
            >
              <LayoutDashboard size={16} />
              <span>Dashboard Overview</span>
            </Link>

            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#748483] font-bold">
                Modules (8)
              </div>

              <div className="space-y-1">
                {DASHBOARD_MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const isUnlocked = mod.status === 'unlocked';
                  const isActive =
                    mod.id === 'learn' &&
                    (location.pathname.startsWith('/learn') || activeModule === 'learn');

                  if (isUnlocked) {
                    return (
                      <Link
                        key={mod.id}
                        to={mod.path}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.38)] font-semibold shadow-xs'
                            : 'text-[#F5F7F7] hover:bg-[#101819]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={16} className={isActive ? 'text-[#20C9B7]' : 'text-[#A3B1B0]'} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-sm bg-[#20C9B7]/15 text-[#36E0CC] border border-[rgba(32,201,183,0.3)] font-bold">
                          ACTIVE
                        </span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={mod.id}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs text-[#748483] bg-[#0D1415] opacity-75 cursor-not-allowed select-none"
                      title={`${mod.name} is coming soon`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={16} style={{ color: mod.colorAccent, opacity: 0.55 }} />
                        <span>{mod.name}</span>
                      </div>
                      <span className="flex items-center gap-1 text-[9px] font-mono text-[#515F5E]">
                        <Lock size={10} />
                        <span>SOON</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[rgba(150,190,185,0.12)] space-y-3">
            <div className="p-3 rounded-xl bg-[#101819] border border-[rgba(150,190,185,0.13)] text-[11px] font-mono space-y-1">
              <div className="text-[#20C9B7] font-semibold flex items-center gap-1.5">
                <BookOpen size={12} className="shrink-0" />
                <span>CS-301 Active</span>
              </div>
              <p className="text-[#748483] leading-tight">
                Operating Systems workspace &amp; notes unlocked. Other modules Coming Soon.
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-72 max-w-[80vw] bg-[#0D1415] border-r border-[rgba(150,190,185,0.14)] p-5 flex flex-col justify-between z-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[rgba(150,190,185,0.14)]">
                  <VidyaLogo size={24} showWordmark={true} />
                  <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-1 rounded-md text-[#A3B1B0] hover:text-[#F5F7F7]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-1">
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileSidebarOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[#F5F7F7] hover:bg-[#142021]"
                  >
                    <LayoutDashboard size={16} />
                    <span>Dashboard</span>
                  </Link>

                  <div className="pt-2 text-[10px] font-mono text-[#748483] uppercase tracking-wider">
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
                          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.3)]"
                        >
                          <div className="flex items-center gap-2">
                            <Icon size={16} />
                            <span>{mod.name}</span>
                          </div>
                          <span className="text-[9px] font-mono font-bold">ACTIVE</span>
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={mod.id}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-[#748483] opacity-70"
                      >
                        <div className="flex items-center gap-2">
                          <Icon size={16} style={{ color: mod.colorAccent, opacity: 0.6 }} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="flex items-center gap-1 text-[9px] font-mono">
                          <Lock size={10} />
                          <span>SOON</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(150,190,185,0.14)]">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-xs text-[#A3B1B0] hover:text-[#F5F7F7]"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Website</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Main Scrollable Content Container */}
        <main className="flex-1 overflow-y-auto min-h-0 bg-[#080D0E]">{children}</main>
      </div>
    </div>
  );
}
