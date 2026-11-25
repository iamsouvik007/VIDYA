import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface StarRatingProps {
  stars: 0 | 1 | 2 | 3;
  size?: number;
  animated?: boolean;
  className?: string;
}

export default function StarRating({
  stars,
  size = 14,
  animated = false,
  className = '',
}: StarRatingProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      aria-label={`${stars} of 3 stars earned`}
    >
      {[1, 2, 3].map((slot) => {
        const earned = slot <= stars;
        const StarNode = (
          <Star
            size={size}
            className={
              earned
                ? 'text-[#F4A261] fill-[#F4A261] drop-shadow-[0_0_6px_rgba(244,162,97,0.55)]'
                : 'text-[#314140] fill-[#101819]'
            }
          />
        );

        if (animated && earned && !reducedMotion) {
          return (
            <motion.span
              key={slot}
              initial={{ scale: 0.4, opacity: 0, rotate: -18 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ delay: slot * 0.14, type: 'spring', stiffness: 260, damping: 18 }}
              className="inline-flex"
            >
              {StarNode}
            </motion.span>
          );
        }

        return (
          <span key={slot} className="inline-flex">
            {StarNode}
          </span>
        );
      })}
    </div>
  );
}
