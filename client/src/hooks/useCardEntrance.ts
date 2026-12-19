import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

export function useCardEntrance<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const card = ref.current;
    if (!card || prefersReducedMotion() || !("IntersectionObserver" in window))
      return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      card.setAttribute("data-entered", "");
      observer.disconnect();
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return ref;
}
