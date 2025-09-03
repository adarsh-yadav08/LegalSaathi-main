'use server';

/**
 * @fileOverview A rental agreement summarization AI agent.
 *
 * - summarizeRentalAgreement - A function that handles the rental agreement summarization process.
 * - SummarizeRentalAgreementInput - The input type for the summarizeRentalAgreement function.
 * - SummarizeRentalAgreementOutput - The return type for the summarizeRentalAgreement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRentalAgreementInputSchema = z.object({
  agreementText: z
    .string()
    .describe('The text content of the rental agreement document.'),
});
export type SummarizeRentalAgreementInput = z.infer<typeof SummarizeRentalAgreementInputSchema>;

const SummarizeRentalAgreementOutputSchema = z.object({
  monthlyRent: z.string().describe('The monthly rent amount.'),
  securityDeposit: z.string().describe('The security deposit amount.'),
  noticePeriod: z.string().describe('The notice period required.'),
  lockInPeriod: z.string().describe('The lock-in period, if any.'),
  riskyClauses: z.array(z.string()).describe('An array of potentially risky clauses.'),
});
export type SummarizeRentalAgreementOutput = z.infer<typeof SummarizeRentalAgreementOutputSchema>;

export async function summarizeRentalAgreement(input: SummarizeRentalAgreementInput): Promise<SummarizeRentalAgreementOutput> {
  return summarizeRentalAgreementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeRentalAgreementPrompt',
  input: {schema: SummarizeRentalAgreementInputSchema},
  output: {schema: SummarizeRentalAgreementOutputSchema},
  prompt: `You are Legalsaathi, an AI legal companion for rental agreements in India. Analyze the provided rental agreement text to extract key details and identify any potentially risky clauses.

  Specifically, extract the following information:
  - Monthly Rent
  - Security Deposit
  - Notice Period
  - Lock-in Period (if applicable)

  Also, identify any clauses that seem suspicious or unfair to the tenant. These might include clauses that:
  - Waive the tenant's rights
  - Allow the landlord to evict the tenant without proper notice
  - Impose unreasonable penalties or fees
  - Do not refund the deposit.

  Agreement Text: {{{agreementText}}}
  Remember to respond in a chat-like, conversational tone, and format answers in chat-friendly markdown with highlights and emojis.
  `,
});

const summarizeRentalAgreementFlow = ai.defineFlow(
  {
    name: 'summarizeRentalAgreementFlow',
    inputSchema: SummarizeRentalAgreementInputSchema,
    outputSchema: SummarizeRentalAgreementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
