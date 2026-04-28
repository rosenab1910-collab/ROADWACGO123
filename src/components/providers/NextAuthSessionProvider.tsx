"use client";

import type { ReactNode } from "react";

type NextAuthSessionProviderProps = {
  children: ReactNode;
};

export function NextAuthSessionProvider({ children }: NextAuthSessionProviderProps) {
  return <>{children}</>;
}
