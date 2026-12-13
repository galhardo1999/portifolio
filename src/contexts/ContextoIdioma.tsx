"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { pt } from "@/locales/pt";
import { en } from "@/locales/en";

type Idioma = "pt" | "en";
type Dicionario = typeof pt;

interface TipoContextoIdioma {
  idioma: Idioma;
  definirIdioma: (idioma: Idioma) => void;
  t: Dicionario;
}

const ContextoIdioma = createContext<TipoContextoIdioma | undefined>(undefined);

export function ProvedorIdioma({ children }: { children: React.ReactNode }) {
  const [idioma, definirIdiomaState] = useState<Idioma>("pt");
  const [montado, setMontado] = useState(false);

  useEffect(() => {
    const idiomaSalvo = localStorage.getItem("portfolio-lang") as Idioma;
    if (idiomaSalvo && (idiomaSalvo === "pt" || idiomaSalvo === "en")) {
      definirIdiomaState(idiomaSalvo);
    } else {
      const idiomaNavegador = navigator.language;
      if (idiomaNavegador.toLowerCase().includes("en")) {
        definirIdiomaState("en");
      }
    }
    setMontado(true);
  }, []);

  const definirIdioma = (idioma: Idioma) => {
    definirIdiomaState(idioma);
    localStorage.setItem("portfolio-lang", idioma);
  };

  const t = idioma === "en" ? en : pt;

  // Renderiza os filhos normalmente antes de montar, mas sem prover o contexto de tradução ainda, para evitar mismatch de hidratação
  if (!montado) {
    return (
      <ContextoIdioma.Provider value={{ idioma: "pt", definirIdioma: () => {}, t: pt }}>
        {children}
      </ContextoIdioma.Provider>
    );
  }

  return (
    <ContextoIdioma.Provider value={{ idioma, definirIdioma, t }}>
      {children}
    </ContextoIdioma.Provider>
  );
}

export function useIdioma() {
  const context = useContext(ContextoIdioma);
  if (context === undefined) {
    throw new Error("useIdioma deve ser usado dentro de um ProvedorIdioma");
  }
  return context;
}
