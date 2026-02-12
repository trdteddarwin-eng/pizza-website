"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp } from "@/lib/animations";
import { whatsappOrderLink } from "@/lib/whatsapp";
import type { FullMenuItem } from "@/lib/menu-data";
import { useState } from "react";

interface MenuItemCardProps {
  item: FullMenuItem;
  index: number;
}

export function MenuItemCard({ item, index }: MenuItemCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      className="group border border-olive/10 hover:border-olive/25 transition-colors duration-300 bg-cream"
    >
      <div className="flex flex-col md:flex-row">
        {/* Image — left 40% on desktop, top on mobile */}
        <div className="relative md:w-[40%] shrink-0 aspect-[4/3] overflow-hidden bg-olive/5">
          {!imgError ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-cream flex items-center justify-center">
              <span className="font-display font-bold text-gold/20 text-4xl tracking-tight">
                VLP
              </span>
            </div>
          )}
        </div>

        {/* Content — right 60% */}
        <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
          <div>
            {/* Index + Name */}
            <div className="flex items-start gap-3 mb-2">
              <span className="text-gold/40 font-display font-bold text-sm tabular-nums mt-1 shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-bold text-xl md:text-2xl text-olive group-hover:text-red transition-colors duration-300 leading-tight">
                {item.name}
              </h3>
            </div>

            {/* Description */}
            {item.description && (
              <p className="text-olive/50 text-sm leading-relaxed ml-9 mb-4">
                {item.description}
              </p>
            )}

            {/* Prices */}
            <div className="ml-9 space-y-1.5 mb-5">
              {item.prices.map((p) => (
                <div key={p.label} className="flex items-center gap-3">
                  <span className="text-olive/35 text-[11px] uppercase tracking-wider">
                    {p.label}
                  </span>
                  <span className="dotted-leader hidden sm:block" />
                  <span className="font-display font-bold text-gold text-base">
                    ${p.value.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Order CTA */}
          <div className="ml-9">
            <a
              href={whatsappOrderLink(item.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red text-cream px-5 py-2.5 text-[12px] font-semibold tracking-wide uppercase hover:bg-red-deep transition-colors duration-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Ordenar
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
