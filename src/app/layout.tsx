import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/lib/theme";
import SessionProvider from "@/components/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GrowthMind AI – AI Marketing & Automation Agency",
  description:
    "AI automation, digital growth strategies, YouTube & affiliate marketing, and consulting. Founded by Shlok Chauhan.",
  metadataBase: new URL("https://growthmind.ai"),
  openGraph: {
    title: "GrowthMind AI – AI Marketing & Automation Agency",
    description:
      "AI automation, digital growth strategies, YouTube & affiliate marketing, and consulting. Founded by Shlok Chauhan.",
    type: "website",
    url: "https://growthmind.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowthMind AI – AI Marketing & Automation Agency",
    description:
      "AI automation, digital growth strategies, YouTube & affiliate marketing, and consulting. Founded by Shlok Chauhan.",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="theme-dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        <SessionProvider>
          <ThemeProvider>
            <Navbar />
            {children}
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
