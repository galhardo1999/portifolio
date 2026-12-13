"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { AlternadorTema } from "@/components/alternador-tema";
import { AlternadorIdioma } from "@/components/alternador-idioma";
import { useIdioma } from "@/contexts/ContextoIdioma";
import { Magnetico } from "@/components/motion/Magnetico";
import { gerenciadorSom } from "@/components/motion/GerenciadorSom";

export function Cabecalho() {
  const { t } = useIdioma();
  const [mudo, setMudo] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  const alternarSom = () => {
    const estadoMudo = gerenciadorSom.alternarMudo();
    setMudo(estadoMudo);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border/40 transition-colors">
      {/* Linha de progresso de scroll no topo (sólida monocromática) */}
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-foreground origin-left z-50"
      />

      <div className="max-w-[1200px] mx-auto py-4 px-4 md:px-8 flex items-center justify-between">
        {/* Logo / nome da marca */}
        <Magnetico strength={0.2}>
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2 group"
          >
            <span className="w-2 h-2 rounded-full bg-foreground group-hover:scale-150 transition-transform duration-300" />
            <span>Alexandre Galhardo</span>
          </Link>
        </Magnetico>

        {/* Navegação e controles */}
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Magnetico strength={0.25}>
              <Link
                href="/projetos"
                className="relative py-1 hover:text-foreground transition-colors group"
              >
                {t.header.projects}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-foreground transition-all duration-300 group-hover:w-full" />
              </Link>
            </Magnetico>

            <Magnetico strength={0.25}>
              <Link
                href="#about"
                className="relative py-1 hover:text-foreground transition-colors group"
              >
                {t.header.about}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-foreground transition-all duration-300 group-hover:w-full" />
              </Link>
            </Magnetico>
          </nav>

          <div className="h-4 w-px bg-border/60 hidden md:block" />

          {/* Controles à direita */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Alternador de retorno sonoro */}
            <Magnetico strength={0.3}>
              <button
                onClick={alternarSom}
                className="p-2 rounded-full border border-border/60 hover:border-foreground/40 bg-background text-foreground transition-all text-xs flex items-center gap-1.5"
                title={mudo ? "Ativar efeitos sonoros" : "Silenciar efeitos sonoros"}
                aria-label="Alternar som"
              >
                {mudo ? (
                  <VolumeX className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Volume2 className="w-4 h-4 text-foreground" />
                )}
              </button>
            </Magnetico>

            <AlternadorIdioma />
            <AlternadorTema />
          </div>
        </div>
      </div>
    </header>
  );
}
