import React from 'react';
import type { SimulatorId } from '../../../content/operating-systems/types';
import { CpuSchedulingSimulator } from './CpuSchedulingSimulator';
import { BankersSimulator } from './BankersSimulator';
import { PageReplacementSimulator } from './PageReplacementSimulator';
import { DiskSchedulingSimulator } from './DiskSchedulingSimulator';
import {
  DiningPhilosophersSimulator,
  PetersonStepper,
  ProcessStateStepper,
  ProducerConsumerSimulator,
} from './ConceptStepperSimulator';

interface SimulatorHostProps {
  simulatorId: SimulatorId;
  lessonId?: string;
}

export const SimulatorHost: React.FC<SimulatorHostProps> = ({ simulatorId, lessonId }) => {
  const instanceKey = `${simulatorId}-${lessonId ?? 'default'}`;
  switch (simulatorId) {
    case 'sim-cpu-scheduling':
      return <CpuSchedulingSimulator key={instanceKey} lessonId={lessonId} />;
    case 'sim-bankers-algorithm':
      return <BankersSimulator key={instanceKey} />;
    case 'sim-page-replacement':
      return <PageReplacementSimulator key={instanceKey} lessonId={lessonId} />;
    case 'sim-disk-scheduling':
      return <DiskSchedulingSimulator key={instanceKey} lessonId={lessonId} />;
    case 'sim-process-states':
      return <ProcessStateStepper key={instanceKey} />;
    case 'sim-peterson':
      return <PetersonStepper key={instanceKey} />;
    case 'sim-producer-consumer':
      return <ProducerConsumerSimulator key={instanceKey} />;
    case 'sim-dining-philosophers':
      return <DiningPhilosophersSimulator key={instanceKey} />;
    default:
      return null;
  }
};
