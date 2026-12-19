import React from 'react';
import type { VisualComponentId } from '../../content/operating-systems/types';
import { DiagramFrame } from './visuals/DiagramFrame';
import { UNIT_01_DIAGRAMS, type DiagramEntry } from './visuals/unit01Diagrams';
import { UNIT_02_DIAGRAMS } from './visuals/unit02Diagrams';
import { UNIT_03_DIAGRAMS } from './visuals/unit03Diagrams';
import { UNIT_04_DIAGRAMS } from './visuals/unit04Diagrams';
import { UNIT_05_DIAGRAMS } from './visuals/unit05Diagrams';
import { UNIT_06_DIAGRAMS } from './visuals/unit06Diagrams';

const DIAGRAMS: Record<VisualComponentId, DiagramEntry> = {
  ...(UNIT_01_DIAGRAMS as Record<VisualComponentId, DiagramEntry>),
  ...(UNIT_02_DIAGRAMS as Record<VisualComponentId, DiagramEntry>),
  ...(UNIT_03_DIAGRAMS as Record<VisualComponentId, DiagramEntry>),
  ...(UNIT_04_DIAGRAMS as Record<VisualComponentId, DiagramEntry>),
  ...(UNIT_05_DIAGRAMS as Record<VisualComponentId, DiagramEntry>),
  ...(UNIT_06_DIAGRAMS as Record<VisualComponentId, DiagramEntry>),
};

export const OSUnitDiagram: React.FC<{ diagramId: VisualComponentId }> = ({ diagramId }) => {
  const spec = DIAGRAMS[diagramId];
  if (!spec) return null;

  return (
    <DiagramFrame
      title={spec.title}
      subtitle={spec.subtitle}
      caption={spec.caption}
      accent={spec.accent}
      badge={spec.badge ?? 'Diagram'}
    >
      {spec.render()}
    </DiagramFrame>
  );
};
