import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from '../node_modules/vite/dist/node/index.js';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, '..');

async function runTests() {
  const vite = await createServer({
    root: frontendRoot,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const courseMod = await vite.ssrLoadModule('/src/content/operating-systems/course.ts');
    const algoMod = await vite.ssrLoadModule('/src/content/operating-systems/algorithms.ts');
    const qcMod = await vite.ssrLoadModule('/src/content/operating-systems/quickChecks.ts');
    const quizMod = await vite.ssrLoadModule('/src/content/operating-systems/quizzes.ts');
    const revMod = await vite.ssrLoadModule('/src/content/operating-systems/revisions.ts');
    const qaMod = await vite.ssrLoadModule('/src/content/operating-systems/examQa.ts');
    const pyqMod = await vite.ssrLoadModule('/src/content/operating-systems/pyq/index.ts');
    const mdBlocksMod = await vite.ssrLoadModule('/src/components/workspace/osMarkdownBlocks.tsx');
    const bookPagMod = await vite.ssrLoadModule('/src/components/workspace/bookPagination.ts');
    const questMod = await vite.ssrLoadModule('/src/content/operating-systems/knowledgeQuest.ts');
    const progMod = await vite.ssrLoadModule('/src/services/learningProgress.ts');

    const { OS_COURSE, ALL_OS_LESSONS } = courseMod;

    // 1. Syllabus & Structure Verification (MAKAUT 6 Units, 37 Hrs, 56 Lessons)
    assert.equal(OS_COURSE.units.length, 6, 'Must have exactly 6 MAKAUT units');
    const totalHours = OS_COURSE.units.reduce((s, u) => s + u.teachingHours, 0);
    assert.equal(totalHours, 37, 'Total syllabus teaching hours must equal 37');
    assert.equal(ALL_OS_LESSONS.length, 56, 'Must contain all 56 OS lessons');

    const seenLessonIds = new Set();
    for (const lesson of ALL_OS_LESSONS) {
      assert.ok(!seenLessonIds.has(lesson.id), `Duplicate lesson ID: ${lesson.id}`);
      seenLessonIds.add(lesson.id);

      // Verify MDX file exists and directives match valid quickChecks
      const mdxAbsPath = path.resolve(
        frontendRoot,
        'src/content/operating-systems',
        lesson.mdxPath.replace(/^\.\//, '')
      );
      assert.ok(fs.existsSync(mdxAbsPath), `Missing MDX file: ${mdxAbsPath}`);
      const mdxText = fs.readFileSync(mdxAbsPath, 'utf8');
      assert.ok(mdxText.length > 500, `Lesson MDX too sparse: ${lesson.id}`);

      const checkMatches = [...mdxText.matchAll(/\[\[CHECK:([a-z0-9-]+)\]\]/g)];
      assert.ok(checkMatches.length >= 2, `Expected >=2 quick checks in ${lesson.id}`);
      for (const m of checkMatches) {
        assert.ok(qcMod.findQuickCheckById(m[1]), `Missing QuickCheck data for ${m[1]}`);
      }

      // Verify Quiz, Revision, and 5-Mark Exam Q&A coverage per lesson
      const qs = quizMod.getQuizQuestionsForLesson(lesson.id);
      assert.ok(qs.length >= 3, `Expected >=3 quiz items for ${lesson.id}, got ${qs.length}`);

      const rev = revMod.getRevisionForLesson(lesson.id);
      assert.equal(rev.lessonId, lesson.id, `Revision bundle mismatch for ${lesson.id}`);
      assert.ok(rev.flashcards.length >= 2, `Expected >=2 flashcards for ${lesson.id}`);

      const examQs = qaMod.getExamQaForLesson(lesson.id);
      assert.ok(examQs.length >= 1, `Expected >=1 5-mark Q&A for ${lesson.id}`);
    }

    // 2. Knowledge Quest Integrity across all 6 units
    assert.equal(questMod.KNOWLEDGE_QUEST_UNITS.length, 6, 'All 6 units must have Knowledge Quest maps');
    for (const qUnit of questMod.KNOWLEDGE_QUEST_UNITS) {
      assert.equal(qUnit.stages.length, 5, `Unit ${qUnit.unitId} must have 5 quest stages`);
      assert.ok(qUnit.stages.every((st) => st.coinReward > 0 && st.xpReward > 0));
    }

    // 3. Algorithm Calculator Determinism & Accuracy
    // 3a. CPU Scheduling (Convoy Effect + SJF + SRTF + RR)
    const convoyHeavyFirst = algoMod.simulateCpuScheduling(
      [
        { id: 'P1', arrivalTime: 0, burstTime: 24 },
        { id: 'P2', arrivalTime: 0, burstTime: 3 },
        { id: 'P3', arrivalTime: 0, burstTime: 3 },
      ],
      'fcfs'
    );
    assert.equal(convoyHeavyFirst.avgWaitingTime, 17);

    const srtfBench = algoMod.simulateCpuScheduling(
      [
        { id: 'P1', arrivalTime: 0, burstTime: 7 },
        { id: 'P2', arrivalTime: 2, burstTime: 4 },
        { id: 'P3', arrivalTime: 4, burstTime: 1 },
        { id: 'P4', arrivalTime: 5, burstTime: 4 },
      ],
      'srtf'
    );
    assert.equal(srtfBench.avgWaitingTime, 3);

    const rrBench = algoMod.simulateCpuScheduling(
      [
        { id: 'P1', arrivalTime: 0, burstTime: 5 },
        { id: 'P2', arrivalTime: 1, burstTime: 3 },
        { id: 'P3', arrivalTime: 2, burstTime: 1 },
        { id: 'P4', arrivalTime: 3, burstTime: 2 },
      ],
      'rr',
      4
    );
    assert.equal(rrBench.avgWaitingTime, 4.75);

    // 3b. Banker's Algorithm
    const bankerProcs = [
      { id: 'P0', allocation: [0, 1, 0], max: [7, 5, 3] },
      { id: 'P1', allocation: [2, 0, 0], max: [3, 2, 2] },
      { id: 'P2', allocation: [3, 0, 2], max: [9, 0, 2] },
      { id: 'P3', allocation: [2, 1, 1], max: [2, 2, 2] },
      { id: 'P4', allocation: [0, 0, 2], max: [4, 3, 3] },
    ];
    const safeRes = algoMod.runBankersAlgorithm(bankerProcs, [3, 3, 2], {
      processIndex: 1,
      vector: [1, 0, 2],
    });
    assert.equal(safeRes.isSafe, true);
    assert.deepEqual(safeRes.safeSequence, ['P1', 'P3', 'P4', 'P0', 'P2']);
    assert.equal(safeRes.requestEvaluation?.granted, true);

    const exceedNeed = algoMod.runBankersAlgorithm(bankerProcs, [3, 3, 2], {
      processIndex: 1,
      vector: [2, 0, 0],
    });
    assert.equal(exceedNeed.requestEvaluation?.granted, false);

    // 3c. Page Replacement (20-Ref Benchmark + Belady's Anomaly)
    const ref20 = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];
    assert.equal(algoMod.simulatePageReplacement(ref20, 3, 'fifo').pageFaults, 15);
    assert.equal(algoMod.simulatePageReplacement(ref20, 3, 'lru').pageFaults, 12);
    assert.equal(algoMod.simulatePageReplacement(ref20, 3, 'optimal').pageFaults, 9);

    const beladyRef = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
    const f3 = algoMod.simulatePageReplacement(beladyRef, 3, 'fifo').pageFaults;
    const f4 = algoMod.simulatePageReplacement(beladyRef, 4, 'fifo').pageFaults;
    assert.equal(f3, 9);
    assert.equal(f4, 10);
    assert.ok(f4 > f3, "FIFO must exhibit Belady's anomaly (4 frames > 3 frames faults)");

    // 3d. Disk Scheduling
    const diskQueue = [98, 183, 37, 122, 14, 124, 65, 67];
    assert.equal(algoMod.simulateDiskScheduling(diskQueue, 53, 199, 'up', 'fcfs').totalHeadMovement, 640);
    assert.equal(algoMod.simulateDiskScheduling(diskQueue, 53, 199, 'up', 'sstf').totalHeadMovement, 236);
    assert.equal(algoMod.simulateDiskScheduling(diskQueue, 53, 199, 'down', 'scan').totalHeadMovement, 236);
    assert.equal(algoMod.simulateDiskScheduling(diskQueue, 53, 199, 'up', 'cscan').totalHeadMovement, 382);

    // 4. Progress v1 -> v2 Migration Safety + Coin Deduplication
    const migrated = progMod.migrateV1ToV2({
      lastLessonId: 'what-is-an-os-legacy',
      completedLessonIds: ['old-id-1', 'old-id-2', 'os-u01-l01'],
      dailyActivity: { '2026-12-01': { lessonsCompleted: 2, quizzesCompleted: 1, minutesStudied: 25 } },
      totalMinutesStudied: 120,
    });
    assert.equal(migrated.schemaVersion, 2);
    assert.equal(migrated.migratedFromV1, true);
    assert.equal(migrated.lastLessonId, null, 'Legacy invalid lessonId must NOT leak into v2');
    assert.deepEqual(migrated.completedLessonIds, ['os-u01-l01'], 'Only valid canonical IDs survive migration');
    assert.equal(migrated.totalMinutesStudied, 120);

    // Coin ledger strict deduplication check
    let walletState = progMod.createInitialProgressStateV2(false);
    walletState = progMod.appendCoinTransactionSafely(walletState, {
      sourceId: 'quest-stage-quest-u01-s01',
      amount: 15,
      category: 'quest-stage',
      reason: 'Stage 01 clear',
    });
    assert.equal(walletState.coinBalance, 15);
    assert.equal(walletState.coinTransactions.length, 1);

    // Replay same sourceId must NOT award duplicate coins!
    walletState = progMod.appendCoinTransactionSafely(walletState, {
      sourceId: 'quest-stage-quest-u01-s01',
      amount: 15,
      category: 'quest-stage',
      reason: 'Duplicate replay attempt',
    });
    assert.equal(walletState.coinBalance, 15, 'Duplicate coin award must be rejected cleanly');
    assert.equal(walletState.coinTransactions.length, 1);

    // 5. Complete PYQ Master Bank Validation & Exact Numerical PYQ Cross-Checks
    const pyqReport = pyqMod.validateOsPyqBank();
    assert.equal(pyqReport.valid, true, `PYQ Validation Errors: ${pyqReport.errors.join('; ')}`);

    // Verify 2025-26 Q5 Contiguous Fit (100K,600K,200K,300K,400K for 312K,217K,95K,426K)
    const ffQ5 = algoMod.simulateMemoryAllocation([100, 600, 200, 300, 400], [312, 217, 95, 426], 'first-fit');
    const bfQ5 = algoMod.simulateMemoryAllocation([100, 600, 200, 300, 400], [312, 217, 95, 426], 'best-fit');
    const wfQ5 = algoMod.simulateMemoryAllocation([100, 600, 200, 300, 400], [312, 217, 95, 426], 'worst-fit');
    assert.equal(ffQ5.allocatedCount, 3);
    assert.equal(bfQ5.allocatedCount, 4);
    assert.equal(wfQ5.allocatedCount, 3);

    // Verify 2025-26 Q9(a) Page Replacement
    const pr2025 = [1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6];
    assert.equal(algoMod.simulatePageReplacement(pr2025, 3, 'fifo').pageFaults, 16);
    assert.equal(algoMod.simulatePageReplacement(pr2025, 3, 'lru').pageFaults, 15);

    // Verify 2023-24 Q10 Disk Scheduling (FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK)
    const q10 = [23, 89, 132, 42, 187];
    assert.equal(algoMod.simulateDiskScheduling(q10, 100, 199, 'up', 'fcfs').totalHeadMovement, 421);
    assert.equal(algoMod.simulateDiskScheduling(q10, 100, 199, 'up', 'sstf').totalHeadMovement, 273);
    assert.equal(algoMod.simulateDiskScheduling(q10, 100, 199, 'up', 'scan').totalHeadMovement, 275);
    assert.equal(algoMod.simulateDiskScheduling(q10, 100, 199, 'up', 'cscan').totalHeadMovement, 387);
    assert.equal(algoMod.simulateDiskScheduling(q10, 100, 199, 'up', 'look').totalHeadMovement, 251);
    assert.equal(algoMod.simulateDiskScheduling(q10, 100, 199, 'up', 'clook').totalHeadMovement, 317);

    // 6. Priority Scheduling Verification (Non-Preemptive & Preemptive)
    const prioSet = [
      { id: 'P1', arrivalTime: 0, burstTime: 6, priority: 3 },
      { id: 'P2', arrivalTime: 1, burstTime: 4, priority: 1 },
      { id: 'P3', arrivalTime: 2, burstTime: 5, priority: 2 },
    ];
    const prioNp = algoMod.simulateCpuScheduling(prioSet, 'priority');
    assert.equal(prioNp.totalTime, 15);
    assert.equal(prioNp.gantt[0].processId, 'P1');
    const prioPre = algoMod.simulateCpuScheduling(prioSet, 'priority_preemptive');
    assert.equal(prioPre.totalTime, 15);
    assert.equal(prioPre.gantt[1].processId, 'P2', 'Preemptive Priority must preempt P1 at t=1 for P2(prio=1)');

    // 7. Book Mode Semantic Pagination Verification across all 56 OS lessons
    let totalDesktopPages = 0;
    for (const lesson of ALL_OS_LESSONS) {
      const md = await courseMod.loadOSLessonMarkdown(lesson);
      const blocks = mdBlocksMod.parseMarkdownBlocks(md);
      for (const bucket of ['desktop', 'tablet', 'mobile']) {
        const result = bookPagMod.paginateLessonBlocks(blocks, lesson.title, bucket);
        assert.ok(result.pages.length >= 1, `${lesson.id} (${bucket}) produced 0 pages`);
        for (const page of result.pages) {
          assert.ok(page.blocks.length >= 1, `${lesson.id} page ${page.pageNumber} is empty`);
          const lastBlock = page.blocks[page.blocks.length - 1];
          assert.notEqual(
            lastBlock.type,
            'heading',
            `${lesson.id} (${bucket}) page ${page.pageNumber} has orphaned trailing heading: ${lastBlock.text}`
          );
        }
        if (bucket === 'desktop') totalDesktopPages += result.pages.length;
      }

      // Check MDX [[SIM:...]] vs course.ts simulatorId alignment
      const simMatches = [...md.matchAll(/\[\[SIM:([a-z0-9-]+)\]\]/g)].map((m) => m[1]);
      if (lesson.simulatorId) {
        assert.ok(
          simMatches.includes(lesson.simulatorId),
          `${lesson.id} defines simulatorId=${lesson.simulatorId} in course.ts but MDX omits [[SIM:${lesson.simulatorId}]]`
        );
      }
      assert.ok(
        lesson.estimatedMinutes >= 6 && lesson.estimatedMinutes <= 18,
        `${lesson.id} estimatedMinutes out of bounds: ${lesson.estimatedMinutes}`
      );
    }

    // 8. Lesson-Aware Simulator Defaults, Stepper Visualizations, & SSR Checks
    const React = require('../node_modules/react/index.js');
    const rdsMod = require('../node_modules/react-dom/server.node.js');
    const simHostMod = await vite.ssrLoadModule('/src/components/workspace/simulators/SimulatorHost.tsx');
    const capsuleMod = await vite.ssrLoadModule('/src/components/workspace/LearningModeCapsule.tsx');
    const myNotesMod = await vite.ssrLoadModule('/src/components/workspace/MyNotesView.tsx');
    const notesRendererMod = await vite.ssrLoadModule('/src/components/workspace/OSNotesRenderer.tsx');
    const codeBlockMod = await vite.ssrLoadModule('/src/components/workspace/PremiumCodeBlock.tsx');
    const bookReaderMod = await vite.ssrLoadModule('/src/components/workspace/BookModeReader.tsx');

    const renderHtml = (Comp, props) => rdsMod.renderToStaticMarkup(React.createElement(Comp, props));

    // Verify lesson-aware CPU scheduling defaults: SJF for l11, RR for l12, Priority for l14
    const sjfHtml = renderHtml(simHostMod.SimulatorHost, {
      simulatorId: 'sim-cpu-scheduling',
      lessonId: 'os-u02-l11',
    });
    assert.ok(
      sjfHtml.includes('Non-preemptive Shortest Job First') &&
        sjfHtml.includes('bg-[#20C9B7] text-[#080D0E] shadow-sm">SJF</button>'),
      'SJF lesson must default CPU simulator to SJF'
    );

    const rrHtml = renderHtml(simHostMod.SimulatorHost, {
      simulatorId: 'sim-cpu-scheduling',
      lessonId: 'os-u02-l12',
    });
    assert.ok(
      rrHtml.includes('Preemptive Round Robin') &&
        rrHtml.includes('Quantum q =') &&
        rrHtml.includes('bg-[#20C9B7] text-[#080D0E] shadow-sm">Round Robin</button>'),
      'RR lesson must default CPU simulator to Round Robin'
    );

    // Verify page replacement & disk scheduling lesson-aware defaults
    const lruHtml = renderHtml(simHostMod.SimulatorHost, {
      simulatorId: 'sim-page-replacement',
      lessonId: 'os-u05-l10',
    });
    assert.ok(lruHtml.includes('LRU'), 'Unit 5 Lesson 10 must default Page Replacement simulator to LRU');

    const scanHtml = renderHtml(simHostMod.SimulatorHost, {
      simulatorId: 'sim-disk-scheduling',
      lessonId: 'os-u06-l07',
    });
    assert.ok(scanHtml.includes('SCAN'), 'Unit 6 Lesson 07 must default Disk simulator to SCAN');

    // Verify interactive concept simulators render cleanly
    const expectedSimCopy = {
      'sim-process-states': '5-State Process Transition',
      'sim-peterson': 'Adversarial Interleaving Stepper',
      'sim-producer-consumer': 'Bounded-Buffer Producer-Consumer',
      'sim-dining-philosophers': 'Dining Philosophers Monitor',
    };
    for (const [stepperId, expectedText] of Object.entries(expectedSimCopy)) {
      const html = renderHtml(simHostMod.SimulatorHost, { simulatorId: stepperId, lessonId: 'os-u02-l02' });
      assert.ok(html.includes(expectedText), `Concept simulator ${stepperId} missing "${expectedText}"`);
      assert.ok(html.includes('Play') || html.includes('Reset'), `Concept simulator ${stepperId} missing interactive controls`);
    }

    // Verify LearningModeCapsule omits Unit Quest button & keeps all 5 modes
    const capsuleHtml = renderHtml(capsuleMod.LearningModeCapsule, {
      activeTab: 'theory',
      onSelectTab: () => {},
      quizCount: 5,
      qaCount: 3,
    });
    assert.ok(capsuleHtml.includes('Theory') && capsuleHtml.includes('Questions &amp; Answers') && capsuleHtml.includes('My Notes'), 'LearningModeCapsule missing mode labels');
    assert.ok(!capsuleHtml.includes('Unit ') && !capsuleHtml.includes('Knowledge Quest'), 'LearningModeCapsule must NOT render Unit Quest button');

    // Verify WorkspacePage full dark UI, stripped lesson header metadata, and pointer glow
    const { MemoryRouter } = require('../node_modules/react-router-dom/dist/index.js');
    const WorkspacePage = (await vite.ssrLoadModule('/src/pages/WorkspacePage.tsx')).default;
    const workspaceHtml = rdsMod.renderToStaticMarkup(
      React.createElement(
        MemoryRouter,
        { initialEntries: ['/learn/operating-systems?lesson=os-u02-l02'] },
        React.createElement(WorkspacePage)
      )
    );
    assert.ok(workspaceHtml.includes('bg-[#050606]'), 'WorkspacePage must use deep near-black #050606 background');
    assert.ok(workspaceHtml.includes('--glow-x'), 'WorkspacePage missing mouse-follow radial glow container');
    assert.ok(!workspaceHtml.includes('Unit 01 Quest') && !workspaceHtml.includes('Unit 02 Quest'), 'Workspace toolbar must not contain Unit Quest button');
    assert.ok(!workspaceHtml.includes('Coins') && !workspaceHtml.includes('Highest read:'), 'Workspace lesson header must not show removed metadata strip');
    assert.ok(workspaceHtml.includes('Knowledge Quest'), 'Sidebar must still keep Knowledge Quest accessible per unit');

    const notesHtml = renderHtml(myNotesMod.MyNotesView, {
      lesson: ALL_OS_LESSONS[0],
      unit: OS_COURSE.units[0],
    });
    assert.ok(notesHtml.includes('Search notes') && notesHtml.includes('Stored locally'), 'MyNotesView missing search/localStorage indicator');

    const processStatesLesson = ALL_OS_LESSONS.find((l) => l.id === 'os-u02-l02');
    assert.ok(processStatesLesson, 'Missing os-u02-l02 lesson');
    const sampleMd = await courseMod.loadOSLessonMarkdown(processStatesLesson);
    const theoryHtml = renderHtml(notesRendererMod.default, {
      lesson: processStatesLesson,
      markdown: sampleMd,
    });
    assert.ok(theoryHtml.includes('Process States'), 'OSNotesRenderer failed on os-u02-l02');
    assert.ok(
      theoryHtml.includes('rounded-2xl bg-[#090B0C]/92 border'),
      'OSNotesRenderer must render bordered dark section cards on Theory view'
    );
    assert.ok(
      theoryHtml.includes('inline-flex w-7 h-7 rounded-lg border'),
      'OSNotesRenderer section headers must include outlined square icon badge'
    );

    const codeBlockHtml = renderHtml(codeBlockMod.default, {
      lang: 'c',
      code: 'pid_t pid = fork();',
    });
    assert.ok(
      codeBlockHtml.includes('bg-[#121518]') &&
        codeBlockHtml.includes('bg-[#EF4444]/85') &&
        codeBlockHtml.includes('bg-[#EAB308]/85') &&
        codeBlockHtml.includes('bg-[#22C55E]/85'),
      'PremiumCodeBlock must render macOS window traffic-light dots and dark header bar'
    );

    const bookHtml = renderHtml(bookReaderMod.BookModeReader, {
      unit: OS_COURSE.units[1],
      lesson: processStatesLesson,
      markdown: sampleMd,
      isCompleted: false,
      resolvedQuickCheckIds: [],
      onResolveQuickCheck: () => {},
      onUpdateReadingProgress: () => {},
      onToggleComplete: () => {},
      onExit: () => {},
      hasNextLesson: true,
    });
    assert.ok(bookHtml.includes('Page 1') || bookHtml.includes('1 /'), 'BookModeReader failed to render page indicator');

    console.log('ALL_OS_MODULE_INTEGRITY_TESTS_PASSED', {
      units: OS_COURSE.units.length,
      hours: totalHours,
      lessons: ALL_OS_LESSONS.length,
      bookDesktopPagesTotal: totalDesktopPages,
      questStages: questMod.KNOWLEDGE_QUEST_UNITS.length * 5,
      quizQuestions: quizMod.ALL_OS_QUIZ_QUESTIONS.length,
      examQa: qaMod.ALL_OS_EXAM_QA.length,
      pyqStats: pyqReport.stats,
    });
  } finally {
    await vite.close();
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
