import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';

interface NavbarProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
}

export default function Navbar({ onOpenAuth }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'home' | 'features' | 'how-it-works' | ''>('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);

      if (location.pathname === '/') {
        const featuresEl = document.getElementById('features');
        const howItWorksEl = document.getElementById('how-it-works');

        const scrollPos = window.scrollY + 160;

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

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080D0E]/90 backdrop-blur-md border-b border-[rgba(150,190,185,0.14)] py-3 shadow-[0_8px_30px_rgba(0,0,0,0.72)]'
          : 'bg-[#080D0E]/45 backdrop-blur-sm border-b border-[rgba(150,190,185,0.08)] py-4'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: Brand Logo */}
          <div className="justify-self-start flex items-center">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="flex items-center gap-2 group focus-visible:ring-2 focus-visible:ring-[#20C9B7] rounded-lg p-1 -m-1"
              aria-label="VIDYA Home"
            >
              <VidyaLogo size={28} showWordmark={true} />
            </Link>
          </div>

          {/* Center: 4 Navigation Items */}
          <nav
            className="justify-self-center flex items-center gap-1 lg:gap-1.5 px-2.5 py-1 rounded-full bg-[#0D1415]/85 border border-[rgba(150,190,185,0.15)]"
            aria-label="Main Navigation"
          >
            <a
              href="#home"
              onClick={handleHomeClick}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                location.pathname === '/' && activeSection === 'home'
                  ? 'text-[#F5F7F7] bg-[#142021] border border-[rgba(32,201,183,0.28)] shadow-xs'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021]/60 border border-transparent'
              }`}
            >
              Home
            </a>

            <Link
              to="/dashboard"
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                location.pathname === '/dashboard'
                  ? 'text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.28)] shadow-xs'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021]/60 border border-transparent'
              }`}
            >
              Dashboard
            </Link>

            <a
              href="#features"
              onClick={(e) => handleSectionClick('features', e)}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                location.pathname === '/' && activeSection === 'features'
                  ? 'text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.28)] shadow-xs'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021]/60 border border-transparent'
              }`}
            >
              Features
            </a>

            <a
              href="#how-it-works"
              onClick={(e) => handleSectionClick('how-it-works', e)}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                location.pathname === '/' && activeSection === 'how-it-works'
                  ? 'text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.28)] shadow-xs'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021]/60 border border-transparent'
              }`}
            >
              How It Works
            </a>
          </nav>

          {/* Right: Login + Teal Primary CTA */}
          <div className="justify-self-end flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenAuth?.('login')}
              className="px-4 py-1.5 rounded-full text-[13px] font-medium text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] transition-colors border border-transparent hover:border-[rgba(150,190,185,0.16)] cursor-pointer"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth?.('signup')}
              className="px-4 py-2 rounded-full text-[13px] font-semibold bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] hover:brightness-105 text-[#080D0E] shadow-[0_0_22px_rgba(32,201,183,0.26)] hover:shadow-[0_0_28px_rgba(32,201,183,0.38)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1.5 group cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="flex md:hidden items-center justify-between">
          <Link to="/" onClick={handleHomeClick} className="flex items-center gap-2">
            <VidyaLogo size={26} showWordmark={true} />
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenAuth?.('signup')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#0D9488] to-[#20C9B7] text-[#080D0E] cursor-pointer"
            >
              Get Started
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] border border-[rgba(150,190,185,0.16)]"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[rgba(150,190,185,0.14)] bg-[#080D0E]/98 backdrop-blur-xl px-6 py-6 space-y-4 animate-fadeIn">
          <nav className="flex flex-col space-y-2.5">
            <a
              href="#home"
              onClick={handleHomeClick}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === '/' && activeSection === 'home'
                  ? 'text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.28)]'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
              }`}
            >
              Home
            </a>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === '/dashboard'
                  ? 'text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.28)]'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
              }`}
            >
              Dashboard
            </Link>
            <a
              href="#features"
              onClick={(e) => handleSectionClick('features', e)}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === '/' && activeSection === 'features'
                  ? 'text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.28)]'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
              }`}
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleSectionClick('how-it-works', e)}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === '/' && activeSection === 'how-it-works'
                  ? 'text-[#36E0CC] bg-[#142021] border border-[rgba(32,201,183,0.28)]'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
              }`}
            >
              How It Works
            </a>

            <div className="pt-3 border-t border-[rgba(150,190,185,0.13)] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth?.('login');
                }}
                className="w-full py-2.5 px-4 rounded-xl text-center text-sm font-medium text-[#F5F7F7] bg-[#0D1415] border border-[rgba(150,190,185,0.16)]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth?.('signup');
                }}
                className="w-full py-2.5 px-4 rounded-xl text-center text-sm font-semibold bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] shadow-[0_0_20px_rgba(32,201,183,0.25)] flex items-center justify-center gap-2"
              >
                <span>Get Started</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
