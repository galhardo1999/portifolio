"use client";

import { motion } from "framer-motion";
import { useIdioma } from "@/contexts/ContextoIdioma";
import { Code2, Server, Database, Sparkles } from "lucide-react";

export function Sobre() {
  const { t } = useIdioma();

  const destaques = [
    {
      icon: <Code2 className="w-5 h-5 text-foreground" />,
      title: "Desenvolvimento Front-end",
      desc: "Next.js 16, React 19, TypeScript & Tailwind CSS",
    },
    {
      icon: <Server className="w-5 h-5 text-foreground" />,
      title: "Desenvolvimento Back-end",
      desc: "Python (Django/Flask), Node.js, APIs REST & Microsserviços",
    },
    {
      icon: <Database className="w-5 h-5 text-foreground" />,
      title: "Bancos de Dados & APIs",
      desc: "PostgreSQL, Prisma ORM, Redis & Plataformas Cloud",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-foreground" />,
      title: "Sistemas ERP & Fiscais",
      desc: "NF-e, NFC-e, MDF-e, SPED & Automação Comercial",
    },
  ];

  return (
    <section id="about" className="w-full py-16 md:py-24 space-y-12 scroll-mt-24">
      {/* Cabeçalho da seção */}
      <div className="space-y-2">
        <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
          01 // SOBRE MIM
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          {t.about.title}
        </h2>
      </div>

      {/* Parágrafos principais */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid gap-8 md:grid-cols-2 text-base md:text-lg text-muted-foreground leading-relaxed font-light"
      >
        <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/60 space-y-4 hover:border-foreground/40 transition-colors">
          <p>{t.about.p1}</p>
        </div>
        <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/60 space-y-4 hover:border-foreground/40 transition-colors">
          <p>{t.about.p2}</p>
        </div>
      </motion.div>

      {/* Grade de cartões de destaque */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
        {destaques.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-xl bg-card border border-border/60 hover:border-foreground/50 transition-all space-y-3 group"
          >
            <div className="p-2.5 w-max rounded-lg bg-accent text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
              {item.icon}
            </div>
            <h3 className="text-base font-bold text-foreground tracking-tight">
              {item.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
