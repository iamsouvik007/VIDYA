export type NoteTone = 'green' | 'orange' | 'purple' | 'blue' | 'charcoal';

export type NoteDoodleKind =
  | 'cpu'
  | 'memory'
  | 'disk'
  | 'gear'
  | 'shield'
  | 'lock'
  | 'bolt'
  | 'clock'
  | 'users'
  | 'layers'
  | 'branch'
  | 'alert'
  | 'folder'
  | 'bulb'
  | 'chart'
  | 'swap'
  | 'terminal'
  | 'check'
  | 'link'
  | 'table';

export type HandDiagramId =
  | 'hd-os-bridge'
  | 'hd-os-generations'
  | 'hd-os-types-grid'
  | 'hd-syscall-trap'
  | 'hd-kernel-structures'
  | 'hd-vm-hypervisors'
  | 'hd-unix-vs-win'
  | 'hd-process-addr-space'
  | 'hd-fork-zombie-orphan'
  | 'hd-process-states-7'
  | 'hd-pcb-fields'
  | 'hd-context-switch'
  | 'hd-process-vs-thread'
  | 'hd-thread-models'
  | 'hd-cpu-io-burst'
  | 'hd-scheduler-queues'
  | 'hd-three-schedulers'
  | 'hd-gantt-rr2'
  | 'hd-gantt-fcfs-convoy'
  | 'hd-gantt-sjf-srtf'
  | 'hd-gantt-rr4'
  | 'hd-preemptive-events'
  | 'hd-smp-affinity'
  | 'hd-gantt-rm-edf'
  | 'hd-race-counter'
  | 'hd-hw-tsl-cas'
  | 'hd-peterson'
  | 'hd-producer-consumer'
  | 'hd-semaphore-queue'
  | 'hd-monitor-msg'
  | 'hd-readers-writers'
  | 'hd-dining-philosophers'
  | 'hd-deadlock-rag'
  | 'hd-coffman-wheel'
  | 'hd-safe-unsafe-euler'
  | 'hd-bankers-trace'
  | 'hd-wfg-recovery'
  | 'hd-detection-trace'
  | 'hd-mmu-relocation'
  | 'hd-fit-strategies'
  | 'hd-mft-mvt'
  | 'hd-fragmentation-compact'
  | 'hd-paging-9000'
  | 'hd-tlb-lookup'
  | 'hd-demand-paging-pte'
  | 'hd-page-fault-steps'
  | 'hd-thrashing-curve'
  | 'hd-fifo-opt-frames'
  | 'hd-belady-frames'
  | 'hd-lru-frames'
  | 'hd-clock-nru'
  | 'hd-io-polling-irq'
  | 'hd-dma-bus'
  | 'hd-io-layers'
  | 'hd-isr-split'
  | 'hd-disk-platter'
  | 'hd-disk-fcfs-sstf'
  | 'hd-disk-scan-cscan'
  | 'hd-file-open-tables'
  | 'hd-dir-structures'
  | 'hd-file-alloc-inode'
  | 'hd-free-space-bitmap'
  | 'hd-dir-hash-cache'
  | 'hd-raid-levels';

export interface VisualNotePanel {
  number?: string;
  title: string;
  tone: NoteTone;
  doodle?: NoteDoodleKind;
  subtitle?: string;
  bullets: string[];
  highlight?: string;
  badge?: string;
}

export interface VisualNoteComparison {
  title: string;
  leftTitle: string;
  leftTone: NoteTone;
  rightTitle: string;
  rightTone: NoteTone;
  rows: Array<{ label: string; left: string; right: string }>;
}

export interface VisualNoteFlowStep {
  label: string;
  detail?: string;
  tone: NoteTone;
}

export interface VisualNoteSheet {
  id: string;
  lessonId: string;
  unitNumber: string;
  lessonNumber: string;
  title: string;
  conceptTag: string;
  coreIdea: string;
  tone: NoteTone;
  marker?: 'yellow' | 'blue' | 'green' | 'orange' | 'purple';
  panels?: VisualNotePanel[];
  flow?: {
    title: string;
    steps: VisualNoteFlowStep[];
  };
  diagramId?: HandDiagramId;
  comparison?: VisualNoteComparison;
  example?: {
    title: string;
    lines: string[];
    result?: string;
  };
  formula?: {
    label: string;
    expression: string;
    note?: string;
  };
  takeaway: string;
}
