export type ColorToolEvent =
  | "palette_generated"
  | "color_copied"
  | "palette_saved"
  | "palette_downloaded"
  | "color_selected"
  | "tool_used"
  | "gradient_generated"
  | "contrast_checked";

export type TrackPayload = Record<string, string | number | boolean>;

/**
 * Fires a lightweight analytics event. In production this can be wired to a
 * dataLayer or analytics provider by subscribing to the dispatched custom
 * event. Safe to call from both server and client code.
 */
export function track(event: ColorToolEvent, payload: TrackPayload = {}) {
  if (typeof window === "undefined") return;
  try {
    const record = { event, ...payload, timestamp: Date.now() };
    (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push(record);
    window.dispatchEvent(new CustomEvent("color-tool-event", { detail: record }));
  } catch {
    /* analytics must never break the app */
  }
}
