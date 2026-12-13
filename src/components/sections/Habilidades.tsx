"use client";

import { motion } from "framer-motion";
import { useIdioma } from "@/contexts/ContextoIdioma";
import { Magnetico } from "@/components/motion/Magnetico";

export function Habilidades() {
  const { t } = useIdioma();

  const conjuntoHabilidades = [
    {
      category: t.skills.categories.frontend,
      skills: ["React.js", "Next.js (App Router)", "Tailwind CSS", "TypeScript", "HTML5/CSS3"]
    },
    {
      category: t.skills.categories.backend,
      skills: ["Python", "Node.js", "APIs RESTful", "JWT / OAuth", "Django", "Flask", "NestJS"]
    },
    {
      category: t.skills.categories.database,
      skills: ["PostgreSQL", "Prisma ORM", "MySQL", "Firebase", "Supabase", "Redis", "AWS S3"]
    },
    {
      category: t.skills.categories.tools,
      skills: ["Scrum / Kanban", "Jira", "Sistemas Fiscais e ERP", "SEO & Performance", "Git / GitHub"]
    }
  ];

  return (
    <section id="skills" className="w-full py-16 md:py-24 space-y-12 scroll-mt-24">
      {/* Cabeçalho */}
      <div className="space-y-2">
        <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
          03 // SKILLS &amp; TECNOLOGIAS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          {t.skills.title}
        </h2>
      </div>

      {/* Grade de habilidades */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {conjuntoHabilidades.map((grupo, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-6 md:p-8 rounded-2xl bg-card border border-border/60 hover:border-foreground/40 transition-colors space-y-4"
          >
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-lg font-bold text-foreground tracking-tight">
                {grupo.category}
              </h3>
              <span className="text-xs font-mono text-muted-foreground">
                [{grupo.skills.length}]
              </span>
            </div>

            <ul className="flex flex-wrap gap-2.5 pt-2">
              {grupo.skills.map((skill, j) => (
                <li key={j}>
                  <Magnetico strength={0.25}>
                    <span className="inline-block px-3.5 py-1.5 bg-background text-foreground/90 rounded-lg text-xs md:text-sm font-mono border border-border/80 hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-200 cursor-default select-none">
                      {skill}
                    </span>
                  </Magnetico>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
