"use client";
import { useEffect, useRef } from "react";

/**
 * Fades/slides content in as it scrolls into view.
 * Content is visible by default; this component only hides blocks that are below the
 * fold once it is running, and always has fail-safes so nothing stays hidden.
 */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    // already on screen, or scrolled past: leave visible
    if (el.getBoundingClientRect().top < window.innerHeight - 40) return;

    el.classList.add("pending");
    let reported = false;
    const io = new IntersectionObserver(
      ([e]) => {
        reported = true;
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    // if the observer never reports back, show the content anyway
    const failsafe = window.setTimeout(() => {
      if (!reported) el.classList.add("in");
    }, 1500);
    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
      el.classList.remove("pending", "in");
    };
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}s` } as React.CSSProperties}>
      {children}
    </div>
  );
}
