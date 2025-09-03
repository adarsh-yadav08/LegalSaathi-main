'use client';

import { FileText, Languages, Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useRef } from 'react';

type Language = {
  value: string;
  label: string;
};

const languages: Language[] = [
  { value: 'English', label: 'English' },
  { value: 'Hindi', label: 'हिंदी' },
  { value: 'Marathi', label: 'मराठी' },
  { value: 'Bengali', label: 'বাংলা' },
  { value: 'Tamil', label: 'தமிழ்' },
];

type ChatHeaderProps = {
  onFileUpload: (file: File) => void;
  onLanguageChange: (language: string) => void;
  language: string;
  isAnalyzing: boolean;
};

export function ChatHeader({ onFileUpload, onLanguageChange, language, isAnalyzing }: ChatHeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileUpload(file);
      // Reset file input to allow re-uploading the same file
      event.target.value = '';
    }
  };

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6 shrink-0">
      <div className="flex items-center gap-2">
        <FileText className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-semibold">Legalsaathi</h1>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <div className="flex items-center gap-2">
          <Languages className="h-5 w-5 text-muted-foreground hidden sm:block" />
          <Select onValueChange={onLanguageChange} value={language} disabled={isAnalyzing}>
            <SelectTrigger className="w-[100px] md:w-[120px]">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,.png,.jpg,.jpeg,.txt"
          disabled={isAnalyzing}
        />
        <Button onClick={handleUploadClick} disabled={isAnalyzing}>
          {isAnalyzing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Upload className="mr-2 h-4 w-4" />
          )}
          {isAnalyzing ? 'Analyzing...' : 'Upload'}
        </Button>
      </div>
    </header>
  );
}
