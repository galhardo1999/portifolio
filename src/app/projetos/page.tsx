"use client";

import { Cabecalho } from "@/components/layout/Cabecalho";
import { useIdioma } from "@/contexts/ContextoIdioma";

export default function ProjetosPage() {
  const { t } = useIdioma();

  const projetos = t.projects.items;

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans selection:bg-foreground/20">
      <div className="max-w-[1200px] w-full mx-auto flex flex-col items-center">
        <Cabecalho />
        <main className="w-full flex-1 px-4 md:px-8 lg:px-12 flex flex-col pt-12 pb-24">
          <div className="space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
              {t.projects.title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {t.projects.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projetos.map((projeto: { name: string, description: string }) => (
              <div
                key={projeto.name}
                className="group p-6 rounded-2xl bg-accent/30 border border-border/50 hover:border-foreground/20 transition-all hover:-translate-y-1 relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 right-0 p-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-foreground/5 text-muted-foreground border border-border/50">
                    {t.projects.comingSoon}
                  </span>
                </div>
                <div className="mt-6 mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-3">{projeto.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{projeto.description}</p>
                </div>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/30">
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    {t.projects.detailsSoon}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <footer className="w-full border-t border-border/50 bg-background py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {t.footer.rights}
      </footer>
    </div>
  );
}
