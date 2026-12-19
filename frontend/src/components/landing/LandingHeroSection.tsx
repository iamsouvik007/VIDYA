import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight, Sparkles, Repeat, Cpu, Mic, Search } from 'lucide-react';
import { ALL_OS_LESSONS } from '../../content/operating-systems/course';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useTypewriter } from '../../hooks/useTypewriter';
import LandingHeroBackground from './LandingHeroBackground';
import LandingHorizonArc from './LandingHorizonArc';
import LandingFloatingPillars from './LandingFloatingPillars';
import LandingInteractiveBook from './LandingInteractiveBook';
import ElectricWordmarkEffect from './ElectricWordmarkEffect';
import HeroNeuralNetwork from './HeroNeuralNetwork';

interface LandingHeroSectionProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
}

const SUGGESTED_QUERIES = [
  'Explore Operating Systems',
  'Learn CPU Scheduling',
  'Discover Process Management',
  'Practice SQL Concepts',
  'Explore Computer Science Lessons',
] as const;

export default function LandingHeroSection({ onOpenAuth }: LandingHeroSectionProps) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const animationPaused = searchFocused || query.length > 0 || reducedMotion;
  const { displayText, currentPhrase, phase } = useTypewriter(
    SUGGESTED_QUERIES,
    58,
    2400,
    28,
    420,
    animationPaused
  );

  const matchingLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_OS_LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.coreConcepts.some((c) => c.toLowerCase().includes(q)) ||
        l.syllabusTopics.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 4);
  }, [query]);

  const navigateForQuery = (term: string) => {
    const normalized = term.trim().toLowerCase();
    if (!normalized) {
      navigate('/learn');
      return;
    }

    if (normalized.includes('operating systems')) {
      navigate('/learn/operating-systems');
      return;
    }

    if (normalized.includes('sql') || normalized.includes('computer science')) {
      navigate('/learn');
      return;
    }

    const found = ALL_OS_LESSONS.find(
      (l) =>
        l.title.toLowerCase().includes(normalized) ||
        l.coreConcepts.some((c) => c.toLowerCase().includes(normalized)) ||
        l.syllabusTopics.some((t) => t.toLowerCase().includes(normalized)) ||
        normalized.includes('cpu scheduling') && l.id === 'os-u02-l07' ||
        normalized.includes('process management') && l.id === 'os-u02-l01'
    );

    if (found) {
      navigate(`/learn/operating-systems?lesson=${encodeURIComponent(found.id)}`);
    } else {
      navigate('/learn');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      if (matchingLessons.length > 0) {
        navigate(`/learn/operating-systems?lesson=${encodeURIComponent(matchingLessons[0].id)}`);
      } else {
        navigateForQuery(query);
      }
      return;
    }
    navigateForQuery(currentPhrase);
  };

  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showTypedSuggestionOverlay = !searchFocused && query.length === 0;

  return (
    <section
      id="home"
      className="relative min-h-[96vh] flex flex-col justify-center pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-x-clip isolate bg-[#070B14] scroll-mt-0"
    >
      {/* 1. Midnight Navy Atmospheric Background, Side Vignette & Left-Shifted Watermark */}
      <LandingHeroBackground />

      {/* 1b. Minimal Animated Neural Network Constellation (Left Hero Column Negative Space) */}
      <HeroNeuralNetwork />

      {/* 2. Floating Technical Status Badges */}
      <LandingFloatingPillars />

      {/* 3. Main Two-Column Hero Content */}
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Brand Identity, Larger Sora Wordmark, Search & Actions */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A]/90 backdrop-blur-md border border-[#1E293B] mb-5 shadow-[0_4px_16px_rgba(2,6,23,0.55)]">
              <Sparkles size={13} className="text-[#F472B6] shrink-0" />
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#94A3B8] font-semibold">
                AI-POWERED LEARNING &amp; CAREER COMPANION
              </span>
            </div>

            {/* Upgraded Signature Large VIDYA Wordmark with Letter-Hugging Electric Contours */}
            <div className="relative inline-block mb-4">
              <ElectricWordmarkEffect />
            </div>

            {/* The Knowledge Galaxy Tagline */}
            <h1 className="flex items-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm md:text-base font-display font-bold uppercase tracking-[0.18em] sm:tracking-[0.24em] select-none mt-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6,0_0_20px_rgba(59,130,246,0.55)] ring-2 ring-[#3B82F6]/30 shrink-0" />
              <span className="text-[#F8FAFC] whitespace-nowrap">THE KNOWLEDGE</span>
              <span className="text-[#22D3EE] whitespace-nowrap font-bold">GALAXY</span>
              <span className="h-[1.5px] w-12 sm:w-20 md:w-28 bg-gradient-to-r from-[#3B82F6]/80 via-[#22D3EE]/30 to-transparent shrink-0 ml-1" />
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed mb-6">
              Your personal AI-powered universe to learn computer science with precision, practice first-principles engineering, and prepare for technical interviews.
            </p>

            {/* Real Interactive Search Input with Deliberate Typewriter Guidance Overlay */}
            <div className="relative mb-8 w-full max-w-lg">
              <form
                onSubmit={handleSearchSubmit}
                className={`relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0F172A]/90 border transition-colors duration-200 ${searchFocused
                  ? 'border-[#3B82F6] shadow-[0_0_0_3px_rgba(59,130,246,0.18),0_12px_30px_rgba(2,6,23,0.65)]'
                  : 'border-[#1E293B] hover:border-[#334155] shadow-[0_6px_20px_rgba(2,6,23,0.4)]'
                  }`}
              >
                <Search
                  size={15}
                  className={searchFocused ? 'text-[#22D3EE] shrink-0' : 'text-[#64748B] shrink-0'}
                />

                <div className="relative flex-1 min-w-0 flex items-center h-6">
                  {showTypedSuggestionOverlay && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center text-xs sm:text-[13px] font-mono text-[#94A3B8] whitespace-nowrap overflow-hidden"
                    >
                      <span>{reducedMotion ? SUGGESTED_QUERIES[0] : displayText}</span>
                      {!reducedMotion && (
                        <span
                          className={`ml-0.5 inline-block w-[1.5px] h-3.5 bg-[#22D3EE] shrink-0 ${phase === 'holding' || phase === 'pausing' ? 'animate-pulse' : ''
                            }`}
                        />
                      )}
                    </span>
                  )}

                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                    aria-label="Search CS subjects or Operating Systems lessons"
                    placeholder={searchFocused ? 'Type an OS topic, scheduler, or SQL concept…' : ''}
                    className="w-full h-full bg-transparent text-xs sm:text-[13px] font-mono text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-[#111C32] hover:bg-[#1E293B] border border-[#334155] px-2.5 py-1 text-[11px] font-mono text-[#93C5FD] transition-colors cursor-pointer"
                >
                  <span>Explore</span>
                  <ArrowRight size={11} />
                </button>
              </form>

              {searchFocused && matchingLessons.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-xl bg-[#0F172A]/95 backdrop-blur-md border border-[#334155] p-1.5 shadow-[0_18px_40px_rgba(2,6,23,0.85)]">
                  {matchingLessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        navigate(
                          `/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}`
                        );
                      }}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left hover:bg-[#111C32] transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#F8FAFC] truncate">
                          {lesson.lessonNumber}. {lesson.title}
                        </div>
                        <div className="text-[10px] font-mono text-[#64748B] truncate">
                          Operating Systems (CS-301) · ~{lesson.estimatedMinutes} min
                        </div>
                      </div>
                      <ArrowRight size={12} className="text-[#22D3EE] shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenAuth?.('signup')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#60A5FA] text-[#F8FAFC] shadow-[0_0_28px_rgba(59,130,246,0.32)] hover:shadow-[0_0_36px_rgba(59,130,246,0.48)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#how-it-works"
                onClick={scrollToHowItWorks}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-medium bg-[#0F172A] hover:bg-[#111C32] text-[#F8FAFC] border border-[#1E293B] hover:border-[#3B82F6]/50 transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore How It Works</span>
                <ChevronRight size={16} className="text-[#94A3B8]" />
              </a>
            </div>

            {/* Learning Philosophy Highlights */}
            <div className="mt-9 pt-5 border-t border-[#1E293B] flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs text-[#94A3B8]">
              <div className="inline-flex items-center gap-1.5">
                <Repeat size={13} className="text-[#22D3EE] shrink-0" />
                <span>Discover</span>
                <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
                <span>Learn</span>
                <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
                <span>Practice</span>
                <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
                <span>Evaluate</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Cpu size={13} className="text-[#93C5FD] shrink-0" />
                <span>First-Principles Computer Science</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Mic size={13} className="text-[#F472B6] shrink-0" />
                <span>AI Interview Studio (Preview)</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Preserved Floating Interactive Book (5 cols) */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <LandingInteractiveBook />
          </div>
        </div>
      </div>

      {/* 4. Glowing Curved Horizon Arc */}
      <LandingHorizonArc />
    </section>
  );
}
