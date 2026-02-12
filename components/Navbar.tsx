"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { BRAND } from "@/lib/brand";
import { PizzaWordmark } from "./PizzaLogo";

const NAV_LINKS = [
  { label: "Menú", href: "/menu" },
  { label: "Ubicaciones", anchor: "#ubicaciones" },
  { label: "Nosotros", anchor: "#nosotros" },
  { label: "Pizza Club", anchor: "#pizza-club" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const resolveHref = (link: (typeof NAV_LINKS)[number]) => {
    if (link.href) return link.href;
    // Anchor links: if on homepage, use anchor directly; otherwise prefix with /
    if (pathname === "/") return link.anchor!;
    return `/${link.anchor}`;
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      animate={{
        backgroundColor: scrolled
          ? "rgba(245, 240, 232, 0.92)"
          : "rgba(245, 240, 232, 0)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
      }}
      transition={{ duration: 0.4 }}
    >
      {/* Top accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a
          href="/"
          className="relative group text-olive"
        >
          <PizzaWordmark iconSize={20} textClassName="text-olive" />
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-red group-hover:w-full transition-all duration-300" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={resolveHref(link)}
              className="text-olive/60 hover:text-olive transition-colors duration-300 text-[13px] font-medium tracking-[0.15em] uppercase relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red text-cream px-6 py-2.5 text-[13px] font-semibold tracking-wide uppercase hover:bg-red-deep transition-colors duration-300"
          >
            Pedir Ahora
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden relative flex flex-col items-center justify-center w-10 h-10 gap-1.5"
          aria-label="Abrir menú"
        >
          <motion.span
            animate={
              open
                ? { rotate: 45, y: 4, width: 22 }
                : { rotate: 0, y: 0, width: 22 }
            }
            transition={{ duration: 0.25 }}
            className="block h-[1.5px] bg-olive origin-center"
            style={{ width: 22 }}
          />
          <motion.span
            animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }}
            className="block w-[22px] h-[1.5px] bg-olive"
          />
          <motion.span
            animate={
              open
                ? { rotate: -45, y: -4, width: 22 }
                : { rotate: 0, y: 0, width: 22 }
            }
            transition={{ duration: 0.25 }}
            className="block h-[1.5px] bg-olive origin-center"
            style={{ width: 22 }}
          />
        </button>
      </div>

      {/* Mobile Full-Screen Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 bg-cream z-40 md:hidden flex flex-col"
          >
            {/* Close button area (same position as hamburger) */}
            <div className="h-16 flex items-center justify-end px-6">
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 flex items-center justify-center"
                aria-label="Cerrar menú"
              >
                <span className="block w-6 h-[1.5px] bg-olive rotate-45 absolute" />
                <span className="block w-6 h-[1.5px] bg-olive -rotate-45 absolute" />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 flex flex-col justify-center px-10 gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={resolveHref(link)}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + 0.08 * i, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-olive font-display font-bold text-4xl py-3 hover:text-red transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="bg-red text-cream px-8 py-4 text-center font-semibold text-lg mt-8 hover:bg-red-deep transition-colors tracking-wide uppercase"
              >
                Pedir Ahora
              </motion.a>
            </div>

            {/* Bottom info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="px-10 pb-10 text-olive/40 text-sm space-y-1"
            >
              <p>{BRAND.phone}</p>
              <p>{BRAND.email}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
