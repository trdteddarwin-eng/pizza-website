"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BRAND } from "@/lib/brand";
import {
  fadeUp,
  staggerContainer,
  staggerSlow,
  slideInRight,
  scaleBlurIn,
  lineExpand,
  springUp,
  staggerDramatic,
} from "@/lib/animations";
import { RevealImage } from "./RevealImage";
import { PizzaSlice } from "./PizzaLogo";

const BENEFIT_ICONS = ["01", "02", "03", "04"];

export function PizzaClub() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const clubTextY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      ref={sectionRef}
      id="pizza-club"
      className="py-28 md:py-40 bg-dark-olive text-cream relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 30% 50%, rgba(200,169,81,0.05) 0%, transparent 60%)",
          }}
        />
        {/* Large decorative text with parallax */}
        <motion.div
          style={{ y: clubTextY }}
          className="absolute -right-20 top-1/2 -translate-y-1/2 font-display font-bold text-[20vw] text-cream/[0.015] tracking-tighter select-none whitespace-nowrap -rotate-90 origin-center"
        >
          CLUB
        </motion.div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-10 items-center">
          {/* Left column — Content (3 cols) */}
          <div className="lg:col-span-3">
            <motion.div
              variants={staggerDramatic}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="text-center lg:text-left mb-16"
            >
              {/* Section label */}
              <motion.p
                variants={scaleBlurIn}
                className="text-shimmer font-semibold tracking-[0.3em] uppercase text-[11px] mb-4"
              >
                Programa de Lealtad
              </motion.p>

              {/* Headline */}
              <motion.h2
                variants={scaleBlurIn}
                className="font-display font-bold text-5xl md:text-7xl tracking-tight mb-4"
              >
                {BRAND.copy.pizzaClub.title}
              </motion.h2>

              {/* Diamond separator with animated lines */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-4 mt-4 mb-6 lg:justify-start justify-center"
              >
                <motion.span variants={lineExpand} className="block w-12 h-px bg-cream/15 origin-right" />
                <PizzaSlice size={12} className="text-red/60" />
                <motion.span variants={lineExpand} className="block w-12 h-px bg-cream/15 origin-left" />
              </motion.div>

              {/* Subtitle */}
              <motion.p
                variants={fadeUp}
                className="text-cream/50 text-lg md:text-xl max-w-xl leading-relaxed lg:mx-0 mx-auto"
              >
                {BRAND.copy.pizzaClub.subtitle}
              </motion.p>
            </motion.div>

            {/* Benefits — numbered editorial list with hover glow */}
            <motion.div
              variants={staggerSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16"
            >
              {BRAND.copy.pizzaClub.benefits.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  variants={springUp}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.3, ease: "easeOut" },
                  }}
                  className="group border border-cream/[0.08] p-6 hover:border-gold/30 transition-all duration-500 bg-cream/[0.02] hover:bg-cream/[0.04] card-glow"
                >
                  <div className="flex items-start gap-4">
                    <motion.span
                      className="text-gold/50 font-display font-bold text-sm mt-0.5 group-hover:text-gold transition-colors duration-300"
                      whileHover={{ scale: 1.2 }}
                    >
                      {BENEFIT_ICONS[i]}
                    </motion.span>
                    <p className="text-cream/80 font-medium leading-snug group-hover:text-cream transition-colors duration-300">
                      {benefit}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA with enhanced hover */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="text-center lg:text-left"
            >
              <motion.a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 bg-gold text-dark-olive px-10 py-4 text-base font-semibold tracking-wide uppercase overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gold/20"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">{BRAND.copy.pizzaClub.cta}</span>
                <motion.span
                  className="relative z-10 text-lg"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
                <span className="absolute inset-0 bg-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right column — Lifestyle image (2 cols, hidden on mobile) with parallax */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="hidden lg:block lg:col-span-2"
            style={{ y: imageY }}
          >
            <RevealImage
              src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=800&q=80&auto=format&fit=crop"
              alt="Amigos compartiendo pizza en Viva la Pizza"
              width={480}
              height={640}
              sizes="40vw"
              containerClassName="img-editorial aspect-[3/4]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
