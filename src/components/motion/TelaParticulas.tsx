"use client";

import { useEffect, useRef } from "react";

interface Particula {
  x: number;
  y: number;
  vx: number;
  vy: number;
  raio: number;
  alfaBase: number;
}

export function TelaParticulas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let idQuadroAnimacao: number;
    let largura = (canvas.width = window.innerWidth);
    let altura = (canvas.height = window.innerHeight);

    const mouse = {
      x: -1000,
      y: -1000,
      raio: 140,
    };

    const aoRedimensionar = () => {
      if (!canvas) return;
      largura = canvas.width = window.innerWidth;
      altura = canvas.height = window.innerHeight;
      iniciarParticulas();
    };

    const aoMoverMouse = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const aoSairMouse = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", aoRedimensionar);
    window.addEventListener("mousemove", aoMoverMouse);
    window.addEventListener("mouseleave", aoSairMouse);

    let particulas: Particula[] = [];

    const iniciarParticulas = () => {
      particulas = [];
      // Quantidade dinâmica baseada na área da tela
      const quantidade = Math.min(Math.floor((largura * altura) / 16000), 75);

      for (let i = 0; i < quantidade; i++) {
        particulas.push({
          x: Math.random() * largura,
          y: Math.random() * altura,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          raio: Math.random() * 1.5 + 1,
          alfaBase: Math.random() * 0.25 + 0.15,
        });
      }
    };

    iniciarParticulas();

    const renderizar = () => {
      ctx.clearRect(0, 0, largura, altura);

      // Desenha acentos sutis de fundo em grid de pontos
      const distanciaMaxima = 120;

      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Limites de quique
        if (p.x < 0 || p.x > largura) p.vx *= -1;
        if (p.y < 0 || p.y > altura) p.vy *= -1;

        // Distância do mouse
        const dxMouse = p.x - mouse.x;
        const dyMouse = p.y - mouse.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        if (distMouse < mouse.raio) {
          const forca = (mouse.raio - distMouse) / mouse.raio;
          const angulo = Math.atan2(dyMouse, dxMouse);
          p.x += Math.cos(angulo) * forca * 1.2;
          p.y += Math.sin(angulo) * forca * 1.2;
        }

        // Desenha o ponto da partícula
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.raio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 220, 220, ${p.alfaBase})`;
        ctx.fill();

        // Conecta partículas próximas com linhas sólidas ultra finas
        for (let j = i + 1; j < particulas.length; j++) {
          const p2 = particulas[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < distanciaMaxima) {
            const alfa = (1 - dist / distanciaMaxima) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${alfa})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Conecta a partícula ao mouse se estiver perto
        if (distMouse < mouse.raio) {
          const alfa = (1 - distMouse / mouse.raio) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alfa})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      idQuadroAnimacao = requestAnimationFrame(renderizar);
    };

    renderizar();

    return () => {
      window.removeEventListener("resize", aoRedimensionar);
      window.removeEventListener("mousemove", aoMoverMouse);
      window.removeEventListener("mouseleave", aoSairMouse);
      cancelAnimationFrame(idQuadroAnimacao);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-40 dark:opacity-30"
    />
  );
}
