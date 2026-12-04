import { useSyncExternalStore } from 'react'

// Subscribes to a CSS media query without extra re-renders.
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

// True on devices with a precise pointer that can hover (mouse / trackpad).
// Cursor effects are disabled everywhere else (touch screens).
export function useFinePointer() {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}

export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
