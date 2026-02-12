"use client";

import { useEffect, useRef, useState } from "react";
import { FULL_MENU } from "@/lib/menu-data";

export function CategoryNav() {
  const [activeId, setActiveId] = useState(FULL_MENU[0].id);
  const navRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  // Scroll-spy via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    FULL_MENU.forEach((cat) => {
      const el = document.getElementById(`cat-${cat.id}`);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(cat.id);
          }
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Auto-scroll the nav to keep active tab visible
  useEffect(() => {
    const btn = btnRefs.current.get(activeId);
    if (btn && navRef.current) {
      const nav = navRef.current;
      const left = btn.offsetLeft - nav.offsetWidth / 2 + btn.offsetWidth / 2;
      nav.scrollTo({ left, behavior: "smooth" });
    }
  }, [activeId]);

  const scrollToCategory = (id: string) => {
    const el = document.getElementById(`cat-${id}`);
    if (el) {
      const offset = 120; // navbar + category nav height
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-cream/95 backdrop-blur-md border-b border-olive/10">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto no-scrollbar py-3"
      >
        {FULL_MENU.map((cat) => (
          <button
            key={cat.id}
            ref={(el) => {
              if (el) btnRefs.current.set(cat.id, el);
            }}
            onClick={() => scrollToCategory(cat.id)}
            className={`shrink-0 px-4 py-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
              activeId === cat.id
                ? "bg-olive text-cream"
                : "text-olive/40 hover:text-olive hover:bg-olive/5"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
