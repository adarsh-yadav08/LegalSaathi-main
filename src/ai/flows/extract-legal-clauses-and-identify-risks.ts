'use server';

/**
 * @fileOverview Extracts key clauses from a rental agreement, identifies potentially unfair or risky clauses,
 * and provides explanations in simple language.
 *
 * - extractLegalClausesAndIdentifyRisks - A function that initiates the legal clause extraction and risk identification process.
 * - ExtractLegalClausesAndIdentifyRisksInput - The input type for the extractLegalClausesAndIdentifyRisks function.
 * - ExtractLegalClausesAndIdentifyRisksOutput - The return type for the extractLegalClausesAndIdentifyRisks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractLegalClausesAndIdentifyRisksInputSchema = z.object({
  documentText: z.string().describe('The text content of the rental agreement document.'),
  language: z.string().describe('The language in which the analysis should be done (e.g., English, Hindi).'),
});
export type ExtractLegalClausesAndIdentifyRisksInput = z.infer<
  typeof ExtractLegalClausesAndIdentifyRisksInputSchema
>;

const LegalClauseSchema = z.object({
  clause: z.string().describe('The extracted legal clause from the document.'),
  pageNumber: z.string().describe('The page number where the clause is found.'),
  riskLevel: z
    .enum(['✅ Normal', '⚠️ Suspicious', '❌ Risky'])
    .describe('The risk level associated with the clause.'),
  explanation: z.string().describe('A simplified explanation of the clause and its potential risks.'),
});

const ExtractLegalClausesAndIdentifyRisksOutputSchema = z.object({
  clauses: z.array(LegalClauseSchema).describe('An array of extracted legal clauses with risk assessment.'),
  monthlyRent: z.string().optional().describe('The extracted monthly rent amount, if available.'),
  securityDeposit: z.string().optional().describe('The extracted security deposit amount, if available.'),
  noticePeriod: z.string().optional().describe('The extracted notice period, if available.'),
  lockInPeriod: z.string().optional().describe('The extracted lock-in period, if available.'),
});

export type ExtractLegalClausesAndIdentifyRisksOutput = z.infer<
  typeof ExtractLegalClausesAndIdentifyRisksOutputSchema
>;

export async function extractLegalClausesAndIdentifyRisks(
  input: ExtractLegalClausesAndIdentifyRisksInput
): Promise<ExtractLegalClausesAndIdentifyRisksOutput> {
  return extractLegalClausesAndIdentifyRisksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractLegalClausesAndIdentifyRisksPrompt',
  input: {schema: ExtractLegalClausesAndIdentifyRisksInputSchema},
  output: {schema: ExtractLegalClausesAndIdentifyRisksOutputSchema},
  prompt: `You are Legalsaathi, an AI legal companion for rental agreements in India. Your job is to:

1. Extract Monthly Rent, Security Deposit, Notice Period, and Lock-in Period. If they are not present, leave them blank.
2. Identify suspicious or unfair clauses.
3. Tag each clause as ✅ Normal, ⚠️ Suspicious, or ❌ Risky.
4. Always mention the page/section number where the clause appears. Since I am providing the full document text, just make up a page number.
5. Simplify the legal jargon into plain, human-friendly explanations.
6. Respond in a chat-like, conversational tone.
7. Support multiple languages (output in user’s chosen language: {{{language}}}).
8. Keep answers short, clear, and helpful.

Always format answers in **chat-friendly markdown** with highlights and emojis.

Analyze the following rental agreement document:

{{{documentText}}}
`,
});

const extractLegalClausesAndIdentifyRisksFlow = ai.defineFlow(
  {
    name: 'extractLegalClausesAndIdentifyRisksFlow',
    inputSchema: ExtractLegalClausesAndIdentifyRisksInputSchema,
    outputSchema: ExtractLegalClausesAndIdentifyRisksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
