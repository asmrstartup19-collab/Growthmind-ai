import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Generator - GrowthMind AI",
  description: "Generate social media names, bios, thumbnails, and posts for YouTube, Instagram, and TikTok",
};

export default function AIGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
