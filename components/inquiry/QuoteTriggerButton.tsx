"use client";

import React from "react";
import { useInquiryDrawer } from "@/components/inquiry/InquiryContext";

interface QuoteTriggerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  celebrationType?: string;
  floorOption?: string;
  source: string;
}

export function QuoteTriggerButton({
  celebrationType,
  floorOption,
  source,
  children,
  className = "",
  onClick,
  ...props
}: QuoteTriggerButtonProps) {
  const { openDrawer } = useInquiryDrawer();

  return (
    <button
      type="button"
      {...props}
      className={`disabled:cursor-not-allowed disabled:opacity-55 ${className}`}
      onClick={(e) => {
        onClick?.(e);
        openDrawer({
          celebrationType,
          floorOption,
          source,
          triggerElement: e.currentTarget,
        });
      }}
    >
      {children ?? "Request a quote"}
    </button>
  );
}
