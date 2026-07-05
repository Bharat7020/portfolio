"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";

interface LoadingIntroProps {
  onComplete: () => void;
}

// ─── Timing constants (all in seconds, mirroring the spec) ───────────────────
const T = {
  dot: 0.3,
  plus: 0.6,
  linesEnd: 0.8,   // lines finish expanding
  border: 1.2,   // border begins drawing
  telemetry: 1.5,   // telemetry fades in
  strokeBegin: 2.0,   // character stroke drawing starts
  strokeEnd: 3.8,   // entire name complete
  shimmer: 4.0,   // metallic shimmer
  shimmerEnd: 4.2,
  loaderEnd: 4.2,   // loading bar finishes
  hold: 5.2,   // hold at 100%
  fadeOut: 6.0,   // fade into portfolio
};

// Progress (0–100) mapped over the stroke-drawing window
function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

export default function LoadingIntro({ onComplete }: LoadingIntroProps) {
  const [elapsed, setElapsed] = useState(0);          // real seconds elapsed
  const [exiting, setExiting] = useState(false);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const completedRef = useRef(false);

  // ── Real-time animation clock ────────────────────────────────────────────
  useEffect(() => {
    startRef.current = performance.now();
    const tick = (now: number) => {
      const secs = (now - (startRef.current ?? now)) / 1000;
      setElapsed(secs);

      // Trigger exit once — inside RAF to avoid cleanup cancelling setTimeout
      if (secs >= T.fadeOut && !completedRef.current) {
        completedRef.current = true;
        setExiting(true);
        setTimeout(() => onComplete(), 800);
      }

      if (secs < T.fadeOut + 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onComplete]);

  // ─── Derived animation values ──────────────────────────────────────────

  // Loading bar  (0→100 between strokeBegin and loaderEnd)
  const loadProgress = clamp(
    ((elapsed - T.strokeBegin) / (T.loaderEnd - T.strokeBegin)) * 100,
    0, 100
  );
  const pctString = Math.floor(loadProgress).toString().padStart(3, "0");

  // Dot position for traveling loader (0→1)
  const dotPos = loadProgress / 100;

  // BHARAT stroke: 0→100 between strokeBegin and strokeBegin + 0.9s
  const STROKE_DUR = T.strokeEnd - T.strokeBegin;        // 1.8 s total
  const progressB = clamp(
    ((elapsed - T.strokeBegin) / (STROKE_DUR * 0.55)) * 100,
    0, 100
  );
  const dashOffsetBharat = 1600 * (1 - progressB / 100);

  // KAMBLE stroke: starts 0.4s after BHARAT
  const progressK = clamp(
    ((elapsed - T.strokeBegin - 0.2) / (STROKE_DUR * 0.55)) * 100,
    0, 100
  );
  const dashOffsetKamble = 1600 * (1 - progressK / 100);

  // Fill fades in when each word's stroke is done
  const fillBharat = clamp(
    ((elapsed - (T.strokeBegin + STROKE_DUR * 0.55)) / 0.3) * 1,
    0, 1
  );
  const fillKamble = clamp(
    ((elapsed - (T.strokeBegin + STROKE_DUR * 0.55 + 0.4)) / 0.3) * 1,
    0, 1
  );

  // Shimmer sweep — a single pass across all letters
  const shimmerActive = elapsed >= T.shimmer && elapsed <= T.shimmerEnd + 0.4;
  const shimmerT = shimmerActive
    ? clamp((elapsed - T.shimmer) / (T.shimmerEnd - T.shimmer + 0.2), 0, 1)
    : -0.1;
  // move from -60% → 160%
  const shimX = shimmerActive ? -60 + shimmerT * 220 : -60;

  // Tagline & loader opacity (appear after fill is done)
  const taglineOpacity = clamp((elapsed - (T.strokeEnd)) / 0.4, 0, 0.7);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="loading-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-black text-white select-none overflow-hidden"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >

          {/* ── 1. BACKGROUND SQUARE GRID (4% opacity) ─────────────────── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* ── 2. CENTER DOT ───────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0] }}
            transition={{
              delay: T.dot,
              duration: T.plus - T.dot + 0.15,
              times: [0, 0.25, 0.75, 1],
              ease: "easeInOut",
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <div className="rounded-full bg-white" style={{ width: 4, height: 4 }} />
          </motion.div>

          {/* ── 3. VERTICAL LINE (expands from center dot) ──────────────── */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: [0, 1, 1, 0.08] }}
            transition={{
              delay: T.plus,
              duration: T.linesEnd - T.plus + 0.15,
              ease: "easeInOut",
              opacity: { times: [0, 0.1, 0.5, 1], duration: T.linesEnd - T.plus + 0.8 },
            }}
            className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-white origin-center -translate-x-1/2 pointer-events-none"
          />

          {/* ── 4. HORIZONTAL LINE ──────────────────────────────────────── */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 1, 0.08] }}
            transition={{
              delay: T.plus,
              duration: T.linesEnd - T.plus + 0.15,
              ease: "easeInOut",
              opacity: { times: [0, 0.1, 0.5, 1], duration: T.linesEnd - T.plus + 0.8 },
            }}
            className="absolute left-0 right-0 top-1/2 h-[2px] bg-white origin-center -translate-y-1/2 pointer-events-none"
          />

          {/* ── 5. VIEWPORT FRAME — SVG border draws clockwise ──────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: T.border, duration: 0.1 }}
            className="absolute pointer-events-none"
            style={{ inset: 24 }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0"
              overflow="visible"
            >
              <rect
                x="0" y="0" width="100" height="100"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="0.4"
                vectorEffect="non-scaling-stroke"
                strokeDasharray="400"
                strokeDashoffset="400"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="400" to="0"
                  begin={`${T.border}s`}
                  dur="0.6s"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                />
              </rect>
            </svg>

            {/* Corner L-brackets */}
            {([
              { style: { top: -1, left: -1 }, cls: "" },
              { style: { top: -1, right: -1 }, cls: "rotate-90" },
              { style: { bottom: -1, right: -1 }, cls: "rotate-180" },
              { style: { bottom: -1, left: -1 }, cls: "-rotate-90" },
            ] as const).map((c, i) => (
              <motion.div
                key={i}
                className={`absolute w-3 h-3 border-white pointer-events-none ${c.cls}`}
                style={{
                  ...(c.style as object),
                  borderTopWidth: 1.5,
                  borderLeftWidth: 1.5,
                  borderRightWidth: 0,
                  borderBottomWidth: 0,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: T.border + 0.5, duration: 0.3 }}
              />
            ))}
          </motion.div>

          {/* ── 6. TOP STATUS BAR ────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: T.telemetry, duration: 0.5, ease: "easeOut" }}
            className="absolute top-6 left-0 right-0 flex items-center justify-center gap-0 z-20 pointer-events-none px-12"
          >
            <div className="flex-1 h-[1px] bg-white/10" />
            <div className="flex items-center gap-3 px-6">
              <span
                className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"
                style={{ animationDuration: "2s" }}
              />
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.7em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                INITIALIZING PORTFOLIO
              </span>
            </div>
            <div className="flex-1 h-[1px] bg-white/10" />
          </motion.div>

          {/* ── 7. LEFT SIDE TELEMETRY ───────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: T.telemetry, duration: 0.6 }}
            className="absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none hidden md:flex items-center z-20"
            style={{
              writingMode: "vertical-rl",
              textOrientation: "mixed",
              transform: "translateY(-50%) rotate(180deg)",
            }}
          >
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.2)",
              }}
            >
              PORTFOLIO&nbsp;•&nbsp;2026
            </span>
          </motion.div>

          {/* ── 8. RIGHT SIDE TELEMETRY ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: T.telemetry, duration: 0.6 }}
            className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block z-20"
          >
            <div
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 9,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.22)",
                lineHeight: 2.2,
                textAlign: "right",
              }}
            >
              <div>18.52° N</div>
              <div>73.85° E</div>
              <div style={{ color: "rgba(255,255,255,0.14)" }}>PUNE, INDIA</div>
              <div
                style={{
                  marginTop: 8,
                  paddingTop: 8,
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.12)",
                  fontSize: 8,
                }}
              >
                v1.0
              </div>
            </div>
          </motion.div>

          {/* ── 9. CENTER NAME + TAGLINE + LOADER ────────────────────────── */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">

            {/* SVG Name — BHARAT / KAMBLE with stroke-draw animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: T.strokeBegin - 0.1, duration: 0.2 }}
              className="w-full flex justify-center"
              style={{ overflow: "visible" }}
            >
              <svg
                viewBox="0 0 900 380"
                className="w-full overflow-visible"
                style={{ maxWidth: "min(88vw, 960px)" }}
                aria-label="Bharat Kamble"
              >
                <defs>
                  {/* Shimmer gradient — moves across on trigger */}
                  <linearGradient
                    id="shimmerGrad"
                    x1={`${shimX}%`}
                    y1="0%"
                    x2={`${shimX + 80}%`}
                    y2="0%"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="40%" stopColor="#e0e0e0" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="60%" stopColor="#e0e0e0" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* BHARAT */}
                <text
                  x="50%"
                  y="168"
                  textAnchor="middle"
                  fontSize="175"
                  fontFamily="'Cormorant Garamond', 'Bodoni Moda', 'Playfair Display', Georgia, serif"
                  fontWeight="300"
                  letterSpacing="6"
                  style={{
                    fill: fillBharat > 0 ? `rgba(255,255,255,${fillBharat})` : "none",
                    stroke: "rgba(255,255,255,0.85)",
                    strokeWidth: 0.8,
                    strokeDasharray: 1600,
                    strokeDashoffset: dashOffsetBharat,
                    transition: "fill 0.4s ease-out",
                  }}
                >
                  BHARAT
                </text>

                {/* Shimmer overlay on BHARAT */}
                {shimmerActive && (
                  <text
                    x="50%"
                    y="168"
                    textAnchor="middle"
                    fontSize="175"
                    fontFamily="'Cormorant Garamond', 'Bodoni Moda', 'Playfair Display', Georgia, serif"
                    fontWeight="300"
                    letterSpacing="6"
                    style={{
                      fill: "url(#shimmerGrad)",
                      stroke: "none",
                      pointerEvents: "none",
                    }}
                  >
                    BHARAT
                  </text>
                )}

                {/* KAMBLE */}
                <text
                  x="50%"
                  y="328"
                  textAnchor="middle"
                  fontSize="175"
                  fontFamily="'Cormorant Garamond', 'Bodoni Moda', 'Playfair Display', Georgia, serif"
                  fontWeight="300"
                  letterSpacing="6"
                  style={{
                    fill: fillKamble > 0 ? `rgba(185,185,185,${fillKamble})` : "none",
                    stroke: "rgba(180,180,180,0.7)",
                    strokeWidth: 0.8,
                    strokeDasharray: 1600,
                    strokeDashoffset: dashOffsetKamble,
                    transition: "fill 0.4s ease-out",
                  }}
                >
                  KAMBLE
                </text>

                {/* Shimmer overlay on KAMBLE */}
                {shimmerActive && (
                  <text
                    x="50%"
                    y="328"
                    textAnchor="middle"
                    fontSize="175"
                    fontFamily="'Cormorant Garamond', 'Bodoni Moda', 'Playfair Display', Georgia, serif"
                    fontWeight="300"
                    letterSpacing="6"
                    style={{
                      fill: "url(#shimmerGrad)",
                      stroke: "none",
                      pointerEvents: "none",
                    }}
                  >
                    KAMBLE
                  </text>
                )}
              </svg>
            </motion.div>

            {/* ── Tagline ── */}
            <div
              style={{
                marginTop: 14,
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                opacity: taglineOpacity,
                color: "rgba(255,255,255,0.7)",
                transition: "opacity 0.4s ease-out",
              }}
            >
              FRONT END DEVELOPER
            </div>

            {/* ── Loading indicator ── */}
            <div
              style={{
                marginTop: 36,
                width: 320,
                opacity: taglineOpacity > 0 ? 1 : 0,
                transition: "opacity 0.4s ease-out",
              }}
            >
              {/* Track */}
              <div
                style={{
                  position: "relative",
                  height: 1,
                  background: "rgba(255,255,255,0.1)",
                  width: "100%",
                }}
              >
                {/* Filled portion */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    height: "100%",
                    width: `${loadProgress}%`,
                    background: "rgba(255,255,255,0.35)",
                    transition: "width 0.05s linear",
                  }}
                />
                {/* Traveling glowing dot */}
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: `${dotPos * 100}%`,
                    transform: "translate(-50%, -50%)",
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#ffffff",
                    boxShadow: "0 0 8px 3px rgba(255,255,255,0.6)",
                    transition: "left 0.05s linear",
                  }}
                />
              </div>

              {/* Labels */}
              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 9,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                }}
              >
                <span>LOADING</span>
                <span style={{ fontVariantNumeric: "tabular-nums" }}>
                  {pctString}%
                </span>
              </div>
            </div>

          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
