export type VisualComponentId =
  // Unit 1
  | 'os-generations-timeline'
  | 'os-architecture-layers'
  | 'syscall-flow'
  | 'os-structures-compare'
  | 'virtual-machine-arch'
  | 'unix-vs-windows'
  // Unit 2
  | 'process-states-7'
  | 'pcb-anatomy'
  | 'context-switch-seq'
  | 'process-vs-thread'
  | 'ult-vs-klt'
  | 'multithreading-models'
  | 'scheduler-queues'
  | 'preemptive-compare'
  | 'multiprocessor-scheduling'
  | 'realtime-rm-edf'
  // Unit 3
  | 'critical-section-race'
  | 'peterson-trace'
  | 'producer-consumer-sem'
  | 'semaphore-internals'
  | 'monitors-message-passing'
  | 'readers-writers-sync'
  | 'dining-philosophers'
  // Unit 4
  | 'deadlock-rag'
  | 'deadlock-prevention-avoidance'
  | 'deadlock-detection-recovery'
  // Unit 5
  | 'logical-physical-map'
  | 'memory-partitioning'
  | 'fragmentation-compaction'
  | 'paging-translation'
  | 'paging-tlb-protection'
  | 'virtual-memory-flow'
  | 'working-set-thrashing'
  // Unit 6
  | 'io-hardware-dma'
  | 'io-software-stack'
  | 'disk-geometry'
  | 'file-allocation-methods'
  | 'free-space-directory';

export type SimulatorId =
  | 'sim-cpu-scheduling'
  | 'sim-bankers-algorithm'
  | 'sim-page-replacement'
  | 'sim-disk-scheduling';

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
