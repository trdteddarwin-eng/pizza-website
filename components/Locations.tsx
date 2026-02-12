"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Clock, Phone, Star } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { fadeUp, staggerDramatic, lineExpand, scaleBlurIn } from "@/lib/animations";
import { PizzaSlice } from "./PizzaLogo";

const LOCATION_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80&auto=format&fit=crop",
    alt: "Restaurante Viva la Pizza San Francisco",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop",
    alt: "Restaurante Viva la Pizza Condado del Rey",
  },
  {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format&fit=crop",
    alt: "Restaurante Viva la Pizza Clayton",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80&auto=format&fit=crop",
    alt: "Restaurante Viva la Pizza Vía Argentina",
  },
];

const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%232D3319'/%3E%3C/svg%3E";

export function Locations() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <section
      ref={sectionRef}
      id="ubicaciones"
      className="py-24 md:py-36 bg-olive text-cream relative overflow-hidden"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(200,169,81,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Parallax background watermark */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-display font-bold text-[16vw] text-cream/[0.015] tracking-tighter whitespace-nowrap">
          VISÍTANOS
        </span>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerDramatic}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <motion.p
            variants={scaleBlurIn}
            className="text-shimmer font-semibold tracking-[0.3em] uppercase text-[11px] mb-4"
          >
            Visítanos
          </motion.p>
          <motion.h2
            variants={scaleBlurIn}
            className="font-display font-bold text-4xl md:text-6xl tracking-tight"
          >
            Nuestras Ubicaciones
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-4 mt-6"
          >
            <motion.span variants={lineExpand} className="block w-12 h-px bg-cream/15 origin-right" />
            <PizzaSlice size={12} className="text-red/60" />
            <motion.span variants={lineExpand} className="block w-12 h-px bg-cream/15 origin-left" />
          </motion.div>
        </motion.div>

        {/* Locations grid — 3D perspective cards */}
        <motion.div
          variants={staggerDramatic}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 perspective"
        >
          {BRAND.locations.map((location, index) => (
            <motion.div
              key={location.name}
              variants={fadeUp}
              whileHover={{
                y: -8,
                rotateX: 2,
                rotateY: index % 2 === 0 ? 2 : -2,
                transition: { duration: 0.4, ease: "easeOut" },
              }}
              className="group relative border border-cream/[0.08] hover:border-gold/30 transition-all duration-500 bg-cream/[0.02] hover:bg-cream/[0.04] overflow-hidden card-glow"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Location photo */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={LOCATION_IMAGES[index].src}
                  alt={LOCATION_IMAGES[index].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                />
                {/* Bottom gradient from image to card background */}
                <div className="absolute inset-0 bg-gradient-to-t from-olive via-olive/40 to-transparent" />
                {/* Shimmer overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cream/[0.04] to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>

              {/* Corner accent — animated */}
              <div className="absolute top-0 left-0 w-0 h-0 border-t border-l border-gold/40 group-hover:w-8 group-hover:h-8 transition-all duration-500 z-10" />
              <div className="absolute bottom-0 right-0 w-0 h-0 border-b border-r border-gold/40 group-hover:w-8 group-hover:h-8 transition-all duration-500 z-10" />

              <div className="p-7 md:p-9">
                {/* Location name + rating */}
                <div className="flex items-start justify-between mb-5">
                  <h3 className="font-display font-bold text-2xl tracking-tight group-hover:text-gold transition-colors duration-300">
                    {location.name}
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Star className="w-4 h-4 text-gold fill-gold" />
                    <span className="font-display font-bold text-lg text-gold">
                      {location.rating}
                    </span>
                    <span className="text-cream/40 text-xs">
                      ({location.reviews})
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-7">
                  <div className="flex items-center gap-3 text-cream/60">
                    <MapPin className="w-4 h-4 text-gold/70 shrink-0" />
                    <span className="text-sm">{location.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-cream/60">
                    <Clock className="w-4 h-4 text-gold/70 shrink-0" />
                    <span className="text-sm">{location.hours}</span>
                  </div>
                  <div className="flex items-center gap-3 text-cream/60">
                    <Phone className="w-4 h-4 text-gold/70 shrink-0" />
                    <span className="text-sm">{location.phone}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-3">
                  <motion.a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center border border-cream/20 text-cream/80 px-5 py-2.5 text-[13px] font-semibold tracking-wide uppercase hover:bg-cream hover:text-olive transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Ver en Mapa
                  </motion.a>
                  <motion.a
                    href={BRAND.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-red text-cream px-5 py-2.5 text-[13px] font-semibold tracking-wide uppercase hover:bg-red-deep transition-colors duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Reservar
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
