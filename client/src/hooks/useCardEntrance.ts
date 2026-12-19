import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

export function useCardEntrance() {
  const ref = useRef<HTMLElement>(null);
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
