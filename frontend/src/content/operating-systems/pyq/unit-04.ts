import type { CanonicalPYQ } from '../types';

export const UNIT_04_PYQS: CanonicalPYQ[] = [
  // ================= Topic 4.1 — Deadlock Fundamentals & Conditions =================
  {
    id: 'OS-PYQ-U04-001',
    courseId: 'operating-systems',
    unitId: 'unit-04-deadlocks',
    topicId: 'topic-4-1',
    topicTitle: 'Deadlock Fundamentals and Conditions',
    lessonId: 'os-u04-l01',
    question: 'What is a deadlock, what are the four necessary Coffman conditions, and how does Deadlock differ from Starvation?',
    originalWording: 'What is a deadlock? / What are the four necessary conditions of deadlock? [WBUT short-answer collection] / Differentiate between deadlock and starvation. [Repeated: 2007–2019]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
      { university: 'WBUT', year: '2007–2019', rawLabel: 'WBUT Repeated Archive (2007–2019)' },
    ],
    isRepeated: true,
    diagramId: 'deadlock-rag',
    answer: {
      definition: 'A Deadlock is a permanent blocked state in which every process inside a set is waiting for a resource currently held exclusively by another blocked process in that exact same set—so none can ever proceed without external OS intervention.',
      memoryTrick: '4 Coffman Rules "M-H-N-C" ("My Home Needs Care"): Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
      sections: [
        {
          heading: '2. Four Necessary Coffman Conditions (All 4 Must Hold Simultaneously)',
          badge: '5-Mark Core',
          numberedPoints: [
            'Mutual Exclusion: At least one resource operates in non-shareable mode—only one process can hold it at a time (e.g., mutex lock or printer).',
            'Hold and Wait: A process is currently holding at least one allocated resource while simultaneously waiting to acquire additional resources held by other processes.',
            'No Preemption: Resources cannot be forcibly stripped away from a process; they can be released ONLY voluntarily after the holder completes its task.',
            'Circular Wait: A closed cycle of waiting processes `{P0, P1, ..., Pn}` exists such that `P0` waits for a resource held by `P1`, ..., and `Pn` waits for a resource held by `P0`.',
          ],
        },
        {
          heading: '3. Resource Allocation Graph (RAG) Verification Rule',
          badge: 'RAG Rule',
          bullets: [
            'No cycle in RAG -> Guaranteed **NO Deadlock**.',
            'Cycle present + 1 instance per resource type -> **Definite Deadlock** (necessary & sufficient).',
            'Cycle present + multiple instances per resource -> **Possible Deadlock** only (unless another running process can release an instance).',
          ],
        },
      ],
      explanation: [
        'Covers Deadlock definition, all 4 Coffman conditions, RAG cycle rule, and Deadlock vs Starvation table.',
      ],
      table: {
        headers: ['Feature', 'Deadlock', 'Starvation (Indefinite Blocking)'],
        rows: [
          ['Root Cause', 'Mutual circular resource waiting (all 4 Coffman rules)', 'Unfair priority / SJF queue scheduling bias'],
          ['Resource Progress', 'All involved processes permanently halted (`0%` forward progress)', 'Other higher-priority tasks progress normally'],
          ['Self-Recovery?', 'Impossible without abort/rollback intervention', 'Resolves automatically once load drops or via Aging'],
          ['Memory/CPU State', 'Processes sleep blocked forever', 'Victim stays Ready/Runnable indefinitely'],
        ],
      },
      keyPoints: [
        'Remember: Breaking ANY ONE of the four Coffman conditions guarantees Deadlock cannot occur.',
      ],
      examTip: 'Draw a 2-process 2-resource circular RAG diagram (`P1 -> R1 -> P2 -> R2 -> P1`), list all 4 Coffman conditions cleanly, and attach the Deadlock vs Starvation table.',
      conclusion: 'Understanding the four Coffman prerequisites directly reveals how Deadlock Prevention targets one condition at a time.',
    },
  },

  // ================= Topic 4.2 — Deadlock Prevention & Circular Wait =================
  {
    id: 'OS-PYQ-U04-002',
    courseId: 'operating-systems',
    unitId: 'unit-04-deadlocks',
    topicId: 'topic-4-2',
    topicTitle: 'Deadlock Prevention and Circular Wait',
    lessonId: 'os-u04-l02',
    question: 'Explain circular wait, how ascending resource ordering prevents it, and summarize methods for handling deadlock.',
    originalWording: 'Explain circular wait and its prevention. [WBUT 2018 CS] / Explain the methods for handling deadlock. [WBUT 2019 IT]',
    group: 'C',
    type: 'long_answer',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2018', branch: 'CS', rawLabel: 'WBUT 2018 CS' },
      { university: 'WBUT', year: '2019', branch: 'IT', rawLabel: 'WBUT 2019 IT' },
    ],
    isRepeated: true,
    diagramId: 'deadlock-prevention-avoidance',
    answer: {
      definition: 'Deadlock Handling encompasses four broad OS strategies—Ignorance (Ostrich), Prevention, Avoidance, and Detection & Recovery—among which breaking Circular Wait via global resource ordering is the cleanest practical static Prevention rule.',
      memoryTrick: '4 Handling Strategies "I-P-A-D": Ignore (Ostrich), Prevent (break Coffman rule), Avoid (Banker Safe State), Detect & Recover (kill/rollback).',
      sections: [
        {
          heading: '2. Circular Wait & Ascending Resource Ordering Proof',
          badge: 'Circular Wait',
          numberedPoints: [
            'Definition: Circular Wait occurs when `{P0, P1, ..., Pn}` form a closed dependency ring where each `P_i` waits for a lock held by `P_(i+1)`.',
            'Ascending Ordering Protocol: Assign every resource type `R` a unique global integer number `F(R)` (e.g., `F(Tape) = 1`, `F(Disk) = 5`, `F(Printer) = 12`). Impose one rule: **a process may request resource `R_j` ONLY if `F(R_j) > F(R_i)` for every resource `R_i` it currently holds** (if needing a lower lock, release higher locks first).',
            'Proof by Contradiction: Suppose a circular chain `P0 -> P1 -> ... -> Pn -> P0` arose anyway. That implies `F(R_0) < F(R_1) < ... < F(R_n) < F(R_0)`, yielding `F(R_0) < F(R_0)`—impossible! Thus Circular Wait is mathematically eliminated.',
          ],
        },
        {
          heading: '3. Preventing the Remaining Three Coffman Conditions',
          badge: 'Prevention',
          numberedPoints: [
            'Mutual Exclusion: Only share read-only files/spooled printers—cannot eliminate for writable mutexes.',
            'Hold and Wait: Require processes to request ALL locks upfront atomically OR hold zero locks when making new requests (causes low device utilization & starvation).',
            'No Preemption: Allow kernel to steal CPU registers/RAM pages safely (`rollback/swap`), though impractical for non-preemptible printers/locks.',
          ],
        },
        {
          heading: '4. Complete Taxonomy of Deadlock Handling Methods [WBUT 2019 IT]',
          badge: '4 Methods',
          bullets: [
            '1. Deadlock Ignorance (Ostrich Algorithm): Pretend deadlocks never occur—used by Linux, Windows, macOS for user apps because strict hardware prevention costs too much compared to rare kernel crashes.',
            '2. Deadlock Prevention: Statically disable at least one Coffman condition (especially Circular Wait via ordered locks).',
            '3. Deadlock Avoidance: Inspect maximum resource declarations dynamically via **Banker’s Algorithm** or RAG Claim Edges so system stays strictly inside Safe States.',
            '4. Deadlock Detection & Recovery: Allow free allocations, run periodic Wait-For Graph / matrix detection, and recover via victim process abort or resource preemption.',
          ],
        },
      ],
      explanation: [
        'Combines strict mathematical proof of Circular Wait lock ordering with all four classic deadlock handling philosophies.',
      ],
      table: {
        headers: ['Strategy', 'Approach Timing', 'Core Mechanism', 'Practical Trade-Off'],
        rows: [
          ['Ignorance (Ostrich)', 'No OS runtime check', 'Reboot / user kills hung app', 'Zero overhead; used in most desktop OSes'],
          ['Prevention', 'Design-time constraint', 'Break 1 of 4 Coffman rules (e.g., Lock Order)', 'Low utilization if Hold-Wait restricted'],
          ['Avoidance', 'Every `request()` call', "Banker's Algorithm Safe Sequence check", 'Requires upfront `Max` claim; O(m n^2)'],
          ['Detection & Recovery', 'Periodic background scan', 'Cycle check + abort/rollback victim', 'High normal speed; recovery loses victim work'],
        ],
      },
      keyPoints: [
        'Show the exact `F(R0) < F(R1) < ... < F(R0)` contradiction proof when Circular Wait is asked.',
      ],
      examTip: 'Present the Ascending Ordering Proof (`F(R_i) < F(R_j)`), summarize breaking the other 3 Coffman conditions, and close with the 4-method comparison table.',
      conclusion: 'Strict ascending lock ordering eliminates deadlocks cleanly in kernel modules without paying runtime Banker checks on every lock.',
    },
  },

  // ================= Topic 4.3 — Deadlock Avoidance, Safe State & Banker's Algorithm =================
  {
    id: 'OS-PYQ-U04-003',
    courseId: 'operating-systems',
    unitId: 'unit-04-deadlocks',
    topicId: 'topic-4-3',
    topicTitle: "Deadlock Avoidance, Safe State and Banker's Algorithm",
    lessonId: 'os-u04-l03',
    question: 'Three processes and resources X, Y and Z are given, with five units of each resource. Determine whether the system is in a safe state and find a safe sequence.',
    originalWording: 'Three processes and resources X, Y and Z are given, with five units of each resource. Determine whether the system is in a safe state and find a safe sequence. (5 marks) [MAKAUT 2025–26, Q4]',
    group: 'B',
    type: 'numerical',
    marks: 5,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2025–26', questionNumber: 'Q4', rawLabel: 'MAKAUT 2025–26, Q4' }],
    isRepeated: false,
    requiresVerification: true,
    missingSourceData: true,
    verificationNote: 'Original Numerical Data Required: The supplied transcription for MAKAUT 2025–26 Q4 gives total resources (X=5, Y=5, Z=5) across 3 processes, yet omits the per-process Allocation and Maximum (or Need) table! Per strict academic policy, no fake safe sequence is invented for this missing table—test any exact exam matrix live using the Banker’s Simulator below.',
    simulatorPreset: { simulatorId: 'sim-bankers-algorithm', label: "Open Banker's Safety Simulator" },
    diagramId: 'deadlock-prevention-avoidance',
    answer: {
      definition: "Without the printed Allocation and Maximum (or Need) table from MAKAUT 2025–26 Q4, a unique Safe Sequence cannot be fabricated. Below is the complete, exam-ready 5-mark Safety Algorithm solution template pre-configured for 3 processes `(P0, P1, P2)` and `Total = (X=5, Y=5, Z=5)`.",
      memoryTrick: 'Banker 3-Step Rhythm: (1) Need = Max - Alloc, (2) Avail = Total - Sum(Alloc), (3) Scan Need <= Work -> Work += Alloc!',
      sections: [
        {
          heading: '2. Exact Step-by-Step Solution Procedure for Exam Execution',
          badge: '5-Mark Method',
          numberedPoints: [
            'Step 1 — Construct the Need Matrix: For each process `P0, P1, P2` and resource `X, Y, Z`, calculate `Need[i][j] = Max[i][j] - Allocation[i][j]`.',
            'Step 2 — Compute Available Vector: Sum column totals of `Allocation` for X, Y, Z and subtract from `Total = (5, 5, 5)`: `Available = (5 - SumAllocX, 5 - SumAllocY, 5 - SumAllocZ)`.',
            'Step 3 — Initialize Safety Trace: Set `Work = Available` and `Finish = [false, false, false]`. Maintain an ordered `SafeSeq = []`.',
            'Step 4 — Iterative Selection Loop: Find any process `P_i` with `Finish[i] == false` AND `Need[i] <= Work` across all 3 resources. Update `Work = Work + Allocation[i]`, mark `Finish[i] = true`, append `P_i` to `SafeSeq`, and repeat.',
            'Step 5 — Final Verdict: If all 3 processes reach `Finish[i] == true`, print `<SafeSeq>` -> SAFE STATE; if the loop stalls with any `Finish[i] == false`, declare UNSAFE STATE.',
          ],
        },
        {
          heading: '3. Worked Verification Illustration Using `(X=5, Y=5, Z=5)`',
          badge: 'Sample Benchmark',
          paragraphs: [
            'Suppose the printed table were `P0: Alloc(1,1,0) Max(3,2,2)`, `P1: Alloc(2,0,2) Max(4,2,3)`, `P2: Alloc(1,2,1) Max(3,3,2)` -> `SumAlloc = (4,3,3)`, so `Available = (5,5,5) - (4,3,3) = (1,2,2)`, and `Need = P0(2,1,2), P1(2,2,1), P2(2,1,1)`. Notice `P0, P1, P2` all require `2` of `X` while `Work_X = 1`, so NO process satisfies `Need <= (1,2,2)` -> UNSAFE! Conversely, if `P2` only needed `(1,1,1)`, `<P2, P0, P1>` would be SAFE. Enter your exact paper table in the live simulator below.',
          ],
        },
      ],
      explanation: [
        'Preserves strict academic honesty for the omitted table while equipping students with the exact `(5, 5, 5)` Safety Algorithm steps and verification formula.',
      ],
      formulas: [
        'Need[i][j] = Max[i][j] - Allocation[i][j]',
        'Available[j] = Total(5, 5, 5)[j] - Sum_i(Allocation[i][j])',
        'Final Conservation Sanity Check: Work_final MUST equal (5, 5, 5) when Safe!',
      ],
      keyPoints: [
        'Always verify `Work_final == (5, 5, 5)` after finishing all 3 processes—catches arithmetic slips immediately!',
      ],
      examTip: 'Always write out the Need matrix table explicitly, show every vector comparison `Need[i] <= Work` step by step, and highlight `<P_a, P_b, P_c>` clearly.',
      conclusion: 'Use the interactive Banker’s Simulator button below with your exact printed question-paper numbers to compute the instant verified trace.',
    },
  },
  {
    id: 'OS-PYQ-U04-004',
    courseId: 'operating-systems',
    unitId: 'unit-04-deadlocks',
    topicId: 'topic-4-3',
    topicTitle: "Deadlock Avoidance, Safe State and Banker's Algorithm",
    lessonId: 'os-u04-l03',
    question: "Explain Safe vs. Unsafe states, why an Unsafe state does not always deadlock, and demonstrate Banker's Algorithm (Need matrix, Safety & Resource-Request) with a complete worked example.",
    originalWording: "Explain Banker's Algorithm with a suitable example. [Repeated: 2007–2022] / Explain Safe State and Unsafe State. [WBUT 2018 IT] / What is Banker's Safety Algorithm? Why does an unsafe state not always lead to deadlock? [WBUT short-answer]",
    group: 'C',
    type: 'numerical',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2007–2022', rawLabel: 'WBUT Repeated Archive (2007–2022)' },
      { university: 'WBUT', year: '2018', branch: 'IT', rawLabel: 'WBUT 2018 IT' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    simulatorPreset: { simulatorId: 'sim-bankers-algorithm', label: "Run Live Banker's Benchmark" },
    diagramId: 'deadlock-prevention-avoidance',
    answer: {
      definition: "Dijkstra's Banker's Algorithm is a dynamic Deadlock Avoidance algorithm that tests every allocation request in advance—granting resources ONLY if the resulting state remains a **Safe State** from which all processes can finish sequentially.",
      memoryTrick: 'Every Deadlocked state is Unsafe, BUT Unsafe != Deadlock! Banker = "Only lend money if remaining cash lets ALL customers finish cleanly!"',
      sections: [
        {
          heading: '2. Safe State vs. Unsafe State (and Why Unsafe != Always Deadlock)',
          badge: 'Conceptual Core',
          numberedPoints: [
            'Safe State: A state where the OS can find at least ONE sequence `<P1, P2, ..., Pn>` such that every `P_i` can obtain its remaining `Max - Allocation` needs using currently `Available` resources plus resources held by all preceding `P_j (j < i)`. Deadlock is **mathematically impossible** in a Safe State.',
            'Unsafe State: No guaranteed safe completion sequence exists. **Why Unsafe Does NOT Always Lead to Deadlock:** Being Unsafe only means the OS cannot *prevent* deadlock if worst-case simultaneous claims occur! If one running process voluntarily releases resources before asking for its full worst-case `Max` (or exits early), the remaining jobs still complete without deadlocking.',
          ],
        },
        {
          heading: '3. Banker’s Two Algorithms',
          badge: 'Mechanics',
          bullets: [
            'Safety Algorithm (`O(m * n^2)`): Tests whether a given `(Available, Allocation, Need)` snapshot has a Safe Sequence.',
            'Resource-Request Algorithm (`Request_i`): Checks (1) `Request_i <= Need_i` (else error), (2) `Request_i <= Available` (else wait), then tentatively mutates state (`Avail -= Req, Alloc += Req, Need -= Req`) and runs the Safety Algorithm—committing ONLY if safe!',
          ],
        },
      ],
      explanation: [
        'Pairs conceptual Safe/Unsafe proof with full classic 5-process `(A=10, B=5, C=7)` worked Need matrix, Safe Sequence, and `P1` Resource-Request trace.',
      ],
      formulas: [
        'Need[i][j] = Max[i][j] - Allocation[i][j]',
        'Safety Complexity = O(m * n^2), where m = resource types, n = processes',
      ],
      numericalWorking: {
        givenData: [
          'Total System Resources: A = 10, B = 5, C = 7 | Initial Available = [3, 3, 2]',
          'P0: Alloc[0,1,0], Max[7,5,3] | P1: Alloc[2,0,0], Max[3,2,2] | P2: Alloc[3,0,2], Max[9,0,2]',
          'P3: Alloc[2,1,1], Max[2,2,2] | P4: Alloc[0,0,2], Max[4,3,3]',
        ],
        required: '(1) Compute Need Matrix, (2) Prove Safe Sequence at T0, (3) Evaluate Request `P1 -> [1, 0, 2]`',
        formulaOrAlgorithm: 'Need = Max - Alloc; iteratively find Need[i] <= Work, update Work += Alloc[i]',
        calculations: [
          'Step 1 (Need Matrix): P0 = [7,4,3], P1 = [1,2,2], P2 = [6,0,0], P3 = [0,1,1], P4 = [4,3,1].',
          'Step 2 (Safety Trace from Work = [3,3,2]):',
          '  - Check P1: Need[1,2,2] <= Work[3,3,2] (True!) -> Run P1, Work = [3,3,2] + [2,0,0] = [5,3,2].',
          '  - Check P3: Need[0,1,1] <= Work[5,3,2] (True!) -> Run P3, Work = [5,3,2] + [2,1,1] = [7,4,3].',
          '  - Check P4: Need[4,3,1] <= Work[7,4,3] (True!) -> Run P4, Work = [7,4,3] + [0,0,2] = [7,4,5].',
          '  - Check P0: Need[7,4,3] <= Work[7,4,5] (True!) -> Run P0, Work = [7,4,5] + [0,1,0] = [7,5,5].',
          '  - Check P2: Need[6,0,0] <= Work[7,5,5] (True!) -> Run P2, Work = [7,5,5] + [3,0,2] = [10,5,7].',
          'Step 3 (Resource Request P1 -> [1,0,2]): Check `[1,0,2] <= Need[P1][1,2,2]` (True) & `[1,0,2] <= Avail[3,3,2]` (True). Pretend `Avail=[2,3,0]`, `Alloc[P1]=[3,0,2]`, `Need[P1]=[0,2,0]` -> Safety runs `<P1, P3, P4, P0, P2>` cleanly -> SAFE, GRANTED!',
        ],
        finalAnswer: 'Initial Safe Sequence = <P1, P3, P4, P0, P2>; Request P1 [1, 0, 2] is Safe and GRANTED immediately.',
        verification: 'Final reclaimed Work `[10, 5, 7]` equals Total System Resources `[10, 5, 7]` (Sum Alloc [7,2,5] + Init Avail [3,3,2] = [10,5,7]).',
      },
      advantages: ['Prevents deadlocks without starving devices or enforcing static global lock hierarchies.'],
      disadvantages: ['Processes must declare fixed `Max` claims beforehand; dynamic cloud workloads vary constantly.'],
      keyPoints: ['Time complexity: `O(m * n^2)`. Draw the concentric Safe -> Unsafe -> Deadlock Venn regions in the diagram!'],
      examTip: 'Always answer the conceptual "Why Unsafe != Deadlock" question FIRST, draw the Venn diagram, write the `Need` table, and verify `Work_final == Total`.',
      conclusion: "Banker's Algorithm achieves safe multi-instance resource sharing at the cost of upfront `Max` claim declarations.",
    },
  },

  // ================= Topic 4.4 — Deadlock Detection & Recovery =================
  {
    id: 'OS-PYQ-U04-005',
    courseId: 'operating-systems',
    unitId: 'unit-04-deadlocks',
    topicId: 'topic-4-4',
    topicTitle: 'Deadlock Detection and Recovery',
    lessonId: 'os-u04-l04',
    question: 'Explain methods of deadlock detection and avoidance, recovery from deadlock, and livelock (plus starvation).',
    originalWording: 'Explain methods of deadlock detection and avoidance, recovery from deadlock, and livelock. (4+4+4+3 marks) [MAKAUT 2022–23, Q8; WBUT 2022] / What is livelock? What is starvation? [WBUT short-answer]',
    group: 'C',
    type: 'multi_part',
    marks: 15,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q8', rawLabel: 'MAKAUT 2022–23, Q8' },
      { university: 'WBUT', year: '2022', rawLabel: 'WBUT 2022' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    diagramId: 'deadlock-detection-recovery',
    answer: {
      definition: 'When Operating Systems omit preventive locks and permit dynamic allocation, they rely on Deadlock Detection algorithms to uncover stuck dependency cycles and Recovery mechanisms to restore execution—distinct from Livelock and Starvation.',
      memoryTrick: 'Deadlock = Asleep forever; Livelock = Awake & busy changing state, 0% forward work; Starvation = Ignored in queue forever.',
      explanation: ['Structured strictly across `(4 + 4 + 4 + 3 = 15 marks)` matching MAKAUT 2022–23 Q8 / WBUT 2022.'],
      subparts: [
        {
          label: '(a) Deadlock Detection Methods (Single- & Multi-Instance)',
          marks: 4,
          definition: 'Periodically examines current allocation/request state to identify any deadlocked subset of processes.',
          content: [
            '1. Single Instance per Resource Type — Wait-For Graph (WFG): Collapse resource nodes out of the Resource Allocation Graph so an edge `P_i -> P_j` exists whenever `P_i` awaits a resource held by `P_j`. A **directed cycle in WFG is both necessary and sufficient** for Deadlock (`O(n^2)` DFS cycle check).',
            '2. Multiple Instances per Resource Type — Request-Work Matrix Scan (`O(m * n^2)`): Similar to Banker’s Safety test, except it checks current `Request[i] <= Work` (instead of `Max`). Any process remaining `Finish[i] == false` at termination is genuinely Deadlocked!',
          ],
        },
        {
          label: '(b) Deadlock Avoidance',
          marks: 4,
          definition: 'Prevents deadlocks before allocation by requiring a priori Max demand information and dynamically rejecting unsafe requests.',
          content: [
            '1. Single-Instance RAG Avoidance: Uses dotted **Claim Edges** (`P_i --> R_j`); converting a claim edge to an assignment edge is permitted ONLY if no cycle forms.',
            '2. Multi-Instance Avoidance (**Banker’s Algorithm**): Simulates each incoming request against `Need = Max - Alloc` and grants ONLY if at least one Safe Sequence guarantees every process can still complete.',
          ],
        },
        {
          label: '(c) Recovery from Deadlock',
          marks: 4,
          content: [
            '1. Process Termination: (i) Abort ALL deadlocked processes at once (fast cleanup, high lost computation), OR (ii) Abort ONE lowest-cost victim process at a time and re-run detection until the cycle breaks (lowest lost work, higher re-detection cost).',
            '2. Resource Preemption: Forcibly snatch resources from a chosen victim and give them to peers, requiring (i) Victim selection minimizing CPU/open-file cost, (ii) Checkpointed **Rollback** to a prior safe state, and (iii) **Starvation Prevention** (cap how many times the same victim can be rolled back).',
          ],
        },
        {
          label: '(d) Livelock (plus Contrast with Deadlock & Starvation)',
          marks: 3,
          definition: 'Livelock is a concurrency failure where active processes continuously change state and react to each other in lockstep without blocking—yet still accomplish ZERO forward progress.',
          content: [
            '1. Hallway Analogy: Two polite people walking toward each other both step left simultaneously, then both step right simultaneously forever—neither sleeps, yet neither passes!',
            '2. OS/Locking Example: Two threads acquiring `lockA`/`lockB` via non-blocking `trylock()`: both grab one lock, detect failure on the second, release first lock politely, retry identically forever. Fix: **Randomized exponential backoff** breaks symmetry.',
            '3. Starvation Contrast: A Ready process waits forever behind higher-priority traffic (solved via **Aging**).',
          ],
          table: {
            headers: ['Failure State', 'Process Status', 'CPU Consumed?', 'Root Cause & Cure'],
            rows: [
              ['Deadlock', 'Blocked / Sleeping', '0% (idle)', 'Circular wait -> Abort or Rollback victim'],
              ['Livelock', 'Active / Retrying', 'High (busy retry)', 'Symmetric retry lockstep -> Random backoff'],
              ['Starvation', 'Runnable / Ready', '0% while waiting', 'Priority scheduling bias -> Aging'],
            ],
          },
        },
      ],
      keyPoints: [
        'Keep all 4 subparts balanced (`4+4+4+3`) and clearly show both WFG (`1-instance`) and Matrix (`multi-instance`) detection.',
      ],
      examTip: 'Draw the Wait-For Graph collapse diagram + include the 3-state Deadlock vs Livelock vs Starvation table inside Subpart (d) for 14–15/15 marks.',
      conclusion: 'Detection-and-Recovery allows optimistic concurrency in databases and OSes while randomized backoff prevents Livelock symmetry traps.',
    },
  },
];
