import React, { useEffect } from 'react';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatComposer from './ChatComposer';
import { useChatAssistant } from './ChatContext';

export default function AskVIDYASidebar() {
  const { isOpen, close } = useChatAssistant();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile / Tablet Overlay Backdrop (< lg) */}
      <div
        aria-hidden="true"
        onClick={close}
        className="fixed inset-0 z-40 bg-[#05090D]/78 backdrop-blur-xs lg:hidden"
      />

      {/* Docked Right-Side Panel on lg+, Full-Height Slide-Over Drawer on < lg */}
      <aside
        id="ask-vidya-sidebar"
        role="complementary"
        aria-label="Ask VIDYA Study Assistant"
        className="app-ai-panel vidya-chat-enter fixed inset-y-0 right-0 z-50 flex w-full max-w-[400px] flex-col border-l border-[#8B5CF6]/28 lg:static lg:z-20 lg:h-full lg:w-[360px] xl:w-[388px] lg:max-w-none lg:shrink-0 lg:shadow-none"
      >
        <ChatHeader />
        <ChatMessages />
        <ChatComposer />
      </aside>
    </>
  );
}
