import processBasicsDiagram from '../notes/os_notes/module-02-process-management/images/process-basics-why-processes.png';

/**
 * Dynamic Vite raw loader scoped strictly to Operating Systems notes under src/notes/os_notes.
 * No other subject notes are imported or exposed through this loader.
 */
const OS_MDX_GLOB = import.meta.glob<string>('../notes/os_notes/**/*.mdx', {
  query: '?raw',
  import: 'default',
});

export type OSDiagramId =
  | 'os-layers'
  | 'process-memory'
  | 'process-vs-thread'
  | 'process-lifecycle'
  | 'fork-exec-flow'
  | 'scheduler-queues'
  | 'context-switch';

export interface OSLessonDefinition {
  id: string;
  lessonNumber: string;
  moduleId: string;
  title: string;
  mdxFile: string;
  estimatedMinutes: number;
  coreConcepts: string[];
  diagramId?: OSDiagramId;
}

export interface OSModuleDefinition {
  id: string;
  moduleNumber: string;
  title: string;
  description: string;
  lessons: OSLessonDefinition[];
  questTitle: string;
  questSubtitle: string;
}

export interface OSCurriculumManifest {
  subjectId: string;
  subjectCode: string;
  subjectTitle: string;
  subjectSubtitle: string;
  modules: OSModuleDefinition[];
}

export const OS_CURRICULUM: OSCurriculumManifest = {
  subjectId: 'operating-systems',
  subjectCode: 'CS-301',
  subjectTitle: 'Operating Systems',
  subjectSubtitle: 'Kernel Architecture, Processes & CPU Scheduling',
  modules: [
    {
      id: 'os-module-1',
      moduleNumber: 'Module 01',
      title: 'Operating System Basics and OS Introduction',
      description:
        'Why operating systems exist, resource management, application launch pipeline, concurrency, and protection rings.',
      lessons: [
        {
          id: 'os-102',
          lessonNumber: '01',
          moduleId: 'os-module-1',
          title: 'Why Do We Need an Operating System?',
          mdxFile: 'os_module_1/2_why-do-we-need-an-operating-system.mdx',
          estimatedMinutes: 16,
          coreConcepts: ['Manager Role', 'Abstraction Layer', 'Guard Role', 'Kernel vs OS', 'Boot Sequence'],
          diagramId: 'os-layers',
        },
        {
          id: 'os-101',
          lessonNumber: '02',
          moduleId: 'os-module-1',
          title: 'Operating System as a Resource Manager',
          mdxFile: 'os_module_1/1_operating-system-as-a-resource-manager.mdx',
          estimatedMinutes: 15,
          coreConcepts: ['Resource Management', 'CPU Scheduler', 'Virtual Memory', 'System Calls'],
          diagramId: 'os-layers',
        },
        {
          id: 'os-103',
          lessonNumber: '03',
          moduleId: 'os-module-1',
          title: 'What Happens When We Open an App?',
          mdxFile: 'os_module_1/3_what-happens-when-we-open-an-app.mdx',
          estimatedMinutes: 14,
          coreConcepts: ['Program Loading', 'Process Creation', 'Demand Paging', 'Runnable State'],
          diagramId: 'process-memory',
        },
        {
          id: 'os-104',
          lessonNumber: '04',
          moduleId: 'os-module-1',
          title: 'How Many Apps Can Run at the Same Time?',
          mdxFile: 'os_module_1/4_how-many-apps-can-run-at-the-same-time.mdx',
          estimatedMinutes: 14,
          coreConcepts: ['Time Sharing', 'Single-Core vs Multi-Core', 'Concurrency vs Parallelism'],
          diagramId: 'process-vs-thread',
        },
        {
          id: 'os-105',
          lessonNumber: '05',
          moduleId: 'os-module-1',
          title: 'Operating System and Protection',
          mdxFile: 'os_module_1/5_operating-system-and-protection.mdx',
          estimatedMinutes: 13,
          coreConcepts: ['User vs Kernel Mode', 'Address Space Isolation', 'Permissions', 'System Calls'],
          diagramId: 'os-layers',
        },
      ],
      questTitle: 'OS Foundations Quest',
      questSubtitle: 'Master OS roles, kernel boundaries, execution launch, concurrency, and protection rings.',
    },
    {
      id: 'module-02-process-management',
      moduleNumber: 'Module 02',
      title: 'Process Management in Operating System',
      description:
        'Process abstractions, program-process-thread distinctions, Process Control Blocks, and UNIX lifecycle syscalls.',
      lessons: [
        {
          id: 'process-basics',
          lessonNumber: '06',
          moduleId: 'module-02-process-management',
          title: 'Process Basics',
          mdxFile: 'module-02-process-management/process-basics.mdx',
          estimatedMinutes: 11,
          coreConcepts: ['Memory Regions (Text/Data/Heap/Stack)', 'PID & PPID', 'File Descriptors'],
          diagramId: 'process-memory',
        },
        {
          id: 'program-vs-process-vs-thread',
          lessonNumber: '07',
          moduleId: 'module-02-process-management',
          title: 'Program vs. Process vs. Thread',
          mdxFile: 'module-02-process-management/program-vs-process-vs-thread.mdx',
          estimatedMinutes: 11,
          coreConcepts: ['Shared Address Space', 'Private Thread Stack & PC', 'IPC Mechanisms'],
          diagramId: 'process-vs-thread',
        },
        {
          id: 'process-states-and-process-control-block',
          lessonNumber: '08',
          moduleId: 'module-02-process-management',
          title: 'Process States and Process Control Block',
          mdxFile: 'module-02-process-management/process-states-and-process-control-block.mdx',
          estimatedMinutes: 12,
          coreConcepts: ['5-State Lifecycle', 'Ready vs Waiting', 'Linux Task States (R/S/D/T/Z)', 'PCB'],
          diagramId: 'process-lifecycle',
        },
        {
          id: 'process-creation-and-termination',
          lessonNumber: '09',
          moduleId: 'module-02-process-management',
          title: 'Process Creation and Termination',
          mdxFile: 'module-02-process-management/process-creation-and-termination.mdx',
          estimatedMinutes: 13,
          coreConcepts: ['fork()', 'Copy-on-Write', 'exec()', 'wait()', 'Zombie vs Orphan'],
          diagramId: 'fork-exec-flow',
        },
      ],
      questTitle: 'Process Management Quest',
      questSubtitle: 'Command address spaces, threads, PCB lifecycles, fork/exec transitions, and process cleanup.',
    },
    {
      id: 'module-03-cpu-scheduling',
      moduleNumber: 'Module 03',
      title: 'CPU Scheduling Algorithms in Operating System',
      description:
        'Scheduling queues, schedulers, context switching costs, scheduling metrics, and classical to adaptive scheduling policies.',
      lessons: [
        {
          id: 'scheduling-queues-and-schedulers',
          lessonNumber: '10',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Scheduling Queues and Schedulers',
          mdxFile: 'module-03-cpu-scheduling/01-scheduling-queues-and-schedulers.mdx',
          estimatedMinutes: 8,
          coreConcepts: ['Ready & Wait Queues', 'Long-Term Scheduler', 'Short-Term Scheduler', 'Medium-Term Swapper'],
          diagramId: 'scheduler-queues',
        },
        {
          id: 'context-switching-in-os',
          lessonNumber: '11',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Context Switching in OS',
          mdxFile: 'module-03-cpu-scheduling/02-context-switching-in-os.mdx',
          estimatedMinutes: 7,
          coreConcepts: ['Save/Restore State', 'Voluntary vs Involuntary', 'TLB & Cache Cold Misses', 'Mode Switch'],
          diagramId: 'context-switch',
        },
        {
          id: 'cpu-scheduling-basics',
          lessonNumber: '12',
          moduleId: 'module-03-cpu-scheduling',
          title: 'CPU Scheduling Basics',
          mdxFile: 'module-03-cpu-scheduling/03-cpu-scheduling-basics.mdx',
          estimatedMinutes: 7,
          coreConcepts: ['Preemptive vs Non-Preemptive', 'CT / TAT / WT / RT Formulas', 'CPU vs I/O Bound'],
        },
        {
          id: 'fcfs-scheduling',
          lessonNumber: '13',
          moduleId: 'module-03-cpu-scheduling',
          title: 'First Come First Served (FCFS) Scheduling',
          mdxFile: 'module-03-cpu-scheduling/04-first-come-first-served-fcfs.mdx',
          estimatedMinutes: 5,
          coreConcepts: ['FIFO Ready Queue', 'Convoy Effect', 'Non-Preemptive Baseline'],
        },
        {
          id: 'sjf-scheduling',
          lessonNumber: '14',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Shortest Job First (SJF) Scheduling',
          mdxFile: 'module-03-cpu-scheduling/05-shortest-job-first-sjf.mdx',
          estimatedMinutes: 6,
          coreConcepts: ['Shortest Burst Selection', 'Starvation Risk', 'Burst Prediction'],
        },
        {
          id: 'srtf-scheduling',
          lessonNumber: '15',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Shortest Remaining Time First (SRTF) Scheduling',
          mdxFile: 'module-03-cpu-scheduling/06-shortest-remaining-time-first-srtf.mdx',
          estimatedMinutes: 6,
          coreConcepts: ['Preemptive SJF', 'Remaining Burst Check', 'WT vs RT Divergence'],
        },
        {
          id: 'hrrn-scheduling',
          lessonNumber: '16',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Highest Response Ratio Next (HRRN) Scheduling',
          mdxFile: 'module-03-cpu-scheduling/07-highest-response-ratio-next-hrrn.mdx',
          estimatedMinutes: 6,
          coreConcepts: ['Response Ratio (W + B) / B', 'Automatic Aging', 'Starvation Mitigation'],
        },
        {
          id: 'round-robin-scheduling',
          lessonNumber: '17',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Round Robin (RR) Scheduling',
          mdxFile: 'module-03-cpu-scheduling/08-round-robin-rr.mdx',
          estimatedMinutes: 5,
          coreConcepts: ['Time Quantum Trade-off', 'Circular Ready Queue', 'Time-Sharing Fairness'],
        },
        {
          id: 'priority-scheduling',
          lessonNumber: '18',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Priority Scheduling',
          mdxFile: 'module-03-cpu-scheduling/09-priority-scheduling.mdx',
          estimatedMinutes: 5,
          coreConcepts: ['Priority Inversion', 'Starvation', 'Aging Mitigation'],
        },
        {
          id: 'mlq-scheduling',
          lessonNumber: '19',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Multilevel Queue (MLQ) Scheduling',
          mdxFile: 'module-03-cpu-scheduling/10-multilevel-queue-mlq-scheduling.mdx',
          estimatedMinutes: 6,
          coreConcepts: ['Fixed Class Queues', 'Inter-Queue Preemption', 'Per-Queue Algorithms'],
        },
        {
          id: 'mlfq-scheduling',
          lessonNumber: '20',
          moduleId: 'module-03-cpu-scheduling',
          title: 'Multilevel Feedback Queue (MLFQ) Scheduling',
          mdxFile: 'module-03-cpu-scheduling/11-multilevel-feedback-queue-mlfq.mdx',
          estimatedMinutes: 7,
          coreConcepts: ['Adaptive Demotion', 'Priority Boost', 'Response Without Future Knowledge'],
        },
      ],
      questTitle: 'CPU Scheduling Quest',
      questSubtitle: 'Navigate queues, context switches, FCFS through SRTF, HRRN, Round Robin, MLQ, and MLFQ.',
    },
  ],
};

export const ALL_OS_LESSONS: OSLessonDefinition[] = OS_CURRICULUM.modules.flatMap(
  (mod) => mod.lessons
);

export function findOSLessonById(lessonId: string | null | undefined): {
  lesson: OSLessonDefinition;
  module: OSModuleDefinition;
} {
  for (const mod of OS_CURRICULUM.modules) {
    const found = mod.lessons.find((l) => l.id === lessonId);
    if (found) {
      return { lesson: found, module: mod };
    }
  }
  return {
    lesson: OS_CURRICULUM.modules[0].lessons[0],
    module: OS_CURRICULUM.modules[0],
  };
}

export function findOSModuleById(moduleId: string | null | undefined): OSModuleDefinition {
  return (
    OS_CURRICULUM.modules.find((mod) => mod.id === moduleId) ??
    OS_CURRICULUM.modules[0]
  );
}

const LOCAL_ASSET_MAP: Record<string, string> = {
  './images/process-basics-why-processes.png': processBasicsDiagram,
};

export function resolveOSNoteAssetUrl(src: string): string {
  return LOCAL_ASSET_MAP[src] ?? src;
}

export async function loadOSLessonMarkdown(lesson: OSLessonDefinition): Promise<string> {
  const globKey = `../notes/os_notes/${lesson.mdxFile}`;
  const loader = OS_MDX_GLOB[globKey];
  if (!loader) {
    throw new Error(`Missing Operating Systems MDX file: ${lesson.mdxFile}`);
  }
  return loader();
}
