export type VenueEventName =
  | "quote_drawer_open"
  | "quote_submitted"
  | "whatsapp_click"
  | "tel_click"
  | "maps_click"
  | "floor_tab_change"
  | "gallery_filter_change"
  | "gallery_lightbox_open";

export function trackVenueEvent(
  event: VenueEventName,
  metadata?: Record<string, string>
): void {
  if (typeof window === "undefined") return;

  try {
    window.dispatchEvent(
      new CustomEvent("rajmahaal:track", {
        detail: { event, metadata, timestamp: Date.now() },
      })
    );

    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: unknown[];
    };
    if (typeof w.gtag === "function") {
      w.gtag("event", event, metadata ?? {});
    } else if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event, ...(metadata ?? {}) });
    }
  } catch {
    // Analytics must never interrupt primary user flows
  }
}
