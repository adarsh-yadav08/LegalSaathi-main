import type { ReactNode } from 'react';

type ChatLayoutProps = {
  header: ReactNode;
  messages: ReactNode;
  input: ReactNode;
};

export function ChatLayout({ header, messages, input }: ChatLayoutProps) {
  return (
    <div className="flex h-screen w-full flex-col">
      {header}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl p-4 md:p-6">
          {messages}
        </div>
      </div>
      <div className="border-t bg-background">
        <div className="mx-auto max-w-4xl p-4 md:p-6">
          {input}
        </div>
      </div>
    </div>
  );
}
