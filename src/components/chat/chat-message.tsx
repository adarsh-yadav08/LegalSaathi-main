'use client';

import { Bot, User, Volume2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Message } from '@/app/page';
import type { AnalysisResult } from '@/app/actions';
import { SummaryCard } from './summary-card';
import { ClauseCard } from './clause-card';

type ChatMessageProps = {
  message: Message;
  onSpeak: (text: string, lang: string) => void;
};

export function ChatMessage({ message, onSpeak }: ChatMessageProps) {
  const isBot = message.role === 'bot';
  const { content } = message;

  const getSpeakableText = () => {
    if (typeof content === 'string') return content;
    
    if (typeof content === 'object' && content !== null && 'clauses' in content) {
      const analysis = content as AnalysisResult;
      let text = 'Here is the summary of your agreement. ';
      if (analysis.monthlyRent) text += `Monthly Rent is ${analysis.monthlyRent}. `;
      if (analysis.securityDeposit) text += `Security Deposit is ${analysis.securityDeposit}. `;
      if (analysis.noticePeriod) text += `Notice Period is ${analysis.noticePeriod}. `;
      if (analysis.lockInPeriod) text += `Lock-in Period is ${analysis.lockInPeriod}. `;

      text += 'Here are the clauses we analyzed. ';
      analysis.clauses.forEach(c => {
        text += `Clause from page ${c.pageNumber}: ${c.clause}. This is a ${c.riskLevel.replace(/[^a-zA-Z]/g, '')} clause. Explanation: ${c.explanation}. `;
      });
      return text;
    }
    return '';
  };

  const speakableText = getSpeakableText();

  const renderContent = () => {
    if (isBot && content === 'Analyzing...') {
      return <div className="flex items-center gap-2"><Loader2 className="h-5 w-5 animate-spin" /><span>Analyzing your document... please wait.</span></div>;
    }
    if (typeof content === 'string') {
      return <p className="leading-relaxed whitespace-pre-wrap">{content}</p>;
    }
    if (typeof content === 'object' && content !== null && 'clauses' in content) {
      const analysis = content as AnalysisResult;
      return (
        <div className="space-y-4">
          {(analysis.monthlyRent || analysis.securityDeposit || analysis.noticePeriod || analysis.lockInPeriod) && (
            <SummaryCard summary={analysis} />
          )}
          <div className="space-y-2">
            <h3 className="font-semibold">Clause Analysis</h3>
            {analysis.clauses.map((clause, i) => (
              <ClauseCard key={i} clause={clause} />
            ))}
          </div>
        </div>
      );
    }
    return null;
  };
  
  return (
    <div className={cn('flex items-start gap-3 md:gap-4', !isBot && 'justify-end')}>
       {isBot && (
          <Avatar className="h-8 w-8 md:h-10 md:w-10">
            <AvatarFallback><Bot /></AvatarFallback>
          </Avatar>
       )}
      <div
        className={cn(
          'w-full max-w-xl space-y-2 rounded-lg p-3 md:p-4',
          isBot ? 'bg-card' : 'bg-primary text-primary-foreground'
        )}
      >
        {renderContent()}
        {isBot && speakableText && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 mt-2 text-muted-foreground"
            onClick={() => onSpeak(speakableText, message.lang || 'English')}
          >
            <Volume2 className="h-4 w-4" />
            <span className="sr-only">Read aloud</span>
          </Button>
        )}
      </div>
       {!isBot && (
          <Avatar className="h-8 w-8 md:h-10 md:w-10">
            <AvatarFallback><User /></AvatarFallback>
          </Avatar>
       )}
    </div>
  );
}
