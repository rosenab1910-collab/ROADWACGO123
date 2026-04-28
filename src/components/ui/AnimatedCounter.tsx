"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CountUp from "react-countup";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
  className?: string;
};

export function AnimatedCounter({
  end,
  prefix = "",
  suffix = "",
  duration = 2.2,
  decimals = 0,
  className,
}: AnimatedCounterProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const displayEnd = useMemo(() => end, [end]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {isVisible ? (
        <CountUp end={displayEnd} duration={duration} decimals={decimals} prefix={prefix} suffix={suffix} />
      ) : (
        `${prefix}0${suffix}`
      )}
    </span>
  );
}
