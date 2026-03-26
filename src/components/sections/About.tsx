"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="w-full py-16 md:py-24 space-y-8">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">
        {t.about.title}
      </h2>
      <div className="grid gap-6 md:grid-cols-2 text-lg text-muted-foreground leading-relaxed">
        <p>
          {t.about.p1}
        </p>
        <p>
          {t.about.p2}
        </p>
      </div>
    </section>
  );
}
