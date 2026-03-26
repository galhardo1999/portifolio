"use client";

import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Timeline } from "@/components/layout/Timeline";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans selection:bg-foreground/20 relative">
      {/* Timeline Sidebar (Fixed on the far left) */}
      <Timeline />

      <div className="max-w-[1200px] w-full mx-auto flex flex-col items-center">
        <Header />
        
        {/* Main Content Area */}
        <main className="w-full flex-1 px-4 md:px-8 lg:px-12 flex flex-col pb-24">
          <Hero />

          <div className="w-full h-px bg-border/40 my-8" />
          <About />

          <div className="w-full h-px bg-border/40 my-8" />
          <Experience />

          <div className="w-full h-px bg-border/40 my-8" />
          <Skills />

          <div className="w-full h-px bg-border/40 my-8" />
          <Education />
        </main>
      </div>

      <footer className="w-full border-t border-white/5 bg-background py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {t.footer.rights}
      </footer>
    </div>
  );
}
