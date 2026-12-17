import React, { useState } from 'react';
import '../styles/landing.css';
import Navbar from '../components/navigation/Navbar';
import LandingHeroSection from '../components/landing/LandingHeroSection';
import DashboardShowcase from '../components/landing/DashboardShowcase';
import FeatureCarousel from '../components/landing/FeatureCarousel';
import LearningWorkflow from '../components/landing/LearningWorkflow';
import AITutorShowcase from '../components/landing/AITutorShowcase';
import ProgressShowcase from '../components/landing/ProgressShowcase';
import LandingFinalCTA from '../components/landing/LandingFinalCTA';
import LandingFooter from '../components/landing/LandingFooter';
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
    <div className="landing-page relative min-h-screen bg-[#070B14] text-[#F8FAFC] overflow-x-hidden selection:bg-[#3B82F6]/30 selection:text-[#93C5FD]">
      {/* Preserved Glass Pill Navbar (landing blue variant) */}
      <Navbar variant="landing" onOpenAuth={handleOpenAuth} />

      <main className="relative z-10 flex flex-col">
        {/* 1. Split Hero + Electric VIDYA Wordmark + Interactive Search + Open Book */}
        <LandingHeroSection onOpenAuth={handleOpenAuth} />

        {/* 2. Vercel-Style VIDYA Personal Learning Workspace Showcase */}
        <DashboardShowcase />

        {/* 3. Raycast-Style "Everything you need to grow." 8-Card Filterable Carousel */}
        <FeatureCarousel />

        {/* 4. Connected Learning Loop: Discover -> Learn -> Practice -> Evaluate -> Improve */}
        <LearningWorkflow />

        {/* 5. Interactive AI-Powered Learning Demonstration */}
        <AITutorShowcase />

        {/* 6. Learning Analytics & Skill Progression Showcase */}
        <ProgressShowcase />

        {/* 7. Resend-Inspired Minimal Final CTA */}
        <LandingFinalCTA onOpenAuth={handleOpenAuth} />
      </main>

      <LandingFooter />

      <AuthModal
        isOpen={authModalOpen}
        onClose={handleCloseAuth}
        defaultMode={authMode}
        variant="landing"
      />
    </div>
  );
}
