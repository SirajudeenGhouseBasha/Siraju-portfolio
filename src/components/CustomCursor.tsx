"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion()) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add("has-custom-cursor");

    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });

    let isVisible = false;

    const handleMove = (event: PointerEvent) => {
      if (!isVisible) {
        gsap.set([dot, ring], { opacity: 1 });
        isVisible = true;
      }
      xDot(event.clientX);
      yDot(event.clientY);
      xRing(event.clientX);
      yRing(event.clientY);
    };

    const handleLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
      isVisible = false;
    };

    const interactiveSelector = 'a, button, [role="button"], [data-cursor="tight"]';

    const handleOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(interactiveSelector)) {
        gsap.to(ring, {
          scale: 0.56,
          borderColor: "#c98a2e",
          backgroundColor: "rgba(201, 138, 46, 0.14)",
          duration: 0.22,
          ease: "power3.out",
        });
        gsap.to(dot, {
          scale: 1.4,
          backgroundColor: "#c98a2e",
          duration: 0.2,
          ease: "power3.out",
        });
      }
    };

    const handleOut = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(interactiveSelector)) {
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(103, 154, 167, 0.72)",
          backgroundColor: "transparent",
          duration: 0.22,
          ease: "power3.out",
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: "#c98a2e",
          duration: 0.2,
          ease: "power3.out",
        });
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerover", handleOver, { passive: true });
    document.addEventListener("pointerout", handleOut, { passive: true });

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("pointerover", handleOver);
      document.removeEventListener("pointerout", handleOut);
    };
  }, []);

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-50 hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-teal-bright/75 opacity-0 mix-blend-difference"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass opacity-0"
      />
    </div>
  );
}
