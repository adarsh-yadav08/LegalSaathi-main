'use server';

import { extractLegalClausesAndIdentifyRisks } from '@/ai/flows/extract-legal-clauses-and-identify-risks';
import type { ExtractLegalClausesAndIdentifyRisksOutput } from '@/ai/flows/extract-legal-clauses-and-identify-risks';
import { legalChat } from '@/ai/flows/legal-chat';

export type AnalysisResult = ExtractLegalClausesAndIdentifyRisksOutput;

export async function analyzeAgreement(
  documentText: string,
  language: string
): Promise<{ success: true; data: AnalysisResult } | { success: false; error: string }> {
  if (!documentText) {
    return { success: false, error: 'Agreement text is empty.' };
  }

  try {
    const result = await extractLegalClausesAndIdentifyRisks({
      documentText,
      language,
    });
    return { success: true, data: result };
  } catch (e) {
    console.error('Error in analyzeAgreement action:', e);
    const error = e instanceof Error ? e.message : 'An unknown error occurred during analysis.';
    return { success: false, error };
  }
}

export async function chatWithBot(
  question: string,
  language: string
): Promise<{ success: true; data: string } | { success: false; error: string }> {
  if (!question) {
    return { success: false, error: 'Question is empty.' };
  }

  try {
    const result = await legalChat({ question, language });
    return { success: true, data: result.answer };
  } catch (e) {
    console.error('Error in chatWithBot action:', e);
    const error = e instanceof Error ? e.message : 'An unknown error occurred during chat.';
    return { success: false, error };
  }
}
