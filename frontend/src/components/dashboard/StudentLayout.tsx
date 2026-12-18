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
    colorAccent: '#35B4A5',
  },
  {
    id: 'practice',
    name: 'Practice',
    icon: Code2,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#4FA7BD',
  },
  {
    id: 'interview',
    name: 'Interview',
    icon: Mic,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#63C8B9',
  },
  {
    id: 'ai-tutor',
    name: 'AI Tutor',
    icon: Sparkles,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#7894E3',
  },
  {
    id: 'resume-builder',
    name: 'Resume Builder',
    icon: FileText,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#4FA7BD',
  },
  {
    id: 'roadmap-builder',
    name: 'Roadmap Builder',
    icon: GitBranch,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#35B4A5',
  },
  {
    id: 'tests',
    name: 'Tests',
    icon: Target,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#60A5FA',
  },
  {
    id: 'projects',
    name: 'Projects',
    icon: FolderKanban,
    status: 'coming-soon',
    path: '#',
    colorAccent: '#63C8B9',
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
    <div className="app-deep-slate min-h-screen bg-[#0A1216] text-[#E8EFF1] flex flex-col antialiased selection:bg-[#269B8D]/28 selection:text-[#E8EFF1]">
      {/* Matte Dark Slate-Teal Application Header */}
      <header className="sticky top-0 z-30 h-16 bg-[#0A1419] border-b border-[#243840] px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#B3C0C5] hover:text-[#E8EFF1] hover:bg-[#15262D] border border-[#243840] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <VidyaLogo size={26} showWordmark={true} />
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider uppercase text-[#63C8B9] bg-[#269B8D]/14 border border-[#269B8D]/30 font-medium">
              STUDENT APP
            </span>
          </Link>

          {breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="hidden lg:flex items-center gap-1.5 text-xs font-mono pl-4 border-l border-[#243840] min-w-0"
            >
              <Link to="/dashboard" className="text-[#82939A] hover:text-[#E8EFF1] transition-colors shrink-0">
                Dashboard
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight size={12} className="text-[#627178] shrink-0" />
                  {crumb.href ? (
                    <Link to={crumb.href} className="text-[#82939A] hover:text-[#E8EFF1] transition-colors shrink-0">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#63C8B9] font-medium truncate">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#111F25] hover:bg-[#1A2D34] border border-[#243840] hover:border-[#30464D] text-xs font-medium text-[#B3C0C5] hover:text-[#E8EFF1] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Public Website</span>
          </Link>

          <div className="flex items-center gap-2.5 pl-3 border-l border-[#243840]">
            <div className="w-9 h-9 rounded-lg bg-[#15262D] border border-[#30464D] flex items-center justify-center text-[#35B4A5]">
              <User size={16} />
            </div>
            <div className="hidden xl:block text-left text-xs font-mono leading-tight">
              <div className="text-[#E8EFF1] font-semibold">Student Account</div>
              <div className="text-[10.5px] text-[#35B4A5] mt-0.5">Ready to Learn</div>
            </div>
          </div>
        </div>
      </header>

      {/* App Shell Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Persistent Matte Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-[#0A1419] border-r border-[#243840] shrink-0 justify-between select-none">
          <div className="p-4 space-y-6">
            <Link
              to="/dashboard"
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] transition-colors ${
                location.pathname === '/dashboard'
                  ? 'bg-[#15262D] text-[#E8EFF1] border border-[#243840] border-l-2 border-l-[#269B8D] font-semibold'
                  : 'border border-transparent text-[#82939A] hover:text-[#E8EFF1] hover:bg-[#111F25]'
              }`}
            >
              <LayoutDashboard
                size={16}
                className={location.pathname === '/dashboard' ? 'text-[#35B4A5]' : 'text-[#82939A]'}
              />
              <span>Dashboard Overview</span>
            </Link>

            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#627178] font-semibold">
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
                            ? 'bg-[#15262D] text-[#E8EFF1] border border-[#243840] border-l-2 border-l-[#269B8D] font-semibold'
                            : 'border border-transparent text-[#B3C0C5] hover:text-[#E8EFF1] hover:bg-[#111F25]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={16} className={isActive ? 'text-[#35B4A5]' : 'text-[#82939A]'} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#269B8D]/16 text-[#63C8B9] border border-[#269B8D]/30 font-semibold">
                          ACTIVE
                        </span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={mod.id}
                      className="flex items-center justify-between px-3.5 py-2 rounded-lg text-[12.5px] text-[#82939A] cursor-not-allowed select-none"
                      title={`${mod.name} is coming soon`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={15} style={{ color: mod.colorAccent, opacity: 0.65 }} />
                        <span>{mod.name}</span>
                      </div>
                      <span className="flex items-center gap-1 text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#111F25] border border-[#243840] text-[#627178]">
                        <Lock size={9} />
                        <span>SOON</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#243840]">
            <div className="p-3.5 rounded-xl bg-[#111F25] border border-[#243840] text-[11px] font-mono space-y-1.5">
              <div className="text-[#35B4A5] font-semibold flex items-center gap-1.5">
                <BookOpen size={12.5} className="shrink-0" />
                <span>CS-301 Active</span>
              </div>
              <p className="text-[#82939A] leading-relaxed">
                Operating Systems workspace &amp; notes unlocked. Other modules Coming Soon.
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-[#04090C]/80 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-72 max-w-[82vw] bg-[#0A1419] border-r border-[#243840] p-5 flex flex-col justify-between z-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#243840]">
                  <VidyaLogo size={24} showWordmark={true} />
                  <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 rounded-md text-[#B3C0C5] hover:text-[#E8EFF1] hover:bg-[#15262D]"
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
                        ? 'bg-[#15262D] text-[#E8EFF1] border border-[#243840] border-l-2 border-l-[#269B8D]'
                        : 'text-[#B3C0C5] hover:bg-[#111F25]'
                    }`}
                  >
                    <LayoutDashboard size={16} className={location.pathname === '/dashboard' ? 'text-[#35B4A5]' : 'text-[#82939A]'} />
                    <span>Dashboard Overview</span>
                  </Link>

                  <div className="pt-3 pb-1 px-2 text-[10px] font-mono text-[#627178] uppercase tracking-wider">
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
                          className="flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] font-medium text-[#E8EFF1] bg-[#15262D] border border-[#243840] border-l-2 border-l-[#269B8D]"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon size={16} className="text-[#35B4A5]" />
                            <span>{mod.name}</span>
                          </div>
                          <span className="text-[9.5px] font-mono font-semibold text-[#63C8B9]">ACTIVE</span>
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={mod.id}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-[12.5px] text-[#82939A]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={15} style={{ color: mod.colorAccent, opacity: 0.65 }} />
                          <span>{mod.name}</span>
                        </div>
                        <span className="flex items-center gap-1 text-[9.5px] font-mono text-[#627178]">
                          <Lock size={10} />
                          <span>SOON</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#243840]">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-xs text-[#B3C0C5] hover:text-[#E8EFF1]"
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
