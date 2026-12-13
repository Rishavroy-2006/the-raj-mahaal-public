"use client";

import React from "react";
import { trackVenueEvent, type VenueEventName } from "@/lib/analytics";

interface TrackedLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: VenueEventName;
  eventMeta?: Record<string, string>;
}

export function TrackedLink({
  eventName,
  eventMeta,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackVenueEvent(eventName, eventMeta);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
