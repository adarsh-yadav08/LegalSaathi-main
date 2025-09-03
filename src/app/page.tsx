'use client';

import { useState, useTransition, useEffect, FormEvent } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useSpeech } from '@/hooks/use-speech';
import type { AnalysisResult } from './actions';
import { analyzeAgreement, chatWithBot } from './actions';

import { ChatLayout } from '@/components/chat/chat-layout';
import { ChatHeader } from '@/components/chat/chat-header';
import { ChatMessages } from '@/components/chat/chat-messages';
import { ChatInput } from '@/components/chat/chat-input';

export type Message = {
  id: string;
  role: 'user' | 'bot';
  content: string | AnalysisResult;
  lang?: string;
};

const sampleAgreementText = `
RENTAL AGREEMENT
This Agreement is made and entered into on this 1st day of January, 2024, by and between:
Landlord: Mr. John Doe, residing at 123 Main Street, Anytown, AN 12345.
and
Tenant: Mr. Alex Smith, currently residing at 456 Oak Avenue, Othertown, OT 67890.

1.  PROPERTY. The Landlord agrees to rent to the Tenant, and the Tenant agrees to rent from the Landlord, the property located at 789 Pine Lane, Anytown, AN 12345, hereinafter referred to as the "Premises."

2.  TERM. The term of this lease shall be for a period of 12 months, commencing on January 15, 2024, and ending on January 14, 2025.

3.  RENT. The monthly rent for the Premises shall be ₹25,000 (Twenty-Five Thousand Indian Rupees), payable in advance on or before the 5th day of each month.

4.  SECURITY DEPOSIT. Upon execution of this Agreement, the Tenant shall deposit with the Landlord the sum of ₹100,000 (One Hundred Thousand Indian Rupees) as a security deposit. This deposit will be refunded to the Tenant within 45 days after the termination of this lease, less any deductions for damages to the Premises or unpaid rent. The landlord reserves the right to withhold the entire deposit if the tenant vacates the property before the lock-in period.

5.  NOTICE PERIOD. The tenant must provide a written notice of 6 months to the landlord before vacating the premises. Failure to do so will result in forfeiture of the security deposit.

6.  LOCK-IN PERIOD. The Tenant agrees to a lock-in period of 11 months. If the Tenant vacates the Premises before the completion of the lock-in period, the entire security deposit shall be forfeited to the Landlord. This clause is non-negotiable and the tenant waives all rights to contest it.

7.  UTILITIES. The Tenant shall be responsible for paying all utility charges, including electricity, water, gas, and internet services for the Premises.

8.  MAINTENANCE AND REPAIRS. The Tenant shall maintain the Premises in a clean and sanitary condition. The Landlord is responsible for major structural repairs. The Tenant is responsible for minor repairs.

9.  LANDLORD'S RIGHT OF ENTRY. The Landlord or his agents may enter the Premises at any time without prior notice to inspect, make repairs, or show the property to prospective tenants or purchasers. This is a waiver of the tenant's right to quiet enjoyment.

10. USE OF PREMISES. The Premises shall be used and occupied by the Tenant and Tenant's immediate family, exclusively, as a private single-family dwelling, and no part of the Premises shall be used at any time during the term of this Agreement by Tenant for the purpose of carrying on any business, profession, or trade of any kind, or for any purpose other than as a private single-family dwelling.

11. PETS. No pets are allowed on the Premises without the prior written consent of the Landlord.

12. GOVERNING LAW. This Agreement shall be governed by and construed in accordance with the laws of India.
`;

let nextId = 0;

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: `msg-${nextId++}`,
      role: 'bot',
      content: "Hi, I’m Legalsaathi. Upload your rental agreement and I’ll simplify it for you. You can also ask me general questions about rental agreements.",
      lang: 'en-US',
    },
  ]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('English');
  const [isProcessing, startTransition] = useTransition();
  const { toast } = useToast();
  const { isListening, transcript, listen, stopListening, speak, isSupported } = useSpeech();

  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  const addMessage = (message: Omit<Message, 'id'>) => {
    setMessages((prev) => [...prev, { ...message, id: `msg-${nextId++}` }]);
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    const langLabel = new Intl.DisplayNames(['en'], { type: 'language' }).of(lang.split('-')[0]) || lang;
    addMessage({ role: 'bot', content: `Language changed to ${langLabel}. Please upload your agreement again for analysis in the new language.`});
  }

  const handleFileUpload = (file: File) => {
    addMessage({ role: 'user', content: `Uploaded ${file.name}` });
    
    // For this prototype, we'll use a sample text for non-text files.
    if(file.type.startsWith('text') || file.name.endsWith('.txt')) {
       const reader = new FileReader();
       reader.onload = (e) => {
         const text = e.target?.result as string;
         startAnalysis(text);
       }
       reader.readAsText(file);
    } else {
      toast({ title: "Using sample agreement", description: "This prototype uses a sample agreement for PDF/Image uploads." });
      startAnalysis(sampleAgreementText);
    }
  };

  const startAnalysis = (text: string) => {
    startTransition(async () => {
      const result = await analyzeAgreement(text, language);
      if (result.success) {
        addMessage({ role: 'bot', content: result.data, lang: language });
      } else {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: result.error,
        });
        addMessage({ role: 'bot', content: `Sorry, I couldn't analyze the document. Error: ${result.error}` });
      }
    });
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;
    
    const userInput = input;
    addMessage({ role: 'user', content: userInput });
    setInput('');
    stopListening();

    startTransition(async () => {
      const result = await chatWithBot(userInput, language);
      if (result.success) {
        addMessage({ role: 'bot', content: result.data, lang: language });
      } else {
        toast({
          variant: 'destructive',
          title: 'Chat Failed',
          description: result.error,
        });
        addMessage({ role: 'bot', content: `Sorry, something went wrong. Error: ${result.error}` });
      }
    });
  };
  
  const handleListen = () => {
    if(!isSupported) {
      toast({ variant: 'destructive', title: 'Speech recognition not supported', description: 'Your browser does not support this feature.'});
      return;
    }
    if (isListening) {
      stopListening();
    } else {
      listen();
    }
  };
  
  const langToLocaleMap: { [key: string]: string } = {
    'English': 'en-US',
    'Hindi': 'hi-IN',
    'Marathi': 'mr-IN',
    'Bengali': 'bn-IN',
    'Tamil': 'ta-IN',
  };

  return (
    <div className="bg-background">
      <ChatLayout
        header={
          <ChatHeader
            onFileUpload={handleFileUpload}
            onLanguageChange={handleLanguageChange}
            language={language}
            isAnalyzing={isProcessing}
          />
        }
        messages={
          <ChatMessages
            messages={messages}
            isAnalyzing={isProcessing}
            onSpeak={(text, lang) => speak(text, langToLocaleMap[lang] || 'en-US')}
          />
        }
        input={
          <ChatInput
            input={input}
            setInput={setInput}
            onSubmit={handleSubmit}
            isSending={isProcessing}
            isListening={isListening}
            onListen={handleListen}
            placeholder="Ask me about rental agreements..."
          />
        }
      />
    </div>
  );
}
