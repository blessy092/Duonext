"use client";

import { animate, inView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll reveal as an enhancement: the server HTML is fully visible, and only
 * content still below the fold is hidden until it scrolls into view.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || el.getBoundingClientRect().top < window.innerHeight) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    const stop = inView(
      el,
      () => {
        animate(el, { opacity: 1, y: 0 }, { duration: 0.6, delay, ease: "easeOut" });
      },
      { margin: "0px 0px -60px 0px" },
    );
    return () => {
      stop();
      el.style.opacity = "";
      el.style.transform = "";
    };
  }, [delay, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
