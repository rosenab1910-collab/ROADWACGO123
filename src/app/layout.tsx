import type { Metadata, Viewport } from "next";
import "../styles/globals.css";

import { CustomCursor } from "@/components/shared/CustomCursor";
import { GlobalSearch } from "@/components/shared/GlobalSearch";
import { LanguageProvider } from "@/components/shared/LanguageProvider";
import { Navbar } from "@/components/layout/Navbar";
import { NotificationCenter } from "@/components/shared/NotificationCenter";
import { PageTransition } from "@/components/shared/PageTransition";
import { PwaInstallPrompt } from "@/components/shared/PwaInstallPrompt";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { BottomNav } from "@/components/shared/BottomNav";
import { ChatBot } from "@/components/shared/ChatBot";
import { NextAuthSessionProvider } from "@/components/providers/NextAuthSessionProvider";
import { ZustandProvider } from "@/components/providers/ZustandProvider";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "RoadWatch — India's Road Transparency Platform",
  description:
    "Monitor road quality, track public spending, report issues and get emergency help instantly.",
  keywords: "road quality, pothole, budget tracker, road transparency, India roads, NHAI",
  manifest: "/manifest.json",
  openGraph: {
    title: "RoadWatch",
    description: "See Every Road. Track Every Rupee.",
    images: ["/og-image.png"],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#00C896",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] antialiased">
        <NextAuthSessionProvider>
          <ZustandProvider>
            <ThemeProvider>
              <LanguageProvider>
                <PageTransition>
                  <Navbar />
                  <main className="mobile-padding pt-[70px]">{children}</main>
                  <BottomNav />
                  <ChatBot />
                </PageTransition>
                <GlobalSearch />
                <NotificationCenter />
                <CustomCursor />
                <PwaInstallPrompt />
                <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
              </LanguageProvider>
            </ThemeProvider>
          </ZustandProvider>
        </NextAuthSessionProvider>
      </body>
    </html>
  );
}
