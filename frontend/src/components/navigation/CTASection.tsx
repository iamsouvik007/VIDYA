import React from 'react';
import FinalCTA from './FinalCTA';

interface CTASectionProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
}

export default function CTASection({ onOpenAuth }: CTASectionProps) {
  return <FinalCTA onOpenAuth={onOpenAuth} />;
}
