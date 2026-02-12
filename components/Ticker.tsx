"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { wrap } from "@motionone/utils";
import { BRAND } from "@/lib/brand";

function ParallaxText({
  children,
  baseVelocity = 100,
  outlined = false,
}: {
  children: string;
  baseVelocity: number;
  outlined?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useTransform(scrollY, [0, 1000], [0, 5], {
    clamp: false,
  });
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (scrollVelocity.get() < 0) {
      directionFactor.current = -1;
    } else if (scrollVelocity.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * scrollVelocity.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden m-0 whitespace-nowrap flex flex-nowrap">
      <motion.div
        className={`font-display font-bold text-5xl md:text-7xl lg:text-8xl uppercase flex whitespace-nowrap ${
          outlined ? "stroke-text" : "text-olive"
        }`}
        style={{ x }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="block mr-6 md:mr-10">
            {children}{" "}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Ticker() {
  const items = BRAND.copy.ticker;
  const filledText = items.join("  ◆  ");
  const outlinedText = items.slice().reverse().join("  ◆  ");

  return (
    <section className="py-10 md:py-14 bg-cream overflow-hidden relative select-none border-y border-olive/[0.06]">
      <div className="space-y-4">
        <div className="opacity-90">
          <ParallaxText baseVelocity={-2.5}>{filledText}</ParallaxText>
        </div>
        <div className="opacity-25">
          <ParallaxText baseVelocity={2.5} outlined>
            {outlinedText}
          </ParallaxText>
        </div>
      </div>
    </section>
  );
}
