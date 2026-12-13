"use client";

import { CarregadorAnimado } from "@/components/motion/CarregadorAnimado";
import { TelaParticulas } from "@/components/motion/TelaParticulas";
import { CursorPersonalizado } from "@/components/motion/CursorPersonalizado";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { LinhaDoTempo } from "@/components/layout/LinhaDoTempo";
import { Principal } from "@/components/sections/Principal";
import { Sobre } from "@/components/sections/Sobre";
import { Experiencia } from "@/components/sections/Experiencia";
import { Habilidades } from "@/components/sections/Habilidades";
import { Formacao } from "@/components/sections/Formacao";
import { useIdioma } from "@/contexts/ContextoIdioma";

export default function Home() {
  const { t } = useIdioma();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans selection:bg-foreground selection:text-background relative overflow-x-hidden">
      {/* Cortina do loader animado inicial */}
      <CarregadorAnimado />

      {/* Tela interativa de grid de nós monocromática */}
      <TelaParticulas />

      {/* Cursor personalizado de precisão fluida */}
      <CursorPersonalizado />

      {/* Grid técnico arquitetural de fundo */}
      <div className="fixed inset-0 bg-tech-grid pointer-events-none z-0 opacity-50" />

      {/* Barra lateral da linha do tempo (fixa à esquerda no desktop) */}
      <LinhaDoTempo />

      <div className="max-w-[1200px] w-full mx-auto flex flex-col items-center z-10">
        <Cabecalho />

        {/* Área de conteúdo principal */}
        <main className="w-full flex-1 px-4 md:px-8 lg:px-12 flex flex-col pb-24">
          <Principal />

          <div className="w-full h-px bg-border/40 my-4" />
          <Sobre />

          <div className="w-full h-px bg-border/40 my-4" />
          <Experiencia />

          <div className="w-full h-px bg-border/40 my-4" />
          <Habilidades />

          <div className="w-full h-px bg-border/40 my-4" />
          <Formacao />
        </main>
      </div>

      {/* Rodapé minimalista monocromático */}
      <footer className="w-full border-t border-border/40 bg-background/90 py-8 text-center text-xs font-mono text-muted-foreground z-10">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>
            © {new Date().getFullYear()} ALEXANDRE GALHARDO — {t.footer.rights}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60">
            PORTFÓLIO MINIMALISTA &amp; MOTION
          </span>
        </div>
      </footer>
    </div>
  );
}
