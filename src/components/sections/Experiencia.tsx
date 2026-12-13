"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useIdioma } from "@/contexts/ContextoIdioma";
import { Briefcase } from "lucide-react";

export function Experiencia() {
  const { t } = useIdioma();

  interface ExperienciaProfissional {
    period: string;
    role: string;
    company: string;
    logo?: string;
    description: string[];
  }

  const experiencias: ExperienciaProfissional[] = t.experience.jobs;

  return (
    <section id="experience" className="w-full py-16 md:py-24 space-y-12 scroll-mt-24">
      {/* Cabeçalho */}
      <div className="space-y-2">
        <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
          02 // EXPERIÊNCIA PROFISSIONAL
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          {t.experience.title}
        </h2>
      </div>

      {/* Cartões da linha do tempo de experiência */}
      <div className="relative border-l border-border/80 ml-3 md:ml-6 space-y-10 pl-6 md:pl-10">
        {experiencias.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="relative group"
          >
            {/* Indicador de ponto na linha do tempo */}
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 border-border bg-background group-hover:border-foreground group-hover:bg-foreground transition-all duration-300" />

            <div className="p-6 md:p-8 rounded-2xl bg-card border border-border/60 hover:border-foreground/40 transition-all duration-300 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/40 pb-4">
                <div className="flex items-center gap-3">
                  {exp.logo ? (
                    <div className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-white p-1 ring-1 ring-border overflow-hidden">
                      <Image
                        src={exp.logo}
                        alt={exp.company}
                        width={40}
                        height={40}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="shrink-0 p-2 rounded-lg bg-accent text-foreground">
                      <Briefcase className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-semibold text-muted-foreground">
                      {exp.company}
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono tracking-wide text-muted-foreground uppercase px-3 py-1 rounded-full bg-accent/60 w-fit">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2 text-sm md:text-base text-muted-foreground list-disc list-inside marker:text-foreground/50">
                {exp.description.map((desc: string, j: number) => (
                  <li key={j} className="leading-relaxed">
                    <span className="-ml-1">{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
