"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsapPlugins(): void {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  registered = true;
}

export function refreshScrollTriggersAfterFonts(): () => void {
  if (typeof window === "undefined") return () => {};
  ensureGsapPlugins();

  let cancelled = false;
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
  }

  return () => {
    cancelled = true;
  };
}

export { gsap, ScrollTrigger, useGSAP };
