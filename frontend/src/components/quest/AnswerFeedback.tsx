import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AnswerFeedbackProps {
  isCorrect: boolean;
  explanation: string;
  isLastTask: boolean;
  onContinue: () => void;
}

export default function AnswerFeedback({
  isCorrect,
  explanation,
  isLastTask,
  onContinue,
}: AnswerFeedbackProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`mt-6 rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isCorrect
          ? 'bg-gradient-to-r from-[#34D399]/14 via-[#0B1F1D] to-[#080D1A] border-[rgba(52,211,153,0.45)]'
          : 'bg-gradient-to-r from-[#F87171]/12 via-[#1A1113] to-[#080D1A] border-[rgba(248,113,113,0.42)]'
      }`}
    >
      <div className="flex items-start gap-3 min-w-0">
        {isCorrect ? (
          <CheckCircle2 size={20} className="text-[#34D399] shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle size={20} className="text-[#FCA5A5] shrink-0 mt-0.5" />
        )}
        <div className="space-y-1">
          <div
            className={`font-display font-bold text-sm ${
              isCorrect ? 'text-[#6EE7B7]' : 'text-[#FCA5A5]'
            }`}
          >
            {isCorrect ? 'Spot on!' : 'Review This Concept'}
          </div>
          <p className="text-xs sm:text-[13.5px] text-[#CBD5E1] leading-relaxed">
            {explanation}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className={`shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition-all cursor-pointer ${
          isCorrect
            ? 'bg-[#34D399] hover:bg-[#6EE7B7] text-[#05140E] shadow-md shadow-[#34D399]/20'
            : 'bg-[#17243B] hover:bg-[#223536] border border-[rgba(248,113,113,0.45)] text-[#F8FAFC]'
        }`}
      >
        <span>{isLastTask ? 'Finish Stage' : 'Continue'}</span>
        <ArrowRight size={14} />
      </button>
    </motion.div>
  );
}
