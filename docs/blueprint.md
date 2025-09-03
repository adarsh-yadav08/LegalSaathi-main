# **App Name**: Legalese Decoder

## Core Features:

- PDF Upload & OCR: Allows users to upload rental agreement documents (PDF or image) and extracts text with OCR, preserving page/section numbers.
- AI Legal Extraction & Clause Analysis: Uses Gemini AI to extract key details (rent, deposit, notice period, lock-in) and identify suspicious clauses, tagging them as Normal, Suspicious, or Risky. Provides page/section references and human-friendly explanations. The AI tool will evaluate each extracted term to make the risk judgement.
- Chat Interface: Provides a chatbot-style UI where users can interact with the AI, ask follow-up questions, and receive answers with page/section references.
- Multi-Language Support: Includes a language toggle button with support for multiple languages (English, Hindi, Marathi, Bengali, Tamil) using a translation API.
- Voice Features: Implements speech-to-text (STT) and text-to-speech (TTS) functionality for voice input and output, optimized for rural/non-technical users.

## Style Guidelines:

- Primary color: Soft blue (#89B4FA) evoking trust and clarity in legal matters.
- Background color: Light gray (#F0F4F8), a desaturated version of the primary color, to create a neutral and clean backdrop.
- Accent color: Yellow-orange (#EAB308), analogous to the primary color but with higher saturation, used for warnings and highlights.
- Font: 'Inter', a sans-serif font for a modern, neutral, readable experience.
- Use clear, intuitive icons for PDF upload, language selection, voice input/output, and risk assessment (✅, ⚠️, ❌).
- Clean, modern chat interface with rounded chat bubbles. Upload button at top, progressive chat display, and clear distinction between risky/safe clauses.
- Subtle animations for loading, message sending/receiving, and highlighting key information.