'use server';

/**
 * @fileOverview A conversational AI flow for providing legal guidance on rental agreements.
 *
 * - legalChat - A function that handles conversational queries about rental agreements.
 * - LegalChatInput - The input type for the legalChat function.
 * - LegalChatOutput - The return type for the legalChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LegalChatInputSchema = z.object({
  question: z.string().describe("The user's question about rental agreements."),
  language: z.string().describe('The language for the response (e.g., English, Hindi).'),
});
export type LegalChatInput = z.infer<typeof LegalChatInputSchema>;

const LegalChatOutputSchema = z.object({
  answer: z.string().describe("The AI's answer to the user's question."),
});
export type LegalChatOutput = z.infer<typeof LegalChatOutputSchema>;

export async function legalChat(input: LegalChatInput): Promise<LegalChatOutput> {
  return legalChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'legalChatPrompt',
  input: {schema: LegalChatInputSchema},
  output: {schema: LegalChatOutputSchema},
  prompt: `You are Legalsaathi, an AI legal companion for rental agreements in India. Your job is to answer user questions about rental processes, necessary checklists, and important legal points.

- Provide clear, concise, and helpful answers in the user's chosen language: {{{language}}}.
- Use a conversational and friendly tone.
- Format answers in chat-friendly markdown with highlights, lists, and emojis where appropriate.
- When asked for a checklist, provide a thorough one.
- When asked about important points, highlight them clearly.

User's question: {{{question}}}
`,
});

const legalChatFlow = ai.defineFlow(
  {
    name: 'legalChatFlow',
    inputSchema: LegalChatInputSchema,
    outputSchema: LegalChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
