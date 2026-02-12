"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PizzaSlice } from "./PizzaLogo";

const BRAND_ITEMS = [
  "Masa Fresca Todos los Días",
  "Horno Artesanal",
  "Ingredientes Premium",
  "Sabor que Enamora",
  "La Favorita de Panamá",
  "Pedidos en Minutos",
];

function SpinningSlice({ delay, size = 14 }: { delay: number; size?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -180, scale: 0 }}
      whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        delay,
        duration: 0.6,
        type: "spring",
        damping: 12,
        stiffness: 150,
      }}
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 1,
        }}
      >
        <PizzaSlice size={size} className="text-red/40" />
      </motion.div>
    </motion.div>
  );
}

export function BrandBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="py-10 md:py-14 bg-cream border-y border-olive/[0.06] overflow-hidden relative"
    >
      {/* Floating background pizza slices */}
      <motion.div
        className="absolute top-3 left-[10%] hidden lg:block pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.08, rotate: 360 } : {}}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <PizzaSlice size={40} className="text-olive" />
      </motion.div>
      <motion.div
        className="absolute bottom-2 right-[8%] hidden lg:block pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.06, rotate: -360 } : {}}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <PizzaSlice size={32} className="text-gold" />
      </motion.div>

      {/* Central spinning pizza */}
      <div className="flex justify-center mb-6">
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -360 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            type: "spring",
            damping: 10,
            stiffness: 80,
          }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            <PizzaSlice size={28} className="text-red/60" />
          </motion.div>
        </motion.div>
      </div>

      {/* Brand items */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 md:gap-x-3">
          {BRAND_ITEMS.map((text, i) => (
            <div key={text} className="flex items-center gap-3 md:gap-4">
              {/* Spinning pizza separator (not before first item) */}
              {i > 0 && (
                <SpinningSlice delay={i * 0.1} size={10} />
              )}

              {/* Text item — slides up with stagger */}
              <motion.span
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  scale: 1.08,
                  color: "var(--color-red)",
                  transition: { duration: 0.2 },
                }}
                className="text-olive/55 font-display font-semibold text-[11px] md:text-xs tracking-[0.2em] uppercase whitespace-nowrap cursor-default"
              >
                {text}
              </motion.span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom decorative line with expanding animation */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        initial={{ width: 0 }}
        whileInView={{ width: "60%" }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1, ease: [0.77, 0, 0.175, 1] }}
      />
    </section>
  );
}
