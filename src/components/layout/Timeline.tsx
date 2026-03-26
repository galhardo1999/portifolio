"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export function Timeline() {
  const [activeSection, setActiveSection] = useState("inicio");
  const { t } = useLanguage();

  const sections = [
    { id: "inicio", label: t.timeline.inicio },
    { id: "about", label: t.timeline.about },
    { id: "experience", label: t.timeline.experience },
    { id: "skills", label: t.timeline.skills },
    { id: "education", label: t.timeline.education },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // adjust when the section is considered active
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden lg:block fixed left-4 xl:left-12 top-1/2 -translate-y-[45%] z-50 w-40 shrink-0">
      {/* Vertical faint line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-foreground/10 rounded-full" />
      
      <ul className="flex flex-col gap-6 relative z-10 w-full">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          
          return (
            <li key={section.id} className="relative group">
              <Link 
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(section.id)?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
                className={`flex items-center gap-4 py-1 text-sm font-medium transition-all duration-300 w-full hover:translate-x-1 ${
                  isActive 
                    ? "text-foreground" 
                    : "text-muted-foreground hover:text-foreground/80"
                }`}
              >
                {/* Dot */}
                <span 
                  className={`shrink-0 flex w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                    isActive 
                      ? "bg-foreground border-foreground scale-110 shadow-[0_0_10px_rgba(255,255,255,0.3)] dark:shadow-[0_0_10px_rgba(255,255,255,0.2)]" 
                      : "bg-background border-foreground/20 group-hover:border-foreground/50"
                  }`} 
                />
                
                {/* Label */}
                {section.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
