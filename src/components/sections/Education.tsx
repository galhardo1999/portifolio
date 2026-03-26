"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { GraduationCap, Award, Users, MessagesSquare, Laptop } from "lucide-react";

export function Education() {
  const { t } = useLanguage();

  const differentials = [
    { icon: <MessagesSquare className="w-5 h-5" />, text: t.education.diff1 },
    { icon: <Users className="w-5 h-5" />, text: t.education.diff2 },
    { icon: <Award className="w-5 h-5" />, text: t.education.diff3 },
    { icon: <Laptop className="w-5 h-5" />, text: t.education.diff4 },
  ];

  return (
    <section id="education" className="w-full py-16 md:py-24 grid md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          {t.education.title}
        </h2>
        
        <div className="flex gap-4 p-6 rounded-2xl bg-accent/30 border border-border/50">
          <div className="mt-1 shrink-0 p-3 bg-background rounded-full h-min">
            <GraduationCap className="w-6 h-6 text-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-foreground">
              {t.education.course}
            </h3>
            <p className="text-muted-foreground font-medium">
              {t.education.institution}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          {t.education.differentialsTitle}
        </h2>
        
        <div className="space-y-4">
          {differentials.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-border/30 bg-accent/10 hover:bg-accent/30 transition-colors">
              <div className="text-muted-foreground">
                {item.icon}
              </div>
              <span className="font-medium text-foreground/90">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
