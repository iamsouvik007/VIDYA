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
        <span key={key++} className="text-[#596876] italic">
          {token}
        </span>
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      parts.push(
        <span key={key++} className="text-[#DDB788]">
          {token}
        </span>
      );
    } else if (token.startsWith('-') && /^-[a-zA-Z0-9-]+$/.test(token)) {
      parts.push(
        <span key={key++} className="text-[#96B9D6]">
          {token}
        </span>
      );
    } else if (/^\d+(?:\.\d+)?$/.test(token) && !isPlainDiagram) {
      parts.push(
        <span key={key++} className="text-[#CCA068] tabular-nums">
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
          ? 'text-[#72A386]'
          : token === 'ZOMBIE' || token === 'ORPHAN' || token === 'SIGKILL'
            ? 'text-[#C07A8E]'
            : token === 'KERNEL' || token === 'PCB' || token === 'TLB' || token === 'MMU'
              ? 'text-[#B8ADEA]'
              : 'text-[#8CC8C4]';
      parts.push(
        <span key={key++} className={`${stateTone} font-semibold`}>
          {token}
        </span>
      );
    } else if (token === '->' || token === '-->') {
      parts.push(
        <span key={key++} className="text-[#6FB2AE]">
          {token}
        </span>
      );
    } else {
      parts.push(
        <span key={key++} className="text-[#8CC8C4] font-semibold">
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
  bash: 'bg-[#2D7D7B]/14 text-[#8CC8C4] border-[#2D7D7B]/36',
  sh: 'bg-[#2D7D7B]/14 text-[#8CC8C4] border-[#2D7D7B]/36',
  shell: 'bg-[#2D7D7B]/14 text-[#8CC8C4] border-[#2D7D7B]/36',
  c: 'bg-[#9687DC]/12 text-[#B8ADEA] border-[#9687DC]/30',
  cpp: 'bg-[#9687DC]/12 text-[#B8ADEA] border-[#9687DC]/30',
  text: 'bg-[#6D98BC]/12 text-[#96B9D6] border-[#6D98BC]/30',
};

export default function PremiumCodeBlock({ lang, code }: PremiumCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => code.split('\n'), [code]);
  const normalizedLang = (lang || 'text').toLowerCase();
  const badgeTone =
    LANG_BADGE_TONE[normalizedLang] ??
    'bg-[#101722] text-[#95A2B0] border-[#1C2633]';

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
    <div className="my-5 rounded-xl bg-[#060A0E] border border-[#1C2633] overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.48)]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B1017] border-b border-[#1C2633]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C07A8E]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#CCA068]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#72A386]/75" />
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
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#101722] hover:bg-[#151E2C] border border-[#1C2633] hover:border-[#273545] text-[11px] font-mono text-[#95A2B0] hover:text-[#EEF2F6] transition-colors cursor-pointer"
        >
          {copied ? <Check size={12} className="text-[#72A386]" /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="overflow-x-auto py-3.5">
        <table className="w-full border-collapse font-mono text-[13px] sm:text-[14px] leading-[1.65]">
          <tbody>
            {lines.map((lineText, idx) => (
              <tr key={idx} className="hover:bg-[#0B1017] transition-colors">
                <td className="select-none pl-4 pr-3 py-0.5 text-right text-[11px] text-[#4E5A68] w-10 align-top tabular-nums">
                  {idx + 1}
                </td>
                <td className="pr-5 py-0.5 whitespace-pre text-[#CBD3DC]">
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

