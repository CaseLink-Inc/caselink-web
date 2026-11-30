"use client";

export const CALENDLY_URL = "https://calendly.com/nick-caselink/15min";

type CalendlyAPI = {
  initPopupWidget: (options: { url: string }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyAPI;
  }
}

/**
 * Calendly's widget CSS and JS load on demand, not with the page. As a
 * <link rel="stylesheet"> in the layout, widget.css was render-blocking on
 * every page and sat on the critical path behind a new connection to
 * assets.calendly.com (PageSpeed, mobile). BookCallButton warms this up on
 * hover or focus, so the popup is usually ready by the time of the click.
 */
let loading: Promise<void> | null = null;

export function loadCalendly(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.Calendly) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise<void>((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "https://assets.calendly.com/assets/external/widget.js";
    js.async = true;
    js.onload = () => resolve();
    js.onerror = () => {
      loading = null;
      reject(new Error("Calendly failed to load"));
    };
    document.body.appendChild(js);
  });
  return loading;
}

export function openCalendly(url: string = CALENDLY_URL) {
  if (typeof window === "undefined") return;
  if (window.Calendly) {
    window.Calendly.initPopupWidget({ url });
    return;
  }
  loadCalendly()
    .then(() => window.Calendly?.initPopupWidget({ url }))
    // If the widget cannot load, go to the Calendly page itself. A new tab
    // here would be popup-blocked, since the click is no longer on the stack.
    .catch(() => window.location.assign(url));
}
