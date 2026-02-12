"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "@/lib/brand";
import { fadeUp, staggerContainer, scaleBlurIn, lineExpand, staggerDramatic } from "@/lib/animations";
import { PizzaSlice } from "./PizzaLogo";

const categories = BRAND.menu.categories;

const CATEGORY_IMAGES: Record<string, { src: string; alt: string }> = {
  "Pizzas Clásicas": {
    src: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=1200&q=80&auto=format&fit=crop",
    alt: "Pizza margherita clásica sobre mesa de madera",
  },
  "Pizzas Premium": {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80&auto=format&fit=crop",
    alt: "Pizza gourmet premium con ingredientes selectos",
  },
  Entradas: {
    src: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=1200&q=80&auto=format&fit=crop",
    alt: "Selección de entradas y antipasti",
  },
  Bebidas: {
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80&auto=format&fit=crop",
    alt: "Bebidas artesanales y cócteles",
  },
};

const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23EDE7DB'/%3E%3C/svg%3E";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const currentCategory = categories[activeCategory];
  const categoryImage = CATEGORY_IMAGES[currentCategory.name];

  return (
    <section id="menu" className="py-24 md:py-36 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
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
            className="text-gold font-semibold tracking-[0.3em] uppercase text-[11px] mb-4"
          >
            Lo Mejor de la Casa
          </motion.p>
          <motion.h2
            variants={scaleBlurIn}
            className="font-display font-bold text-4xl md:text-6xl text-olive tracking-tight"
          >
            Nuestro Menú
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-4 mt-6"
          >
            <motion.span variants={lineExpand} className="block w-12 h-px bg-olive/15 origin-right" />
            <PizzaSlice size={12} className="text-red/50" />
            <motion.span variants={lineExpand} className="block w-12 h-px bg-olive/15 origin-left" />
          </motion.div>
        </motion.div>

        {/* Tab buttons — editorial pill style with spring */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              className={`relative px-5 md:px-7 py-2.5 text-[13px] font-semibold tracking-wide uppercase transition-all duration-300 ${
                activeCategory === index
                  ? "bg-olive text-cream"
                  : "text-olive/50 hover:text-olive border border-olive/15 hover:border-olive/30"
              }`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Category featured image */}
        <div className="relative h-[280px] md:h-[360px] mb-14 overflow-hidden img-editorial">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.name + "-img"}
              initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.05 }}
              animate={{ clipPath: "inset(0 0 0 0)", scale: 1 }}
              exit={{ clipPath: "inset(0 0 100% 0)", scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
              className="absolute inset-0"
            >
              {categoryImage && (
                <Image
                  src={categoryImage.src}
                  alt={categoryImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                />
              )}
              {/* Bottom gradient fade to cream */}
              <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/20 to-transparent" />
              {/* Category name overlay */}
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <span className="font-display font-bold text-2xl md:text-3xl text-olive/90 tracking-tight">
                  {currentCategory.name}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Menu items — editorial restaurant style with hover effects */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.name}
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
            className="space-y-0"
          >
            {currentCategory.items.map((item, index) => (
              <motion.div
                key={item.name}
                variants={fadeUp}
                className="group hover-line-sweep"
              >
                {/* Top border on first item */}
                {index === 0 && (
                  <div className="border-t border-olive/10" />
                )}

                <motion.div
                  className="py-6 md:py-8 border-b border-olive/10 transition-all duration-300 group-hover:border-olive/20 group-hover:bg-olive/[0.02] group-hover:px-4 md:group-hover:px-6"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Item number + name + dotted leader + price */}
                  <div className="flex items-baseline gap-4">
                    <span className="text-gold/60 font-display font-bold text-sm tabular-nums group-hover:text-gold transition-colors duration-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-olive group-hover:text-red transition-colors duration-300 shrink-0">
                      {item.name}
                    </h3>
                    <span className="dotted-leader hidden sm:block" />
                    <div className="shrink-0">
                      {"único" in item.prices ? (
                        <span className="font-display font-bold text-xl text-gold">
                          ${(item.prices as { "único": number })["único"].toFixed(2)}
                        </span>
                      ) : (
                        <span className="font-display font-bold text-xl text-gold">
                          ${"personal" in item.prices
                            ? (item.prices as { personal: number }).personal.toFixed(2)
                            : ""}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-olive/50 text-sm mt-2 ml-10 leading-relaxed max-w-lg group-hover:text-olive/70 transition-colors duration-300">
                    {item.description}
                  </p>

                  {/* Size prices for pizzas */}
                  {"personal" in item.prices && (
                    <div className="flex items-center gap-6 mt-3 ml-10">
                      {(
                        [
                          ["Personal", "personal"],
                          ["Mediana", "mediana"],
                          ["Familiar", "familiar"],
                        ] as const
                      ).map(([label, key]) => {
                        const prices = item.prices as Record<string, number>;
                        if (!(key in prices)) return null;
                        return (
                          <div key={key} className="flex items-center gap-2">
                            <span className="text-olive/35 text-[11px] uppercase tracking-wider">
                              {label}
                            </span>
                            <span className="text-gold font-display font-bold text-sm">
                              ${prices[key].toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Full Menu CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <motion.a
            href="/menu"
            className="group inline-flex items-center gap-2 text-olive font-display font-bold text-lg tracking-tight hover:text-red transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Ver Menú Completo
            <motion.span
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
