"use client";

import { useEffect, type ReactNode } from "react";
import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from "next-themes";
import { useAppStore } from "@/store/useAppStore";

type ThemeProviderProps = {
  children: ReactNode;
};

function ThemeSync() {
  const theme = useAppStore((state) => state.theme);
  const resolvedTheme = useNextTheme().theme;
  const setTheme = useNextTheme().setTheme;

  useEffect(() => {
    if (theme !== resolvedTheme) {
      setTheme(theme);
    }
    document.documentElement.setAttribute("data-theme", theme);
  }, [resolvedTheme, setTheme, theme]);

  return null;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="roadwatch-theme"
      disableTransitionOnChange
    >
      <ThemeSync />
      {children}
    </NextThemesProvider>
  );
}
