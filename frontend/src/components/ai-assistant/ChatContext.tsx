import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { OSLessonMeta } from '../../content/operating-systems/types';
import {
  requestLessonAssistantContext,
  type AssistantTab,
} from './aiAssistant.service';

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  heading?: string;
  contextBadge?: string;
  excerptLabel?: string;
  excerpt?: string;
  codeSnippet?: string;
  status?: 'backend_unavailable';
  retryQuery?: string;
  createdAt: number;
}

interface ChatContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  messages: ChatMessageItem[];
  isProcessing: boolean;
  errorText: string | null;
  sendMessage: (rawQuery: string) => Promise<void>;
  retryMessage: (retryQuery: string) => Promise<void>;
  clearMessages: () => void;
  lesson: OSLessonMeta;
  moduleTitle: string;
  activeTab: AssistantTab;
}

const ChatContext = createContext<ChatContextValue | null>(null);

interface ChatProviderProps {
  lesson: OSLessonMeta;
  moduleTitle: string;
  markdownContent: string;
  activeTab: AssistantTab;
  isOpen: boolean;
  onOpenChange: (nextOpen: boolean) => void;
  children: React.ReactNode;
}

export function ChatProvider({
  lesson,
  moduleTitle,
  markdownContent,
  activeTab,
  isOpen,
  onOpenChange,
  children,
}: ChatProviderProps) {
  const [historyByLesson, setHistoryByLesson] = useState<Record<string, ChatMessageItem[]>>({});
  const [processingByLesson, setProcessingByLesson] = useState<Record<string, boolean>>({});
  const [errorByLesson, setErrorByLesson] = useState<Record<string, string | null>>({});
  const seqRef = useRef(0);

  const lessonId = lesson.id;
  const messages = useMemo(
    () => historyByLesson[lessonId] ?? [],
    [historyByLesson, lessonId]
  );
  const isProcessing = Boolean(processingByLesson[lessonId]);
  const errorText = errorByLesson[lessonId] ?? null;

  const open = useCallback(() => onOpenChange(true), [onOpenChange]);
  const close = useCallback(() => onOpenChange(false), [onOpenChange]);
  const toggle = useCallback(() => onOpenChange(!isOpen), [isOpen, onOpenChange]);

  const sendMessage = useCallback(
    async (rawQuery: string) => {
      const query = rawQuery.trim();
      if (!query || processingByLesson[lessonId]) return;

      const userId = `u-${++seqRef.current}`;
      const userMsg: ChatMessageItem = {
        id: userId,
        role: 'user',
        text: query,
        createdAt: Date.now(),
      };

      setHistoryByLesson((prev) => ({
        ...prev,
        [lessonId]: [...(prev[lessonId] ?? []), userMsg],
      }));
      setErrorByLesson((prev) => ({ ...prev, [lessonId]: null }));
      setProcessingByLesson((prev) => ({ ...prev, [lessonId]: true }));

      try {
        const response = await requestLessonAssistantContext({
          query,
          lesson,
          moduleTitle,
          markdownContent,
          activeTab,
        });

        const assistantMsg: ChatMessageItem = {
          id: `a-${++seqRef.current}`,
          role: 'assistant',
          heading: response.heading,
          text: response.text,
          contextBadge: response.contextBadge,
          excerptLabel: response.excerptLabel,
          excerpt: response.excerpt,
          codeSnippet: response.codeSnippet,
          status: response.status,
          retryQuery: query,
          createdAt: Date.now(),
        };

        setHistoryByLesson((prev) => ({
          ...prev,
          [lessonId]: [...(prev[lessonId] ?? []), assistantMsg],
        }));
      } catch (err) {
        setErrorByLesson((prev) => ({
          ...prev,
          [lessonId]:
            err instanceof Error
              ? err.message
              : 'Unable to prepare lesson context right now.',
        }));
      } finally {
        setProcessingByLesson((prev) => ({ ...prev, [lessonId]: false }));
      }
    },
    [activeTab, lesson, lessonId, markdownContent, moduleTitle, processingByLesson]
  );

  const retryMessage = useCallback(
    async (retryQuery: string) => {
      await sendMessage(retryQuery);
    },
    [sendMessage]
  );

  const clearMessages = useCallback(() => {
    setHistoryByLesson((prev) => ({ ...prev, [lessonId]: [] }));
    setErrorByLesson((prev) => ({ ...prev, [lessonId]: null }));
  }, [lessonId]);

  const value = useMemo<ChatContextValue>(
    () => ({
      isOpen,
      open,
      close,
      toggle,
      messages,
      isProcessing,
      errorText,
      sendMessage,
      retryMessage,
      clearMessages,
      lesson,
      moduleTitle,
      activeTab,
    }),
    [
      isOpen,
      open,
      close,
      toggle,
      messages,
      isProcessing,
      errorText,
      sendMessage,
      retryMessage,
      clearMessages,
      lesson,
      moduleTitle,
      activeTab,
    ]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChatAssistant(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error('useChatAssistant must be used inside ChatProvider.');
  }
  return ctx;
}
