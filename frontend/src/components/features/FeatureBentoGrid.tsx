import React from 'react';
import FeatureCard from './FeatureCard';
import AITutorPreview from './AITutorPreview';
import SkillDependencyGraph from './SkillDependencyGraph';
import LearningCoursePreview from './LearningCoursePreview';
import CodeEditorPreview from './CodeEditorPreview';
import AssessmentPreview from './AssessmentPreview';
import InterviewPreview from './InterviewPreview';

export default function FeatureBentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
      {/* Row 1: Dominant AI Companion (7 cols) + Skill Dependency Graph (5 cols) */}
      <FeatureCard accent="teal" className="md:col-span-12 lg:col-span-7" delay={0}>
        <AITutorPreview />
      </FeatureCard>

      <FeatureCard accent="blue" className="md:col-span-12 lg:col-span-5" delay={0.08}>
        <SkillDependencyGraph />
      </FeatureCard>

      {/* Row 2: Structured CS (4 cols) + Coding & SQL (4 cols) + Adaptive Assessments (4 cols) */}
      <FeatureCard accent="teal" className="md:col-span-6 lg:col-span-4" delay={0.12}>
        <LearningCoursePreview />
      </FeatureCard>

      <FeatureCard accent="blue" className="md:col-span-6 lg:col-span-4" delay={0.18}>
        <CodeEditorPreview />
      </FeatureCard>

      <FeatureCard accent="violet" className="md:col-span-12 lg:col-span-4" delay={0.24}>
        <AssessmentPreview />
      </FeatureCard>

      {/* Row 3: Wide Horizontal Interview & Career Preparation (12 cols) */}
      <FeatureCard accent="green" className="md:col-span-12" delay={0.28}>
        <InterviewPreview />
      </FeatureCard>
    </div>
  );
}
