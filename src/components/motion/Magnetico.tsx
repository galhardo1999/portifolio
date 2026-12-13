"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { gerenciadorSom } from "./GerenciadorSom";

interface PropsMagnetico {
  children: React.ReactElement;
  strength?: number;
}

export function Magnetico({ children, strength = 0.35 }: PropsMagnetico) {
  const ref = useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 180, mass: 0.2 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const aoMoverMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanciaX = (e.clientX - centerX) * strength;
    const distanciaY = (e.clientY - centerY) * strength;

    x.set(distanciaX);
    y.set(distanciaY);
  };

  const aoEntrarMouse = () => {
    gerenciadorSom.tocarHover();
  };

  const aoSairMouse = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={aoMoverMouse}
      onMouseEnter={aoEntrarMouse}
      onMouseLeave={aoSairMouse}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
