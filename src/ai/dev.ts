import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-rental-agreement.ts';
import '@/ai/flows/translate-rental-agreement-explanations.ts';
import '@/ai/flows/extract-legal-clauses-and-identify-risks.ts';
import '@/ai/flows/legal-chat.ts';
