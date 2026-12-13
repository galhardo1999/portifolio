"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function AlternadorTema() {
  const { setTheme, theme } = useTheme();
  const [montado, setMontado] = React.useState(false);

  React.useEffect(() => {
    setMontado(true);
  }, []);

  if (!montado) {
    return <div className="w-[72px] h-10 rounded-full bg-accent animate-pulse" />;
  }

  return (
    <div className="flex items-center gap-1 p-1 rounded-full bg-accent/50 border border-border/50 backdrop-blur-sm">
      <button
        onClick={() => setTheme("light")}
        className={`p-2 rounded-full transition-colors flex items-center justify-center ${
          theme === "light" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-background/50"
        }`}
        aria-label="Modo claro"
      >
        <Sun className="h-4 w-4" />
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`p-2 rounded-full transition-colors flex items-center justify-center ${
          theme === "dark" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-background/50"
        }`}
        aria-label="Modo escuro"
      >
        <Moon className="h-4 w-4" />
      </button>
    </div>
  );
}
