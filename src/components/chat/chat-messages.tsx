'use client';

import { useEffect, useRef } from 'react';
import type { Message } from '@/app/page';
import { ChatMessage } from './chat-message';

type ChatMessagesProps = {
  messages: Message[];
  isAnalyzing: boolean;
  onSpeak: (text: string, lang: string) => void;
};

export function ChatMessages({ messages, isAnalyzing, onSpeak }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isAnalyzing]);

  return (
    <div className="space-y-6">
      {messages.map((msg) => (
        <ChatMessage key={msg.id} message={msg} onSpeak={onSpeak} />
      ))}
      {isAnalyzing && <ChatMessage message={{ id: 'analyzing', role: 'bot', content: 'Analyzing...' }} onSpeak={() => {}} />}
      <div ref={scrollAreaRef} />
    </div>
  );
}
