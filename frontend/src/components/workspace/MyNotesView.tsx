import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FilePlus2,
  NotebookPen,
  Save,
  Trash2,
} from 'lucide-react';
import type { OSLessonMeta, OSUnitMeta } from '../../content/operating-systems/types';
import { usePersonalNotes } from '../../services/learningProgress';

interface MyNotesViewProps {
  lesson: OSLessonMeta;
  unit: OSUnitMeta;
}

export const MyNotesView: React.FC<MyNotesViewProps> = ({ lesson, unit }) => {
  const { lessonNotes, upsertNote, deleteNote } = usePersonalNotes(lesson.id, unit.id);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(
    lessonNotes[0]?.noteId ?? null
  );

  const activeNote =
    lessonNotes.find((n) => n.noteId === selectedNoteId) ?? lessonNotes[0] ?? null;

  const [title, setTitle] = useState<string>(
    activeNote?.title ?? `${lesson.lessonNumber}. ${lesson.title} — Study Notes`
  );
  const [content, setContent] = useState<string>(activeNote?.content ?? '');
  const [saveLabel, setSaveLabel] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const autosaveTimerRef = useRef<number | null>(null);
  const latestDraftRef = useRef<{
    noteId?: string;
    title: string;
    content: string;
    dirty: boolean;
  }>({
    noteId: activeNote?.noteId,
    title,
    content,
    dirty: false,
  });

  // Sync draft only when user explicitly selects another lesson or switches notes
  const selectNote = (noteId: string | null) => {
    setSelectedNoteId(noteId);
    setConfirmDeleteId(null);
    if (noteId) {
      const target = lessonNotes.find((n) => n.noteId === noteId);
      if (target) {
        setTitle(target.title);
        setContent(target.content);
        latestDraftRef.current = {
          noteId: target.noteId,
          title: target.title,
          content: target.content,
          dirty: false,
        };
        setSaveLabel(`Loaded saved note (${new Date(target.updatedAt).toLocaleTimeString()})`);
        return;
      }
    }
    const blankTitle = `${lesson.lessonNumber}. ${lesson.title} — New Note`;
    setTitle(blankTitle);
    setContent('');
    latestDraftRef.current = {
      noteId: undefined,
      title: blankTitle,
      content: '',
      dirty: false,
    };
    setSaveLabel('');
  };

  useEffect(() => {
    const flushRef = latestDraftRef;
    return () => {
      if (autosaveTimerRef.current) {
        window.clearTimeout(autosaveTimerRef.current);
      }
      const pending = flushRef.current;
      if (pending.dirty && (pending.content.trim() || pending.title.trim())) {
        upsertNote({
          noteId: pending.noteId,
          title: pending.title,
          content: pending.content,
        });
        pending.dirty = false;
      }
    };
  }, [upsertNote]);

  const persistDraft = (nextTitle: string, nextContent: string, forceNew = false) => {
    if (!nextContent.trim() && !nextTitle.trim()) return;
    const saved = upsertNote({
      noteId: forceNew ? undefined : activeNote?.noteId,
      title: nextTitle,
      content: nextContent,
    });
    setSelectedNoteId(saved.noteId);
    latestDraftRef.current = {
      noteId: saved.noteId,
      title: saved.title,
      content: saved.content,
      dirty: false,
    };
    setSaveLabel(`Saved at ${new Date(saved.updatedAt).toLocaleTimeString()}`);
  };

  const scheduleAutosave = (nextTitle: string, nextContent: string) => {
    latestDraftRef.current = {
      noteId: activeNote?.noteId,
      title: nextTitle,
      content: nextContent,
      dirty: true,
    };
    if (autosaveTimerRef.current) window.clearTimeout(autosaveTimerRef.current);
    setSaveLabel('Saving...');
    autosaveTimerRef.current = window.setTimeout(() => {
      persistDraft(nextTitle, nextContent);
    }, 550);
  };

  const insertSnippet = (snippet: string) => {
    const updated = content ? `${content}\n${snippet}` : snippet;
    setContent(updated);
    scheduleAutosave(title, updated);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`# ${title}\n\n${content}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors cleanly
    }
  };

  const handleExportMd = () => {
    const blob = new Blob([`# ${title}\n\n> ${unit.unitNumber}: ${unit.title} — ${lesson.title}\n\n${content}`], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lesson.id}-notes.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#20C9B7]/25 bg-[#101819]/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#20C9B7]/35 bg-[#20C9B7]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#36E0CC]">
              <NotebookPen className="h-3.5 w-3.5" />
              <span>Personal Study Workspace</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-[#F5F7F7]">
              My Notes — {lesson.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#A3B1B0]">
              Stored locally on your device per lesson with automatic saving, timestamps, and Markdown export.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const created = upsertNote({
                title: `${lesson.lessonNumber}. Study Note #${lessonNotes.length + 1}`,
                content: '## Key Takeaways\n- ',
              });
              setSelectedNoteId(created.noteId);
              setTitle(created.title);
              setContent(created.content);
              setSaveLabel(`Created at ${new Date(created.createdAt).toLocaleTimeString()}`);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#20C9B7] px-3.5 py-2 text-xs font-bold text-[#080D0E] transition hover:bg-[#36E0CC]"
          >
            <FilePlus2 className="h-4 w-4" />
            <span>New Note</span>
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
        {/* Saved Notes List */}
        <aside className="rounded-2xl border border-white/10 bg-[#101819] p-3">
          <div className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#748483]">
            Lesson Notes ({lessonNotes.length})
          </div>
          {lessonNotes.length === 0 ? (
            <p className="px-2 py-4 text-xs text-[#748483]">
              Start typing on the right—your first personal note will autosave automatically.
            </p>
          ) : (
            <div className="space-y-1.5">
              {lessonNotes.map((note) => {
                const isSelected = activeNote?.noteId === note.noteId;
                return (
                  <div
                    key={note.noteId}
                    className={`rounded-xl border p-2.5 transition ${
                      isSelected
                        ? 'border-[#20C9B7]/60 bg-[#20C9B7]/12'
                        : 'border-white/5 bg-[#142021]/60 hover:border-white/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectNote(note.noteId)}
                      className="w-full text-left"
                    >
                      <div className="truncate text-xs font-semibold text-[#F5F7F7]">
                        {note.title}
                      </div>
                      <div className="mt-1 truncate text-[11px] text-[#748483]">
                        {new Date(note.updatedAt).toLocaleString()}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </aside>

        {/* Note Editor */}
        <div className="rounded-2xl border border-white/10 bg-[#0D1415] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                scheduleAutosave(e.target.value, content);
              }}
              placeholder="Note title..."
              className="min-w-[220px] flex-1 bg-transparent font-display text-lg font-bold text-[#F5F7F7] outline-none placeholder:text-[#748483]"
            />

            <div className="flex flex-wrap items-center gap-2">
              {saveLabel && (
                <span className="font-mono text-[11px] text-[#34D399]">{saveLabel}</span>
              )}
              <button
                type="button"
                onClick={() => persistDraft(title, content)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#20C9B7]/40 bg-[#20C9B7]/10 px-2.5 py-1.5 text-xs font-semibold text-[#36E0CC] hover:bg-[#20C9B7]/20"
              >
                <Save className="h-3.5 w-3.5" /> Save
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1.5 text-xs text-[#A3B1B0] hover:text-[#F5F7F7]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#34D399]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={handleExportMd}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1.5 text-xs text-[#A3B1B0] hover:text-[#F5F7F7]"
              >
                <Download className="h-3.5 w-3.5" /> .md
              </button>
              {activeNote && (
                confirmDeleteId === activeNote.noteId ? (
                  <div className="flex items-center gap-1 rounded-lg border border-[#FB7185]/40 bg-[#FB7185]/15 px-2 py-1 text-xs">
                    <span className="text-[#FDA4AF]">Delete?</span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteNote(activeNote.noteId);
                        setConfirmDeleteId(null);
                        setSelectedNoteId(null);
                        setTitle(`${lesson.lessonNumber}. ${lesson.title} — Study Notes`);
                        setContent('');
                        setSaveLabel('Note deleted');
                      }}
                      className="font-bold text-[#FB7185] underline"
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-[#A3B1B0]"
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(activeNote.noteId)}
                    aria-label="Delete note"
                    className="rounded-lg border border-white/10 bg-[#142021] p-1.5 text-[#748483] hover:border-[#FB7185]/40 hover:text-[#FB7185]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Formatting Quick Helpers */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              ['+ Heading', '## Section Heading'],
              ['+ Formula', '> **Formula:** TAT = CT - AT'],
              ['+ Exam Point', '- **Key Point:** '],
              ['+ Code Block', '```c\n// snippet\n```'],
            ].map(([label, snip]) => (
              <button
                key={label}
                type="button"
                onClick={() => insertSnippet(snip)}
                className="rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-[11px] text-[#A3B1B0] hover:border-[#20C9B7]/40 hover:text-[#F5F7F7]"
              >
                {label}
              </button>
            ))}
          </div>

          <textarea
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              scheduleAutosave(title, e.target.value);
            }}
            rows={14}
            placeholder="Write your own OS definitions, numerical shortcuts, mnemonics, or exam reminders here in Markdown..."
            className="mt-3 w-full resize-y rounded-xl border border-white/10 bg-[#080D0E] p-4 font-mono text-sm leading-relaxed text-[#E2E8F0] placeholder:text-[#64748B] focus:border-[#20C9B7] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
