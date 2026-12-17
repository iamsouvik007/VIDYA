import React, { useState, useMemo } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

interface PremiumCodeBlockProps {
  lang: string;
  code: string;
}

const TOKEN_HIGHLIGHT_REGEX =
  /(#[^\n]*$|\b(?:ps|top|htop|vmstat|iostat|free|df|ls|cat|strace|grep|awk|chmod|chown|sudo|kill|pkill|pgrep|nice|renice|man|echo|mkdir|cd|rm|fork|exec|execve|wait|waitpid|exit|mmap|brk|sbrk)\b|\b(?:PID|PPID|TID|UID|GID|PCB|TLB|MMU|CPU|RAM|I\/O|READY|RUNNING|WAITING|BLOCKED|TERMINATED|NEW|ZOMBIE|ORPHAN|USER|KERNEL|SIGKILL|SIGTERM|SIGCHLD)\b|\B-[a-zA-Z0-9-]+\b|\b\d+(?:\.\d+)?\b|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|->|-->|==|!=|<=|>=)/gm;

function highlightCodeLine(line: string, lang: string): React.ReactNode {
  if (!line) return ' ';

  const isPlainDiagram = lang.toLowerCase() === 'text' && /[┌┐└┘│─|+\\/]/.test(line);
  const parts: React.ReactNode[] = [];
  let lastIdx = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  TOKEN_HIGHLIGHT_REGEX.lastIndex = 0;

  while ((match = TOKEN_HIGHLIGHT_REGEX.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(line.slice(lastIdx, match.index));
    }
    const token = match[0];

    if (token.startsWith('#')) {
      parts.push(
        <span key={key++} className="text-[#6B817F] italic">
          {token}
        </span>
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      parts.push(
        <span key={key++} className="text-[#FCD34D]">
          {token}
        </span>
      );
    } else if (token.startsWith('-') && /^-[a-zA-Z0-9-]+$/.test(token)) {
      parts.push(
        <span key={key++} className="text-[#7DD3FC]">
          {token}
        </span>
      );
    } else if (/^\d+(?:\.\d+)?$/.test(token) && !isPlainDiagram) {
      parts.push(
        <span key={key++} className="text-[#F4A261] tabular-nums">
          {token}
        </span>
      );
    } else if (
      /^(?:PID|PPID|TID|UID|GID|PCB|TLB|MMU|CPU|RAM|I\/O|READY|RUNNING|WAITING|BLOCKED|TERMINATED|NEW|ZOMBIE|ORPHAN|USER|KERNEL|SIGKILL|SIGTERM|SIGCHLD)$/.test(
        token
      )
    ) {
      const stateTone =
        token === 'RUNNING' || token === 'READY'
          ? 'text-[#34D399]'
          : token === 'ZOMBIE' || token === 'ORPHAN' || token === 'SIGKILL'
            ? 'text-[#F87171]'
            : token === 'KERNEL' || token === 'PCB' || token === 'TLB' || token === 'MMU'
              ? 'text-[#C4B5FD]'
              : 'text-[#5EEAD4]';
      parts.push(
        <span key={key++} className={`${stateTone} font-semibold`}>
          {token}
        </span>
      );
    } else if (token === '->' || token === '-->') {
      parts.push(
        <span key={key++} className="text-[#20C9B7]">
          {token}
        </span>
      );
    } else {
      parts.push(
        <span key={key++} className="text-[#36E0CC] font-semibold">
          {token}
        </span>
      );
    }

    lastIdx = TOKEN_HIGHLIGHT_REGEX.lastIndex;
  }

  if (lastIdx < line.length) {
    parts.push(line.slice(lastIdx));
  }

  return parts.length > 0 ? parts : line;
}

const LANG_BADGE_TONE: Record<string, string> = {
  bash: 'bg-[#20C9B7]/12 text-[#5EEAD4] border-[rgba(32,201,183,0.3)]',
  sh: 'bg-[#20C9B7]/12 text-[#5EEAD4] border-[rgba(32,201,183,0.3)]',
  shell: 'bg-[#20C9B7]/12 text-[#5EEAD4] border-[rgba(32,201,183,0.3)]',
  c: 'bg-[#A78BFA]/12 text-[#C4B5FD] border-[rgba(167,139,250,0.3)]',
  cpp: 'bg-[#A78BFA]/12 text-[#C4B5FD] border-[rgba(167,139,250,0.3)]',
  text: 'bg-[#38BDF8]/10 text-[#7DD3FC] border-[rgba(56,189,248,0.28)]',
};

export default function PremiumCodeBlock({ lang, code }: PremiumCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => code.split('\n'), [code]);
  const normalizedLang = (lang || 'text').toLowerCase();
  const badgeTone =
    LANG_BADGE_TONE[normalizedLang] ??
    'bg-[#142021] text-[#A3B1B0] border-[rgba(150,190,185,0.22)]';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="my-6 rounded-2xl bg-[#070B0C] border border-[rgba(150,190,185,0.18)] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.32)]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D1415] border-b border-[rgba(150,190,185,0.12)]">
        <div className="flex items-center gap-2.5">
          <Terminal size={14} className="text-[#20C9B7]" />
          <span
            className={`px-2 py-0.5 rounded-md border text-[10.5px] font-mono font-bold uppercase tracking-wider ${badgeTone}`}
          >
            {normalizedLang === 'text' ? 'SYSTEM FLOW / TRACE' : normalizedLang}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#142021] hover:bg-[#192728] border border-[rgba(150,190,185,0.18)] hover:border-[rgba(32,201,183,0.4)] text-[11px] font-mono text-[#CBD8D7] hover:text-[#36E0CC] transition-colors cursor-pointer"
        >
          {copied ? <Check size={12} className="text-[#34D399]" /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="overflow-x-auto py-3.5">
        <table className="w-full border-collapse font-mono text-[13px] sm:text-[14px] leading-[1.65]">
          <tbody>
            {lines.map((lineText, idx) => (
              <tr key={idx} className="hover:bg-[#101A1B]/55 transition-colors">
                <td className="select-none pl-4 pr-3 py-0.5 text-right text-[11px] text-[#4B5D5C] w-10 align-top tabular-nums">
                  {idx + 1}
                </td>
                <td className="pr-5 py-0.5 whitespace-pre text-[#E2ECEB]">
                  {highlightCodeLine(lineText, normalizedLang)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

