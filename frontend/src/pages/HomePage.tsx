import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import HeroSection from '../components/hero/HeroSection';
import FeatureBento from '../components/features/FeatureBento';
import HowItWorksJourney from '../components/how-it-works/HowItWorksJourney';
import GrowthVisualized from '../components/dashboard/GrowthVisualized';
import CTASection from '../components/navigation/CTASection';
import Footer from '../components/navigation/Footer';
import AuthModal from '../components/auth/AuthModal';

export default function HomePage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');

  const handleOpenAuth = (mode: 'signup' | 'login' = 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleCloseAuth = () => {
    setAuthModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#080D0E] text-[#F5F7F7] overflow-x-hidden selection:bg-[#20C9B7]/25 selection:text-[#36E0CC]">
      {/* ─── Navigation Bar with Mathematically Centered Links ─── */}
      <Navbar onOpenAuth={handleOpenAuth} />

      {/* ─── The 5 Consolidated Major Sections ─── */}
      <main className="relative z-10 flex flex-col">
        {/* SECTION 01 — HERO (Rich, Cinematic, Background Watermark, Horizon Arc & Original Book) */}
        <HeroSection onOpenAuth={handleOpenAuth} />

        {/* SECTION 02 — EVERYTHING YOU NEED TO GROW (Visual-First Asymmetric Bento Grid) */}
        <FeatureBento />

        {/* SECTION 03 — HOW VIDYA WORKS (4-Stage Product Journey & Continuous Loop Engine) */}
        <HowItWorksJourney />

        {/* SECTION 04 — YOUR GROWTH, VISUALIZED (Master Telemetry & Career Readiness Dashboard) */}
        <GrowthVisualized />

        {/* SECTION 05 — FINAL CTA (Your future starts with what you learn today.) */}
        <CTASection onOpenAuth={handleOpenAuth} />
      </main>

      {/* ─── SECTION 05 (Cont.): Professional Footer ─── */}
      <Footer />

      {/* ─── Interactive Onboarding Auth Modal ─── */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={handleCloseAuth}
        defaultMode={authMode}
      />
    </div>
  );
}
