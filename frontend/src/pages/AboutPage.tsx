import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import VidyaLogo from '../components/ui/VidyaLogo';
import Footer from '../components/navigation/Footer';

export default function AboutPage() {
  const steps = [
    {
      step: '01',
      title: 'DISCOVER',
      description: 'First-principles diagnostic assessments that pinpoint cognitive strengths and knowledge gaps.',
    },
    {
      step: '02',
      title: 'LEARN',
      description: 'Structured computer science curricula, verified architectural literature, and dynamic mental models.',
    },
    {
      step: '03',
      title: 'PRACTICE',
      description: 'Hands-on compiler sandboxes with automated AST evaluation and instant test suite validation.',
    },
    {
      step: '04',
      title: 'ASSESS & ANALYZE',
      description: 'Adaptive diagnostic quizzes calibrated to Bloom’s taxonomy and real-time speech mock interviews.',
    },
    {
      step: '05',
      title: 'IMPROVE & GROW',
      description: 'Spaced repetition flashcards and targeted micro-refreshers that restore 100% conceptual mastery.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#080D0E] text-[#F5F7F7] selection:bg-[#20C9B7]/25 selection:text-[#36E0CC]">
      <header className="sticky top-0 z-30 bg-[#080D0E]/92 backdrop-blur-md border-b border-[rgba(150,190,185,0.13)] px-4 sm:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <VidyaLogo size={28} showWordmark={true} />
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D1415] border border-[rgba(150,190,185,0.16)] text-xs font-medium text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Back to Home</span>
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-28 space-y-20">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1415] border border-[rgba(32,201,183,0.28)] text-[11px] font-mono tracking-wider uppercase text-[#20C9B7]">
            <Sparkles size={12} />
            <span>ORIGIN & MISSION</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-[#F5F7F7] tracking-tight leading-[1.05]">
            The Knowledge Galaxy<span className="text-[#20C9B7]">.</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#A3B1B0] leading-relaxed max-w-2xl">
            VIDYA was founded on a simple conviction: mastering computer science and building an extraordinary technical career shouldn&apos;t be a lottery of unstructured video lectures and memorized syntax.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#FB7185] font-bold">
              The Broken Paradigm
            </span>
            <h3 className="text-xl font-bold font-display text-[#F5F7F7]">Passive Lecture Watching</h3>
            <p className="text-xs sm:text-sm text-[#A3B1B0] leading-relaxed">
              Traditional courses encourage the illusion of competence: learners watch 60 hours of video lectures, follow along passively, and freeze the moment an interviewer asks them to design a distributed cache from scratch.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1415] border border-[rgba(32,201,183,0.28)] space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#20C9B7] font-bold">
              The VIDYA Paradigm
            </span>
            <h3 className="text-xl font-bold font-display text-[#F5F7F7]">
              First-Principles Feedback Loop
            </h3>
            <p className="text-xs sm:text-sm text-[#A3B1B0] leading-relaxed">
              VIDYA transforms education into an intelligent continuous cycle. Every conceptual theory is immediately connected to compiler sandboxes, adaptive diagnostics, and live AI voice interviews.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#20C9B7] font-semibold">
              OUR CORE PHILOSOPHY
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7F7]">
              Discover → Learn → Practice → Assess → Analyze → Improve → Grow
            </h2>
          </div>

          <div className="space-y-3">
            {steps.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] flex items-start gap-4"
              >
                <div className="text-sm font-mono font-bold text-[#20C9B7] shrink-0 mt-0.5">
                  {st.step}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#F5F7F7] font-display">{st.title}</h3>
                  <p className="text-xs text-[#A3B1B0] mt-1 leading-relaxed">{st.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] space-y-6">
          <h2 className="text-2xl font-display font-bold text-[#F5F7F7]">Our Engineering Principles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#A3B1B0]">
            <div className="space-y-2">
              <span className="font-mono text-[#F5F7F7] font-bold block text-sm">
                01 // Academic Depth
              </span>
              <p className="leading-relaxed">
                Trained on authoritative textbooks, IEEE papers, and production post-mortems rather than superficial blog posts.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[#F5F7F7] font-bold block text-sm">
                02 // Instant Feedback
              </span>
              <p className="leading-relaxed">
                Code execution in milliseconds, interactive complexity profiling, and dynamic hint trees.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[#F5F7F7] font-bold block text-sm">
                03 // Zero Lock-In
              </span>
              <p className="leading-relaxed">
                Clean markdown exports for all your notes, flashcards, and solution implementations.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center pt-8 space-y-4">
          <h3 className="text-2xl font-bold text-[#F5F7F7] font-display">
            Ready to experience VIDYA?
          </h3>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/"
              className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] shadow-[0_0_24px_rgba(32,201,183,0.25)]"
            >
              Explore Landing Experience
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
