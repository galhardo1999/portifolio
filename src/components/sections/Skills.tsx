"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function Skills() {
  const { t } = useLanguage();

  const skillset = [
    {
      category: t.skills.categories.frontend,
      skills: ["React.js", "Next.js (App Router)", "Tailwind CSS", "TypeScript"]
    },
    {
      category: t.skills.categories.backend,
      skills: ["Python", "Node.js", "APIs REST", "JWT / OAuth", "Django", "Flask", "NestJS"]
    },
    {
      category: t.skills.categories.database,
      skills: ["PostgreSQL", "Prisma ORM", "MySQL", "Firebase", "Supabase", "Redis", "AWS"]
    },
    {
      category: t.skills.categories.tools,
      skills: ["Scrum / Kanban", "Jira", "Sistemas Fiscais e ERP", "SEO & Performance"]
    }
  ];

  return (
    <section id="skills" className="w-full py-16 md:py-24 space-y-8">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">
        {t.skills.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillset.map((group, i) => (
          <div key={i} className="p-6 rounded-2xl bg-accent/30 border border-border/50">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill, j) => (
                <li
                  key={j}
                  className="px-3 py-1.5 bg-background text-foreground/90 rounded-full text-sm font-medium border border-border/50"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
