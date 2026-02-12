"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BRAND } from "@/lib/brand";
import {
  fadeUp,
  staggerContainer,
  slideInLeft,
  slideInRight,
  scaleBlurIn,
  lineExpand,
  float,
} from "@/lib/animations";
import { RevealImage } from "./RevealImage";
import { PizzaSlice } from "./PizzaLogo";

export function AboutUs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const img1Y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [20, -60]);
  const quoteX = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <section
      ref={ref}
      id="nosotros"
      className="py-28 md:py-40 bg-cream relative overflow-hidden"
    >
      {/* Parallax decorative background text */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-display font-bold text-[18vw] md:text-[14vw] text-olive/[0.03] tracking-tighter whitespace-nowrap">
          DESDE 2019
        </span>
      </motion.div>

      {/* Floating decorative dots */}
      <motion.div
        variants={float}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="absolute top-[15%] right-[12%] hidden lg:block"
      >
        <div className="w-3 h-3 rounded-full bg-gold/15 breathe" />
      </motion.div>
      <motion.div
        variants={float}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="absolute bottom-[20%] left-[8%] hidden lg:block"
      >
        <div className="w-2 h-2 rounded-full bg-red/10 breathe" style={{ animationDelay: "1.5s" }} />
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column — Image stack with multi-speed parallax */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Main image — restaurant interior with parallax */}
            <motion.div variants={slideInLeft} className="relative z-10" style={{ y: img1Y }}>
              <RevealImage
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop"
                alt="Interior del restaurante Viva la Pizza"
                width={560}
                height={700}
                sizes="(max-width: 1024px) 100vw, 50vw"
                containerClassName="img-editorial aspect-[4/5]"
              />
            </motion.div>

            {/* Smaller overlapping image — pizza making with faster parallax */}
            <motion.div
              variants={slideInLeft}
              className="absolute -bottom-8 -right-4 md:right-8 z-20 w-[55%]"
              style={{ y: img2Y }}
            >
              <div className="border-4 border-cream shadow-2xl">
                <RevealImage
                  src="https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=600&q=80&auto=format&fit=crop"
                  alt="Chef preparando pizza artesanal"
                  width={320}
                  height={240}
                  sizes="(max-width: 1024px) 55vw, 28vw"
                  containerClassName="img-editorial aspect-[4/3]"
                />
              </div>
            </motion.div>

            {/* Gold corner frame accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-gold/30 pointer-events-none"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-14 right-0 md:right-4 w-20 h-20 border-b-2 border-r-2 border-gold/30 pointer-events-none"
            />
          </motion.div>

          {/* Right column — Text content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Section label */}
            <motion.p
              variants={scaleBlurIn}
              className="text-gold font-semibold tracking-[0.3em] uppercase text-[11px] mb-4 lg:text-left text-center"
            >
              Sobre Nosotros
            </motion.p>

            {/* Headline */}
            <motion.h2
              variants={slideInRight}
              className="font-display font-bold text-5xl md:text-7xl tracking-tight text-olive mb-6 lg:text-left text-center"
            >
              {BRAND.copy.about.title}
            </motion.h2>

            {/* Diamond separator with animated lines */}
            <motion.div
              variants={slideInRight}
              className="flex items-center gap-4 mb-12 lg:justify-start justify-center"
            >
              <motion.span variants={lineExpand} className="block w-16 h-px bg-olive/15 origin-right" />
              <PizzaSlice size={12} className="text-red/50" />
              <motion.span variants={lineExpand} className="block w-16 h-px bg-olive/15 origin-left" />
            </motion.div>

            {/* Body text */}
            <motion.p
              variants={slideInRight}
              className="text-olive/65 text-lg md:text-xl leading-relaxed mb-14 lg:text-left text-center"
            >
              {BRAND.copy.about.body}
            </motion.p>

            {/* Mission blockquote — with subtle parallax */}
            <motion.blockquote
              variants={slideInRight}
              style={{ x: quoteX }}
              className="relative border-l-2 border-gold pl-8 py-2"
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", damping: 12 }}
                className="absolute -left-3 -top-2 text-gold/30 font-display text-5xl leading-none"
              >
                &ldquo;
              </motion.span>
              <p className="text-olive/80 text-lg md:text-xl italic leading-relaxed">
                {BRAND.copy.about.mission}
              </p>
              <span className="block mt-4 text-gold text-[11px] font-semibold tracking-[0.3em] uppercase">
                — Viva la Pizza
              </span>
            </motion.blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
