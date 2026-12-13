"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { trackVenueEvent } from "@/lib/analytics";

export interface OpenInquiryOptions {
  celebrationType?: string;
  floorOption?: string;
  source?: string;
  triggerElement?: HTMLElement | null;
}

interface InquiryContextValue {
  isOpen: boolean;
  openCount: number;
  preselectedCelebration: string;
  preselectedFloor: string;
  openDrawer: (opts?: OpenInquiryOptions) => void;
  closeDrawer: () => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const [preselectedCelebration, setPreselectedCelebration] = useState("");
  const [preselectedFloor, setPreselectedFloor] = useState("");
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const openDrawer = useCallback((opts?: OpenInquiryOptions) => {
    triggerElementRef.current =
      opts?.triggerElement ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);

    setPreselectedCelebration(opts?.celebrationType ?? "");
    setPreselectedFloor(opts?.floorOption ?? "");
    setOpenCount((c) => c + 1);
    setIsOpen(true);
    trackVenueEvent("quote_drawer_open", {
      source: opts?.source ?? "unknown",
      celebration: opts?.celebrationType ?? "",
    });
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
    const trigger = triggerElementRef.current;
    triggerElementRef.current = null;
    if (trigger && trigger.isConnected) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  useEffect(() => {
    const shell = document.getElementById("page-shell");
    if (!shell) return;
    if (isOpen) {
      shell.setAttribute("inert", "");
    } else {
      shell.removeAttribute("inert");
    }
    return () => {
      shell.removeAttribute("inert");
    };
  }, [isOpen]);

  const value = useMemo<InquiryContextValue>(
    () => ({
      isOpen,
      openCount,
      preselectedCelebration,
      preselectedFloor,
      openDrawer,
      closeDrawer,
    }),
    [isOpen, openCount, preselectedCelebration, preselectedFloor, openDrawer, closeDrawer]
  );

  return (
    <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
  );
}

export function useInquiryDrawer(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquiryDrawer must be used inside InquiryProvider");
  }
  return ctx;
}
