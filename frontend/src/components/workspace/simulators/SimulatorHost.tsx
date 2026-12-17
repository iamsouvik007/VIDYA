import React from 'react';
import type { SimulatorId } from '../../../content/operating-systems/types';
import { CpuSchedulingSimulator } from './CpuSchedulingSimulator';
import { BankersSimulator } from './BankersSimulator';
import { PageReplacementSimulator } from './PageReplacementSimulator';
import { DiskSchedulingSimulator } from './DiskSchedulingSimulator';

interface SimulatorHostProps {
  simulatorId: SimulatorId;
}

export const SimulatorHost: React.FC<SimulatorHostProps> = ({ simulatorId }) => {
  switch (simulatorId) {
    case 'sim-cpu-scheduling':
      return <CpuSchedulingSimulator />;
    case 'sim-bankers-algorithm':
      return <BankersSimulator />;
    case 'sim-page-replacement':
      return <PageReplacementSimulator />;
    case 'sim-disk-scheduling':
      return <DiskSchedulingSimulator />;
    default:
      return null;
  }
};
