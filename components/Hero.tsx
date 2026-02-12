"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { BRAND } from "@/lib/brand";
import { fadeUp, staggerContainer, heroReveal, wordStagger, wordReveal, float, lineExpand } from "@/lib/animations";
import { PizzaSlice } from "./PizzaLogo";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&q=80&auto=format&fit=crop";

function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref}>
      <motion.span
        className="block font-display font-bold text-2xl md:text-3xl text-olive"
        initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
        animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {value}
      </motion.span>
      <motion.span
        className="text-[11px] uppercase tracking-[0.2em] text-olive/40 font-sans mt-1 block"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {label}
      </motion.span>
    </div>
  );
}

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yHeadline = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const ySubtitle = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacityOut = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 2]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Full-bleed background image with parallax zoom + subtle rotation */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale, rotate: bgRotate }}>
        <Image
          src={HERO_IMAGE}
          alt="Pizza artesanal de Viva la Pizza"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23EDE7DB'/%3E%3C/svg%3E"
        />
      </motion.div>

      {/* Cream gradient overlays for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream/80 via-cream/50 to-cream/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-cream/60 via-transparent to-cream/60 pointer-events-none" />

      {/* Radial gradient atmosphere (on top of image) */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(200, 169, 81, 0.08) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 80% at 80% 60%, rgba(217, 79, 59, 0.04) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Floating decorative elements */}
      <motion.div
        variants={float}
        initial="hidden"
        animate="show"
        className="absolute top-[30%] left-[8%] hidden lg:block"
      >
        <PizzaSlice size={18} className="text-gold/20" />
      </motion.div>
      <motion.div
        variants={float}
        initial="hidden"
        animate="show"
        transition={{ delay: 1.5 }}
        className="absolute bottom-[25%] right-[10%] hidden lg:block"
      >
        <div className="w-2 h-2 rounded-full bg-red/20 breathe" />
      </motion.div>
      <motion.div
        variants={float}
        initial="hidden"
        animate="show"
        transition={{ delay: 2 }}
        className="absolute top-[45%] right-[15%] hidden lg:block"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-gold/30 breathe" style={{ animationDelay: "1s" }} />
      </motion.div>

      {/* Decorative corner elements */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute top-28 left-8 md:left-16 text-olive/[0.07] font-display font-bold text-[10px] md:text-xs tracking-[0.3em] uppercase writing-mode-vertical hidden md:block"
      >
        <span style={{ writingMode: "vertical-lr" }}>EST. {BRAND.since}</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute top-28 right-8 md:right-16 text-olive/[0.07] font-display font-bold text-[10px] md:text-xs tracking-[0.3em] uppercase hidden md:block"
      >
        <span style={{ writingMode: "vertical-lr" }}>PANAMÁ</span>
      </motion.div>

      <motion.div
        style={{ opacity: opacityOut }}
        className="relative max-w-7xl mx-auto px-6 py-20 md:py-32 w-full"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="text-center"
        >
          {/* Overline */}
          <motion.div variants={heroReveal} className="mb-8">
            <span className="inline-flex items-center gap-4 text-gold font-semibold tracking-[0.3em] uppercase text-[11px] md:text-xs">
              <motion.span variants={lineExpand} className="block w-8 h-px bg-gold origin-right" />
              Pizza Artesanal <PizzaSlice size={10} className="text-gold inline-block mx-1" /> Desde {BRAND.since}
              <motion.span variants={lineExpand} className="block w-8 h-px bg-gold origin-left" />
            </span>
          </motion.div>

          {/* Giant headline with word-by-word reveal + parallax */}
          <motion.div style={{ y: yHeadline }} className="perspective">
            <motion.h1
              variants={wordStagger}
              initial="hidden"
              animate="show"
              className="font-display font-bold text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] tracking-[-0.04em] text-olive"
            >
              {["VIVA", "LA"].map((word) => (
                <motion.span key={word} variants={wordReveal} className="inline-block mr-[0.25em]" style={{ transformStyle: "preserve-3d" }}>
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span variants={wordReveal} className="inline-block text-red" style={{ transformStyle: "preserve-3d" }}>
                PIZZA
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Decorative pizza separator */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-4 my-8"
          >
            <motion.span variants={lineExpand} className="block w-16 h-px bg-olive/15 origin-right" />
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
            >
              <PizzaSlice size={14} className="text-red/60" />
            </motion.div>
            <motion.span variants={lineExpand} className="block w-16 h-px bg-olive/15 origin-left" />
          </motion.div>

          {/* Subtitle with parallax */}
          <motion.div variants={heroReveal} style={{ y: ySubtitle }}>
            <p className="text-olive/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed font-sans">
              {BRAND.copy.heroSub}
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={heroReveal}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
            <motion.a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-red text-cream px-10 py-4 text-base font-semibold tracking-wide uppercase overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-red/20"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">{BRAND.copy.heroCta1}</span>
              <span className="absolute inset-0 bg-red-deep translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.a>
            <motion.a
              href="/menu"
              className="group relative border-2 border-olive text-olive px-10 py-4 text-base font-semibold tracking-wide uppercase overflow-hidden transition-all duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 group-hover:text-cream transition-colors duration-300">
                {BRAND.copy.heroCta2}
              </span>
              <span className="absolute inset-0 bg-olive translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.a>
          </motion.div>

          {/* Stats row — animated counters */}
          <motion.div
            variants={fadeUp}
            className="mt-24 md:mt-32 grid grid-cols-3 max-w-lg mx-auto"
          >
            {[
              { value: `${BRAND.locations.length}`, label: "Ubicaciones" },
              { value: "4.9", label: "Rating" },
              { value: "1,800+", label: "Reseñas" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center py-4 ${
                  i !== 2 ? "border-r border-olive/10" : ""
                }`}
              >
                <AnimatedCounter value={stat.value} label={stat.label} />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator — enhanced with pulse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.span
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: [0, 0.5, 0], y: [-5, 5, -5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="text-olive/30 text-[10px] tracking-[0.3em] uppercase font-sans"
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-olive/0 via-olive/30 to-olive/0"
        />
      </motion.div>
    </section>
  );
}
