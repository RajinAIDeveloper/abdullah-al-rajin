import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import StickySocials from "@/components/ui/StickySocials";
import { Providers } from "@/components/Providers";
import { LanguageProvider } from "@/components/LanguageProvider";
import PortfolioAssistant from "@/components/ai/PortfolioAssistant";
import { PERSONAL_INFO } from "@/lib/portfolio-content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} | Full-Stack, Frontend, UI/UX & AI Engineer`,
  description:
    "React Developer and AI Engineer building production-ready web applications, business systems, AI-powered features, and user-centered digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-950 transition-colors duration-300`}
      >
        <Providers>
          <LanguageProvider>
            <Navbar />
            <StickySocials />
            <main className="pt-16 min-h-screen">
              {children}
            </main>
            <PortfolioAssistant />
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}
