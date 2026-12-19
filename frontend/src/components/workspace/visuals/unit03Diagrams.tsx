import React from 'react';
import { ComparisonVisual } from './ComparisonVisual';
import { DiagramArrowDefs, SvgNode, SvgPill } from './svgPrimitives';
import type { DiagramEntry } from './unit01Diagrams';

export const UNIT_03_DIAGRAMS: Record<string, DiagramEntry> = {
  'critical-section-race': {
    title: 'Race Condition Lost Update (counter = 5) & Critical Section Anatomy',
    subtitle: 'Why Non-Atomic Load–Modify–Store Interleavings Corrupt Shared Data',
    caption:
      'When Thread A is preempted between reading counter=5 and writing back 6, Thread B writes 4 — then Thread A overwrites it with stale 6, losing the decrement entirely.',
    accent: '#F87171',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 212" className="w-full min-w-[500px]" role="img" aria-label="Race condition interleaving trace and critical section sections">
        <DiagramArrowDefs prefix="u3cs" />
        {/* Left: Interleaving trace */}
        <rect x={16} y={14} width={404} height={184} rx={12} fill="#0F172A" stroke="#F87171" strokeWidth={1.3} />
        <text x={218} y={34} textAnchor="middle" fill="#FCA5A5" fontSize={11.5} fontWeight={700}>Unsafe Interleaving (Initial counter = 5)</text>
        {[
          { y: 46, step: '1. Thread A', op: 'r1 = counter (reads 5)', val: 'counter = 5', c: '#60A5FA' },
          { y: 78, step: '2. Thread B', op: 'r2 = counter; r2 = 4', val: 'counter = 5', c: '#22D3EE' },
          { y: 110, step: '3. Thread B', op: 'counter = r2 (writes 4)', val: 'counter = 4', c: '#22D3EE' },
          { y: 142, step: '4. Thread A', op: 'counter = r1 + 1 (stale!)', val: 'counter = 6!', c: '#F87171' },
        ].map((r) => (
          <g key={r.step + r.y}>
            <rect x={28} y={r.y} width={380} height={26} rx={5} fill="#0B1120" stroke={`${r.c}66`} strokeWidth={1} />
            <text x={38} y={r.y + 16.5} fill={r.c} fontSize={9.4} fontWeight={700} fontFamily="ui-monospace, monospace">{r.step}</text>
            <text x={122} y={r.y + 16.5} fill="#CBD5E1" fontSize={9.2} fontFamily="ui-monospace, monospace">{r.op}</text>
            <text x={398} y={r.y + 16.5} textAnchor="end" fill={r.c === '#F87171' ? '#FCA5A5' : '#94A3B8'} fontSize={9.2} fontWeight={700} fontFamily="ui-monospace, monospace">{r.val}</text>
          </g>
        ))}
        <text x={218} y={186} textAnchor="middle" fill="#FCA5A5" fontSize={9.2} fontFamily="ui-monospace, monospace">Expected: 5 (one +1, one −1)  •  Actual: 6 (Lost Update!)</text>

        {/* Right: 4-section CS structure */}
        <rect x={436} y={14} width={238} height={184} rx={12} fill="#0F172A" stroke="#34D399" strokeWidth={1.3} />
        <text x={555} y={34} textAnchor="middle" fill="#6EE7B7" fontSize={11.5} fontWeight={700}>Critical Section Protocol</text>
        <SvgNode x={452} y={46} w={206} h={30} title="1. Entry Section (Lock)" stroke="#F59E0B" fontSize={9.6} />
        <SvgNode x={452} y={84} w={206} h={34} title="2. Critical Section (Exclusive)" stroke="#34D399" fill="#0B1F1B" fontSize={9.6} />
        <SvgNode x={452} y={126} w={206} h={30} title="3. Exit Section (Unlock)" stroke="#60A5FA" fontSize={9.6} />
        <SvgNode x={452} y={164} w={206} h={24} title="4. Remainder Section" stroke="#64748B" accentBar={false} fontSize={9.2} />
      </svg>
    ),
  },

  'hw-atomic-primitives': {
    title: 'Atomic Hardware Synchronization: TestAndSet & CompareAndSwap',
    subtitle: 'Indivisible Single-Cycle Read–Modify–Write (RMW) Bus Locking',
    caption:
      'Unlike plain C loads/stores that split across cycles, LOCK XCHG / CAS execute indivisibly on the memory bus across all SMP cores — guaranteeing Mutual Exclusion and Progress.',
    accent: '#22D3EE',
    badge: 'Architecture',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: 'Disabling Interrupts (cli / sti)',
            tag: 'Unsafe SMP',
            accent: '#F87171',
            points: [
              'Halts timer preemption on 1 core only',
              'Other SMP cores still race on shared RAM',
              'User infinite loop freezes entire PC',
            ],
            footer: 'Unusable for multi-core / user code',
          },
          {
            title: 'TestAndSet (TSL / XCHG)',
            tag: 'Atomic RMW',
            accent: '#60A5FA',
            points: [
              'Reads old lock value & writes true atomically',
              'Winner gets false → enters Critical Section',
              'Spinloop burns CPU if lock held long',
            ],
            footer: 'ME: Yes • Progress: Yes • BW: Naive No',
          },
          {
            title: 'CompareAndSwap (CAS)',
            tag: 'Lock-Free',
            accent: '#34D399',
            points: [
              'Swaps to new_val ONLY if *ptr == expected',
              'Hardware serializes concurrent cores',
              'Foundation of std::atomic / Java AtomicInt',
            ],
            footer: 'ME: Yes • Progress: Yes • BW: Needs queue',
          },
        ]}
      />
    ),
  },

  'peterson-trace': {
    title: "Strict Alternation Flaw vs. Peterson's 2-Process Protocol",
    subtitle: 'Why Combining flag[2] (Intent) + turn (Polite Tie-Breaker) Proves M–P–B',
    caption:
      'Strict Alternation forces lockstep turns even when P0 is idle in Remainder (violates Progress). Peterson yields turn = j politely, guaranteeing Mutual Exclusion, Progress, and Bounded Waiting.',
    accent: '#A78BFA',
    badge: 'Algorithm Trace',
    render: () => (
      <svg viewBox="0 0 690 184" className="w-full min-w-[480px]" role="img" aria-label="Peterson's solution step-by-step protocol">
        <DiagramArrowDefs prefix="u3pt" />
        {/* Top strip: Strict alternation flaw */}
        <rect x={16} y={14} width={658} height={46} rx={10} fill="#1E141B" stroke="#F87171" strokeWidth={1.1} />
        <SvgPill x={28} y={28} w={132} text="STRICT ALT. FLAW" color="#F87171" />
        <text x={174} y={40} fill="#FECACA" fontSize={10} fontFamily="ui-monospace, monospace">
          P0 sleeps in long Remainder (turn = 0)  →  P1 blocked at while(turn != 1)  →  VIOLATES PROGRESS!
        </text>

        {/* Bottom strip: Peterson's 3 steps */}
        <SvgNode x={16} y={76} w={156} h={72} title="1. flag[i] = true" sub="Declare intent" sub2="to enter CS" stroke="#60A5FA" fontSize={10.5} />
        <line x1={172} y1={112} x2={188} y2={112} stroke="#A78BFA" strokeWidth={1.8} markerEnd="url(#u3pt-violet)" />
        <SvgNode x={190} y={76} w={156} h={72} title="2. turn = j" sub="Polite handoff" sub2="to peer Pj" stroke="#A78BFA" fontSize={10.5} />
        <line x1={346} y1={112} x2={362} y2={112} stroke="#F59E0B" strokeWidth={1.8} markerEnd="url(#u3pt-amber)" />
        <SvgNode x={364} y={76} w={156} h={72} title="3. while(flag[j] &&" sub="turn == j) spin;" sub2="Single turn winner!" stroke="#F59E0B" fontSize={10} />
        <line x1={520} y1={112} x2={536} y2={112} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u3pt-emerald)" />
        <SvgNode x={538} y={76} w={136} h={72} title="4. CS → Exit" sub="flag[i] = false" sub2="ME + Prog + BW ✓" stroke="#34D399" fontSize={10.2} />
        <text x={345} y={170} textAnchor="middle" fill="#94A3B8" fontSize={9.2} fontFamily="ui-monospace, monospace">Note: Modern out-of-order CPUs require a hardware memory barrier between steps 1–2 and 3.</text>
      </svg>
    ),
  },

  'producer-consumer-sem': {
    title: 'Bounded-Buffer Producer–Consumer With Three Semaphores',
    subtitle: 'empty = N • full = 0 • mutex = 1  (Order Prevents Deadlock!)',
    caption:
      'Producer must execute wait(empty) BEFORE wait(mutex); Consumer must execute wait(full) BEFORE wait(mutex). Swapping those waits deadlocks immediately when the buffer fills or empties.',
    accent: '#22D3EE',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 198" className="w-full min-w-[500px]" role="img" aria-label="Bounded-buffer producer consumer with 3 semaphores">
        <DiagramArrowDefs prefix="u3pc" />
        <SvgNode x={16} y={24} w={184} h={108} title="Producer Process" sub="1. wait(empty)   [N→0]" sub2="2. wait(mutex) → write" stroke="#60A5FA" fontSize={11} />
        <rect x={28} y={102} width={160} height={22} rx={5} fill="#3B82F620" stroke="#60A5FA55" />
        <text x={108} y={116.5} textAnchor="middle" fill="#93C5FD" fontSize={8.8} fontFamily="ui-monospace, monospace">signal(mutex) • signal(full)</text>

        {/* Circular Buffer */}
        <rect x={232} y={32} width={226} height={92} rx={12} fill="#0F172A" stroke="#22D3EE" strokeWidth={1.4} />
        <text x={345} y={52} textAnchor="middle" fill="#67E8F9" fontSize={10.8} fontWeight={700}>Circular Buffer [0..N−1]</text>
        {[0, 1, 2, 3, 4].map((slot) => {
          const filled = slot < 3;
          return (
            <rect key={slot} x={246 + slot * 40} y={64} width={34} height={34} rx={5}
              fill={filled ? '#22D3EE28' : '#0B1120'} stroke={filled ? '#22D3EE' : '#334155'} strokeDasharray={filled ? undefined : '3 2'} strokeWidth={1.3} />
          );
        })}
        <text x={263} y={84} textAnchor="middle" fill="#F8FAFC" fontSize={9.5} fontWeight={700} fontFamily="ui-monospace, monospace">D0</text>
        <text x={303} y={84} textAnchor="middle" fill="#F8FAFC" fontSize={9.5} fontWeight={700} fontFamily="ui-monospace, monospace">D1</text>
        <text x={343} y={84} textAnchor="middle" fill="#F8FAFC" fontSize={9.5} fontWeight={700} fontFamily="ui-monospace, monospace">D2</text>
        <text x={383} y={84} textAnchor="middle" fill="#64748B" fontSize={8.8} fontFamily="ui-monospace, monospace">in</text>
        <text x={345} y={114} textAnchor="middle" fill="#94A3B8" fontSize={8.8} fontFamily="ui-monospace, monospace">Protected by mutex = 1</text>

        <SvgNode x={490} y={24} w={184} h={108} title="Consumer Process" sub="1. wait(full)    [0→N]" sub2="2. wait(mutex) → read" stroke="#34D399" fontSize={11} />
        <rect x={502} y={102} width={160} height={22} rx={5} fill="#34D39920" stroke="#34D39955" />
        <text x={582} y={116.5} textAnchor="middle" fill="#6EE7B7" fontSize={8.8} fontFamily="ui-monospace, monospace">signal(mutex) • signal(empty)</text>

        <line x1={200} y1={78} x2={230} y2={78} stroke="#60A5FA" strokeWidth={2} markerEnd="url(#u3pc-blue)" />
        <line x1={458} y1={78} x2={488} y2={78} stroke="#34D399" strokeWidth={2} markerEnd="url(#u3pc-emerald)" />

        {/* Deadlock warning strip */}
        <rect x={16} y={146} width={658} height={38} rx={9} fill="#1E141B" stroke="#F87171" strokeWidth={1.1} />
        <text x={345} y={169} textAnchor="middle" fill="#FECACA" fontSize={9.6} fontFamily="ui-monospace, monospace">
          ⚠ Swapping wait(mutex) before wait(empty) traps Producer asleep holding mutex → DEADLOCK!
        </text>
      </svg>
    ),
  },

  'semaphore-internals': {
    title: 'Blocking Semaphore Structure (Zero Busy-Waiting)',
    subtitle: 'S.value < 0 Magnitude Equals Exact Sleeping PCB Count in S.list',
    caption:
      'Because wait(S) decrements atomically before checking < 0, early signals increment S.value positively — eliminating Lost Wakeup bugs and CPU spin waste.',
    accent: '#34D399',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 680 184" className="w-full min-w-[480px]" role="img" aria-label="Blocking semaphore wait and signal internals with PCB queue">
        <DiagramArrowDefs prefix="u3sm" />
        <SvgNode x={16} y={20} w={218} h={96} title="wait(S)  [ P(S) ]" sub="S.value--;" sub2="if (S.value < 0) block() → list" stroke="#F59E0B" fontSize={11} />
        <SvgNode x={446} y={20} w={218} h={96} title="signal(S)  [ V(S) ]" sub="S.value++;" sub2="if (S.value <= 0) wakeup(pcb)" stroke="#34D399" fontSize={11} />

        {/* Center semaphore struct */}
        <rect x={256} y={20} width={168} height={144} rx={12} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.4} />
        <text x={340} y={40} textAnchor="middle" fill="#93C5FD" fontSize={10.5} fontWeight={700}>struct semaphore S</text>
        <rect x={270} y={50} width={140} height={30} rx={6} fill="#1E293B" stroke="#F87171" />
        <text x={340} y={69} textAnchor="middle" fill="#FCA5A5" fontSize={10.8} fontWeight={700} fontFamily="ui-monospace, monospace">value = −3</text>
        <text x={340} y={96} textAnchor="middle" fill="#94A3B8" fontSize={8.8} fontFamily="ui-monospace, monospace">S.list (3 sleeping PCBs)</text>
        {['P4', 'P2', 'P7'].map((p, idx) => (
          <g key={p}>
            <rect x={274 + idx * 46} y={104} width={40} height={28} rx={5} fill="#8B5CF628" stroke="#A78BFA" />
            <text x={294 + idx * 46} y={121.5} textAnchor="middle" fill="#F1F5F9" fontSize={9.6} fontWeight={700}>{p}</text>
          </g>
        ))}
        <text x={340} y={150} textAnchor="middle" fill="#C4B5FD" fontSize={8.5}>|−3| = 3 blocked</text>

        <line x1={234} y1={68} x2={254} y2={68} stroke="#F59E0B" strokeWidth={1.8} markerEnd="url(#u3sm-amber)" />
        <line x1={424} y1={68} x2={444} y2={68} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u3sm-emerald)" />
        <text x={125} y={144} textAnchor="middle" fill="#94A3B8" fontSize={9}>Sleeping threads consume</text>
        <text x={125} y={158} textAnchor="middle" fill="#6EE7B7" fontSize={9} fontWeight={600}>0% CPU cycles</text>
        <text x={555} y={144} textAnchor="middle" fill="#94A3B8" fontSize={9}>Early signal increments</text>
        <text x={555} y={158} textAnchor="middle" fill="#93C5FD" fontSize={9} fontWeight={600}>never lost!</text>
      </svg>
    ),
  },

  'monitors-message-passing': {
    title: 'Monitor Encapsulation (Hoare vs. Mesa) & Message Passing',
    subtitle: 'High-Level Language Synchronization vs. Explicit Distributed IPC',
    caption:
      'Monitors permit only ONE active thread inside their procedures; Condition x.signal() has NO memory (unlike Semaphores). Mesa semantics (Java/pthreads) always require while(!cond) x.wait().',
    accent: '#A78BFA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 690 190" className="w-full min-w-[480px]" role="img" aria-label="Monitor construct and message passing diagram">
        <DiagramArrowDefs prefix="u3mm" />
        {/* Monitor */}
        <rect x={16} y={14} width={356} height={162} rx={12} fill="#0F172A" stroke="#A78BFA" strokeWidth={1.4} />
        <text x={194} y={34} textAnchor="middle" fill="#C4B5FD" fontSize={11.5} fontWeight={700}>Monitor (Auto Mutual Exclusion — 1 Active Thread)</text>
        <SvgNode x={30} y={48} w={92} h={52} title="Entry Q" sub="Waiting" stroke="#60A5FA" fontSize={9.6} />
        <SvgNode x={136} y={48} w={118} h={52} title="Shared Data" sub="+ Procedures" stroke="#A78BFA" fill="#1C1638" fontSize={9.6} />
        <SvgNode x={268} y={48} w={90} h={52} title="Cond Q x" sub="x.wait()" stroke="#F59E0B" fontSize={9.6} />
        <line x1={122} y1={74} x2={134} y2={74} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u3mm-blue)" />
        <line x1={254} y1={74} x2={266} y2={74} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u3mm-amber)" />
        <rect x={30} y={114} width={328} height={48} rx={8} fill="#0B1120" stroke="#334155" />
        <text x={194} y={134} textAnchor="middle" fill="#E2E8F0" fontSize={9.4} fontFamily="ui-monospace, monospace">Hoare: signaler yields immediately (if)</text>
        <text x={194} y={150} textAnchor="middle" fill="#6EE7B7" fontSize={9.4} fontFamily="ui-monospace, monospace">Mesa (Java/POSIX): keeps running → use while()</text>

        {/* Message Passing */}
        <rect x={392} y={14} width={282} height={162} rx={12} fill="#0F172A" stroke="#22D3EE" strokeWidth={1.4} />
        <text x={533} y={34} textAnchor="middle" fill="#67E8F9" fontSize={11.5} fontWeight={700}>Message Passing IPC</text>
        <SvgNode x={408} y={50} w={92} h={48} title="Sender P" sub="send(m)" stroke="#60A5FA" fontSize={9.8} />
        <SvgNode x={566} y={50} w={92} h={48} title="Receiver Q" sub="recv(m)" stroke="#34D399" fontSize={9.8} />
        <rect x={508} y={60} width={50} height={28} rx={6} fill="#22D3EE20" stroke="#22D3EE" />
        <text x={533} y={78} textAnchor="middle" fill="#67E8F9" fontSize={8.5} fontFamily="ui-monospace, monospace">Port</text>
        <line x1={500} y1={74} x2={507} y2={74} stroke="#22D3EE" strokeWidth={1.5} />
        <line x1={559} y1={74} x2={565} y2={74} stroke="#22D3EE" strokeWidth={1.5} />
        <rect x={408} y={114} width={250} height={48} rx={8} fill="#0B1120" stroke="#334155" />
        <text x={533} y={134} textAnchor="middle" fill="#CBD5E1" fontSize={9.2} fontFamily="ui-monospace, monospace">Direct (P, Q) vs. Indirect (Mailbox)</text>
        <text x={533} y={150} textAnchor="middle" fill="#FCD34D" fontSize={9.2} fontFamily="ui-monospace, monospace">Blocking + Blocking = Rendezvous</text>
      </svg>
    ),
  },

  'readers-writers-sync': {
    title: 'Readers–Writers Exclusion & Fair Turnstile Handoff',
    subtitle: 'First Reader Locks rw_mutex • Last Reader Unlocks • Zero-Starvation Turnstile',
    caption:
      'Readers 2 and 3 bypass rw_mutex concurrently once Reader 1 acquires it. Adding a fair turnstile semaphore stops trailing readers from starving a waiting Writer forever.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 680 176" className="w-full min-w-[480px]" role="img" aria-label="Readers-writers synchronization handoff">
        <DiagramArrowDefs prefix="u3rw" />
        <SvgNode x={16} y={20} w={196} h={108} title="Concurrent Readers" sub="mutex guards read_count" sub2="R1: wait(rw) • Last: signal(rw)" stroke="#60A5FA" fontSize={10.5} />
        <SvgNode x={244} y={32} w={192} h={84} title="Shared DB / Cache" sub="rw_mutex = 1" sub2="N Readers OR 1 Writer" stroke="#22D3EE" fill="#0B1D2C" fontSize={10.8} />
        <SvgNode x={468} y={20} w={196} h={108} title="Exclusive Writers" sub="wait(rw_mutex)" sub2="Blocks all R & W until done" stroke="#F59E0B" fontSize={10.5} />
        <line x1={212} y1={74} x2={242} y2={74} stroke="#60A5FA" strokeWidth={1.8} markerEnd="url(#u3rw-blue)" />
        <line x1={468} y1={74} x2={438} y2={74} stroke="#F59E0B" strokeWidth={1.8} markerEnd="url(#u3rw-amber)" />
        <rect x={16} y={140} width={648} height={24} rx={6} fill="#161C2E" stroke="#A78BFA55" />
        <text x={340} y={155.5} textAnchor="middle" fill="#C4B5FD" fontSize={9.2} fontFamily="ui-monospace, monospace">
          Fair Turnstile Fix: wrap both entry paths with wait(turnstile) so new Readers queue behind waiting Writers!
        </text>
      </svg>
    ),
  },

  'dining-philosophers': {
    title: 'Dining Philosophers: Circular Deadlock vs. Asymmetric Fix',
    subtitle: '5 Philosophers • 5 Shared Chopsticks (chopstick[0..4] = 1)',
    caption:
      'Naive Left→Right pickup lets all 5 grab one chopstick simultaneously, forming a 5-node Circular Wait. Making Odd philosophers pick Right first mathematically breaks any cycle.',
    accent: '#F59E0B',
    badge: 'Diagram',
    render: () => {
      const cx = 175;
      const cy = 108;
      const rPhil = 70;
      const rChop = 46;
      const angles = [0, 1, 2, 3, 4].map((i) => (-90 + i * 72) * (Math.PI / 180));
      return (
        <svg viewBox="0 0 680 218" className="w-full min-w-[500px]" role="img" aria-label="Dining philosophers circular table deadlock and deadlock-free fixes">
          {/* Circular table */}
          <circle cx={cx} cy={cy} r={rPhil + 16} fill="#0B1120" stroke="#F87171" strokeDasharray="4 3" strokeWidth={1.2} />
          <circle cx={cx} cy={cy} r={34} fill="#16142B" stroke="#A78BFA" strokeWidth={1.4} />
          <text x={cx} y={cy - 2} textAnchor="middle" fill="#FCA5A5" fontSize={8.5} fontWeight={700}>DEADLOCK</text>
          <text x={cx} y={cy + 9} textAnchor="middle" fill="#C4B5FD" fontSize={7.8}>Cycle 0→4→0</text>
          {angles.map((ang, i) => {
            const px = cx + rPhil * Math.cos(ang);
            const py = cy + rPhil * Math.sin(ang);
            const cAng = (-90 + i * 72 + 36) * (Math.PI / 180);
            const x1 = cx + (rChop - 10) * Math.cos(cAng);
            const y1 = cy + (rChop - 10) * Math.sin(cAng);
            const x2 = cx + (rChop + 12) * Math.cos(cAng);
            const y2 = cy + (rChop + 12) * Math.sin(cAng);
            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F59E0B" strokeWidth={3} strokeLinecap="round" />
                <circle cx={px} cy={py} r={17} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.6} />
                <text x={px} y={py + 3.5} textAnchor="middle" fill="#F1F5F9" fontSize={9.5} fontWeight={700}>P{i}</text>
              </g>
            );
          })}
          <text x={cx} y={208} textAnchor="middle" fill="#94A3B8" fontSize={8.8} fontFamily="ui-monospace, monospace">All 5 hold Left C[i], wait Right C[(i+1)%5]</text>

          {/* Right side: 3 Fixes */}
          <rect x={340} y={18} width={324} height={182} rx={12} fill="#0F172A" stroke="#34D399" strokeWidth={1.3} />
          <text x={502} y={40} textAnchor="middle" fill="#6EE7B7" fontSize={11.5} fontWeight={700}>Three Deadlock-Free Solutions</text>
          <SvgNode x={356} y={52} w={292} h={40} title="1. Room Limit Semaphore (room = 4)" sub="At most N − 1 seated → 1 always gets 2" stroke="#60A5FA" fontSize={9.8} />
          <SvgNode x={356} y={100} w={292} h={40} title="2. Monitor Atomic Both-or-None" sub="Eat iff both neighbors != EATING" stroke="#A78BFA" fontSize={9.8} />
          <SvgNode x={356} y={148} w={292} h={40} title="3. Asymmetric Odd / Even Pickup" sub="Even: L→R  •  Odd: R→L (breaks cycle!)" stroke="#34D399" fontSize={9.8} />
        </svg>
      );
    },
  },
};
