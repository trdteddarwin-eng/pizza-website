"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { blurIn, fadeUp, staggerContainer } from "@/lib/animations";

export function MenuHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yWatermark = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacityOut = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[40vh] min-h-[320px] flex items-center justify-center overflow-hidden bg-cream"
    >
      {/* Parallax watermark */}
      <motion.span
        style={{ y: yWatermark }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-display font-bold text-[clamp(6rem,20vw,16rem)] leading-none tracking-tight text-olive/[0.03] uppercase">
          MENÚ
        </span>
      </motion.span>

      <motion.div
        style={{ opacity: opacityOut }}
        className="relative z-10 text-center px-6"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {/* Gold overline */}
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-flex items-center gap-4 text-gold font-semibold tracking-[0.3em] uppercase text-[11px]">
              <span className="block w-8 h-px bg-gold" />
              Viva la Pizza
              <span className="block w-8 h-px bg-gold" />
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={blurIn}
            className="font-display font-bold text-[clamp(2.5rem,8vw,5rem)] leading-[0.9] tracking-[-0.03em] text-olive"
          >
            NUESTRO MENÚ
          </motion.h1>

          {/* Diamond separator */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-4 mt-6"
          >
            <span className="block w-16 h-px bg-olive/15" />
            <span className="block w-2 h-2 bg-gold rotate-45" />
            <span className="block w-16 h-px bg-olive/15" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
