"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandBar } from "@/components/BrandBar";
import { MenuSection } from "@/components/MenuSection";
import { Locations } from "@/components/Locations";
import { AboutUs } from "@/components/AboutUs";

import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="min-h-screen bg-cream text-olive grain">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] scroll-progress z-[60]"
        style={{ scaleX: smoothProgress }}
      />
      <Navbar />
      <Hero />
      <BrandBar />
      <MenuSection />
      <Locations />
      <AboutUs />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
