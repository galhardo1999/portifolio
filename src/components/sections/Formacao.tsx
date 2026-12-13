"use client";

import { motion } from "framer-motion";
import { useIdioma } from "@/contexts/ContextoIdioma";
import { GraduationCap, Award, Users, MessagesSquare, Laptop } from "lucide-react";

export function Formacao() {
  const { t } = useIdioma();

  const diferenciais = [
    { icon: <MessagesSquare className="w-5 h-5" />, text: t.education.diff1 },
    { icon: <Users className="w-5 h-5" />, text: t.education.diff2 },
    { icon: <Award className="w-5 h-5" />, text: t.education.diff3 },
    { icon: <Laptop className="w-5 h-5" />, text: t.education.diff4 },
  ];

  return (
    <section id="education" className="w-full py-16 md:py-24 grid md:grid-cols-2 gap-10 scroll-mt-24">
      {/* Coluna de formação acadêmica */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="space-y-2">
          <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
            04 // FORMAÇÃO ACADÊMICA
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
            {t.education.title}
          </h2>
        </div>

        <div className="flex gap-5 p-6 md:p-8 rounded-2xl bg-card border border-border/60 hover:border-foreground/40 transition-colors">
          <div className="shrink-0 p-3 bg-accent rounded-xl h-min text-foreground">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-foreground">
              {t.education.course}
            </h3>
            <p className="text-sm font-semibold text-muted-foreground">
              {t.education.institution}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Coluna de diferenciais */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-6"
      >
        <div className="space-y-2">
          <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
            05 // DIFERENCIAIS
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
            {t.education.differentialsTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {diferenciais.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 p-4 rounded-xl border border-border/60 bg-card hover:border-foreground/40 transition-all"
            >
              <div className="p-2 rounded-lg bg-accent text-foreground shrink-0">
                {item.icon}
              </div>
              <span className="text-sm font-semibold text-foreground/90">
                {item.text}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
