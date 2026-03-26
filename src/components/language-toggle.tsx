"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 p-1 rounded-full bg-accent/50 border border-border/50 backdrop-blur-sm">
      <button
        onClick={() => setLanguage("pt")}
        className={`w-8 h-8 rounded-full transition-all flex items-center justify-center text-sm ${
          language === "pt" 
            ? "bg-background shadow-sm grayscale-0 opacity-100" 
            : "grayscale opacity-40 hover:grayscale-[50%] hover:opacity-80 hover:bg-background/50"
        }`}
        aria-label="Português"
        title="Português"
      >
        🇧🇷
      </button>
      <button
        onClick={() => setLanguage("en")}
        className={`w-8 h-8 rounded-full transition-all flex items-center justify-center text-sm ${
          language === "en" 
            ? "bg-background shadow-sm grayscale-0 opacity-100" 
            : "grayscale opacity-40 hover:grayscale-[50%] hover:opacity-80 hover:bg-background/50"
        }`}
        aria-label="English"
        title="English"
      >
        🇺🇸
      </button>
    </div>
  );
}
