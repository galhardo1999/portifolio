"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { pt } from "@/locales/pt";
import { en } from "@/locales/en";

type Language = "pt" | "en";
type Dictionary = typeof pt;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("portfolio-lang") as Language;
    if (savedLang && (savedLang === "pt" || savedLang === "en")) {
      setLanguageState(savedLang);
    } else {
      const browserLang = navigator.language;
      if (browserLang.toLowerCase().includes("en")) {
        setLanguageState("en");
      }
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("portfolio-lang", lang);
  };

  const t = language === "en" ? en : pt;

  // Render children normally before mounting, but don't provide the translation context yet to avoid hydration mismatch
  if (!mounted) {
    return (
      <LanguageContext.Provider value={{ language: "pt", setLanguage: () => {}, t: pt }}>
        {children}
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
