"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/contexts/LanguageContext";

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="w-full py-6 px-4 md:px-8 lg:px-12 flex items-center justify-between border-b border-white/5">
      <Link href="/" className="text-xl font-bold tracking-tight text-foreground hover:opacity-80 transition-opacity">
        Alexandre Galhardo
      </Link>

      <div className="flex items-center gap-6">
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/projetos" className="hover:text-foreground transition-colors">
            {t.header.projects}
          </Link>
          <Link href="#about" className="hover:text-foreground transition-colors">
            {t.header.about}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
