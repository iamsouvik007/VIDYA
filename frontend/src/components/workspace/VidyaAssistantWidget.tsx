import React, { useState } from 'react';
import type { OSLessonMeta } from '../../content/operating-systems/types';
import { ChatProvider } from '../ai-assistant/ChatContext';
import AskVIDYAButton from '../ai-assistant/AskVIDYAButton';
import AskVIDYASidebar from '../ai-assistant/AskVIDYASidebar';
import type { AssistantTab } from '../ai-assistant/aiAssistant.service';

interface VidyaAssistantWidgetProps {
  lesson: OSLessonMeta;
  moduleTitle: string;
  markdownContent: string;
  activeTab: AssistantTab;
}

/**
 * Standalone floating wrapper kept for backwards compatibility.
 * WorkspacePage mounts ChatProvider + AskVIDYAButton + AskVIDYASidebar directly
 * so the desktop assistant docks cleanly beside the lesson reader.
 */
export default function VidyaAssistantWidget({
  lesson,
  moduleTitle,
  markdownContent,
  activeTab,
}: VidyaAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ChatProvider
      lesson={lesson}
      moduleTitle={moduleTitle}
      markdownContent={markdownContent}
      activeTab={activeTab}
      isOpen={isOpen}
      onOpenChange={setIsOpen}
    >
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        <AskVIDYAButton
          variant="fab"
          isOpen={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </div>
      <AskVIDYASidebar />
    </ChatProvider>
  );
}
