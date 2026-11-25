# VIDYA — Module 3: CPU Scheduling Algorithms in Operating System

This package contains 11 MDX lessons, arranged in the same progression as the supplied module outline.

## Contents

1. Scheduling Queues and Schedulers
2. Context Switching in OS
3. CPU Scheduling Basics
4. First Come First Served (FCFS) Scheduling
5. Shortest Job First (SJF) Scheduling
6. Shortest Remaining Time First (SRTF) Scheduling
7. Highest Response Ratio Next (HRRN) Scheduling
8. Round Robin (RR) Scheduling
9. Priority Scheduling
10. Multilevel Queue (MLQ) Scheduling
11. Multilevel Feedback Queue (MLFQ) Scheduling

`module.json` contains the lesson order and IDs. Three quiz placeholders are listed in the manifest because the supplied material named these quizzes but did not include their question banks; no questions were invented.

## Editorial and technical notes

- The supplied explanations were rewritten for clarity and consistent terminology, rather than copied word-for-word.
- Scheduling examples and averages were recalculated against the supplied arrival times, burst times, priorities, quantum values, and queue rules. The values presented in the source examples were consistent with those assumptions.
- Where the notes supplied an actual image URL, the original reference was retained in the relevant MDX lesson. Where a note only said “Image 5” or similar without providing an image URL or file, the image reference was omitted rather than guessed.
- The lesson pages use standard Markdown plus MDX-compatible content and LaTeX math. The current VIDYA renderer must support Markdown tables and math rendering for those elements to display as intended.
- All process scheduling examples assume one CPU core and zero context-switching cost unless the lesson states otherwise.

## Suggested integration

Keep these lesson files in a content directory and render them through one reusable React MDX lesson renderer. Avoid placing the lesson text directly inside individual TSX components. Confirm the project's MDX compiler and enabled plugins before importing these files.
