import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AnalysisResult } from '@/app/actions';

type SummaryCardProps = {
  summary: Pick<AnalysisResult, 'monthlyRent' | 'securityDeposit' | 'noticePeriod' | 'lockInPeriod'>;
};

export function SummaryCard({ summary }: SummaryCardProps) {
  const items = [
    { label: 'Monthly Rent', value: summary.monthlyRent },
    { label: 'Security Deposit', value: summary.securityDeposit },
    { label: 'Notice Period', value: summary.noticePeriod },
    { label: 'Lock-in Period', value: summary.lockInPeriod },
  ].filter(item => item.value);

  if (items.length === 0) return null;

  return (
    <Card>
      <CardHeader className="p-4">
        <CardTitle className="text-lg">Key Details Summary</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <ul className="space-y-2">
          {items.map(item => (
            <li key={item.label} className="flex flex-wrap items-baseline justify-between">
              <span className="text-muted-foreground">{item.label}</span>
              <span className="font-medium text-right">{item.value}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
