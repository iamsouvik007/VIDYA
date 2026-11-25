export interface LessonItem {
  id: string;
  lessonNumber: string;
  title: string;
  durationMinutes: number;
  conceptCount: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'available' | 'coming-soon';
  summaryPlaceholder: string;
}

export interface ModuleItem {
  id: string;
  moduleNumber: string;
  title: string;
  status: 'available' | 'coming-soon';
  lessons: LessonItem[];
}

export interface SubjectWorkspaceManifest {
  subjectId: string;
  subjectCode: string;
  subjectTitle: string;
  subjectSubtitle: string;
  accentColor: string;
  modules: ModuleItem[];
}

export const OS_WORKSPACE_MANIFEST: SubjectWorkspaceManifest = {
  subjectId: 'operating-systems',
  subjectCode: 'CS-301',
  subjectTitle: 'Operating Systems',
  subjectSubtitle: 'Kernel Architecture & Concurrency',
  accentColor: '#20C9B7',
  modules: [
    {
      id: 'module-01',
      moduleNumber: 'Module 01',
      title: 'Kernel & Process Management',
      status: 'available',
      lessons: [
        {
          id: 'os-101',
          lessonNumber: '01',
          title: 'Process vs Thread Anatomy',
          durationMinutes: 15,
          conceptCount: 4,
          difficulty: 'Beginner',
          status: 'available',
          summaryPlaceholder:
            'Hardware abstractions, dual-mode execution (User vs Kernel), Process Control Block (PCB) structures, and context switching.',
        },
        {
          id: 'os-102',
          lessonNumber: '02',
          title: 'Process State Transitions & Scheduling',
          durationMinutes: 18,
          conceptCount: 5,
          difficulty: 'Beginner',
          status: 'available',
          summaryPlaceholder:
            'Process life-cycle (New, Ready, Running, Waiting, Terminated), preemptive vs non-preemptive scheduling, Round Robin, and CFS.',
        },
      ],
    },
    {
      id: 'module-02',
      moduleNumber: 'Module 02',
      title: 'Concurrency & Synchronization',
      status: 'available',
      lessons: [
        {
          id: 'os-201',
          lessonNumber: '03',
          title: 'Race Conditions & The Critical Section Problem',
          durationMinutes: 20,
          conceptCount: 4,
          difficulty: 'Intermediate',
          status: 'available',
          summaryPlaceholder:
            'Mutual exclusion requirements, progress, bounded waiting, Peterson algorithm, and atomic hardware instructions (CAS/TAS).',
        },
        {
          id: 'os-202',
          lessonNumber: '04',
          title: 'Semaphores, Mutex Locks & Classical IPC',
          durationMinutes: 25,
          conceptCount: 6,
          difficulty: 'Intermediate',
          status: 'available',
          summaryPlaceholder:
            'Counting vs binary semaphores, deadlock conditions (Coffman conditions), Producer-Consumer and Dining Philosophers models.',
        },
      ],
    },
    {
      id: 'module-03',
      moduleNumber: 'Module 03',
      title: 'Memory Management Architecture',
      status: 'available',
      lessons: [
        {
          id: 'os-301',
          lessonNumber: '05',
          title: 'Paging & Virtual Memory Systems',
          durationMinutes: 22,
          conceptCount: 5,
          difficulty: 'Intermediate',
          status: 'available',
          summaryPlaceholder:
            'Virtual address translation (MMU), multi-level page tables, Translation Lookaside Buffer (TLB), and page fault handling.',
        },
        {
          id: 'os-302',
          lessonNumber: '06',
          title: 'Page Replacement Strategies (LRU, FIFO, Clock)',
          durationMinutes: 20,
          conceptCount: 4,
          difficulty: 'Advanced',
          status: 'available',
          summaryPlaceholder:
            'Demand paging, Belady anomaly, optimal page replacement, Least Recently Used (LRU) approximations, and thrashing mechanics.',
        },
      ],
    },
    {
      id: 'module-04',
      moduleNumber: 'Module 04',
      title: 'Storage & Distributed File Systems',
      status: 'available',
      lessons: [
        {
          id: 'os-401',
          lessonNumber: '07',
          title: 'File System Implementation & Inodes',
          durationMinutes: 24,
          conceptCount: 5,
          difficulty: 'Intermediate',
          status: 'available',
          summaryPlaceholder:
            'Virtual File System (VFS) interface, inode structures, extent allocation, directory entries, and journaled file systems (ext4).',
        },
        {
          id: 'os-402',
          lessonNumber: '08',
          title: 'Disk Scheduling & I/O Subsystems',
          durationMinutes: 18,
          conceptCount: 4,
          difficulty: 'Advanced',
          status: 'available',
          summaryPlaceholder:
            'Direct Memory Access (DMA), interrupt-driven I/O, SSD wear-leveling, and disk arm scheduling (SCAN, C-SCAN, LOOK).',
        },
      ],
    },
  ],
};

