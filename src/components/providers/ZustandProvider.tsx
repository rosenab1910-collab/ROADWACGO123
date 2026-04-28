"use client";

import type { ReactNode } from "react";

type ZustandProviderProps = {
  children: ReactNode;
};

export function ZustandProvider({ children }: ZustandProviderProps) {
  return <>{children}</>;
}
