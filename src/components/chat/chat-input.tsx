'use client';

import { Send, Mic, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { FormEvent } from 'react';
import { cn } from '@/lib/utils';

type ChatInputProps = {
  input: string;
  setInput: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  isSending: boolean;
  isListening: boolean;
  onListen: () => void;
  placeholder?: string;
};

export function ChatInput({
  input,
  setInput,
  onSubmit,
  isSending,
  isListening,
  onListen,
  placeholder = "Upload an agreement to start..."
}: ChatInputProps) {
  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit(e as unknown as FormEvent);
    }
  };

  return (
    <form onSubmit={onSubmit} className="relative">
      <Textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleTextareaKeyDown}
        placeholder={placeholder}
        className="pr-24 min-h-[48px] resize-none"
        rows={1}
        disabled={isSending}
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
        <Button type="button" size="icon" variant="ghost" onClick={onListen} disabled={isSending}>
           <Mic className={cn("h-5 w-5", isListening && "text-primary animate-pulse")} />
        </Button>
        <Button type="submit" size="icon" disabled={!input || isSending}>
          {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        </Button>
      </div>
    </form>
  );
}
