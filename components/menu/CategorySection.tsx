"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerSlow, staggerContainer } from "@/lib/animations";
import { MenuItemCard } from "./MenuItemCard";
import type { FullMenuCategory } from "@/lib/menu-data";

interface CategorySectionProps {
  category: FullMenuCategory;
  categoryIndex: number;
}

export function CategorySection({ category, categoryIndex }: CategorySectionProps) {
  return (
    <section id={`cat-${category.id}`} className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Category heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-3">
            <span className="text-gold/40 font-display font-bold text-sm tabular-nums">
              {String(categoryIndex + 1).padStart(2, "0")}
            </span>
            <span className="block flex-1 h-px bg-olive/10" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-3xl md:text-4xl text-olive tracking-tight"
          >
            {category.name}
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="flex items-center gap-4 mt-4"
          >
            <span className="block w-12 h-px bg-olive/15" />
            <span className="block w-1.5 h-1.5 bg-gold rotate-45" />
            <span className="block w-12 h-px bg-olive/15" />
          </motion.div>
        </motion.div>

        {/* Items grid */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 gap-4"
        >
          {category.items.map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
