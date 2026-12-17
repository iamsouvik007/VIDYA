import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';

interface NavbarProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
  variant?: 'default' | 'landing';
}

export default function Navbar({ onOpenAuth, variant = 'default' }: NavbarProps) {
  const isLanding = variant === 'landing';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'home' | 'features' | 'how-it-works' | ''>('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (location.pathname === '/') {
        const featuresEl = document.getElementById('features');
        const howItWorksEl = document.getElementById('how-it-works');
        const scrollPos = window.scrollY + 180;

        if (howItWorksEl && scrollPos >= howItWorksEl.offsetTop) {
          setActiveSection('how-it-works');
        } else if (featuresEl && scrollPos >= featuresEl.offsetTop) {
          setActiveSection('features');
        } else {
          setActiveSection('home');
        }
      } else {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      window.history.pushState(null, '', '/');
    }
  };

  const handleSectionClick = (targetId: 'features' | 'how-it-works', e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${targetId}`);
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(targetId);
        window.history.pushState(null, '', `/#${targetId}`);
      }
    }
  };

  const navLinkClass = (isActive: boolean) => {
    if (isLanding) {
      return `px-3 lg:px-3.5 py-1.5 rounded-full text-[13px] font-medium border transition-all duration-200 ${
        isActive
          ? 'text-[#93C5FD] bg-[#3B82F6]/[0.16] border-[#60A5FA]/40 shadow-[0_2px_10px_rgba(59,130,246,0.18)]'
          : 'text-[#CBD5E1] border-transparent hover:text-[#F8FAFC] hover:bg-white/[0.06]'
      }`;
    }
    return `px-3 lg:px-3.5 py-1.5 rounded-full text-[13px] font-medium border transition-all duration-200 ${
      isActive
        ? 'text-[#5EEAD4] bg-[#20C9B7]/[0.14] border-[#20C9B7]/35 shadow-[0_2px_10px_rgba(32,201,183,0.14)]'
        : 'text-[#D4DFDE] border-transparent hover:text-white hover:bg-white/[0.06]'
    }`;
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      {/* Dynamic Crystal-Clear Transparent Glass Floating Pill Navbar */}
      <div
        className={`relative mx-auto pointer-events-auto rounded-full overflow-hidden border transition-[max-width,padding,border-color,box-shadow,background] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? isLanding
              ? 'max-w-[94%] sm:max-w-[960px] px-4 sm:px-5 py-2 border-[rgba(148,163,184,0.22)] shadow-[inset_0_1px_0_rgba(255,255,255,0.20),inset_0_-1px_0_rgba(96,165,250,0.18),0_16px_42px_rgba(2,6,23,0.52)]'
              : 'max-w-[94%] sm:max-w-[960px] px-4 sm:px-5 py-2 border-[rgba(150,190,185,0.22)] shadow-[inset_0_1px_0_rgba(255,255,255,0.20),inset_0_-1px_0_rgba(54,224,204,0.14),0_16px_42px_rgba(0,0,0,0.42)]'
            : isLanding
              ? 'max-w-[1260px] px-4 sm:px-6 py-2.5 border-[rgba(148,163,184,0.16)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(59,130,246,0.10),0_8px_28px_rgba(2,6,23,0.34)]'
              : 'max-w-[1260px] px-4 sm:px-6 py-2.5 border-[rgba(150,190,185,0.14)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(32,201,183,0.08),0_8px_28px_rgba(0,0,0,0.24)]'
        }`}
        style={{
          background: scrolled
            ? isLanding
              ? 'rgba(7, 11, 20, 0.28)'
              : 'rgba(8, 13, 14, 0.22)'
            : isLanding
              ? 'rgba(7, 11, 20, 0.03)'
              : 'rgba(8, 13, 14, 0.02)',
          backdropFilter: scrolled
            ? 'blur(5px) saturate(125%)'
            : 'none',
          WebkitBackdropFilter: scrolled
            ? 'blur(5px) saturate(125%)'
            : 'none',
        }}
      >
        {/* Crisp Razor-Thin Specular Optical Rim */}
        <div
          className={`absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent ${
            isLanding ? 'via-[#93C5FD]/35' : 'via-[#80E8DA]/35'
          } to-transparent pointer-events-none`}
          aria-hidden="true"
        />

        {/* Subtle Bottom Optical Edge Reflection */}
        <div
          className={`absolute inset-x-14 bottom-0 h-px bg-gradient-to-r from-transparent ${
            isLanding ? 'via-[#3B82F6]/25' : 'via-[#20C9B7]/22'
          } to-transparent pointer-events-none`}
          aria-hidden="true"
        />

        {/* Desktop 3-Column Alignment */}
        <div className="relative z-10 hidden md:grid md:grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-3">
          {/* Left: Brand */}
          <div className="justify-self-start flex items-center">
            <Link
              to="/"
              onClick={handleHomeClick}
              className={`flex items-center group ${
                isLanding ? 'focus-visible:ring-2 focus-visible:ring-[#60A5FA]' : 'focus-visible:ring-2 focus-visible:ring-[#20C9B7]'
              } rounded-full p-1 -m-1`}
              aria-label="VIDYA Home"
            >
              <VidyaLogo
                size={25}
                showWordmark={true}
                wordmarkHeight={16}
                variant={isLanding ? 'blue' : 'teal'}
              />
            </Link>
          </div>

          {/* Center: Crystal-Clear Pill Navigation */}
          <nav
            className={`justify-self-center flex items-center gap-0.5 lg:gap-1 px-1.5 py-0.5 rounded-full bg-transparent border ${
              isLanding ? 'border-[rgba(148,163,184,0.16)]' : 'border-[rgba(150,190,185,0.14)]'
            }`}
            aria-label="Main Navigation"
          >
            <a
              href="#home"
              onClick={handleHomeClick}
              className={navLinkClass(location.pathname === '/' && activeSection === 'home')}
            >
              Home
            </a>

            <Link
              to="/dashboard"
              className={navLinkClass(location.pathname === '/dashboard')}
            >
              Dashboard
            </Link>

            <a
              href="#features"
              onClick={(e) => handleSectionClick('features', e)}
              className={navLinkClass(location.pathname === '/' && activeSection === 'features')}
            >
              Features
            </a>

            <a
              href="#how-it-works"
              onClick={(e) => handleSectionClick('how-it-works', e)}
              className={navLinkClass(location.pathname === '/' && activeSection === 'how-it-works')}
            >
              How It Works
            </a>
          </nav>

          {/* Right: Account Actions */}
          <div className="justify-self-end flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpenAuth?.('login')}
              className="px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#CBD5E1] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth?.('signup')}
              className={
                isLanding
                  ? 'px-4 py-1.5 rounded-full text-[13px] font-semibold bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_2px_16px_rgba(59,130,246,0.36)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_24px_rgba(59,130,246,0.52)] hover:brightness-105 transition-all active:scale-[0.98] inline-flex items-center gap-1.5 group cursor-pointer'
                  : 'px-4 py-1.5 rounded-full text-[13px] font-semibold bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_2px_16px_rgba(32,201,183,0.3)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_4px_24px_rgba(32,201,183,0.46)] hover:brightness-105 transition-all active:scale-[0.98] inline-flex items-center gap-1.5 group cursor-pointer'
              }
            >
              <span>Get Started</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="relative z-10 flex md:hidden items-center justify-between">
          <Link to="/" onClick={handleHomeClick} className="flex items-center">
            <VidyaLogo
              size={24}
              showWordmark={true}
              wordmarkHeight={15}
              variant={isLanding ? 'blue' : 'teal'}
            />
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenAuth?.('signup')}
              className={
                isLanding
                  ? 'px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] cursor-pointer'
                  : 'px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#0D9488] to-[#20C9B7] text-[#080D0E] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] cursor-pointer'
              }
            >
              Get Started
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-full text-[#C5D3D2] hover:text-white hover:bg-white/[0.08] border border-white/[0.16] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Crystal-Clear Dropdown Sheet */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className={`md:hidden mt-2.5 mx-auto pointer-events-auto rounded-3xl border p-4 space-y-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_50px_rgba(0,0,0,0.65)] animate-fadeIn transition-[max-width] duration-300 ${
            scrolled ? 'max-w-[94%]' : 'max-w-full'
          } ${isLanding ? 'border-[rgba(148,163,184,0.22)]' : 'border-[rgba(150,190,185,0.2)]'}`}
          style={{
            background: isLanding ? 'rgba(7, 11, 20, 0.86)' : 'rgba(8, 13, 14, 0.78)',
            backdropFilter: 'blur(8px) saturate(125%)',
            WebkitBackdropFilter: 'blur(8px) saturate(125%)',
          }}
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            <a
              href="#home"
              onClick={handleHomeClick}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                location.pathname === '/' && activeSection === 'home'
                  ? isLanding
                    ? 'text-[#93C5FD] bg-[#3B82F6]/16'
                    : 'text-[#36E0CC] bg-[#20C9B7]/14'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05]'
              }`}
            >
              Home
            </a>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                location.pathname === '/dashboard'
                  ? isLanding
                    ? 'text-[#93C5FD] bg-[#3B82F6]/16'
                    : 'text-[#36E0CC] bg-[#20C9B7]/14'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05]'
              }`}
            >
              Dashboard
            </Link>
            <a
              href="#features"
              onClick={(e) => handleSectionClick('features', e)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                location.pathname === '/' && activeSection === 'features'
                  ? isLanding
                    ? 'text-[#93C5FD] bg-[#3B82F6]/16'
                    : 'text-[#36E0CC] bg-[#20C9B7]/14'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05]'
              }`}
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleSectionClick('how-it-works', e)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                location.pathname === '/' && activeSection === 'how-it-works'
                  ? isLanding
                    ? 'text-[#93C5FD] bg-[#3B82F6]/16'
                    : 'text-[#36E0CC] bg-[#20C9B7]/14'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.05]'
              }`}
            >
              How It Works
            </a>
          </nav>

          <div className="pt-3 border-t border-[rgba(148,163,184,0.16)] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth?.('login');
              }}
              className="py-2.5 px-4 rounded-full text-center text-sm font-medium text-[#F8FAFC] bg-white/[0.05] border border-[rgba(148,163,184,0.2)] cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth?.('signup');
              }}
              className={
                isLanding
                  ? 'py-2.5 px-4 rounded-full text-center text-sm font-semibold bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-[#F8FAFC] flex items-center justify-center gap-1.5 cursor-pointer'
                  : 'py-2.5 px-4 rounded-full text-center text-sm font-semibold bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] flex items-center justify-center gap-1.5 cursor-pointer'
              }
            >
              <span>Get Started</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
