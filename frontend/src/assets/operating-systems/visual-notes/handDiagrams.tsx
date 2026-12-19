import React from 'react';
import type { HandDiagramId } from './types';

/* ─── Light White-Paper Handwritten Classroom SVG Theme Tokens ─── */
const INK = '#1E293B';
const MUTED = '#475569';
const GREEN = { fill: '#DCFCE7', stroke: '#15803D', text: '#14532D' };
const ORANGE = { fill: '#FFEDD5', stroke: '#C2410C', text: '#7C2D12' };
const PURPLE = { fill: '#EDE9FE', stroke: '#6D28D9', text: '#4C1D95' };
const BLUE = { fill: '#DBEAFE', stroke: '#1D4ED8', text: '#1E3A8A' };
const YELLOW = { fill: '#FEF9C3', stroke: '#A16207', text: '#713F12' };
const ROSE = { fill: '#FFE4E6', stroke: '#BE123C', text: '#881337' };

type Palette = typeof BLUE;

function HDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`${id}-ink`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <marker id={`${id}-blue`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke={BLUE.stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <marker id={`${id}-orange`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke={ORANGE.stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <marker id={`${id}-green`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke={GREEN.stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <marker id={`${id}-purple`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke={PURPLE.stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <marker id={`${id}-rose`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke={ROSE.stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
  );
}

function HBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  p = BLUE,
  fontSize = 13,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  p?: Palette;
  fontSize?: number;
  dashed?: boolean;
}) {
  return (
    <g>
      <rect x={x + 2} y={y + 2.5} width={w} height={h} rx={11} fill="rgba(30,41,59,0.08)" />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={11}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth={2}
        strokeDasharray={dashed ? '6 4' : undefined}
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 3 : h / 2 + 4.5)}
        textAnchor="middle"
        fill={p.text}
        fontSize={fontSize}
        fontWeight={700}
        fontFamily="'Kalam', 'Caveat', cursive"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 13}
          textAnchor="middle"
          fill={INK}
          fontSize={10.5}
          fontFamily="'Patrick Hand', 'Kalam', cursive"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function HandGantt({
  rows,
  maxT,
  h = 152,
}: {
  rows: Array<{
    title: string;
    badge: string;
    badgePal: Palette;
    slices: Array<{ label: string; s: number; e: number; pal: Palette; sub?: string }>;
  }>;
  maxT: number;
  h?: number;
}) {
  const W = 680;
  const padL = 20;
  const chartW = W - 40;
  const toX = (t: number) => padL + (t / maxT) * chartW;
  const rowH = 66;
  return (
    <svg viewBox={`0 0 ${W} ${Math.max(h, rows.length * rowH + 14)}`} className="w-full">
      {rows.map((row, rIdx) => {
        const oy = 8 + rIdx * rowH;
        const ticks = Array.from(new Set(row.slices.flatMap((s) => [s.s, s.e]))).sort((a, b) => a - b);
        return (
          <g key={row.title}>
            <text x={padL} y={oy + 12} fill={INK} fontSize={12} fontWeight={700} fontFamily="'Kalam', cursive">{row.title}</text>
            <rect x={W - 210} y={oy - 1} width={190} height={18} rx={8} fill={row.badgePal.fill} stroke={row.badgePal.stroke} strokeWidth={1.3} />
            <text x={W - 115} y={oy + 12} textAnchor="middle" fill={row.badgePal.text} fontSize={9.6} fontWeight={700} fontFamily="'Patrick Hand', cursive">{row.badge}</text>
            {row.slices.map((sl, i) => {
              const x = toX(sl.s);
              const w = Math.max(2, toX(sl.e) - x);
              return (
                <g key={i}>
                  <rect x={x + 1} y={oy + 20} width={Math.max(1, w - 2)} height={28} rx={6} fill={sl.pal.fill} stroke={sl.pal.stroke} strokeWidth={1.8} />
                  <text x={x + w / 2} y={oy + 38} textAnchor="middle" fill={sl.pal.text} fontSize={w < 28 ? 9.5 : 12} fontWeight={700} fontFamily="'Kalam', cursive">{sl.label}</text>
                </g>
              );
            })}
            {ticks.map((t, ti) => {
              const tx = toX(t);
              const prev = ticks[ti - 1];
              if (prev !== undefined && tx - toX(prev) < 16) return null;
              return (
                <text key={t} x={tx} y={oy + 60} textAnchor={ti === 0 ? 'start' : ti === ticks.length - 1 ? 'end' : 'middle'} fill={MUTED} fontSize={10} fontFamily="'JetBrains Mono', monospace">{t}</text>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function HandFrameGrid({
  title,
  refs,
  k,
  algo,
  accent,
}: {
  title: string;
  refs: number[];
  k: number;
  algo: 'fifo' | 'opt' | 'lru';
  accent: Palette;
}) {
  const frames: Array<number | null> = Array(k).fill(null);
  const q: number[] = [];
  const last = new Map<number, number>();
  let faults = 0;
  let hits = 0;
  const cols: Array<{ r: number; f: Array<number | null>; hit: boolean; rep?: number }> = [];

  for (let i = 0; i < refs.length; i++) {
    const r = refs[i];
    if (frames.includes(r)) {
      hits++;
      last.set(r, i);
      cols.push({ r, f: [...frames], hit: true });
    } else {
      faults++;
      let idx = frames.indexOf(null);
      if (idx === -1) {
        if (algo === 'fifo') idx = frames.indexOf(q.shift() as number);
        else if (algo === 'lru') {
          let minT = Infinity;
          let pick = 0;
          for (let j = 0; j < k; j++) {
            const t = last.get(frames[j] as number) ?? -1;
            if (t < minT) { minT = t; pick = j; }
          }
          idx = pick;
        } else {
          let far = -1;
          let pick = 0;
          for (let j = 0; j < k; j++) {
            const nx = refs.slice(i + 1).indexOf(frames[j] as number);
            const dist = nx === -1 ? Infinity : nx;
            if (dist > far) { far = dist; pick = j; }
          }
          idx = pick;
        }
      }
      frames[idx] = r;
      if (algo === 'fifo') q.push(r);
      last.set(r, i);
      cols.push({ r, f: [...frames], hit: false, rep: idx });
    }
  }

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="vidya-vnote-heading text-xs font-bold" style={{ color: accent.text }}>{title}</span>
        <span className="vidya-vnote-mono rounded-full border px-2 py-0.5 text-[10px] font-bold" style={{ background: accent.fill, borderColor: accent.stroke, color: accent.text }}>
          Faults: {faults} • Hits: {hits}
        </span>
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white">
        <table className="w-full min-w-[440px] border-collapse text-center font-mono text-[10px]">
          <thead>
            <tr className="border-b border-slate-300 bg-slate-100">
              <th className="px-1.5 py-1 text-left text-slate-600">Ref</th>
              {cols.map((c, i) => (
                <th key={i} className={`border-l border-slate-200 px-1 py-1 font-bold ${c.hit ? 'text-emerald-700' : 'text-slate-900'}`}>{c.r}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: k }).map((_, fi) => (
              <tr key={fi} className="border-b border-slate-200">
                <td className="px-1.5 py-1 text-left text-slate-500">F{fi}</td>
                {cols.map((c, ci) => (
                  <td key={ci} className={`border-l border-slate-200 px-1 py-1 ${!c.hit && c.rep === fi ? 'bg-blue-100 font-bold text-blue-900' : c.hit ? 'bg-emerald-50 text-emerald-800' : 'text-slate-700'}`}>
                    {c.f[fi] === null ? '·' : c.f[fi]}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="px-1.5 py-0.5 text-left font-bold text-slate-600">Res</td>
              {cols.map((c, ci) => (
                <td key={ci} className={`border-l border-slate-200 px-0.5 py-0.5 font-bold ${c.hit ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  {c.hit ? 'H' : 'F'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HandDiskTrack({
  title,
  pts,
  total,
  pal,
  jumpAt,
}: {
  title: string;
  pts: number[];
  total: number;
  pal: Palette;
  jumpAt?: number;
}) {
  const W = 680;
  const padL = 28;
  const toX = (c: number) => padL + (c / 199) * (W - 56);
  const startY = 48;
  const stepY = 17;
  const H = startY + pts.length * stepY + 10;
  const ticks = Array.from(new Set([0, 199, ...pts])).sort((a, b) => a - b);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <text x={padL} y={13} fill={pal.text} fontSize={11.5} fontWeight={700} fontFamily="'Kalam', cursive">{title}</text>
      <text x={W - 28} y={13} textAnchor="end" fill={INK} fontSize={10.5} fontWeight={700} fontFamily="'JetBrains Mono', monospace">Total: {total} cyl</text>
      <line x1={padL} y1={35} x2={W - 28} y2={35} stroke={INK} strokeWidth={1.6} />
      {ticks.map((c, idx) => {
        const x = toX(c);
        const prev = ticks[idx - 1];
        if (prev !== undefined && x - toX(prev) < 22) return null;
        return (
          <g key={c}>
            <line x1={x} y1={31} x2={x} y2={H - 8} stroke="#CBD5E1" strokeDasharray="2 3" />
            <text x={x} y={29} textAnchor="middle" fill={MUTED} fontSize={8.5} fontFamily="'JetBrains Mono', monospace">{c}</text>
          </g>
        );
      })}
      {pts.slice(0, -1).map((c, i) => {
        const nx = pts[i + 1];
        const isJump = jumpAt === i + 1;
        return (
          <line key={i} x1={toX(c)} y1={startY + i * stepY} x2={toX(nx)} y2={startY + (i + 1) * stepY}
            stroke={isJump ? ORANGE.stroke : pal.stroke} strokeWidth={isJump ? 1.8 : 2.3} strokeDasharray={isJump ? '5 4' : undefined} />
        );
      })}
      {pts.map((c, i) => {
        const x = toX(c);
        const y = startY + i * stepY;
        const left = x > W - 80;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={i === 0 ? 5 : 3.8} fill={i === 0 ? INK : pal.stroke} stroke="#FFFEFA" strokeWidth={1.5} />
            <text x={left ? x - 8 : x + 8} y={y + 3} textAnchor={left ? 'end' : 'start'} fill={INK} fontSize={9.2} fontWeight={700}
              fontFamily="'JetBrains Mono', monospace" stroke="#FFFEFA" strokeWidth={3.5} style={{ paintOrder: 'stroke' }}>
              {i === 0 ? `Start ${c}` : c}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const REF_20 = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];
const REF_BEL = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];

export const HandDiagram: React.FC<{ id: HandDiagramId }> = ({ id }) => {
  switch (id) {
    case 'hd-os-bridge':
      return (
        <svg viewBox="0 0 680 176" className="w-full">
          <HDefs id="hdb" />
          <HBox x={40} y={10} w={600} h={34} title="Users & Applications  (Browsers • Compilers • Games)" p={BLUE} />
          <HBox x={72} y={54} w={536} h={34} title="System Libraries & Shell  (libc • bash • GUI)" p={PURPLE} />
          <HBox x={104} y={98} w={472} h={34} title="OS KERNEL  (Scheduler • Memory • Files • Protection)" p={ORANGE} />
          <HBox x={136} y={140} w={408} h={30} title="Raw Hardware  (CPU • RAM • SSD • NIC)" p={GREEN} />
          <line x1={340} y1={44} x2={340} y2={53} stroke={INK} strokeWidth={1.6} markerEnd="url(#hdb-ink)" />
          <line x1={340} y1={88} x2={340} y2={97} stroke={INK} strokeWidth={1.6} markerEnd="url(#hdb-ink)" />
          <line x1={340} y1={132} x2={340} y2={139} stroke={INK} strokeWidth={1.6} markerEnd="url(#hdb-ink)" />
        </svg>
      );
    case 'hd-os-generations':
      return (
        <svg viewBox="0 0 680 120" className="w-full">
          <HDefs id="hdg" />
          <line x1={26} y1={24} x2={654} y2={24} stroke={INK} strokeWidth={2.2} strokeLinecap="round" markerEnd="url(#hdg-ink)" />
          <HBox x={14} y={40} w={152} h={68} title="1st (1945–55)" sub="Vacuum Tubes • No OS" p={GREEN} fontSize={12} />
          <HBox x={180} y={40} w={152} h={68} title="2nd (1955–65)" sub="Transistors • Batch" p={ORANGE} fontSize={12} />
          <HBox x={346} y={40} w={152} h={68} title="3rd (1965–80)" sub="ICs • Multiprogram" p={BLUE} fontSize={12} />
          <HBox x={512} y={40} w={154} h={68} title="4th (1980–Now)" sub="VLSI • PC/Mobile/Cloud" p={PURPLE} fontSize={12} />
        </svg>
      );
    case 'hd-os-types-grid':
      return (
        <svg viewBox="0 0 680 126" className="w-full">
          <HBox x={12} y={12} w={122} h={98} title="Batch OS" sub="Offline jobs • No live UI" p={GREEN} fontSize={12} />
          <HBox x={144} y={12} w={122} h={98} title="Multiprogram" sub="Keep CPU busy during I/O" p={ORANGE} fontSize={11.5} />
          <HBox x={276} y={12} w={122} h={98} title="Time-Sharing" sub="Fast ms slices • UI feel" p={BLUE} fontSize={11.5} />
          <HBox x={408} y={12} w={126} h={98} title="DOS vs NOS" sub="1 image vs explicit hosts" p={PURPLE} fontSize={11.5} />
          <HBox x={544} y={12} w={124} h={98} title="RTOS" sub="Hard=strict • Soft=grace" p={ROSE} fontSize={12} />
        </svg>
      );
    case 'hd-syscall-trap':
      return (
        <svg viewBox="0 0 680 162" className="w-full">
          <HDefs id="hdsc" />
          <rect x={12} y={8} width={656} height={62} rx={12} fill="#EFF6FF" stroke={BLUE.stroke} strokeDasharray="6 4" strokeWidth={1.6} />
          <text x={24} y={24} fill={BLUE.text} fontSize={10} fontWeight={700} fontFamily="'JetBrains Mono', monospace">USER MODE (Mode Bit = 1)</text>
          <HBox x={28} y={30} w={180} h={32} title="App: read(fd, buf, n)" p={BLUE} fontSize={11.5} />
          <HBox x={472} y={30} w={180} h={32} title="Resume (RAX = bytes)" p={GREEN} fontSize={11.5} />

          <rect x={12} y={88} width={656} height={66} rx={12} fill="#F5F3FF" stroke={PURPLE.stroke} strokeWidth={1.8} />
          <text x={24} y={104} fill={PURPLE.text} fontSize={10} fontWeight={700} fontFamily="'JetBrains Mono', monospace">KERNEL MODE (Mode Bit = 0)</text>
          <HBox x={170} y={110} w={340} h={36} title="IVT Trap → Validate fd/buf → Run VFS Driver" p={PURPLE} fontSize={12} />

          <line x1={120} y1={62} x2={220} y2={108} stroke={ORANGE.stroke} strokeWidth={2.2} markerEnd="url(#hdsc-orange)" />
          <text x={115} y={84} fill={ORANGE.text} fontSize={10} fontWeight={700} fontFamily="'Patrick Hand', cursive">trap (1→0)</text>
          <line x1={460} y1={108} x2={560} y2={62} stroke={GREEN.stroke} strokeWidth={2.2} markerEnd="url(#hdsc-green)" />
          <text x={528} y={84} fill={GREEN.text} fontSize={10} fontWeight={700} fontFamily="'Patrick Hand', cursive">iret (0→1)</text>
        </svg>
      );
    case 'hd-kernel-structures':
      return (
        <svg viewBox="0 0 680 140" className="w-full">
          <HBox x={14} y={12} w={204} h={114} title="Monolithic (Linux)" sub="All in Ring 0 • Fastest • 1 bug=Panic" p={BLUE} />
          <HBox x={238} y={12} w={204} h={114} title="Layered (THE OS)" sub="Strict k→k-1 • Clean debug • Slow" p={GREEN} />
          <HBox x={462} y={12} w={204} h={114} title="Microkernel (QNX)" sub="Minimal Core + IPC • High isolation" p={PURPLE} />
        </svg>
      );
    case 'hd-vm-hypervisors':
      return (
        <svg viewBox="0 0 680 154" className="w-full">
          <HBox x={16} y={12} w={146} h={38} title="Guest VM 1" sub="Linux" p={BLUE} fontSize={12} />
          <HBox x={172} y={12} w={146} h={38} title="Guest VM 2" sub="Windows" p={PURPLE} fontSize={12} />
          <HBox x={16} y={60} w={302} h={38} title="Type-1 Bare-Metal VMM (ESXi/KVM)" p={ORANGE} fontSize={12} />
          <HBox x={16} y={108} w={302} h={34} title="Physical Server Hardware" p={GREEN} fontSize={12} />

          <HBox x={362} y={10} w={302} h={30} title="Guest VM (VirtualBox / VMware)" p={BLUE} fontSize={11.5} />
          <HBox x={362} y={46} w={302} h={30} title="Type-2 Hosted Hypervisor" p={PURPLE} fontSize={11.5} />
          <HBox x={362} y={82} w={302} h={30} title="Host OS (Windows / Linux)" p={ORANGE} fontSize={11.5} />
          <HBox x={362} y={118} w={302} h={26} title="Hardware" p={GREEN} fontSize={11.5} />
        </svg>
      );
    case 'hd-unix-vs-win':
      return (
        <svg viewBox="0 0 680 138" className="w-full">
          <HBox x={16} y={12} w={312} h={114} title="UNIX / POSIX / Linux" sub="Monolithic + LKMs • Inodes • /etc text • fork()+exec()" p={GREEN} />
          <HBox x={352} y={12} w={312} h={114} title="Windows NT Hybrid" sub="HAL + Executive + Win32 • NTFS MFT • CreateProcess()" p={BLUE} />
        </svg>
      );
    case 'hd-process-addr-space':
      return (
        <svg viewBox="0 0 680 156" className="w-full">
          <HDefs id="hdpa" />
          <HBox x={24} y={14} w={180} h={124} title="Program on Disk" sub="Passive binary (ELF/.exe)" p={GREEN} />
          <line x1={206} y1={76} x2={278} y2={76} stroke={ORANGE.stroke} strokeWidth={2.6} markerEnd="url(#hdpa-orange)" />
          <text x={242} y={66} textAnchor="middle" fill={ORANGE.text} fontSize={10.5} fontWeight={700} fontFamily="'Kalam', cursive">exec()</text>
          <rect x={286} y={10} width={368} height={136} rx={14} fill="#F8FAFC" stroke={BLUE.stroke} strokeWidth={2} />
          <text x={470} y={28} textAnchor="middle" fill={BLUE.text} fontSize={12.5} fontWeight={700} fontFamily="'Kalam', cursive">Active Process Address Space</text>
          <HBox x={304} y={35} w={296} h={24} title="Stack  (locals, grows ↓)" p={ROSE} fontSize={11} />
          <HBox x={304} y={65} w={296} h={18} title="free hole" p={{ fill: '#FFFFFF', stroke: '#94A3B8', text: '#64748B' }} dashed fontSize={9.5} />
          <HBox x={304} y={89} w={296} h={24} title="Heap  (malloc/new, grows ↑)" p={ORANGE} fontSize={11} />
          <HBox x={304} y={118} w={144} h={22} title="Data / BSS" p={PURPLE} fontSize={10.5} />
          <HBox x={456} y={118} w={144} h={22} title="Text (R+X)" p={GREEN} fontSize={10.5} />
        </svg>
      );
    case 'hd-fork-zombie-orphan':
      return (
        <svg viewBox="0 0 680 140" className="w-full">
          <HDefs id="hdfz" />
          <HBox x={16} y={42} w={148} h={58} title="Parent fork()" sub="returns childPID" p={BLUE} fontSize={12} />
          <line x1={164} y1={58} x2={216} y2={38} stroke={ROSE.stroke} strokeWidth={2} markerEnd="url(#hdfz-rose)" />
          <line x1={164} y1={84} x2={216} y2={104} stroke={ORANGE.stroke} strokeWidth={2} markerEnd="url(#hdfz-orange)" />
          <HBox x={220} y={12} w={212} h={52} title="Child exits first → ZOMBIE" sub="PCB stays until wait()" p={ROSE} fontSize={11.5} />
          <HBox x={220} y={76} w={212} h={52} title="Parent dies first → ORPHAN" sub="Still running normally" p={ORANGE} fontSize={11.5} />
          <line x1={432} y1={38} x2={474} y2={38} stroke={GREEN.stroke} strokeWidth={2} markerEnd="url(#hdfz-green)" />
          <line x1={432} y1={102} x2={474} y2={102} stroke={BLUE.stroke} strokeWidth={2} markerEnd="url(#hdfz-blue)" />
          <HBox x={478} y={12} w={184} h={52} title="wait() Reaps PCB" p={GREEN} fontSize={11.5} />
          <HBox x={478} y={76} w={184} h={52} title="Adopted by PID 1 (init)" p={BLUE} fontSize={11.5} />
        </svg>
      );
    case 'hd-process-states-7':
      return (
        <svg viewBox="0 0 680 186" className="w-full">
          <HDefs id="hd7" />
          <HBox x={14} y={24} w={86} h={38} title="New" p={GREEN} fontSize={12} />
          <HBox x={144} y={24} w={106} h={38} title="Ready" p={BLUE} fontSize={12} />
          <HBox x={316} y={24} w={110} h={38} title="Running" p={ORANGE} fontSize={12} />
          <HBox x={508} y={24} w={118} h={38} title="Terminated" p={GREEN} fontSize={12} />
          <HBox x={226} y={92} w={140} h={36} title="Waiting / Blocked" p={YELLOW} fontSize={11.5} />
          <HBox x={120} y={142} w={144} h={34} title="Ready Suspend" p={PURPLE} fontSize={11.5} />
          <HBox x={384} y={142} w={150} h={34} title="Blocked Suspend" p={ROSE} fontSize={11.5} />

          <line x1={100} y1={43} x2={142} y2={43} stroke={INK} strokeWidth={1.8} markerEnd="url(#hd7-ink)" />
          <line x1={250} y1={36} x2={314} y2={36} stroke={BLUE.stroke} strokeWidth={1.9} markerEnd="url(#hd7-blue)" />
          <line x1={316} y1={52} x2={252} y2={52} stroke={ORANGE.stroke} strokeWidth={1.7} markerEnd="url(#hd7-orange)" />
          <line x1={426} y1={43} x2={506} y2={43} stroke={GREEN.stroke} strokeWidth={1.8} markerEnd="url(#hd7-green)" />
          <line x1={362} y1={62} x2={326} y2={90} stroke={ORANGE.stroke} strokeWidth={1.7} markerEnd="url(#hd7-orange)" />
          <line x1={250} y1={92} x2={208} y2={64} stroke={BLUE.stroke} strokeWidth={1.7} markerEnd="url(#hd7-blue)" />
          <text x={200} y={84} fill={BLUE.text} fontSize={8.8} fontWeight={700} fontFamily="'Patrick Hand', cursive">I/O done (NEVER→Run!)</text>
          <line x1={192} y1={62} x2={192} y2={140} stroke={PURPLE.stroke} strokeWidth={1.3} strokeDasharray="4 3" markerEnd="url(#hd7-purple)" />
          <line x1={384} y1={159} x2={266} y2={159} stroke={BLUE.stroke} strokeWidth={1.6} markerEnd="url(#hd7-blue)" />
        </svg>
      );
    case 'hd-pcb-fields':
      return (
        <svg viewBox="0 0 680 128" className="w-full">
          <HBox x={14} y={10} w={156} h={48} title="PID / PPID / UID" sub="Identity & Owner" p={BLUE} fontSize={11.5} />
          <HBox x={180} y={10} w={156} h={48} title="Process State" sub="Ready/Wait/Run" p={ORANGE} fontSize={11.5} />
          <HBox x={346} y={10} w={156} h={48} title="PC & Registers" sub="Exact resume point" p={ORANGE} fontSize={11.5} />
          <HBox x={512} y={10} w={154} h={48} title="Scheduling Info" sub="Priority • Queues" p={BLUE} fontSize={11.5} />
          <HBox x={14} y={68} w={210} h={48} title="Memory (CR3 / Limits)" sub="MMU Page Table Base" p={PURPLE} fontSize={11.5} />
          <HBox x={236} y={68} w={210} h={48} title="Accounting Info" sub="CPU time • Quotas" p={GREEN} fontSize={11.5} />
          <HBox x={458} y={68} w={208} h={48} title="Open Files / I/O" sub="FD table • Devices" p={GREEN} fontSize={11.5} />
        </svg>
      );
    case 'hd-context-switch':
      return (
        <svg viewBox="0 0 680 132" className="w-full">
          <HDefs id="hdcs" />
          <HBox x={16} y={16} w={140} h={48} title="P0 Running" p={BLUE} fontSize={12} />
          <line x1={156} y1={40} x2={182} y2={62} stroke={ORANGE.stroke} strokeWidth={2} markerEnd="url(#hdcs-orange)" />
          <HBox x={184} y={44} w={144} h={48} title="Save → PCB0" sub="Pure overhead!" p={ORANGE} fontSize={12} />
          <line x1={328} y1={68} x2={350} y2={68} stroke={INK} strokeWidth={2} markerEnd="url(#hdcs-ink)" />
          <HBox x={352} y={44} w={144} h={48} title="Load ← PCB1" sub="Reload CR3/TLB" p={PURPLE} fontSize={12} />
          <line x1={496} y1={72} x2={522} y2={92} stroke={GREEN.stroke} strokeWidth={2} markerEnd="url(#hdcs-green)" />
          <HBox x={524} y={68} w={140} h={48} title="P1 Running" p={GREEN} fontSize={12} />
        </svg>
      );
    case 'hd-process-vs-thread':
      return (
        <svg viewBox="0 0 680 132" className="w-full">
          <HBox x={16} y={14} w={280} h={104} title="Single-Threaded Process" sub="1 Shared Space + 1 Stack & 1 PC" p={BLUE} />
          <rect x={320} y={10} width={344} height={112} rx={13} fill="#F0FDF4" stroke={GREEN.stroke} strokeWidth={2} />
          <text x={492} y={28} textAnchor="middle" fill={GREEN.text} fontSize={12} fontWeight={700} fontFamily="'Kalam', cursive">Multi-Threaded Process (Same CR3!)</text>
          <HBox x={336} y={35} w={312} h={30} title="SHARED: Code • Data • Heap • FDs" p={GREEN} fontSize={11} />
          <HBox x={336} y={73} w={96} h={40} title="T1" sub="PC+Stack" p={ORANGE} fontSize={11} />
          <HBox x={444} y={73} w={96} h={40} title="T2" sub="PC+Stack" p={BLUE} fontSize={11} />
          <HBox x={552} y={73} w={96} h={40} title="T3" sub="PC+Stack" p={PURPLE} fontSize={11} />
        </svg>
      );
    case 'hd-thread-models':
      return (
        <svg viewBox="0 0 680 136" className="w-full">
          {[
            { x: 16, title: 'N : 1 (Many→One)', sub: 'No SMP • 1 block stops all', p: ROSE, u: 3, k: 1, e: [[0,0],[1,0],[2,0]] },
            { x: 238, title: '1 : 1 (Linux/Win)', sub: 'True multicore SMP ✓', p: GREEN, u: 3, k: 3, e: [[0,0],[1,1],[2,2]] },
            { x: 460, title: 'M : N (Go Runtime)', sub: 'Pool of K threads', p: PURPLE, u: 4, k: 2, e: [[0,0],[1,0],[2,1],[3,1]] },
          ].map((m) => {
            const ux = (i: number) => m.x + 28 + (i * 148) / (m.u - 1);
            const kx = (i: number) => m.k === 1 ? m.x + 102 : m.x + 50 + (i * 104) / (m.k - 1);
            return (
              <g key={m.title}>
                <rect x={m.x} y={8} width={204} height={118} rx={12} fill="#FFFFFF" stroke={m.p.stroke} strokeWidth={1.8} />
                <text x={m.x + 102} y={24} textAnchor="middle" fill={m.p.text} fontSize={11.5} fontWeight={700} fontFamily="'Kalam', cursive">{m.title}</text>
                {m.e.map(([a, b], i) => <line key={i} x1={ux(a)} y1={48} x2={kx(b)} y2={84} stroke={m.p.stroke} strokeWidth={1.7} />)}
                {Array.from({ length: m.u }).map((_, i) => <circle key={i} cx={ux(i)} cy={45} r={8} fill={BLUE.fill} stroke={BLUE.stroke} strokeWidth={1.6} />)}
                {Array.from({ length: m.k }).map((_, i) => <rect key={i} x={kx(i) - 9} y={82} width={18} height={16} rx={4} fill={m.p.fill} stroke={m.p.stroke} strokeWidth={1.6} />)}
                <text x={m.x + 102} y={116} textAnchor="middle" fill={MUTED} fontSize={9.2} fontFamily="'Patrick Hand', cursive">{m.sub}</text>
              </g>
            );
          })}
        </svg>
      );
    case 'hd-cpu-io-burst':
      return (
        <svg viewBox="0 0 680 100" className="w-full">
          <text x={18} y={18} fill={ORANGE.text} fontSize={11} fontWeight={700} fontFamily="'Kalam', cursive">CPU-Bound (long compute bursts)</text>
          <rect x={18} y={24} width={220} height={22} rx={5} fill={ORANGE.fill} stroke={ORANGE.stroke} strokeWidth={1.6} />
          <rect x={244} y={24} width={34} height={22} rx={5} fill={GREEN.fill} stroke={GREEN.stroke} strokeWidth={1.6} />
          <rect x={284} y={24} width={240} height={22} rx={5} fill={ORANGE.fill} stroke={ORANGE.stroke} strokeWidth={1.6} />
          <rect x={530} y={24} width={34} height={22} rx={5} fill={GREEN.fill} stroke={GREEN.stroke} strokeWidth={1.6} />
          <text x={18} y={66} fill={BLUE.text} fontSize={11} fontWeight={700} fontFamily="'Kalam', cursive">I/O-Bound (many tiny CPU bursts + long I/O waits)</text>
          {[18, 178, 338, 498].map((x) => (
            <g key={x}>
              <rect x={x} y={72} width={36} height={20} rx={5} fill={BLUE.fill} stroke={BLUE.stroke} strokeWidth={1.5} />
              <rect x={x + 42} y={72} width={110} height={20} rx={5} fill={GREEN.fill} stroke={GREEN.stroke} strokeWidth={1.5} />
            </g>
          ))}
        </svg>
      );
    case 'hd-scheduler-queues':
      return (
        <svg viewBox="0 0 680 128" className="w-full">
          <HDefs id="hdsq" />
          <HBox x={14} y={16} w={132} h={42} title="Job Queue" sub="Long-Term" p={PURPLE} fontSize={11.5} />
          <HBox x={176} y={16} w={144} h={42} title="Ready Queue" sub="Short-Term" p={BLUE} fontSize={11.5} />
          <HBox x={356} y={16} w={132} h={42} title="CPU Core" sub="Dispatcher" p={ORANGE} fontSize={12} />
          <HBox x={524} y={16} w={140} h={42} title="Exit / Done" p={GREEN} fontSize={11.5} />
          <HBox x={222} y={78} w={252} h={38} title="I/O Queues & Time-Slice Feedback" sub="Linked PCB pointers (zero copying)" p={YELLOW} fontSize={11} />
          <line x1={146} y1={37} x2={174} y2={37} stroke={INK} strokeWidth={1.8} markerEnd="url(#hdsq-ink)" />
          <line x1={320} y1={37} x2={354} y2={37} stroke={BLUE.stroke} strokeWidth={1.8} markerEnd="url(#hdsq-blue)" />
          <line x1={488} y1={37} x2={522} y2={37} stroke={GREEN.stroke} strokeWidth={1.8} markerEnd="url(#hdsq-green)" />
          <line x1={422} y1={58} x2={402} y2={76} stroke={ORANGE.stroke} strokeWidth={1.6} markerEnd="url(#hdsq-orange)" />
          <line x1={262} y1={78} x2={242} y2={60} stroke={BLUE.stroke} strokeWidth={1.6} markerEnd="url(#hdsq-blue)" />
        </svg>
      );
    case 'hd-three-schedulers':
      return (
        <svg viewBox="0 0 680 112" className="w-full">
          <HBox x={14} y={10} w={206} h={92} title="Long-Term (Job)" sub="Seconds–Min • Controls multiprogramming" p={PURPLE} />
          <HBox x={237} y={10} w={206} h={92} title="Medium-Term (Swap)" sub="RAM pressure • Swap Out / In" p={ORANGE} />
          <HBox x={460} y={10} w={206} h={92} title="Short-Term (CPU)" sub="10–100 ms • Picks next Ready PCB" p={BLUE} />
        </svg>
      );
    case 'hd-gantt-rr2':
      return <HandGantt maxT={9} rows={[{ title: 'RR (q = 2): P1(0,5), P2(1,4)', badge: 'Avg TAT=8.0 | WT=3.5 | RT=0.5', badgePal: BLUE, slices: [{ label: 'P1', s: 0, e: 2, pal: BLUE }, { label: 'P2', s: 2, e: 4, pal: GREEN }, { label: 'P1', s: 4, e: 6, pal: BLUE }, { label: 'P2', s: 6, e: 8, pal: GREEN }, { label: 'P1', s: 8, e: 9, pal: BLUE }] }]} h={76} />;
    case 'hd-gantt-fcfs-convoy':
      return <HandGantt maxT={30} rows={[
        { title: 'Convoy: P1(24) → P2(3) → P3(3)', badge: 'Avg WT = 17.0 ms (Slow!)', badgePal: ROSE, slices: [{ label: 'P1 (24)', s: 0, e: 24, pal: ROSE }, { label: 'P2', s: 24, e: 27, pal: BLUE }, { label: 'P3', s: 27, e: 30, pal: GREEN }] },
        { title: 'Short First: P2(3) → P3(3) → P1(24)', badge: 'Avg WT = 3.0 ms (5.7×!)', badgePal: GREEN, slices: [{ label: 'P2', s: 0, e: 3, pal: BLUE }, { label: 'P3', s: 3, e: 6, pal: GREEN }, { label: 'P1 (24)', s: 6, e: 30, pal: ORANGE }] },
      ]} />;
    case 'hd-gantt-sjf-srtf':
      return <HandGantt maxT={16} rows={[
        { title: 'Non-Preemptive SJF', badge: 'Avg TAT=8.0 | WT=4.0 ms', badgePal: BLUE, slices: [{ label: 'P1', s: 0, e: 7, pal: BLUE }, { label: 'P3', s: 7, e: 8, pal: PURPLE }, { label: 'P2', s: 8, e: 12, pal: GREEN }, { label: 'P4', s: 12, e: 16, pal: ORANGE }] },
        { title: 'Preemptive SRTF (Optimal)', badge: 'Avg TAT=7.0 | WT=3.0 ms ✓', badgePal: GREEN, slices: [{ label: 'P1', s: 0, e: 2, pal: BLUE }, { label: 'P2', s: 2, e: 4, pal: GREEN }, { label: 'P3', s: 4, e: 5, pal: PURPLE }, { label: 'P2', s: 5, e: 7, pal: GREEN }, { label: 'P4', s: 7, e: 11, pal: ORANGE }, { label: 'P1', s: 11, e: 16, pal: BLUE }] },
      ]} />;
    case 'hd-gantt-rr4':
      return <HandGantt maxT={11} rows={[{ title: 'RR (q = 4): P1(0,5), P2(1,3), P3(2,1), P4(3,2)', badge: 'TAT=7.50 | WT=4.75 | RT=3.25', badgePal: PURPLE, slices: [{ label: 'P1', s: 0, e: 4, pal: BLUE }, { label: 'P2', s: 4, e: 7, pal: GREEN }, { label: 'P3', s: 7, e: 8, pal: PURPLE }, { label: 'P4', s: 8, e: 10, pal: ORANGE }, { label: 'P1', s: 10, e: 11, pal: BLUE }] }]} h={76} />;
    case 'hd-preemptive-events':
      return (
        <svg viewBox="0 0 680 112" className="w-full">
          <HBox x={16} y={14} w={312} h={86} title="Non-Preemptive (#1 & #4 Only)" sub="#1 Run→Wait (I/O)  •  #4 Run→Exit" p={BLUE} />
          <HBox x={352} y={14} w={312} h={86} title="Preemptive (ALL 4 Events)" sub="+ #2 Timer/Preempt  •  #3 I/O Wakeup" p={ORANGE} />
        </svg>
      );
    case 'hd-smp-affinity':
      return (
        <svg viewBox="0 0 680 120" className="w-full">
          <HDefs id="hdsm" />
          <HBox x={16} y={14} w={196} h={92} title="Core 0 (Warm L1/L2)" sub="Queue: T1, T2, T3, T4" p={GREEN} />
          <HBox x={242} y={26} w={196} h={68} title="Push / Pull Balance" sub="Soft vs Hard Affinity" p={PURPLE} />
          <HBox x={468} y={14} w={196} h={92} title="Core 1 (Idle / Light)" sub="Steals work (NUMA-aware)" p={BLUE} />
          <line x1={212} y1={60} x2={240} y2={60} stroke={ORANGE.stroke} strokeWidth={2} markerEnd="url(#hdsm-orange)" />
          <line x1={438} y1={60} x2={466} y2={60} stroke={BLUE.stroke} strokeWidth={2} markerEnd="url(#hdsm-blue)" />
        </svg>
      );
    case 'hd-gantt-rm-edf':
      return <HandGantt maxT={85} rows={[
        { title: 'RM (Static: T1 always > T2)', badge: 'FAIL! T2 hits 30/35 at t=80', badgePal: ROSE, slices: [{ label: 'T1', s: 0, e: 25, pal: BLUE }, { label: 'T2 (25/35)', s: 25, e: 50, pal: ORANGE }, { label: 'T1', s: 50, e: 75, pal: BLUE }, { label: 'T2✗', s: 75, e: 80, pal: ROSE }] },
        { title: 'EDF (Dynamic: Nearest Deadline)', badge: 'PASS! T2@60, T1@85 ✓', badgePal: GREEN, slices: [{ label: 'T1 (d=50)', s: 0, e: 25, pal: BLUE }, { label: 'T2 (d=80<100)', s: 25, e: 60, pal: GREEN }, { label: 'T1 (d=100)', s: 60, e: 85, pal: PURPLE }] },
      ]} />;
    case 'hd-race-counter':
      return (
        <svg viewBox="0 0 680 124" className="w-full">
          <HBox x={14} y={10} w={396} h={104} title="Lost Update (counter = 5 → Expected 5, Gets 6!)" sub="T_A reads 5 → T_B reads 5, writes 4 → T_A writes stale 6!" p={ROSE} fontSize={12} />
          <HBox x={428} y={10} w={238} h={104} title="4 CS Sections" sub="Entry → Critical → Exit → Remainder" p={GREEN} />
        </svg>
      );
    case 'hd-hw-tsl-cas':
      return (
        <svg viewBox="0 0 680 116" className="w-full">
          <HBox x={14} y={12} w={204} h={92} title="cli / sti" sub="1 core only • Fails SMP!" p={ROSE} />
          <HBox x={238} y={12} w={204} h={92} title="TestAndSet (TSL)" sub="Atomic read old + set true" p={ORANGE} />
          <HBox x={462} y={12} w={204} h={92} title="CompareAndSwap" sub="Swap iff *ptr == expected" p={GREEN} />
        </svg>
      );
    case 'hd-peterson':
      return (
        <svg viewBox="0 0 680 118" className="w-full">
          <HDefs id="hdp" />
          <HBox x={16} y={20} w={194} h={76} title="1. flag[i] = true" sub="Declare intent" p={BLUE} />
          <line x1={210} y1={58} x2={236} y2={58} stroke={INK} strokeWidth={2} markerEnd="url(#hdp-ink)" />
          <HBox x={240} y={20} w={194} h={76} title="2. turn = j" sub="Polite tie-break" p={PURPLE} />
          <line x1={434} y1={58} x2={460} y2={58} stroke={INK} strokeWidth={2} markerEnd="url(#hdp-ink)" />
          <HBox x={464} y={20} w={200} h={76} title="3. while(flag[j] && turn==j)" sub="ME + Prog + BW ✓" p={GREEN} fontSize={11.5} />
        </svg>
      );
    case 'hd-producer-consumer':
      return (
        <svg viewBox="0 0 680 124" className="w-full">
          <HDefs id="hdpc" />
          <HBox x={14} y={16} w={190} h={86} title="Producer" sub="wait(empty) → wait(mutex)" p={BLUE} />
          <HBox x={236} y={24} w={208} h={70} title="Buffer[0..N−1]" sub="empty=N • full=0 • mutex=1" p={ORANGE} />
          <HBox x={476} y={16} w={190} h={86} title="Consumer" sub="wait(full) → wait(mutex)" p={GREEN} />
          <line x1={204} y1={59} x2={234} y2={59} stroke={BLUE.stroke} strokeWidth={2} markerEnd="url(#hdpc-blue)" />
          <line x1={444} y1={59} x2={474} y2={59} stroke={GREEN.stroke} strokeWidth={2} markerEnd="url(#hdpc-green)" />
        </svg>
      );
    case 'hd-semaphore-queue':
      return (
        <svg viewBox="0 0 680 120" className="w-full">
          <HBox x={14} y={14} w={204} h={90} title="wait(S) [P]" sub="S-- ; if S<0 → block()" p={ORANGE} />
          <HBox x={238} y={14} w={204} h={90} title="S = −3  |  PCB List" sub="|-3| = 3 sleeping (0% CPU)" p={PURPLE} />
          <HBox x={462} y={14} w={204} h={90} title="signal(S) [V]" sub="S++ ; if S<=0 → wakeup()" p={GREEN} />
        </svg>
      );
    case 'hd-monitor-msg':
      return (
        <svg viewBox="0 0 680 120" className="w-full">
          <HBox x={16} y={14} w={316} h={92} title="Monitor (1 Thread Active)" sub="Hoare: immediate (if)  •  Mesa: while()" p={PURPLE} />
          <HBox x={348} y={14} w={316} h={92} title="Message Passing (send/recv)" sub="Direct vs Mailbox • Rendezvous=sync" p={BLUE} />
        </svg>
      );
    case 'hd-readers-writers':
      return (
        <svg viewBox="0 0 680 120" className="w-full">
          <HBox x={16} y={14} w={204} h={90} title="Readers (parallel!)" sub="1st locks rw • last unlocks" p={BLUE} />
          <HBox x={238} y={14} w={204} h={90} title="Shared DB (rw_mutex)" sub="+ Fair Turnstile stops starve" p={PURPLE} />
          <HBox x={460} y={14} w={204} h={90} title="Writer (exclusive)" sub="Needs read_count == 0" p={ORANGE} />
        </svg>
      );
    case 'hd-dining-philosophers': {
      const cx = 148;
      const cy = 78;
      const angles = [0, 1, 2, 3, 4].map((i) => (-90 + i * 72) * (Math.PI / 180));
      return (
        <svg viewBox="0 0 680 156" className="w-full">
          <circle cx={cx} cy={cy} r={54} fill={YELLOW.fill} stroke={INK} strokeWidth={1.8} strokeDasharray="4 3" />
          <text x={cx} y={cy + 4} textAnchor="middle" fill={ROSE.text} fontSize={10} fontWeight={700} fontFamily="'Kalam', cursive">Circular Wait!</text>
          {angles.map((a, i) => {
            const ca = (-90 + i * 72 + 36) * (Math.PI / 180);
            return (
              <g key={i}>
                <line x1={cx + 32 * Math.cos(ca)} y1={cy + 32 * Math.sin(ca)} x2={cx + 50 * Math.cos(ca)} y2={cy + 50 * Math.sin(ca)} stroke={ORANGE.stroke} strokeWidth={3} strokeLinecap="round" />
                <circle cx={cx + 54 * Math.cos(a)} cy={cy + 54 * Math.sin(a)} r={14} fill={BLUE.fill} stroke={BLUE.stroke} strokeWidth={1.8} />
                <text x={cx + 54 * Math.cos(a)} y={cy + 54 * Math.sin(a) + 4} textAnchor="middle" fill={BLUE.text} fontSize={10} fontWeight={700} fontFamily="'Kalam', cursive">P{i}</text>
              </g>
            );
          })}
          <HBox x={286} y={14} w={378} h={38} title="Fix 1: Room Semaphore ≤ 4 (N − 1)" p={GREEN} fontSize={12} />
          <HBox x={286} y={60} w={378} h={38} title="Fix 2: Monitor Both-or-None Pickup" p={PURPLE} fontSize={12} />
          <HBox x={286} y={106} w={378} h={38} title="Fix 3: Asymmetric (Even L→R, Odd R→L)" p={BLUE} fontSize={12} />
        </svg>
      );
    }
    case 'hd-deadlock-rag':
      return (
        <svg viewBox="0 0 680 144" className="w-full">
          <HDefs id="hdrg" />
          <text x={170} y={18} textAnchor="middle" fill={ROSE.text} fontSize={12} fontWeight={700} fontFamily="'Kalam', cursive">1 Instance → DEFINITE Deadlock</text>
          <circle cx={78} cy={78} r={20} fill={BLUE.fill} stroke={BLUE.stroke} strokeWidth={2} /><text x={78} y={82} textAnchor="middle" fill={BLUE.text} fontSize={11} fontWeight={700}>P1</text>
          <circle cx={262} cy={78} r={20} fill={BLUE.fill} stroke={BLUE.stroke} strokeWidth={2} /><text x={262} y={82} textAnchor="middle" fill={BLUE.text} fontSize={11} fontWeight={700}>P2</text>
          <rect x={144} y={32} width={52} height={28} rx={6} fill={ORANGE.fill} stroke={ORANGE.stroke} strokeWidth={1.8} /><circle cx={170} cy={46} r={3.5} fill={ORANGE.text} />
          <rect x={144} y={96} width={52} height={28} rx={6} fill={ROSE.fill} stroke={ROSE.stroke} strokeWidth={1.8} /><circle cx={170} cy={110} r={3.5} fill={ROSE.text} />
          <line x1={144} y1={46} x2={96} y2={68} stroke={BLUE.stroke} strokeWidth={1.8} markerEnd="url(#hdrg-blue)" />
          <line x1={96} y1={88} x2={144} y2={110} stroke={ROSE.stroke} strokeWidth={1.8} markerEnd="url(#hdrg-rose)" />
          <line x1={196} y1={110} x2={244} y2={88} stroke={BLUE.stroke} strokeWidth={1.8} markerEnd="url(#hdrg-blue)" />
          <line x1={244} y1={68} x2={196} y2={46} stroke={ROSE.stroke} strokeWidth={1.8} markerEnd="url(#hdrg-rose)" />
          <HBox x={356} y={24} w={308} h={100} title="Multi-Instance Cycle ≠ Always Deadlock" sub="Outside process P3 can exit & release a dot!" p={GREEN} />
        </svg>
      );
    case 'hd-coffman-wheel':
      return (
        <svg viewBox="0 0 680 112" className="w-full">
          <HBox x={12} y={12} w={156} h={88} title="1. Mutual Exclusion" sub="Spool / read-only" p={GREEN} fontSize={11.5} />
          <HBox x={178} y={12} w={156} h={88} title="2. Hold & Wait" sub="All-or-nothing upfront" p={ORANGE} fontSize={11.5} />
          <HBox x={344} y={12} w={156} h={88} title="3. No Preemption" sub="Rollback CPU/RAM" p={PURPLE} fontSize={11.5} />
          <HBox x={510} y={12} w={158} h={88} title="4. Circular Wait ★" sub="F(Ri) < F(Rj) order!" p={BLUE} fontSize={11.5} />
        </svg>
      );
    case 'hd-safe-unsafe-euler':
      return (
        <svg viewBox="0 0 680 128" className="w-full">
          <rect x={24} y={12} width={632} height={104} rx={24} fill={GREEN.fill} stroke={GREEN.stroke} strokeWidth={2} />
          <text x={156} y={56} textAnchor="middle" fill={GREEN.text} fontSize={14} fontWeight={700} fontFamily="'Kalam', cursive">SAFE SPACE</text>
          <text x={156} y={76} textAnchor="middle" fill={INK} fontSize={10.5} fontFamily="'Patrick Hand', cursive">Banker&apos;s keeps OS here ✓</text>
          <rect x={300} y={20} width={344} height={88} rx={18} fill={YELLOW.fill} stroke={YELLOW.stroke} strokeWidth={2} />
          <text x={392} y={56} textAnchor="middle" fill={YELLOW.text} fontSize={13} fontWeight={700} fontFamily="'Kalam', cursive">UNSAFE</text>
          <text x={392} y={76} textAnchor="middle" fill={INK} fontSize={10} fontFamily="'Patrick Hand', cursive">Deadlock possible</text>
          <ellipse cx={548} cy={64} rx={78} ry={34} fill={ROSE.fill} stroke={ROSE.stroke} strokeWidth={2} />
          <text x={548} y={68} textAnchor="middle" fill={ROSE.text} fontSize={12} fontWeight={700} fontFamily="'Kalam', cursive">DEADLOCK</text>
        </svg>
      );
    case 'hd-bankers-trace':
      return (
        <svg viewBox="0 0 680 96" className="w-full">
          <HDefs id="hdbk" />
          {[
            { x: 10, t: 'P1', s: '(3,3,2)→(5,3,2)' },
            { x: 146, t: 'P3', s: '→ (7,4,3)' },
            { x: 282, t: 'P4', s: '→ (7,4,5)' },
            { x: 418, t: 'P0', s: '→ (7,5,5)' },
            { x: 554, t: 'P2', s: '→ (10,5,7)' },
          ].map((st, idx) => (
            <g key={st.t}>
              <HBox x={st.x} y={14} w={116} h={64} title={`${idx + 1}. ${st.t}`} sub={st.s} p={GREEN} fontSize={12.5} />
              {idx < 4 && <line x1={st.x + 116} y1={46} x2={st.x + 134} y2={46} stroke={GREEN.stroke} strokeWidth={2} markerEnd="url(#hdbk-green)" />}
            </g>
          ))}
        </svg>
      );
    case 'hd-wfg-recovery':
      return (
        <svg viewBox="0 0 680 118" className="w-full">
          <HDefs id="hdwf" />
          <HBox x={16} y={16} w={196} h={84} title="Wait-For Graph" sub="Collapse R nodes • O(n²)" p={ORANGE} />
          <line x1={212} y1={58} x2={238} y2={58} stroke={ROSE.stroke} strokeWidth={2} markerEnd="url(#hdwf-rose)" />
          <HBox x={242} y={16} w={196} h={84} title="Abort Victim(s)" sub="All or 1-by-1 kill" p={ROSE} />
          <HBox x={464} y={16} w={200} h={84} title="Preempt + Rollback" sub="Safe checkpoint + anti-starve" p={PURPLE} />
        </svg>
      );
    case 'hd-detection-trace':
      return (
        <svg viewBox="0 0 680 96" className="w-full">
          <HBox x={16} y={14} w={204} h={68} title="P0 finishes ✓" sub="Req(0,0,0)≤(0,0,0) → Work(0,1,0)" p={GREEN} fontSize={12} />
          <HBox x={238} y={14} w={204} h={68} title="P1 BLOCKED ✗" sub="Req (2,0,2) > Work (0,1,0)" p={ROSE} fontSize={12} />
          <HBox x={460} y={14} w={204} h={68} title="P2 BLOCKED ✗" sub="Req (0,0,1) > Work (0,1,0)" p={ROSE} fontSize={12} />
        </svg>
      );
    case 'hd-mmu-relocation':
      return (
        <svg viewBox="0 0 680 120" className="w-full">
          <HDefs id="hdmm" />
          <HBox x={16} y={24} w={132} h={56} title="CPU L = 346" p={BLUE} fontSize={12} />
          <HBox x={182} y={24} w={156} h={56} title="346 < Limit(4000)?" sub="No → Seg Fault!" p={PURPLE} fontSize={11.5} />
          <HBox x={372} y={24} w={144} h={56} title="MMU + Base" sub="+ 14000" p={ORANGE} fontSize={12} />
          <HBox x={548} y={24} w={116} h={56} title="RAM 14346" p={GREEN} fontSize={12} />
          <line x1={148} y1={52} x2={180} y2={52} stroke={INK} strokeWidth={2} markerEnd="url(#hdmm-ink)" />
          <line x1={338} y1={52} x2={370} y2={52} stroke={GREEN.stroke} strokeWidth={2} markerEnd="url(#hdmm-green)" />
          <line x1={516} y1={52} x2={546} y2={52} stroke={ORANGE.stroke} strokeWidth={2} markerEnd="url(#hdmm-orange)" />
        </svg>
      );
    case 'hd-fit-strategies':
      return (
        <svg viewBox="0 0 680 118" className="w-full">
          <HBox x={14} y={12} w={206} h={94} title="First-Fit" sub="P1→500, P2→600, P3→288 • P4 WAITS" p={ORANGE} />
          <HBox x={237} y={12} w={206} h={94} title="Best-Fit ✓" sub="P1→300, P2→500, P3→200, P4→600" p={GREEN} />
          <HBox x={460} y={12} w={206} h={94} title="Worst-Fit" sub="P1→600, P2→500, P3→388 • P4 WAITS" p={ROSE} />
        </svg>
      );
    case 'hd-mft-mvt':
      return (
        <svg viewBox="0 0 680 116" className="w-full">
          <HBox x={16} y={12} w={314} h={92} title="Fixed Partitions (MFT)" sub="Static boot slots • INTERNAL Frag • Cap = N jobs" p={PURPLE} />
          <HBox x={350} y={12} w={314} h={92} title="Variable Partitions (MVT)" sub="Exact dynamic carve • EXTERNAL Frag holes" p={BLUE} />
        </svg>
      );
    case 'hd-fragmentation-compact':
      return (
        <svg viewBox="0 0 680 116" className="w-full">
          <HDefs id="hdfc" />
          <HBox x={16} y={14} w={290} h={40} title="[OS][P1][20M][P2][15M][P3][25M]" p={ROSE} fontSize={11.5} />
          <line x1={306} y1={34} x2={364} y2={34} stroke={GREEN.stroke} strokeWidth={2.2} markerEnd="url(#hdfc-green)" />
          <HBox x={368} y={14} w={296} h={40} title="[OS][P1][P2][P3][ Free 60M ✓ ]" p={GREEN} fontSize={11.5} />
          <text x={340} y={84} textAnchor="middle" fill={INK} fontSize={12} fontFamily="'Patrick Hand', cursive">Compaction needs Exec-Time binding! Knuth 50% Rule: ~1/3 RAM lost to external holes.</text>
        </svg>
      );
    case 'hd-paging-9000':
      return (
        <svg viewBox="0 0 680 128" className="w-full">
          <HDefs id="hdpg" />
          <HBox x={16} y={24} w={84} h={52} title="p = 2" sub="9000÷4096" p={BLUE} fontSize={11.5} />
          <HBox x={106} y={24} w={88} h={52} title="d = 808" sub="mod 4096" p={ORANGE} fontSize={11.5} />
          <HBox x={246} y={20} w={172} h={60} title="Page Table [2]" sub="maps → Frame f = 6" p={PURPLE} fontSize={12} />
          <HBox x={470} y={24} w={92} h={52} title="f = 6" sub="24576" p={GREEN} fontSize={11.5} />
          <HBox x={568} y={24} w={92} h={52} title="d = 808" sub="= 25384 ✓" p={ORANGE} fontSize={11.5} />
          <line x1={196} y1={50} x2={244} y2={50} stroke={BLUE.stroke} strokeWidth={1.8} markerEnd="url(#hdpg-blue)" />
          <line x1={418} y1={50} x2={468} y2={50} stroke={GREEN.stroke} strokeWidth={1.8} markerEnd="url(#hdpg-green)" />
          <path d="M 150 76 Q 380 126 612 78" fill="none" stroke={ORANGE.stroke} strokeWidth={1.8} strokeDasharray="5 3" markerEnd="url(#hdpg-orange)" />
        </svg>
      );
    case 'hd-tlb-lookup':
      return (
        <svg viewBox="0 0 680 128" className="w-full">
          <HDefs id="hdtl" />
          <HBox x={14} y={38} w={118} h={48} title="Page p" p={BLUE} fontSize={12} />
          <HBox x={176} y={10} w={218} h={46} title="TLB Hit (98%)" sub="20 + 100 = 120 ns" p={GREEN} fontSize={11.5} />
          <HBox x={176} y={68} w={218} h={46} title="TLB Miss (2%)" sub="20 + 2×100 = 220 ns" p={ORANGE} fontSize={11.5} />
          <HBox x={442} y={32} w={222} h={60} title="EAT = 122 ns ✓" sub="Check R/W/X + Valid bit" p={PURPLE} fontSize={12.5} />
          <line x1={132} y1={52} x2={174} y2={33} stroke={GREEN.stroke} strokeWidth={1.8} markerEnd="url(#hdtl-green)" />
          <line x1={132} y1={70} x2={174} y2={91} stroke={ORANGE.stroke} strokeWidth={1.8} markerEnd="url(#hdtl-orange)" />
          <line x1={394} y1={33} x2={440} y2={54} stroke={GREEN.stroke} strokeWidth={1.8} markerEnd="url(#hdtl-green)" />
          <line x1={394} y1={91} x2={440} y2={70} stroke={ORANGE.stroke} strokeWidth={1.8} markerEnd="url(#hdtl-orange)" />
        </svg>
      );
    case 'hd-demand-paging-pte':
      return (
        <svg viewBox="0 0 680 96" className="w-full">
          <HBox x={16} y={18} w={162} h={58} title="Frame # (f)" sub="DRAM slot" p={BLUE} fontSize={11.5} />
          <HBox x={188} y={18} w={118} h={58} title="V (0 / 1)" sub="In RAM?" p={ROSE} fontSize={11.5} />
          <HBox x={316} y={18} w={114} h={58} title="R (Ref)" sub="Accessed" p={PURPLE} fontSize={11.5} />
          <HBox x={440} y={18} w={114} h={58} title="M (Dirty)" sub="Modified" p={ORANGE} fontSize={11.5} />
          <HBox x={564} y={18} w={100} h={58} title="R/W/X" sub="Perms" p={GREEN} fontSize={11.5} />
        </svg>
      );
    case 'hd-page-fault-steps':
      return (
        <svg viewBox="0 0 680 100" className="w-full">
          <HDefs id="hdpf" />
          {[
            { x: 10, t: '1. Trap V=0', p: ROSE },
            { x: 146, t: '2. Check VMA', p: PURPLE },
            { x: 282, t: '3. Free Frame', p: ORANGE },
            { x: 418, t: '4. Swap Read', p: BLUE },
            { x: 554, t: '5-6. V=1 Retry', p: GREEN },
          ].map((s, idx) => (
            <g key={s.t}>
              <HBox x={s.x} y={20} w={116} h={56} title={s.t} p={s.p} fontSize={11} />
              {idx < 4 && <line x1={s.x + 116} y1={48} x2={s.x + 134} y2={48} stroke={INK} strokeWidth={1.8} markerEnd="url(#hdpf-ink)" />}
            </g>
          ))}
        </svg>
      );
    case 'hd-thrashing-curve':
      return (
        <svg viewBox="0 0 680 144" className="w-full">
          <line x1={54} y1={116} x2={644} y2={116} stroke={INK} strokeWidth={1.8} />
          <line x1={54} y1={16} x2={54} y2={116} stroke={INK} strokeWidth={1.8} />
          <path d="M 60 110 Q 190 22 336 26 Q 380 28 400 72 Q 422 108 624 112" fill="none" stroke={BLUE.stroke} strokeWidth={3.2} strokeLinecap="round" />
          <line x1={374} y1={18} x2={374} y2={116} stroke={ROSE.stroke} strokeDasharray="5 4" strokeWidth={2} />
          <text x={386} y={36} fill={ROSE.text} fontSize={12} fontWeight={700} fontFamily="'Kalam', cursive">Thrashing Cliff (Σ WSS &gt; RAM!)</text>
          <text x={349} y={136} textAnchor="middle" fill={INK} fontSize={11} fontFamily="'Patrick Hand', cursive">Degree of Multiprogramming →</text>
        </svg>
      );
    case 'hd-fifo-opt-frames':
      return (
        <div className="space-y-3">
          <HandFrameGrid title="FIFO (3 Frames) — Evicts Oldest" refs={REF_20} k={3} algo="fifo" accent={ROSE} />
          <HandFrameGrid title="Optimal (3 Frames) — Evicts Farthest Future" refs={REF_20} k={3} algo="opt" accent={GREEN} />
        </div>
      );
    case 'hd-belady-frames':
      return (
        <div className="space-y-3">
          <HandFrameGrid title="FIFO With 3 Frames (9 Faults)" refs={REF_BEL} k={3} algo="fifo" accent={GREEN} />
          <HandFrameGrid title="FIFO With 4 Frames (10 Faults — Belady's Anomaly!)" refs={REF_BEL} k={4} algo="fifo" accent={ROSE} />
        </div>
      );
    case 'hd-lru-frames':
      return <HandFrameGrid title="LRU (3 Frames) — Evicts Least Recently Used" refs={REF_20} k={3} algo="lru" accent={BLUE} />;
    case 'hd-clock-nru':
      return (
        <svg viewBox="0 0 680 128" className="w-full">
          <HBox x={16} y={14} w={296} h={100} title="Second-Chance (Clock)" sub="R=1 → clear R=0 & advance hand  |  R=0 → EVICT!" p={BLUE} />
          <HBox x={336} y={14} w={328} h={100} title="NRU 4 Classes (R, M)" sub="C0(0,0) Best → C1(0,1) → C2(1,0) → C3(1,1) Keep" p={PURPLE} />
        </svg>
      );
    case 'hd-io-polling-irq':
      return (
        <svg viewBox="0 0 680 118" className="w-full">
          <HBox x={14} y={14} w={318} h={90} title="Polling (Busy-Wait)" sub="while(status & BUSY) spin • 100% CPU waste" p={ORANGE} />
          <HBox x={348} y={14} w={318} h={90} title="Interrupt-Driven (IRQ)" sub="Run other job → hardware rings bell (IRQ)" p={GREEN} />
        </svg>
      );
    case 'hd-dma-bus':
      return (
        <svg viewBox="0 0 680 126" className="w-full">
          <HBox x={16} y={12} w={138} h={52} title="CPU" sub="Setup once" p={BLUE} fontSize={12} />
          <HBox x={176} y={12} w={162} h={52} title="DMAC" sub="MAR + Count" p={ORANGE} fontSize={12} />
          <HBox x={360} y={12} w={144} h={52} title="Main RAM" sub="Direct DMA" p={GREEN} fontSize={12} />
          <HBox x={526} y={12} w={138} h={52} title="Disk Ctrl" sub="FIFO buffer" p={YELLOW} fontSize={12} />
          <HBox x={16} y={78} w={648} h={34} title="Shared System Bus (Burst / Cycle Stealing) → 1 Completion IRQ!" p={PURPLE} fontSize={11.5} />
        </svg>
      );
    case 'hd-io-layers':
      return (
        <svg viewBox="0 0 680 132" className="w-full">
          <HBox x={28} y={8} w={624} h={26} title="4. User-Space I/O & Spooling (printf, cupsd)" p={BLUE} fontSize={11} />
          <HBox x={58} y={40} w={564} h={26} title="3. Device-Independent OS (Naming, Buffering, Errors)" p={PURPLE} fontSize={11} />
          <HBox x={88} y={72} w={504} h={26} title="2. Device Drivers (nvme.ko → Registers)" p={ORANGE} fontSize={11} />
          <HBox x={118} y={104} w={444} h={24} title="1. Interrupt Handlers (Top-Half + Bottom-Half)" p={GREEN} fontSize={10.5} />
        </svg>
      );
    case 'hd-isr-split':
      return (
        <svg viewBox="0 0 680 104" className="w-full">
          <HDefs id="hdis" />
          <HBox x={14} y={20} w={132} h={62} title="IRQ #n" sub="APIC/GIC" p={ORANGE} fontSize={12} />
          <line x1={146} y1={51} x2={166} y2={51} stroke={INK} strokeWidth={1.8} markerEnd="url(#hdis-ink)" />
          <HBox x={168} y={20} w={138} h={62} title="IVT Lookup" sub="Mask IRQ" p={PURPLE} fontSize={12} />
          <line x1={306} y1={51} x2={326} y2={51} stroke={INK} strokeWidth={1.8} markerEnd="url(#hdis-ink)" />
          <HBox x={328} y={20} w={162} h={62} title="Top-Half (µs)" sub="ACK • NO sleep()!" p={ROSE} fontSize={11.5} />
          <line x1={490} y1={51} x2={510} y2={51} stroke={GREEN.stroke} strokeWidth={1.8} markerEnd="url(#hdis-green)" />
          <HBox x={512} y={20} w={154} h={62} title="Bottom-Half" sub="IRQs ON • work" p={GREEN} fontSize={11.5} />
        </svg>
      );
    case 'hd-disk-platter':
      return (
        <svg viewBox="0 0 680 138" className="w-full">
          <circle cx={106} cy={68} r={54} fill={GREEN.fill} stroke={GREEN.stroke} strokeWidth={2} />
          <circle cx={106} cy={68} r={38} fill="none" stroke={BLUE.stroke} strokeDasharray="4 3" strokeWidth={1.4} />
          <circle cx={106} cy={68} r={22} fill="none" stroke={BLUE.stroke} strokeDasharray="4 3" strokeWidth={1.4} />
          <circle cx={106} cy={68} r={9} fill="#E2E8F0" stroke={INK} strokeWidth={1.5} />
          <path d="M 106 68 L 148 34 A 54 54 0 0 1 160 68 Z" fill={ORANGE.fill} fillOpacity={0.75} stroke={ORANGE.stroke} strokeWidth={1.5} />
          <HBox x={198} y={14} w={464} h={108} title="Access Time = Seek + Rotation + Transfer" sub="Seek (3–12 ms) dominates! Avg Rot = ½×(60/RPM) • 7200 RPM → 4.17 ms" p={ORANGE} />
        </svg>
      );
    case 'hd-disk-fcfs-sstf':
      return (
        <div className="space-y-2.5">
          <HandDiskTrack title="FCFS (Arrival Order — Wild Arm Swings)" pts={[53, 98, 183, 37, 122, 14, 124, 65, 67]} total={640} pal={ROSE} />
          <HandDiskTrack title="SSTF (Nearest Track — 63% Faster!)" pts={[53, 65, 67, 37, 14, 98, 122, 124, 183]} total={236} pal={GREEN} />
        </div>
      );
    case 'hd-disk-scan-cscan':
      return (
        <div className="space-y-2.5">
          <HandDiskTrack title="SCAN (Moving Down to Edge 0)" pts={[53, 37, 14, 0, 65, 67, 98, 122, 124, 183]} total={236} pal={BLUE} />
          <HandDiskTrack title="C-SCAN (Moving Up to 199, Jump 199→0)" pts={[53, 65, 67, 98, 122, 124, 183, 199, 0, 14, 37]} total={382} pal={PURPLE} jumpAt={8} />
        </div>
      );
    case 'hd-file-open-tables':
      return (
        <svg viewBox="0 0 680 112" className="w-full">
          <HDefs id="hdfo" />
          <HBox x={16} y={16} w={196} h={80} title="Per-Process Table" sub="fd • File Offset • Mode" p={BLUE} />
          <line x1={212} y1={56} x2={238} y2={56} stroke={INK} strokeWidth={2} markerEnd="url(#hdfo-ink)" />
          <HBox x={242} y={16} w={196} h={80} title="System-Wide Table" sub="open_count • inode #" p={PURPLE} />
          <line x1={438} y1={56} x2={464} y2={56} stroke={INK} strokeWidth={2} markerEnd="url(#hdfo-ink)" />
          <HBox x={468} y={16} w={196} h={80} title="Access Methods" sub="Seq • Direct O(1) • ISAM" p={GREEN} />
        </svg>
      );
    case 'hd-dir-structures':
      return (
        <svg viewBox="0 0 680 110" className="w-full">
          <HBox x={12} y={12} w={122} h={84} title="1. Single" sub="Name clash!" p={ROSE} fontSize={11.5} />
          <HBox x={144} y={12} w={122} h={84} title="2. Two-Level" sub="MFD → UFD" p={ORANGE} fontSize={11.5} />
          <HBox x={276} y={12} w={122} h={84} title="3. Tree" sub="/abs ./rel" p={BLUE} fontSize={11.5} />
          <HBox x={408} y={12} w={126} h={84} title="4. Acyclic" sub="Hard/Soft Link" p={GREEN} fontSize={11.5} />
          <HBox x={544} y={12} w={124} h={84} title="5. General" sub="Cycles → GC" p={PURPLE} fontSize={11.5} />
        </svg>
      );
    case 'hd-file-alloc-inode':
      return (
        <svg viewBox="0 0 680 120" className="w-full">
          <HBox x={14} y={10} w={156} h={98} title="12 Direct" sub="48 KB (1 read!)" p={GREEN} />
          <HBox x={180} y={10} w={156} h={98} title="1 Single-Ind." sub="1024 blks = 4 MB" p={BLUE} />
          <HBox x={346} y={10} w={156} h={98} title="1 Double-Ind." sub="1024² = 4 GB" p={ORANGE} />
          <HBox x={512} y={10} w={154} h={98} title="1 Triple-Ind." sub="1024³ ≈ 4 TB!" p={PURPLE} />
        </svg>
      );
    case 'hd-free-space-bitmap':
      return (
        <svg viewBox="0 0 680 108" className="w-full">
          {[0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0].map((b, i) => (
            <g key={i}>
              <rect x={16 + i * 40.5} y={14} width={35} height={30} rx={6} fill={b ? GREEN.fill : '#F1F5F9'} stroke={b ? GREEN.stroke : '#94A3B8'} strokeWidth={1.6} />
              <text x={33.5 + i * 40.5} y={34} textAnchor="middle" fill={b ? GREEN.text : MUTED} fontSize={13} fontWeight={700} fontFamily="'JetBrains Mono', monospace">{b}</text>
              <text x={33.5 + i * 40.5} y={58} textAnchor="middle" fill={MUTED} fontSize={8.5} fontFamily="'JetBrains Mono', monospace">{i}</text>
            </g>
          ))}
          <text x={340} y={88} textAnchor="middle" fill={INK} fontSize={12} fontFamily="'Patrick Hand', cursive">1 = Free, 0 = Allocated  •  Grouping batches n−1 ptrs  •  Counting stores (Start, Count) extents!</text>
        </svg>
      );
    case 'hd-dir-hash-cache':
      return (
        <svg viewBox="0 0 680 112" className="w-full">
          <HBox x={16} y={12} w={204} h={86} title="Linear vs Hash" sub="O(n) scan vs O(1) lookup" p={BLUE} />
          <HBox x={238} y={12} w={204} h={86} title="Unified Buffer Cache" sub="No double RAM caching!" p={PURPLE} />
          <HBox x={460} y={12} w={204} h={86} title="Read-Ahead/Free-Behind" sub="Prefetch next • Evict old" p={GREEN} />
        </svg>
      );
    case 'hd-raid-levels':
      return (
        <svg viewBox="0 0 680 114" className="w-full">
          <HBox x={14} y={12} w={206} h={90} title="RAID 0 (Stripe)" sub="Fastest • 0 redundancy" p={ROSE} />
          <HBox x={237} y={12} w={206} h={90} title="RAID 1 (Mirror)" sub="100% copy • 1 drive safe" p={BLUE} />
          <HBox x={460} y={12} w={206} h={90} title="RAID 5 (Parity)" sub="Dist. Parity • N−1 capacity ✓" p={GREEN} />
        </svg>
      );
  }
};
