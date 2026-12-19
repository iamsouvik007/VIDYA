import React, { useState } from 'react';
import '../styles/landing.css';
import Navbar from '../components/navigation/Navbar';
import LandingHeroSection from '../components/landing/LandingHeroSection';
import DashboardShowcase from '../components/landing/DashboardShowcase';
import FeatureBentoGrid from '../components/landing/FeatureBentoGrid';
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
    <div className="landing-page relative min-h-screen bg-[#070B14] text-[#F8FAFC] overflow-x-clip selection:bg-[#3B82F6]/25 selection:text-[#22D3EE]">
      {/* Preserved Glass Pill Navbar (landing teal variant) */}
      <Navbar variant="landing" onOpenAuth={handleOpenAuth} />

      <main className="relative z-10 flex flex-col">
        {/* 1. Split Hero + Large Sora VIDYA Wordmark + Sharp Electric Trace + Open Book */}
        <LandingHeroSection onOpenAuth={handleOpenAuth} />

        {/* 2. Vercel-Style VIDYA Personal Learning Workspace Showcase */}
        <DashboardShowcase />

        {/* 3. Raycast-Style "Everything you need to grow." Complete 12-Col Bento Grid */}
        <FeatureBentoGrid />

        {/* 4. Interactive Animated Pathway: Discover -> Learn -> Practice -> Evaluate -> Improve */}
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
