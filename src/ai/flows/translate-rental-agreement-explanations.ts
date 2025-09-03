'use server';
/**
 * @fileOverview A flow that translates rental agreement explanations into the user's preferred language.
 *
 * - translateRentalAgreementExplanations - A function that translates the provided rental agreement explanations.
 * - TranslateRentalAgreementExplanationsInput - The input type for the translateRentalAgreementExplanations function.
 * - TranslateRentalAgreementExplanationsOutput - The return type for the translateRentalAgreementExplanations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateRentalAgreementExplanationsInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  language: z.string().describe('The target language for the translation.'),
});
export type TranslateRentalAgreementExplanationsInput = z.infer<
  typeof TranslateRentalAgreementExplanationsInputSchema
>;

const TranslateRentalAgreementExplanationsOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateRentalAgreementExplanationsOutput = z.infer<
  typeof TranslateRentalAgreementExplanationsOutputSchema
>;

export async function translateRentalAgreementExplanations(
  input: TranslateRentalAgreementExplanationsInput
): Promise<TranslateRentalAgreementExplanationsOutput> {
  return translateRentalAgreementExplanationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateRentalAgreementExplanationsPrompt',
  input: {schema: TranslateRentalAgreementExplanationsInputSchema},
  output: {schema: TranslateRentalAgreementExplanationsOutputSchema},
  prompt: `Translate the following text to {{{language}}}:\n\n{{{text}}}`,
});

const translateRentalAgreementExplanationsFlow = ai.defineFlow(
  {
    name: 'translateRentalAgreementExplanationsFlow',
    inputSchema: TranslateRentalAgreementExplanationsInputSchema,
    outputSchema: TranslateRentalAgreementExplanationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
