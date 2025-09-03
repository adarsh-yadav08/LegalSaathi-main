'use client';

import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import type { AnalysisResult } from '@/app/actions';

type ClauseCardProps = {
  clause: AnalysisResult['clauses'][0];
};

const getRiskInfo = (riskLevel: string) => {
  if (riskLevel.includes('❌ Risky')) {
    return {
      Icon: AlertCircle,
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
      label: 'Risky',
    };
  }
  if (riskLevel.includes('⚠️ Suspicious')) {
    return {
      Icon: AlertTriangle,
      color: 'text-yellow-600 dark:text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      label: 'Suspicious',
    };
  }
  return {
    Icon: CheckCircle,
    color: 'text-green-600 dark:text-green-500',
    bgColor: 'bg-green-500/10',
    label: 'Normal',
  };
};

export function ClauseCard({ clause }: ClauseCardProps) {
  const { Icon, color, bgColor, label } = getRiskInfo(clause.riskLevel);

  return (
    <div className={cn('rounded-lg border', bgColor)}>
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1" className="border-b-0">
          <AccordionTrigger className="p-3 hover:no-underline">
            <div className="flex w-full items-center gap-3 text-left">
              <Icon className={cn('h-5 w-5 shrink-0', color)} />
              <div className="flex-1">
                <p className="text-sm font-semibold">{label}</p>
                <p className="text-xs text-muted-foreground">
                  Found on page {clause.pageNumber}
                </p>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-3 pb-3">
            <div className="space-y-3 rounded-md border bg-background p-3">
              <blockquote className="border-l-2 pl-3 text-sm italic">"{clause.clause}"</blockquote>
              <p className="text-sm text-foreground/80">{clause.explanation}</p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
