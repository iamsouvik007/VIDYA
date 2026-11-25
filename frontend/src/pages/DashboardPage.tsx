import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Lock,
  ArrowRight,
  Flame,
  Clock,
  CheckCircle2,
  Bookmark,
  Award,
  Zap,
  Target,
  Compass,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import StudentLayout, { DASHBOARD_MODULES } from '../components/dashboard/StudentLayout';
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap';
import LiquidGlassCard from '../components/ui/LiquidGlassCard';

export default function DashboardPage() {
  return (
    <StudentLayout activeModule="dashboard">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* 1. Personalized Welcome Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#142021] to-[#0D1415] border border-[rgba(150,190,185,0.15)] p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#20C9B7]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-[#38BDF8]/6 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#192728] border border-[rgba(32,201,183,0.3)] text-xs font-mono text-[#20C9B7]">
                <span className="w-2 h-2 rounded-full bg-[#20C9B7]" />
                <span>VIDYA KNOWLEDGE GALAXY · STUDENT DESK</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F7F7] tracking-tight">
                Welcome to your Learning Hub.
              </h1>

              <p className="text-sm sm:text-base text-[#A3B1B0] leading-relaxed">
                Your dedicated workspace for deep computer science fundamentals, engineering roadmaps, and career preparation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to="/learn"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-sm tracking-wide shadow-lg shadow-[#20C9B7]/20 hover:shadow-[#20C9B7]/35 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <BookOpen size={18} />
                <span>Open Subject Library</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* 2. The 8 Ecosystem Modules Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#F5F7F7] tracking-tight">
                Ecosystem Modules
              </h2>
              <p className="text-xs text-[#A3B1B0]">
                Structured learning paths and career tools. Core curriculum module is active.
              </p>
            </div>
            <span className="text-xs font-mono text-[#36E0CC] px-2.5 py-1 rounded-full bg-[#142021] border border-[rgba(32,201,183,0.3)]">
              1 Active · 7 Coming Soon
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {DASHBOARD_MODULES.map((mod, index) => {
              const Icon = mod.icon;
              const isUnlocked = mod.status === 'unlocked';
              const moduleNumber = `0${index + 1}`;

              const moduleDescriptions: Record<string, string> = {
                learn: 'Core CS curriculum, interactive reading workspace, architectural diagrams, and topic quizzes.',
                practice: 'Algorithmic coding playground, multi-language sandbox, and unit-tested problem suites.',
                interview: 'AI-driven technical mock interviews, voice assessor, and system design simulations.',
                'ai-tutor': 'Context-aware interactive tutor for deep concept debugging and instant query resolution.',
                'resume-builder': 'ATS-optimized resume generator with role-tailored bullet points and metrics.',
                'roadmap-builder': 'Personalized engineering career roadmaps with verified learning milestones.',
                tests: 'Timed comprehensive test series, company diagnostic tests, and real-time score analytics.',
                projects: 'Production-grade software blueprints with architecture specifications and code guides.',
              };

              if (isUnlocked) {
                return (
                  <Link
                    key={mod.id}
                    to={mod.path}
                    className="group relative block focus:outline-hidden"
                  >
                    <LiquidGlassCard
                      colorVariant="teal"
                      className="p-5 h-full flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-[#192728] border border-[rgba(32,201,183,0.35)] flex items-center justify-center text-[#20C9B7] group-hover:scale-105 transition-transform">
                            <Icon size={20} />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] text-[#36E0CC] tracking-wider uppercase font-bold px-2 py-0.5 rounded-full bg-[#20C9B7]/15 border border-[rgba(32,201,183,0.3)]">
                              Active
                            </span>
                            <span className="font-mono text-xs text-[#748483]">{moduleNumber}</span>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-display font-bold text-base text-[#F5F7F7] group-hover:text-[#36E0CC] transition-colors">
                            {mod.name}
                          </h3>
                          <p className="text-xs text-[#A3B1B0] mt-1.5 leading-relaxed">
                            {moduleDescriptions[mod.id]}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-[rgba(150,190,185,0.13)] flex items-center justify-between text-xs font-medium text-[#20C9B7] group-hover:text-[#F5F7F7] transition-colors">
                        <span>Enter Workspace</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </LiquidGlassCard>
                  </Link>
                );
              }

              return (
                <div
                  key={mod.id}
                  className="rounded-2xl bg-[#0D1415]/90 border border-[rgba(150,190,185,0.12)] p-5 flex flex-col justify-between opacity-80 cursor-not-allowed select-none relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-10 h-10 rounded-xl bg-[#101819] border border-[rgba(150,190,185,0.14)] flex items-center justify-center"
                        style={{ color: mod.colorAccent, opacity: 0.7 }}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="flex items-center gap-1 font-mono text-[10px] text-[#748483] px-2 py-0.5 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.13)]">
                          <Lock size={10} />
                          <span>SOON</span>
                        </span>
                        <span className="font-mono text-xs text-[#515F5E]">{moduleNumber}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-base text-[#A3B1B0]">{mod.name}</h3>
                      <p className="text-xs text-[#748483] mt-1.5 leading-relaxed">
                        {moduleDescriptions[mod.id]}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[rgba(150,190,185,0.1)] flex items-center justify-between text-xs font-mono text-[#515F5E]">
                    <span>Module locked</span>
                    <Lock size={12} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Overview Row */}
        <section className="space-y-4">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#F5F7F7] tracking-tight">
            Learning Progress & Focus
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#142021] border border-[rgba(32,201,183,0.3)] flex items-center justify-center font-mono font-bold text-[#20C9B7] text-sm">
                    L1
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#F5F7F7]">Developer Journey</h3>
                    <div className="text-[11px] font-mono text-[#20C9B7]">BEGINNER CODER</div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#A3B1B0]">Level 1</span>
                    <span className="text-[#F5F7F7] font-bold">0 / 100 XP (0%)</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#142021] rounded-full overflow-hidden border border-[rgba(150,190,185,0.12)]">
                    <div className="h-full bg-gradient-to-r from-[#0D9488] to-[#20C9B7] w-0 transition-all" />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[rgba(150,190,185,0.12)] flex items-center justify-between text-xs font-mono text-[#748483]">
                <span>Next Rank:</span>
                <span className="text-[#A3B1B0]">Apprentice</span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#20C9B7] font-bold">
                    CONTINUE LEARNING
                  </span>
                  <span className="text-[10px] font-mono text-[#748483]">CS-301</span>
                </div>

                <h3 className="font-display font-bold text-sm text-[#F5F7F7]">
                  Lesson 01: Process vs Thread Anatomy
                </h3>
                <p className="text-xs text-[#A3B1B0] leading-relaxed">
                  Resume where you left off. You read 0% of this lesson.
                </p>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[11px] font-mono text-[#748483]">
                    <span>Lesson Progress</span>
                    <span>0%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#142021] rounded-full overflow-hidden border border-[rgba(150,190,185,0.12)]">
                    <div className="h-full bg-gradient-to-r from-[#0D9488] to-[#20C9B7] w-0 transition-all" />
                  </div>
                </div>
              </div>

              <Link
                to="/learn/operating-systems"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs tracking-wider uppercase shadow-md shadow-[#20C9B7]/20 hover:shadow-[#20C9B7]/35 transition-all flex items-center justify-center gap-1.5"
              >
                <span>Resume Lesson</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] font-bold">
                    DAILY CHALLENGE
                  </span>
                  <span className="text-[10px] font-mono text-[#38BDF8] px-1.5 py-0.5 rounded-sm bg-[#38BDF8]/10 border border-[#38BDF8]/25">
                    MEDIUM
                  </span>
                </div>

                <h3 className="font-display font-bold text-sm text-[#F5F7F7]">
                  Complete a Timed Mock Test
                </h3>
                <p className="text-xs text-[#A3B1B0] leading-relaxed">
                  Submit a full 10-question Operating Systems mock test within the 5-minute limit to claim today&apos;s streak reward!
                </p>
              </div>

              <Link
                to="/learn/operating-systems"
                className="w-full py-2.5 rounded-xl bg-[#101819] hover:bg-[#142021] text-[#38BDF8] border border-[rgba(56,189,248,0.35)] font-display font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5"
              >
                <span>Claim Challenge</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Study Activity Heatmap */}
        <section className="space-y-4">
          <ActivityHeatmap daysCount={84} />
        </section>

        {/* 5. How Streaks Work & 6 Baseline Metric Tiles */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Flame size={18} className="text-[#20C9B7]" />
              <h3 className="font-display font-bold text-sm text-[#F5F7F7]">How Streaks Work</h3>
            </div>

            <ul className="space-y-3 text-xs text-[#A3B1B0] leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-[#34D399] shrink-0 mt-0.5" />
                <span>Complete the Daily Challenge, a Quiz, OR a Mock Test to earn +1 Streak.</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={14} className="text-[#FB7185] shrink-0 mt-0.5" />
                <span>Simply reading lesson notes or opening the page does NOT increment your streak.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle size={14} className="text-[#F4A261] shrink-0 mt-0.5" />
                <span>You must submit before midnight local time, or your active streak resets to 0.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <div className="rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-1">
              <div className="flex items-center justify-between text-[#A3B1B0]">
                <span className="text-[11px] font-mono uppercase">Current Streak</span>
                <Flame size={15} className="text-[#20C9B7]" />
              </div>
              <div className="font-display text-xl font-bold text-[#F5F7F7]">0 days</div>
            </div>

            <div className="rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-1">
              <div className="flex items-center justify-between text-[#A3B1B0]">
                <span className="text-[11px] font-mono uppercase">Longest Streak</span>
                <Flame size={15} className="text-[#748483]" />
              </div>
              <div className="font-display text-xl font-bold text-[#F5F7F7]">0 days</div>
            </div>

            <div className="rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-1">
              <div className="flex items-center justify-between text-[#A3B1B0]">
                <span className="text-[11px] font-mono uppercase">Experience Points</span>
                <Zap size={15} className="text-[#A78BFA]" />
              </div>
              <div className="font-display text-xl font-bold text-[#F5F7F7]">0 XP</div>
            </div>

            <div className="rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-1">
              <div className="flex items-center justify-between text-[#A3B1B0]">
                <span className="text-[11px] font-mono uppercase">Study Duration</span>
                <Clock size={15} className="text-[#38BDF8]" />
              </div>
              <div className="font-display text-xl font-bold text-[#F5F7F7]">0 min</div>
            </div>

            <div className="rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-1">
              <div className="flex items-center justify-between text-[#A3B1B0]">
                <span className="text-[11px] font-mono uppercase">Quiz Accuracy</span>
                <Target size={15} className="text-[#FB7185]" />
              </div>
              <div className="font-display text-xl font-bold text-[#F5F7F7]">0%</div>
            </div>

            <div className="rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-1">
              <div className="flex items-center justify-between text-[#A3B1B0]">
                <span className="text-[11px] font-mono uppercase">Lessons Completed</span>
                <CheckCircle2 size={15} className="text-[#34D399]" />
              </div>
              <div className="font-display text-xl font-bold text-[#F5F7F7]">0 / 8</div>
            </div>
          </div>
        </section>

        {/* 6. Personalized Learning Roadmap Card */}
        <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass size={16} className="text-[#38BDF8]" />
              <h3 className="font-display font-bold text-sm text-[#F5F7F7] uppercase tracking-wider">
                Personalized Learning Roadmap
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-[#142021] text-[#748483] border border-[rgba(150,190,185,0.14)] flex items-center gap-1">
              <Lock size={10} />
              <span>COMING SOON</span>
            </span>
          </div>

          <p className="text-xs text-[#A3B1B0] max-w-3xl leading-relaxed">
            Based on your quiz performance and learning speed, our AI will generate a custom learning path. It will prioritize topics where you need reinforcement and fast-track concepts you master quickly.
          </p>

          <div className="flex items-center gap-3 pt-1 text-[11px] font-mono text-[#748483]">
            <span className="text-[#A78BFA]">Custom lessons</span>
            <span>·</span>
            <span className="text-[#20C9B7]">Real-time adjustments</span>
          </div>
        </section>

        {/* 7. Bookmarks & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
              <div className="flex items-center gap-2">
                <Bookmark size={16} className="text-[#20C9B7]" />
                <h3 className="font-display font-bold text-sm text-[#F5F7F7]">Bookmarked Lessons</h3>
              </div>
              <span className="text-[11px] font-mono text-[#748483]">0 Saved</span>
            </div>

            <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.15)] flex items-center justify-center text-[#748483]">
                <Bookmark size={18} />
              </div>
              <p className="text-xs text-[#F5F7F7] font-medium">No Bookmarked Lessons</p>
              <p className="text-[11px] text-[#748483] max-w-xs leading-relaxed">
                Click the bookmark icon next to lessons in the sidebar to save them here for later.
              </p>
            </div>
          </section>

          <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
              <div className="flex items-center gap-2">
                <Award size={16} className="text-[#34D399]" />
                <h3 className="font-display font-bold text-sm text-[#F5F7F7]">Badges & Achievements</h3>
              </div>
              <span className="text-[11px] font-mono text-[#748483]">0 / 4 Unlocked</span>
            </div>

            <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.15)] flex items-center justify-center text-[#748483]">
                <Award size={18} />
              </div>
              <p className="text-xs text-[#F5F7F7] font-medium">No Achievements Unlocked Yet</p>
              <p className="text-[11px] text-[#748483] max-w-xs leading-relaxed">
                Complete lessons, quizzes, and maintain streaks to unlock special developer badges.
              </p>
            </div>
          </section>
        </div>
      </div>
    </StudentLayout>
  );
}
