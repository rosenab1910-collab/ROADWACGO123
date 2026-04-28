"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

type UseScrollAnimationOptions = {
  threshold?: number;
};

type UseScrollAnimationReturn<T extends HTMLElement> = {
  ref: RefObject<T>;
  isVisible: boolean;
};

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollAnimationOptions = {},
): UseScrollAnimationReturn<T> {
  const { threshold = 0.1 } = options;
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isVisible, threshold]);

  return { ref, isVisible };
}
