import { useCallback, useSyncExternalStore } from "react";

// Primary pointer is a finger (phones, tablets).
const TOUCH_QUERY = "(pointer: coarse)";
// Touch screens, or anything narrower than Tailwind's `md` (768px).
const COMPACT_QUERY = "(max-width: 767.98px), (pointer: coarse)";

// Reads the match during the first render, so a phone never mounts a 3D canvas
// (or downloads its model) even for one frame.
const useMediaQuery = (query) => {
  const subscribe = useCallback(
    (onChange) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener("change", onChange);
      return () => mediaQuery.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
};

export const useIsTouch = () => useMediaQuery(TOUCH_QUERY);
// For motion drawn by code (3D scenes), which CSS rules cannot stop.
export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");
// Layout and performance choices that depend on the device, not on lite mode.
export const useCompactLayout = () => useMediaQuery(COMPACT_QUERY);

// Room for a pinned job card below the nav, even with its details open.
export const useTallWindow = () =>
  useMediaQuery("(min-height: 880px), (min-width: 1280px) and (min-height: 750px)");

// Lite mode (static computer image and stars; only the Earth stays 3D). Until
// the visitor uses the switch, it follows the device.
const STORAGE_KEY = "lite-mode";
const listeners = new Set();

const readChoice = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "on" || stored === "off" ? stored : null;
  } catch {
    // Storage can be blocked (private mode, strict settings).
    return null;
  }
};

let choice = readChoice();

const subscribeToChoice = (onChange) => {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
};

export const setLiteMode = (on) => {
  choice = on ? "on" : "off";
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // The choice still applies until the page is closed.
  }
  listeners.forEach((listener) => listener());
};

export const useLiteMode = () => {
  const compact = useCompactLayout();
  const stored = useSyncExternalStore(subscribeToChoice, () => choice);
  return stored ? stored === "on" : compact;
};
