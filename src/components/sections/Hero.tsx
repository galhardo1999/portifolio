"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Hero() {
  const { t } = useLanguage();
  const [typedText, setTypedText] = useState("");
  const fullText = t.hero.titlePrefix + t.hero.titleName;

  useEffect(() => {
    let currentText = "";
    let currentIndex = 0;
    
    // Reset typing effect when language changes
    setTypedText("");
    
    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        currentText += fullText[currentIndex];
        setTypedText(currentText);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <section id="inicio" className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 py-16 md:py-32 scroll-mt-32">
      <div className="flex-1 space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground min-h-[40px] md:min-h-[60px]">
            {typedText}
            <span className="animate-pulse font-light text-foreground/70">|</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-medium leading-relaxed">
            {t.hero.subtitle}
          </p>
          <p className="text-lg text-muted-foreground/80 max-w-2xl leading-relaxed">
            {t.hero.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="https://wa.me/5518996504786"
            className="px-6 py-3 rounded-full bg-[#25D366] text-white font-medium hover:bg-[#20bd5a] transition-colors shadow-sm"
          >
            {t.hero.contactBtn}
          </Link>
          <Link
            href="/projetos"
            className="px-6 py-3 rounded-full border border-border bg-background hover:bg-accent transition-colors font-medium text-foreground"
          >
            {t.hero.projectsBtn}
          </Link>
        </div>

        <div className="flex items-center gap-6 pt-4">
          <Link
            href="https://github.com/galhardo1999"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <FaGithub className="h-6 w-6" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://www.linkedin.com/in/alexandre-galhardo-vieira-b3525916a"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0A66C2] hover:text-[#004182] transition-colors"
          >
            <FaLinkedin className="h-6 w-6" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link
            href="mailto:alexandregalhardo2021@gmail.com"
            className="text-[#EA4335] hover:text-[#b32c21] transition-colors"
          >
            <SiGmail className="h-6 w-6" />
            <span className="sr-only">Email</span>
          </Link>
        </div>
      </div>

      <div className="shrink-0 relative">
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-border/50 relative">
          <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground relative">
            {/* The user's profile image */}
            <Image
              src="/perfil.png"
              alt="Alexandre Galhardo"
              fill
              priority
              sizes="(max-width: 768px) 256px, 320px"
              className="object-cover"
              onError={(e) => {
                // Fallback if image doesn't exist yet
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="text-sm">{t.hero.profilePhoto}</span>
          </div>
        </div>
        {/* Decorative background glow/blur could go here */}
        <div className="absolute -inset-4 rounded-full bg-foreground/5 blur-3xl -z-10" />
      </div>
    </section>
  );
}
