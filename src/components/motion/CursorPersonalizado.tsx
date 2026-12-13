"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorPersonalizado() {
  const [emHover, setEmHover] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const [ehToque, setEhToque] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Molas de física suave
  const configMola = { damping: 25, stiffness: 250 };
  const cursorXMola = useSpring(cursorX, configMola);
  const cursorYMola = useSpring(cursorY, configMola);

  useEffect(() => {
    // Detecta dispositivo de toque
    if (window.matchMedia("(pointer: coarse)").matches) {
      setEhToque(true);
      return;
    }

    const moverCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visivel) setVisivel(true);
    };

    const aoSairMouse = () => setVisivel(false);
    const aoEntrarMouse = () => setVisivel(true);

    const aoPassarMouse = (e: MouseEvent) => {
      const alvo = e.target as HTMLElement | null;
      if (!alvo) return;

      const ehInterativo =
        alvo.tagName === "BUTTON" ||
        alvo.tagName === "A" ||
        alvo.closest("button") !== null ||
        alvo.closest("a") !== null ||
        alvo.getAttribute("role") === "button" ||
        alvo.getAttribute("data-hover") === "true";

      setEmHover(ehInterativo);
    };

    window.addEventListener("mousemove", moverCursor);
    window.addEventListener("mouseleave", aoSairMouse);
    window.addEventListener("mouseenter", aoEntrarMouse);
    window.addEventListener("mouseover", aoPassarMouse);

    return () => {
      window.removeEventListener("mousemove", moverCursor);
      window.removeEventListener("mouseleave", aoSairMouse);
      window.removeEventListener("mouseenter", aoEntrarMouse);
      window.removeEventListener("mouseover", aoPassarMouse);
    };
  }, [cursorX, cursorY, visivel]);

  if (ehToque || !visivel) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Anel externo com mola */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-foreground/40 bg-foreground/5 backdrop-invert-[0.05]"
        style={{
          x: cursorXMola,
          y: cursorYMola,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: emHover ? 48 : 24,
          height: emHover ? 48 : 24,
          borderColor: emHover ? "var(--foreground)" : "rgba(160, 160, 160, 0.4)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* Ponto central imediato */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-foreground"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: emHover ? 1.5 : 1,
        }}
      />
    </div>
  );
}
