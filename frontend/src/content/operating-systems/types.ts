export type VisualComponentId =
  // Unit 1
  | 'os-generations-timeline'
  | 'os-architecture-layers'
  | 'os-types-matrix'
  | 'syscall-flow'
  | 'os-structures-compare'
  | 'virtual-machine-arch'
  | 'unix-vs-windows'
  | 'booting-sequence'
  | 'distributed-os-arch'
  // Unit 2
  | 'process-states-7'
  | 'pcb-anatomy'
  | 'context-switch-seq'
  | 'process-vs-thread'
  | 'ult-vs-klt'
  | 'multithreading-models'
  | 'scheduler-queues'
  | 'cpu-io-burst-cycle'
  | 'scheduler-timescales'
  | 'gantt-u02-l09-metrics'
  | 'gantt-u02-l10-fcfs'
  | 'gantt-u02-l11-sjf-srtf'
  | 'gantt-u02-l12-rr'
  | 'preemptive-compare'
  | 'multiprocessor-scheduling'
  | 'realtime-rm-edf'
  | 'fork-process-states'
  | 'mlfq-queues'
  // Unit 3
  | 'critical-section-race'
  | 'hw-atomic-primitives'
  | 'peterson-trace'
  | 'producer-consumer-sem'
  | 'semaphore-internals'
  | 'monitors-message-passing'
  | 'readers-writers-sync'
  | 'dining-philosophers'
  // Unit 4
  | 'deadlock-rag'
  | 'coffman-prevention-map'
  | 'deadlock-prevention-avoidance'
  | 'bankers-u04-l03-trace'
  | 'deadlock-detection-recovery'
  | 'detection-u04-l04-trace'
  // Unit 5
  | 'logical-physical-map'
  | 'memory-fit-u05-l02'
  | 'memory-partitioning'
  | 'fragmentation-compaction'
  | 'paging-translation'
  | 'paging-tlb-protection'
  | 'virtual-memory-flow'
  | 'working-set-thrashing'
  | 'page-repl-u05-l09-fifo-opt'
  | 'page-repl-u05-l09-belady'
  | 'page-repl-u05-l10-lru'
  | 'segmentation-hardware'
  | 'page-replacement-clock'
  // Unit 6
  | 'io-controller-polling-irq'
  | 'io-hardware-dma'
  | 'io-software-stack'
  | 'isr-top-bottom-half'
  | 'disk-geometry'
  | 'disk-track-u06-l06'
  | 'disk-track-u06-l07'
  | 'file-access-open-table'
  | 'directory-structures-5'
  | 'file-allocation-methods'
  | 'free-space-directory'
  | 'dir-hash-cache-perf'
  | 'raid-formatting-boot'
  | 'disk-scheduling-arms';

export type SimulatorId =
  | 'sim-cpu-scheduling'
  | 'sim-bankers-algorithm'
  | 'sim-page-replacement'
  | 'sim-disk-scheduling'
  | 'sim-process-states'
  | 'sim-peterson'
  | 'sim-producer-consumer'
  | 'sim-dining-philosophers';

export interface OSLessonMeta {
  id: string;
  unitId: string;
  lessonNumber: string;
  title: string;
  mdxPath: string;
  estimatedMinutes: number;
  syllabusTopics: string[];
  coreConcepts: string[];
  prerequisites: string[];
  visualIds: VisualComponentId[];
  simulatorId?: SimulatorId;
}

export interface OSUnitMeta {
  id: string;
  unitNumber: string;
  title: string;
  teachingHours: number;
  description: string;
  questTitle: string;
  questSubtitle: string;
  lessons: OSLessonMeta[];
}

export interface OSCourseManifest {
  courseId: string;
  subjectCode: string;
  title: string;
  university: string;
  program: string;
  session: string;
  totalHours: number;
  units: OSUnitMeta[];
}

export interface InlineQuickCheckItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  answer: string;
  explanation: string;
}

export type LessonQuizFormat =
  | 'single-choice'
  | 'multiple-select'
  | 'true-false'
  | 'fill-blank'
  | 'matching'
  | 'scenario'
  | 'numerical';

export type QuestionDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface QuizQuestion {
  id: string;
  lessonId: string;
  type: LessonQuizFormat;
  difficulty: QuestionDifficulty;
  topicTag: string;
  prompt: string;
  scenarioContext?: string;
  options: string[];
  /**
   * - single-choice / true-false / scenario / numerical: [correctIndex]
   * - multiple-select: sorted indices of all valid choices
   * - fill-blank: [acceptedCanonicalOptionIndex] + acceptedTextAnswers optional
   * - matching: unused when `pairs` is provided
   */
  correctAnswer: number[];
  acceptedTextAnswers?: string[];
  pairs?: Array<{ id: string; left: string; right: string }>;
  explanation: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
}

export interface ComparisonEntry {
  title: string;
  leftHeading: string;
  rightHeading: string;
  rows: Array<{ aspect: string; left: string; right: string }>;
  note?: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  lessonId: string;
  unitId: string;
}

export interface ActiveRecallPrompt {
  id: string;
  question: string;
  answer: string;
}

export interface LessonRevisionBundle {
  lessonId: string;
  quickSummary: string[];
  formulasAndMistakes: string[];
  flashcards: FlashcardItem[];
  comparisons: ComparisonEntry[];
  glossaryTerms: GlossaryTerm[];
  activeRecall: ActiveRecallPrompt[];
  diagramId?: VisualComponentId;
}

export interface ExamQuestionAnswer {
  id: string;
  lessonId: string;
  unitId: string;
  marks: 5;
  difficulty: QuestionDifficulty;
  topicTag: string;
  source: 'curriculum' | 'teacher-supplied';
  question: string;
  answer: {
    definition: string;
    explanation: string[];
    workedExampleOrDiagram?: string;
    keyPoints: string[];
    conclusion: string;
  };
}

export interface PersonalNote {
  noteId: string;
  studentId: string;
  courseId: string;
  unitId: string;
  lessonId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

// ---------- PYQ MASTER BANK TYPES ----------

export type PYQQuestionGroup = 'A' | 'B' | 'C';

export type PYQQuestionType =
  | 'fill_blank'
  | 'mcq'
  | 'short_answer'
  | 'five_mark'
  | 'long_answer'
  | 'numerical'
  | 'programming'
  | 'diagram'
  | 'multi_part';

export type PYQStudyStatus = 'unsolved' | 'studied' | 'needs_revision' | 'mastered';

export interface ExamReference {
  university: 'MAKAUT' | 'WBUT' | 'VIDYA';
  year?: string;
  session?: string;
  branch?: string;
  questionNumber?: string;
  rawLabel: string;
}

export interface PYQComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface PYQAnswerSection {
  heading: string;
  badge?: string;
  paragraphs?: string[];
  numberedPoints?: string[];
  bullets?: string[];
}

export interface PYQStructuredAnswer {
  directAnswer?: string;
  definition: string;
  sections?: PYQAnswerSection[];
  explanation: string[];
  steps?: string[];
  formulas?: string[];
  table?: PYQComparisonTable;
  codeBlock?: { lang: string; code: string };
  numericalWorking?: {
    givenData: string[];
    required: string;
    formulaOrAlgorithm: string;
    calculations: string[];
    finalAnswer: string;
    verification: string;
  };
  subparts?: Array<{
    label: string;
    marks?: number;
    definition?: string;
    sections?: PYQAnswerSection[];
    content: string[];
    table?: PYQComparisonTable;
    codeBlock?: { lang: string; code: string };
  }>;
  advantages?: string[];
  disadvantages?: string[];
  applications?: string[];
  memoryTrick?: string;
  examTip?: string;
  keyPoints: string[];
  commonMistakes?: string[];
  conclusion: string;
}

export interface CanonicalPYQ {
  id: string;
  courseId: string;
  unitId: string;
  topicId: string;
  topicTitle: string;
  lessonId: string;
  crossLinkedLessonIds?: string[];
  question: string;
  originalWording?: string;
  group?: PYQQuestionGroup;
  type: PYQQuestionType;
  marks?: number;
  isPYQ: boolean;
  examReferences: ExamReference[];
  isRepeated: boolean;
  requiresVerification?: boolean;
  verificationNote?: string;
  missingSourceData?: boolean;
  diagramId?: VisualComponentId;
  simulatorPreset?: {
    simulatorId: SimulatorId;
    label: string;
  };
  answer: PYQStructuredAnswer;
}
