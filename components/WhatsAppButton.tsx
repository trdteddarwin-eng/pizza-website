"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { BRAND } from "@/lib/brand";

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > window.innerHeight * 0.8);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed bottom-6 right-6 z-50"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Ping animation */}
          <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: "#25D366" }} />

          {/* Tooltip */}
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-dark-olive text-cream text-[13px] font-semibold px-4 py-2.5 shadow-lg tracking-wide"
              >
                ¡Pide por WhatsApp!
              </motion.span>
            )}
          </AnimatePresence>

          <a
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pedir por WhatsApp"
            className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-xl transition-transform duration-300 hover:scale-110"
            style={{ backgroundColor: "#25D366" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              fill="white"
              className="w-7 h-7"
            >
              <path d="M16.004 2.002c-7.732 0-14.002 6.268-14.002 13.998 0 2.467.657 4.872 1.904 6.988L2 30l7.208-1.89A13.94 13.94 0 0 0 16.004 30c7.732 0 14.002-6.268 14.002-13.998S23.736 2.002 16.004 2.002zm0 25.6a11.6 11.6 0 0 1-5.916-1.62l-.424-.252-4.398 1.154 1.174-4.292-.276-.44A11.56 11.56 0 0 1 4.398 16C4.398 9.594 9.594 4.398 16.004 4.398S27.61 9.594 27.61 16 22.414 27.602 16.004 27.602zm6.364-8.672c-.348-.174-2.064-1.02-2.384-1.136-.32-.116-.552-.174-.784.174s-.902 1.136-1.104 1.368c-.204.232-.406.26-.754.088-.348-.174-1.47-.542-2.8-1.728-1.034-.922-1.732-2.062-1.936-2.41-.204-.348-.022-.536.152-.71.158-.156.348-.406.522-.61.174-.204.232-.348.348-.58.116-.232.058-.436-.028-.61-.088-.174-.784-1.89-1.074-2.588-.282-.68-.57-.588-.784-.598l-.668-.012c-.232 0-.61.088-.928.436-.32.348-1.218 1.19-1.218 2.902s1.248 3.366 1.422 3.598c.174.232 2.454 3.748 5.948 5.254.832.358 1.482.572 1.988.732.836.266 1.596.228 2.198.138.67-.1 2.064-.844 2.354-1.66.29-.816.29-1.516.204-1.66-.088-.146-.32-.232-.668-.406z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
