# Legalsaathi: Your AI Legal Companion for Rental Agreements

Legalsaathi is an intelligent, multilingual legal assistant designed to demystify rental agreements for tenants and landlords in India. Powered by Google's Gemini AI, this application helps users understand complex legal documents, identify potential risks, and get answers to their rental-related questions in plain, simple language.

## ✨ Features

- **📄 Document Analysis**: Upload your rental agreement (supports `.txt`, `.pdf`, and image files), and the AI will:
  - Extract key details like **Monthly Rent**, **Security Deposit**, **Notice Period**, and **Lock-in Period**.
  - Analyze each clause and categorize it as `✅ Normal`, `⚠️ Suspicious`, or `❌ Risky`.
  - Provide easy-to-understand explanations for legal jargon.

- **💬 Conversational Chat**: Don't have a document? No problem! You can chat with Legalsaathi to:
  - Get checklists for moving into a new rental property.
  - Understand important legal rights and responsibilities.
  - Ask general questions about rental laws and processes.

- **🌐 Multilingual Support**: Interact with the app and receive AI-generated analysis in multiple languages, including:
  - English
  - Hindi (हिंदी)
  - Marathi (मराठी)
  - Bengali (বাংলা)
  - Tamil (தமிழ்)

- **🗣️ Voice Interaction**: 
  - **Speech-to-Text**: Use your voice to ask questions directly in the chat.
  - **Text-to-Speech**: Listen to the AI's responses read aloud, making it accessible and convenient.

## 🚀 Technology Stack

This project is built with a modern, robust, and scalable tech stack:

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI/Generative**: [Google Gemini](https://deepmind.google/technologies/gemini/) via [Genkit](https://firebase.google.com/docs/genkit)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Speech**: Browser's native [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

## 🛠️ Getting Started

To run this project locally, you'll need to have Node.js and npm installed.

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-folder>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root of the project and add your Google AI API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.
