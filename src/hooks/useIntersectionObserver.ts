'use client';

import { useEffect, RefObject } from 'react';

export function useIntersectionObserver(
  ref: RefObject<Element | null>,
  onEnter: () => void,
  onLeave: () => void,
  threshold: number = 0.7
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onEnter();
        } else {
          onLeave();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, onEnter, onLeave, threshold]);
}
