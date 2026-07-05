"use client";

import { useEffect, useRef } from "react";

interface AutoScrollDemoProps {
  onDone?: () => void;
}

const ABOUT_PAUSE   = 2500; // ms on about (landing section, short)
const CARD_PAUSE    = 1800; // ms paused per card
const SECTION_PAUSE =  600; // brief pause when arriving at a new section
const CONTACT_PAUSE = 3000; // pause on contact section
const RETURN_PAUSE  =  800; // pause before scroll-back

export default function AutoScrollDemo({ onDone }: AutoScrollDemoProps) {
  const abortRef  = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    abortRef.current = false;

    // ── Helpers ───────────────────────────────────────────────────────────
    // On desktop the <main> panel scrolls; on mobile window scrolls
    const isDesktop = () => window.innerWidth >= 1024;
    const getScroller = (): HTMLElement => {
      if (isDesktop()) {
        const m = document.querySelector("main") as HTMLElement | null;
        if (m) return m;
      }
      return document.documentElement;
    };

    function getOffsetTopInScroller(el: HTMLElement, scroller: HTMLElement): number {
      let top = 0;
      let cur: HTMLElement | null = el;
      while (cur && cur !== scroller) {
        top += cur.offsetTop;
        cur = cur.offsetParent as HTMLElement | null;
      }
      return top;
    }

    function scrollToEl(el: HTMLElement, padding = 60): Promise<void> {
      return new Promise((resolve) => {
        const scroller = getScroller();
        const dest = Math.max(0, getOffsetTopInScroller(el, scroller) - padding);
        scroller.scrollTo({ top: dest, behavior: "smooth" });
        let ticks = 0;
        const tid = setInterval(() => {
          ticks++;
          if (Math.abs(scroller.scrollTop - dest) < 12 || ticks > 80 || abortRef.current) {
            clearInterval(tid);
            resolve();
          }
        }, 50);
      });
    }

    function scrollToSection(id: string): Promise<void> {
      const el = document.getElementById(id);
      if (!el) return Promise.resolve();
      return scrollToEl(el, 40);
    }

    function scrollToTop(): Promise<void> {
      return new Promise((resolve) => {
        const scroller = getScroller();
        scroller.scrollTo({ top: 0, behavior: "smooth" });
        let ticks = 0;
        const tid = setInterval(() => {
          ticks++;
          if (scroller.scrollTop <= 4 || ticks > 80 || abortRef.current) {
            clearInterval(tid);
            resolve();
          }
        }, 50);
      });
    }

    function sleep(ms: number): Promise<void> {
      return new Promise((resolve) => {
        const t0 = Date.now();
        const tid = setInterval(() => {
          if (abortRef.current || Date.now() - t0 >= ms) {
            clearInterval(tid);
            resolve();
          }
        }, 60);
      });
    }

    // ── Fake cursor ───────────────────────────────────────────────────────
    // Create a cursor element that mimics the real custom cursor
    const fakeDot = document.createElement("div");
    fakeDot.id = "autoscroll-cursor";
    fakeDot.innerHTML = `
      <div style="
        position:relative;
        width:40px; height:40px;
      ">
        <!-- Ring -->
        <div style="
          position:absolute; inset:0;
          border-radius:50%;
          border:1px solid rgba(24,24,27,0.35);
          background:transparent;
          transition: border-color 0.2s;
        " id="ac-ring"></div>
        <!-- Crosshairs -->
        <div style="position:absolute;top:4px;bottom:4px;left:50%;width:1px;background:rgba(24,24,27,0.12);transform:translateX(-50%)"></div>
        <div style="position:absolute;left:4px;right:4px;top:50%;height:1px;background:rgba(24,24,27,0.12);transform:translateY(-50%)"></div>
        <!-- Dot -->
        <div id="ac-dot" style="
          position:absolute;
          top:50%;left:50%;
          transform:translate(-50%,-50%);
          width:6px;height:6px;
          border-radius:50%;
          background:#18181b;
        "></div>
      </div>
    `;
    fakeDot.style.cssText = `
      pointer-events:none;
      position:fixed;
      z-index:9998;
      top:-60px; left:-60px;
      opacity:0;
      transition: top 0.55s cubic-bezier(0.4,0,0.2,1),
                  left 0.55s cubic-bezier(0.4,0,0.2,1),
                  opacity 0.3s ease;
    `;
    document.body.appendChild(fakeDot);

    function moveCursorTo(el: HTMLElement) {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.78;  // right-ish inside card
      const cy = rect.top  + rect.height * 0.5;
      fakeDot.style.top  = `${cy - 20}px`;
      fakeDot.style.left = `${cx - 20}px`;
      fakeDot.style.opacity = "1";
    }

    function hideCursor() {
      fakeDot.style.opacity = "0";
    }

    // ── Active card state ─────────────────────────────────────────────────
    let activeCard: HTMLElement | null = null;

    function activateCard(card: HTMLElement) {
      if (activeCard) deactivateCard(activeCard);
      activeCard = card;
      card.setAttribute("data-autoscroll-active", "true");
      moveCursorTo(card);
    }

    function deactivateCard(card: HTMLElement) {
      card.removeAttribute("data-autoscroll-active");
      if (activeCard === card) activeCard = null;
    }

    // ── Section card loop ─────────────────────────────────────────────────
    async function scrollThroughCards(sectionId: string) {
      await scrollToSection(sectionId);
      if (abortRef.current) return;
      await sleep(SECTION_PAUSE);
      if (abortRef.current) return;

      const section = document.getElementById(sectionId);
      if (!section) return;
      const cards = Array.from(
        section.querySelectorAll<HTMLElement>("[data-autoscroll-card]")
      );

      for (const card of cards) {
        if (abortRef.current) return;
        activateCard(card);
        await scrollToEl(card, 80);
        if (abortRef.current) { deactivateCard(card); return; }
        await sleep(CARD_PAUSE);
        deactivateCard(card);
        if (abortRef.current) return;
      }
    }

    // ── Main sequence ─────────────────────────────────────────────────────
    async function runDemo() {
      // 1. About — short pause (we land here right after intro)
      await scrollToSection("about");
      if (abortRef.current) return;
      await sleep(ABOUT_PAUSE);
      if (abortRef.current) return;

      // 2. Projects — card by card
      await scrollThroughCards("projects");
      if (abortRef.current) return;

      // 3. Education — card by card
      await scrollThroughCards("education");
      if (abortRef.current) return;

      // 4. Contact
      await scrollToSection("contact");
      if (abortRef.current) return;
      hideCursor();
      await sleep(CONTACT_PAUSE);
      if (abortRef.current) return;

      // 5. Back to top
      await sleep(RETURN_PAUSE);
      if (abortRef.current) return;
      await scrollToTop();

      if (!abortRef.current) onDoneRef.current?.();
    }

    // ── Stop on deliberate interaction ────────────────────────────────────
    const STOP_EVENTS = ["mousedown", "wheel", "touchstart", "keydown", "click"] as const;
    let stopped = false;
    const stop = () => {
      if (stopped) return;
      stopped = true;
      abortRef.current = true;
      if (activeCard) deactivateCard(activeCard);
      STOP_EVENTS.forEach((e) => window.removeEventListener(e, stop, true));
      onDoneRef.current?.();
    };
    STOP_EVENTS.forEach((e) =>
      window.addEventListener(e, stop, { passive: true, capture: true })
    );

    runDemo();

    return () => {
      abortRef.current = true;
      if (activeCard) deactivateCard(activeCard);
      if (fakeDot.parentNode) fakeDot.parentNode.removeChild(fakeDot);
      STOP_EVENTS.forEach((e) => window.removeEventListener(e, stop, true));
    };
  }, []);

  return null;
}
