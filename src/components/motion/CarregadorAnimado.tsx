"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CarregadorAnimado({ aoCompletar }: { aoCompletar?: () => void }) {
  const [progresso, setProgresso] = useState(0);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    // Desabilita o scroll principal durante o loader inicial
    document.body.style.overflow = "hidden";

    const timer = setInterval(() => {
      setProgresso((anterior) => {
        if (anterior >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setCarregando(false);
            document.body.style.overflow = "";
            if (aoCompletar) aoCompletar();
          }, 300);
          return 100;
        }
        // Acelera perto do final
        const incremento = anterior > 70 ? Math.floor(Math.random() * 8) + 5 : Math.floor(Math.random() * 5) + 2;
        return Math.min(anterior + incremento, 100);
      });
    }, 40);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "";
    };
  }, [aoCompletar]);

  return (
    <AnimatePresence mode="wait">
      {carregando && (
        <motion.div
          key="motion-loader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-8 md:p-16 bg-[#0A0A0A] text-white select-none pointer-events-auto"
        >
          {/* Linha superior do cabeçalho */}
          <div className="flex items-center justify-between text-xs tracking-widest uppercase text-zinc-500 font-mono">
            <span>ALEXANDRE GALHARDO</span>
            <span>PORTFOLIO ©{new Date().getFullYear()}</span>
          </div>

          {/* Tipografia central */}
          <div className="my-auto max-w-4xl space-y-4">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-3xl sm:text-5xl md:text-7xl font-light tracking-tight text-zinc-100"
              >
                DESENVOLVEDOR <span className="font-semibold text-white">FULL STACK</span>
              </motion.h1>
            </div>
          </div>

          {/* Contador inferior e barra de progresso */}
          <div className="space-y-4">
            <div className="flex items-end justify-between font-mono">
              <span className="text-xs text-zinc-500 uppercase tracking-wider">
                CARREGANDO EXPERIÊNCIA...
              </span>
              <span className="text-4xl sm:text-6xl font-light tracking-tighter text-white">
                {progresso.toString().padStart(2, "0")}%
              </span>
            </div>

            {/* Barra de progresso minimalista (linha branca sólida, sem gradiente) */}
            <div className="w-full h-[2px] bg-zinc-800 relative overflow-hidden">
              <motion.div
                className="h-full bg-white transition-all duration-75 ease-out"
                style={{ width: `${progresso}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
