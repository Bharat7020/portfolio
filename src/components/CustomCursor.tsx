"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let animFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      // Dot follows instantly
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;

      // Ring follows with smooth lag
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;

      animFrame = requestAnimationFrame(animate);
    };

    const onMouseEnterLink = () => {
      ring.style.transform += " scale(1.5)";
      ring.style.borderColor = "rgba(99, 102, 241, 0.7)";
      ring.style.backgroundColor = "rgba(99, 102, 241, 0.05)";
      dot.style.opacity = "0";
    };

    const onMouseLeaveLink = () => {
      ring.style.borderColor = "";
      ring.style.backgroundColor = "";
      dot.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMouseMove);
    animFrame = requestAnimationFrame(animate);

    const links = document.querySelectorAll("a, button, input, select, textarea");
    links.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnterLink);
      el.addEventListener("mouseleave", onMouseLeaveLink);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animFrame);
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterLink);
        el.removeEventListener("mouseleave", onMouseLeaveLink);
      });
    };
  }, []);

  return (
    <>
      {/* Solid dot — instant follow */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-1.5 h-1.5 rounded-full bg-zinc-950 dark:bg-white opacity-95 hidden md:block"
        style={{ willChange: "transform" }}
      />
      {/* Hollow ring — lagged follow with target crosshairs */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-10 h-10 rounded-full border border-zinc-900/30 dark:border-white/25 hidden md:block transition-[border-color,background-color] duration-200"
        style={{ willChange: "transform" }}
      >
        {/* Crosshair markers */}
        <div className="absolute top-1 bottom-1 left-1/2 w-[1px] bg-zinc-950/15 dark:bg-white/10 -translate-x-1/2 pointer-events-none" />
        <div className="absolute left-1 right-1 top-1/2 h-[1px] bg-zinc-950/15 dark:bg-white/10 -translate-y-1/2 pointer-events-none" />
      </div>
    </>
  );
}
