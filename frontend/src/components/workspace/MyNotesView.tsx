import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FilePlus2,
  NotebookPen,
  Search,
  Trash2,
} from 'lucide-react';
import type { OSLessonMeta, OSUnitMeta } from '../../content/operating-systems/types';
import { usePersonalNotes } from '../../services/learningProgress';

interface MyNotesViewProps {
  lesson: OSLessonMeta;
  unit: OSUnitMeta;
}

type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'failed';

export const MyNotesView: React.FC<MyNotesViewProps> = ({ lesson, unit }) => {
  const { lessonNotes, upsertNote, deleteNote } = usePersonalNotes(lesson.id, unit.id);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(
    lessonNotes[0]?.noteId ?? null
  );
  const [searchQuery, setSearchQuery] = useState('');

  const activeNote =
    lessonNotes.find((n) => n.noteId === selectedNoteId) ?? lessonNotes[0] ?? null;

  const [title, setTitle] = useState<string>(
    activeNote?.title ?? `${lesson.lessonNumber}. ${lesson.title} — Study Notes`
  );
  const [content, setContent] = useState<string>(activeNote?.content ?? '');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [lastSavedTime, setLastSavedTime] = useState<string>(
    activeNote?.updatedAt ? new Date(activeNote.updatedAt).toLocaleTimeString() : ''
  );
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

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return lessonNotes;
    return lessonNotes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }, [lessonNotes, searchQuery]);

  const persistDraft = (nextTitle: string, nextContent: string, forceNew = false) => {
    if (!nextContent.trim() && !nextTitle.trim()) return;
    try {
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
      setSaveStatus('saved');
      setLastSavedTime(new Date(saved.updatedAt).toLocaleTimeString());
    } catch {
      setSaveStatus('failed');
    }
  };

  const selectNote = (noteId: string | null) => {
    if (latestDraftRef.current.dirty) {
      persistDraft(latestDraftRef.current.title, latestDraftRef.current.content);
    }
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
        setSaveStatus('saved');
        setLastSavedTime(new Date(target.updatedAt).toLocaleTimeString());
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
    setSaveStatus('unsaved');
    setLastSavedTime('');
  };

  // Flush unsaved draft on tab switch / component unmount
  useEffect(() => {
    const flushRef = latestDraftRef;
    return () => {
      if (autosaveTimerRef.current) {
        window.clearTimeout(autosaveTimerRef.current);
      }
      const pending = flushRef.current;
      if (pending.dirty && (pending.content.trim() || pending.title.trim())) {
        try {
          upsertNote({
            noteId: pending.noteId,
            title: pending.title,
            content: pending.content,
          });
          pending.dirty = false;
        } catch {
          // ignore cleanup failure
        }
      }
    };
  }, [upsertNote]);

  // Warn user before leaving browser tab if edits have not completed autosaving yet
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (saveStatus === 'unsaved' || saveStatus === 'saving') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [saveStatus]);

  const scheduleAutosave = (nextTitle: string, nextContent: string) => {
    latestDraftRef.current = {
      noteId: activeNote?.noteId,
      title: nextTitle,
      content: nextContent,
      dirty: true,
    };
    setSaveStatus('unsaved');
    if (autosaveTimerRef.current) window.clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = window.setTimeout(() => {
      setSaveStatus('saving');
      persistDraft(nextTitle, nextContent);
    }, 500);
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
    const blob = new Blob(
      [`# ${title}\n\n> ${unit.unitNumber}: ${unit.title} — ${lesson.title}\n\n${content}`],
      { type: 'text/markdown;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lesson.id}-notes.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#243840] bg-[#111F25] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#269B8D]/30 bg-[#269B8D]/12 px-2 py-0.5 text-[10.5px] font-mono font-medium uppercase tracking-wider text-[#63C8B9]">
              <NotebookPen className="h-3 w-3" />
              <span>Local Browser Study Notebook</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold text-[#E8EFF1]">
              My Notes — {lesson.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#82939A]">
              Stored locally inside this browser (localStorage) with automatic saving, search, and Markdown export.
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
              latestDraftRef.current = {
                noteId: created.noteId,
                title: created.title,
                content: created.content,
                dirty: false,
              };
              setSaveStatus('saved');
              setLastSavedTime(new Date(created.createdAt).toLocaleTimeString());
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#269B8D] px-3.5 text-xs font-semibold text-[#080F13] transition hover:bg-[#35B4A5] cursor-pointer"
          >
            <FilePlus2 className="h-4 w-4" />
            <span>New Note</span>
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        {/* Searchable Lesson Notes List */}
        <aside className="rounded-2xl border border-[#243840] bg-[#111F25] p-3 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#82939A]">
              Lesson Notes ({lessonNotes.length})
            </span>
          </div>

          <div className="relative">
            <Search
              size={13}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#82939A]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes..."
              aria-label="Search lesson notes"
              className="w-full rounded-lg border border-[#243840] bg-[#0D181D] py-1.5 pl-8 pr-2.5 text-xs text-[#E8EFF1] placeholder:text-[#627178] focus:border-[#269B8D] focus:outline-none"
            />
          </div>

          {filteredNotes.length === 0 ? (
            <p className="px-2 py-4 text-xs text-[#82939A]">
              {lessonNotes.length === 0
                ? 'Start typing on the right—your first personal note will autosave locally.'
                : 'No notes matched your search.'}
            </p>
          ) : (
            <div className="max-h-96 space-y-1.5 overflow-y-auto pr-0.5">
              {filteredNotes.map((note) => {
                const isSelected = activeNote?.noteId === note.noteId;
                return (
                  <button
                    key={note.noteId}
                    type="button"
                    onClick={() => selectNote(note.noteId)}
                    className={`w-full rounded-xl border p-2.5 text-left transition cursor-pointer ${
                      isSelected
                        ? 'border-[#269B8D]/55 bg-[#15262D]'
                        : 'border-[#243840] bg-[#0D181D] hover:border-[#30464D]'
                    }`}
                  >
                    <div className="truncate text-xs font-semibold text-[#E8EFF1]">
                      {note.title}
                    </div>
                    <div className="mt-1 truncate text-[11px] text-[#82939A]">
                      {new Date(note.updatedAt).toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Single-Model Autosaving Markdown Editor */}
        <div className="rounded-2xl border border-[#243840] bg-[#111F25] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[#243840] pb-3">
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                scheduleAutosave(e.target.value, content);
              }}
              placeholder="Note title..."
              className="min-w-[200px] flex-1 bg-transparent font-display text-lg font-semibold text-[#E8EFF1] outline-none placeholder:text-[#627178]"
            />

            <div className="flex flex-wrap items-center gap-2">
              {/* Single unambiguous save-state indicator */}
              <span
                role="status"
                aria-live="polite"
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                  saveStatus === 'saved'
                    ? 'border-[#35B4A5]/40 bg-[#269B8D]/14 text-[#63C8B9]'
                    : saveStatus === 'saving'
                      ? 'border-[#4FA7BD]/40 bg-[#315F83]/18 text-[#8EC5E8]'
                      : saveStatus === 'unsaved'
                        ? 'border-[#D1965C]/40 bg-[#D1965C]/12 text-[#D1965C]'
                        : 'border-[#C97B8A]/45 bg-[#C97B8A]/14 text-[#DF9AA7]'
                }`}
              >
                {saveStatus === 'saved' && (
                  <>
                    <CheckCircle2 className="h-3 w-3" />
                    <span>{lastSavedTime ? `Saved ${lastSavedTime}` : 'Saved'}</span>
                  </>
                )}
                {saveStatus === 'saving' && (
                  <>
                    <Clock className="h-3 w-3 animate-spin" />
                    <span>Saving...</span>
                  </>
                )}
                {saveStatus === 'unsaved' && <span>Unsaved changes</span>}
                {saveStatus === 'failed' && (
                  <>
                    <AlertCircle className="h-3 w-3" />
                    <span>Save failed</span>
                  </>
                )}
              </span>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg border border-[#243840] bg-[#15262D] px-2.5 py-1.5 text-xs text-[#B3C0C5] hover:text-[#E8EFF1] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#63C8B9]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              <button
                type="button"
                onClick={handleExportMd}
                className="inline-flex items-center gap-1 rounded-lg border border-[#243840] bg-[#15262D] px-2.5 py-1.5 text-xs text-[#B3C0C5] hover:text-[#E8EFF1] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> .md
              </button>

              {activeNote &&
                (confirmDeleteId === activeNote.noteId ? (
                  <div className="flex items-center gap-1.5 rounded-lg border border-[#C97B8A]/45 bg-[#C97B8A]/15 px-2.5 py-1 text-xs">
                    <span className="text-[#F2CFD6]">Delete?</span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteNote(activeNote.noteId);
                        setConfirmDeleteId(null);
                        setSelectedNoteId(null);
                        setTitle(`${lesson.lessonNumber}. ${lesson.title} — Study Notes`);
                        setContent('');
                        latestDraftRef.current.dirty = false;
                        setSaveStatus('saved');
                        setLastSavedTime('');
                      }}
                      className="font-semibold text-[#DF9AA7] underline cursor-pointer"
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-[#B3C0C5] cursor-pointer"
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(activeNote.noteId)}
                    aria-label="Delete note"
                    className="rounded-lg border border-[#243840] bg-[#15262D] p-1.5 text-[#82939A] hover:border-[#C97B8A]/45 hover:text-[#DF9AA7] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                ))}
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
                className="rounded-lg border border-[#243840] bg-[#15262D] px-2.5 py-1 text-[11px] text-[#B3C0C5] hover:border-[#269B8D]/45 hover:text-[#E8EFF1] cursor-pointer"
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
            className="mt-3 w-full resize-y rounded-xl border border-[#243840] bg-[#0B1519] p-4 font-mono text-sm leading-relaxed text-[#E8EFF1] placeholder:text-[#627178] focus:border-[#269B8D] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
