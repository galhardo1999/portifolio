"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useIdioma } from "@/contexts/ContextoIdioma";

export function LinhaDoTempo() {
  const [secaoAtiva, setSecaoAtiva] = useState("inicio");
  const { t } = useIdioma();

  const secoes = [
    { id: "inicio", label: t.timeline.inicio },
    { id: "about", label: t.timeline.about },
    { id: "experience", label: t.timeline.experience },
    { id: "skills", label: t.timeline.skills },
    { id: "education", label: t.timeline.education },
  ];

  useEffect(() => {
    const opcoesObserver = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const callbackObserver = (entradas: IntersectionObserverEntry[]) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          setSecaoAtiva(entrada.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(callbackObserver, opcoesObserver);

    secoes.forEach(({ id }) => {
      const elemento = document.getElementById(id);
      if (elemento) {
        observer.observe(elemento);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden xl:block fixed left-3 2xl:left-8 top-1/2 -translate-y-1/2 z-30 shrink-0">
      {/* Linha vertical sutil */}
      <div className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-border/60 rounded-full" />

      <ul className="flex flex-col gap-6 relative z-10 w-full font-mono text-xs">
        {secoes.map((secao) => {
          const estaAtiva = secaoAtiva === secao.id;

          return (
            <li key={secao.id} className="relative group">
              <Link
                href={`#${secao.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(secao.id)?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className={`flex items-center gap-3 py-1 font-medium transition-all duration-300 ${
                  estaAtiva
                    ? "text-foreground font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {/* Ponto com indicador de mola animada */}
                <span className="relative flex items-center justify-center w-4 h-4 shrink-0">
                  {estaAtiva && (
                    <motion.span
                      layoutId="activeTimelineDot"
                      className="absolute inset-0 rounded-full bg-foreground"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                  <span
                    className={`w-2 h-2 rounded-full z-10 transition-colors ${
                      estaAtiva
                        ? "bg-background"
                        : "bg-border group-hover:bg-foreground/60"
                    }`}
                  />
                </span>

                {/* Rótulo (sempre visível em telas grandes >=1440px, visível ao passar o mouse em telas médias-grandes) */}
                <span className="uppercase tracking-wider hidden min-[1440px]:inline-block opacity-0 min-[1440px]:opacity-100 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap bg-background/80 px-1.5 py-0.5 rounded border border-border/40 min-[1440px]:border-none min-[1440px]:bg-transparent">
                  {secao.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
