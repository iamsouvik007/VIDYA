import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';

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
    <div className="my-5 rounded-xl bg-[#0A1118] border border-[#293A48] overflow-hidden shadow-[0_10px_26px_rgba(3,8,12,0.34)]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0F1822] border-b border-[#293A48]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EAB308]/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/85" />
          </div>
          <span
            className={`px-2 py-0.5 rounded border text-[10px] font-mono font-medium uppercase tracking-wider ${badgeTone}`}
          >
            {normalizedLang === 'text' ? 'SYSTEM TRACE' : normalizedLang}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#131E29] hover:bg-[#1D2E3D] border border-[#293A48] hover:border-[#75A8CC]/50 text-[11px] font-mono text-[#AEBBC5] hover:text-[#E8EEF2] transition-colors cursor-pointer"
        >
          {copied ? <Check size={12} className="text-[#78AE8D]" /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="overflow-x-auto py-3.5">
        <table className="w-full border-collapse font-mono text-[13px] sm:text-[14px] leading-[1.65]">
          <tbody>
            {lines.map((lineText, idx) => (
              <tr key={idx} className="hover:bg-[#131E29] transition-colors">
                <td className="select-none pl-4 pr-3 py-0.5 text-right text-[11px] text-[#647482] w-10 align-top tabular-nums">
                  {idx + 1}
                </td>
                <td className="pr-5 py-0.5 whitespace-pre text-[#E8EEF2]">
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

