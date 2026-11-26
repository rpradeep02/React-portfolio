import { useCallback, useSyncExternalStore } from "react";

// Primary pointer is a finger (phones, tablets).
const TOUCH_QUERY = "(pointer: coarse)";
// Lite mode: touch screens, or anything narrower than Tailwind's `md` (768px).
const LITE_QUERY = "(max-width: 767.98px), (pointer: coarse)";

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
export const useLiteMode = () => useMediaQuery(LITE_QUERY);
