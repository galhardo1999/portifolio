"use client";

import { motion } from "framer-motion";

interface PropsRevelacaoTexto {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function RevelacaoTexto({ text, className = "", delay = 0, as = "h2" }: PropsRevelacaoTexto) {
  const palavras = text.split(" ");

  const variantesContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: delay,
      },
    },
  };

  const variantesPalavra = {
    hidden: { y: "120%", opacity: 0, rotateX: 45 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    },
  };

  const Tag = motion[as] as typeof motion.h2;

  return (
    <Tag
      variants={variantesContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className={`flex flex-wrap gap-x-[0.3em] gap-y-[0.1em] overflow-hidden ${className}`}
    >
      {palavras.map((palavra, i) => (
        <span key={i} className="inline-block overflow-hidden py-0.5">
          <motion.span variants={variantesPalavra} className="inline-block">
            {palavra}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
