"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "@/contexts/ContextoIdioma";
import { Magnetico } from "@/components/motion/Magnetico";
import { RevelacaoTexto } from "@/components/motion/RevelacaoTexto";

export function Principal() {
  const { t } = useIdioma();
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Valores de inclinação 3D para o quadro da foto de perfil
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), {
    stiffness: 250,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), {
    stiffness: 250,
    damping: 20,
  });

  const aoMoverMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const largura = rect.width;
    const altura = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / largura - 0.5);
    y.set(mouseY / altura - 0.5);
  };

  const aoSairMouse = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="inicio"
      className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 py-16 md:py-28 scroll-mt-24"
    >
      {/* Coluna esquerda: texto e CTAs */}
      <div className="flex-1 space-y-8 z-10">
        {/* Selo de disponibilidade */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/80 bg-card/60 backdrop-blur-sm text-xs font-mono tracking-wide text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>DISPONÍVEL PARA NOVOS PROJETOS</span>
        </motion.div>

        {/* Título principal */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            {t.hero.titleName}
          </h1>

          <div className="text-xl sm:text-2xl text-muted-foreground font-medium max-w-2xl">
            <RevelacaoTexto
              text={t.hero.subtitle}
              as="p"
              className="text-xl sm:text-2xl font-medium text-muted-foreground"
              delay={0.1}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-muted-foreground/90 max-w-2xl leading-relaxed pt-2"
          >
            {t.hero.description}
          </motion.p>
        </div>

        {/* Botões de ação */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <Magnetico strength={0.3}>
            <Link
              href="https://wa.me/5518996504786"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span>{t.hero.contactBtn}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Magnetico>

          <Magnetico strength={0.3}>
            <Link
              href="/projetos"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border/80 hover:border-foreground/60 bg-card hover:bg-accent transition-all duration-300 font-semibold text-sm text-foreground"
            >
              <span>{t.hero.projectsBtn}</span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </Magnetico>
        </motion.div>

        {/* Links sociais */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-6 pt-4 border-t border-border/40 max-w-xs"
        >
          <Magnetico strength={0.4}>
            <Link
              href="https://github.com/galhardo1999"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
            >
              <FaGithub className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Link>
          </Magnetico>

          <Magnetico strength={0.4}>
            <Link
              href="https://www.linkedin.com/in/alexandre-galhardo-vieira-b3525916a"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-muted-foreground hover:text-[#0A66C2] hover:bg-accent/50 transition-colors"
            >
              <FaLinkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </Magnetico>

          <Magnetico strength={0.4}>
            <Link
              href="mailto:alexandregalhardo2021@gmail.com"
              className="p-2 rounded-full text-muted-foreground hover:text-[#EA4335] hover:bg-accent/50 transition-colors"
            >
              <SiGmail className="h-5 w-5" />
              <span className="sr-only">Email</span>
            </Link>
          </Magnetico>
        </motion.div>
      </div>

      {/* Coluna direita: quadro de perfil interativo 3D (sem gradientes!) */}
      <motion.div
        ref={cardRef}
        onMouseMove={aoMoverMouse}
        onMouseLeave={aoSairMouse}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="shrink-0 relative cursor-pointer group"
      >
        {/* Moldura externa giratória tracejada */}
        <div className="absolute -inset-3 rounded-full border border-dashed border-foreground/20 animate-[spin_40s_linear_infinite]" />

        {/* Moldura circular do perfil */}
        <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-foreground/30 bg-card p-1 relative shadow-xl">
          <div className="w-full h-full rounded-full overflow-hidden relative bg-muted flex items-center justify-center">
            <Image
              src="/perfil.png"
              alt="Alexandre Galhardo"
              fill
              priority
              sizes="(max-width: 768px) 256px, 320px"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="text-xs text-muted-foreground font-mono">
              {t.hero.profilePhoto}
            </span>
          </div>
        </div>

        {/* Rótulo de canto */}
        <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-foreground text-background text-[10px] font-mono tracking-wider uppercase font-bold rounded-full shadow-md">
          FULL STACK
        </div>
      </motion.div>
    </section>
  );
}
