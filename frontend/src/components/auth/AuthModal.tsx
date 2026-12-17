import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import VidyaLogo from '../ui/VidyaLogo';
import { GithubIcon } from '../ui/Icons';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'signup' | 'login';
  variant?: 'default' | 'landing';
}

export default function AuthModal({
  isOpen,
  onClose,
  defaultMode = 'signup',
  variant = 'default',
}: AuthModalProps) {
  const isLanding = variant === 'landing';
  const [modeOverride, setModeOverride] = useState<'signup' | 'login' | null>(null);
  const mode = modeOverride ?? defaultMode;
  const [role, setRole] = useState<'student' | 'educator'>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleClose = React.useCallback(() => {
    setModeOverride(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: isLanding
          ? ['#3B82F6', '#60A5FA', '#F472B6', '#F8FAFC']
          : ['#20C9B7', '#36E0CC', '#38BDF8', '#F5F7F7'],
      });
      setTimeout(() => {
        setIsSubmitted(false);
        handleClose();
      }, 2200);
    }, 850);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className={`relative w-full max-w-md rounded-2xl p-6 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.88)] ${
          isLanding
            ? 'bg-[#0F172A] border border-[#1E293B] text-[#F8FAFC]'
            : 'bg-[#0D1415] border border-[rgba(150,190,185,0.16)] text-[#F5F7F7]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className={`absolute top-4 right-4 p-1.5 rounded-lg transition-colors cursor-pointer ${
            isLanding
              ? 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] focus-visible:ring-2 focus-visible:ring-[#60A5FA]'
              : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] focus-visible:ring-2 focus-visible:ring-[#20C9B7]'
          }`}
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <VidyaLogo size={32} showWordmark={true} variant={isLanding ? 'blue' : 'teal'} />
          <h2 id="auth-modal-title" className="text-xl font-bold tracking-tight text-[#F5F7F7] mt-4 font-display">
            {isSubmitted
              ? 'Welcome to The Knowledge Galaxy!'
              : mode === 'signup'
                ? 'Begin Your Learning Odyssey'
                : 'Welcome Back to VIDYA'}
          </h2>
          <p className="text-xs text-[#A3B1B0] mt-1.5">
            {isSubmitted
              ? 'Your personalized learning journey is calibrated.'
              : mode === 'signup'
                ? 'Master computer science, practice with purpose, and prepare for career milestones.'
                : 'Access your roadmaps, compiler lab, and interview telemetry.'}
          </p>
        </div>

        {isSubmitted ? (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#34D399]/15 border border-[#34D399]/40 flex items-center justify-center text-[#34D399]">
              <CheckCircle2 size={32} />
            </div>
            <p className="text-sm font-semibold text-[#F5F7F7]">Account successfully activated!</p>
            <p className="text-xs text-[#A3B1B0] max-w-xs">
              Redirecting you to your personalized learning dashboard…
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div
              className={`grid grid-cols-2 p-1 rounded-xl border ${
                isLanding
                  ? 'bg-[#070B14] border-[#1E293B]'
                  : 'bg-[#080D0E] border-[rgba(150,190,185,0.14)]'
              }`}
            >
              <button
                type="button"
                onClick={() => setModeOverride('signup')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  mode === 'signup'
                    ? isLanding
                      ? 'bg-[#111C32] text-[#60A5FA] shadow-sm border border-[#3B82F6]/35'
                      : 'bg-[#142021] text-[#36E0CC] shadow-sm border border-[rgba(32,201,183,0.28)]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => setModeOverride('login')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  mode === 'login'
                    ? isLanding
                      ? 'bg-[#111C32] text-[#60A5FA] shadow-sm border border-[#3B82F6]/35'
                      : 'bg-[#142021] text-[#36E0CC] shadow-sm border border-[rgba(32,201,183,0.28)]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Login
              </button>
            </div>

            {mode === 'signup' && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                  Select Track
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      role === 'student'
                        ? isLanding
                          ? 'border-[#3B82F6] bg-[#111C32]'
                          : 'border-[#20C9B7] bg-[#142021]'
                        : isLanding
                          ? 'border-[#1E293B] bg-[#070B14] text-[#94A3B8] hover:border-[#334155]'
                          : 'border-[rgba(150,190,185,0.13)] bg-[#080D0E] text-[#A3B1B0] hover:border-[rgba(150,190,185,0.28)]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#F8FAFC]">Student / Learner</div>
                    <div className="text-[10px] text-[#94A3B8]">Master skills &amp; interview</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('educator')}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      role === 'educator'
                        ? isLanding
                          ? 'border-[#3B82F6] bg-[#111C32]'
                          : 'border-[#20C9B7] bg-[#142021]'
                        : isLanding
                          ? 'border-[#1E293B] bg-[#070B14] text-[#94A3B8] hover:border-[#334155]'
                          : 'border-[rgba(150,190,185,0.13)] bg-[#080D0E] text-[#A3B1B0] hover:border-[rgba(150,190,185,0.28)]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#F8FAFC]">Educator / Mentor</div>
                    <div className="text-[10px] text-[#94A3B8]">Manage &amp; grade cohorts</div>
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <div className="space-y-1">
                <label htmlFor="auth-name" className="text-xs font-medium text-[#A3B1B0]">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.15)] text-sm text-[#F5F7F7] placeholder-[#515F5E] focus:border-[#20C9B7] focus:outline-none transition-colors"
                />
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="auth-email" className="text-xs font-medium text-[#A3B1B0]">
                Email Address
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                spellCheck={false}
                placeholder="developer@vidya.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.15)] text-sm text-[#F5F7F7] placeholder-[#515F5E] focus:border-[#20C9B7] focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="auth-password" className="text-xs font-medium text-[#A3B1B0]">
                Password
              </label>
              <input
                id="auth-password"
                name="password"
                type="password"
                required
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.15)] text-sm text-[#F5F7F7] placeholder-[#515F5E] focus:border-[#20C9B7] focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={
                isLanding
                  ? 'w-full mt-2 py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] hover:brightness-105 text-[#F8FAFC] shadow-[0_0_24px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer'
                  : 'w-full mt-2 py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] hover:brightness-105 text-[#080D0E] shadow-[0_0_22px_rgba(32,201,183,0.26)] flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer'
              }
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span
                    className={`w-4 h-4 border-2 rounded-full animate-spin ${
                      isLanding
                        ? 'border-white/30 border-t-white'
                        : 'border-black/30 border-t-black'
                    }`}
                  />
                  <span>Processing…</span>
                </span>
              ) : (
                <>
                  <span>{mode === 'signup' ? 'Create Free Account' : 'Sign In'}</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>

            <div className="relative py-2 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div
                  className={`w-full border-t ${
                    isLanding ? 'border-[#1E293B]' : 'border-[rgba(150,190,185,0.13)]'
                  }`}
                />
              </div>
              <span
                className={`relative px-2 text-[11px] uppercase tracking-wider ${
                  isLanding ? 'bg-[#0F172A] text-[#64748B]' : 'bg-[#0D1415] text-[#748483]'
                }`}
              >
                Or continue with
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsSubmitting(true);
                setTimeout(() => {
                  setIsSubmitting(false);
                  setIsSubmitted(true);
                  confetti({
                    particleCount: 70,
                    spread: 60,
                    origin: { y: 0.6 },
                    colors: isLanding
                      ? ['#3B82F6', '#60A5FA', '#F472B6', '#F8FAFC']
                      : ['#20C9B7', '#36E0CC', '#38BDF8', '#F5F7F7'],
                  });
                }, 700);
              }}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isLanding
                  ? 'bg-[#070B14] border-[#1E293B] hover:bg-[#111C32] hover:border-[#3B82F6]/45 text-[#F8FAFC]'
                  : 'bg-[#080D0E] border-[rgba(150,190,185,0.15)] hover:bg-[#142021] hover:border-[rgba(32,201,183,0.3)] text-[#F5F7F7]'
              }`}
            >
              <GithubIcon size={15} />
              <span>Continue with GitHub</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
