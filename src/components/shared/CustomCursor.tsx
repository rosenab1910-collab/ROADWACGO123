"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setIsEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!isEnabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-3 w-3 rounded-full bg-[var(--primary)] shadow-[0_0_18px_rgba(0,200,150,0.4)] md:block"
      style={{ transform: "translate(-50%, -50%)" }}
    />
  );
}
