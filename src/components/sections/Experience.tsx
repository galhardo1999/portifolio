"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function Experience() {
  const { t } = useLanguage();

  const experiences = t.experience.jobs;

  return (
    <section id="experience" className="w-full py-16 md:py-24 space-y-8">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">
        {t.experience.title}
      </h2>
      <div className="space-y-12">
        {experiences.map((exp, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-4 md:gap-12 group">
            <div className="md:w-1/4 shrink-0 pt-1">
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {exp.period}
              </span>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {exp.role}
                </h3>
                <span className="text-accent-foreground/80 font-medium">
                  {exp.company}
                </span>
              </div>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside marker:text-border">
                {exp.description.map((desc: string, j: number) => (
                  <li key={j} className="leading-relaxed">
                    <span className="-ml-2">{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        <div className="flex flex-col md:flex-row gap-4 md:gap-12 group">
          <div className="md:w-1/4 shrink-0 pt-1">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {t.experience.previously}
            </span>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-foreground">
              {t.experience.otherExperiencesTitle}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {t.experience.otherExperiencesDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
