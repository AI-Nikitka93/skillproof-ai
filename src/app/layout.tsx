import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GlowBackground } from "@/components/GlowBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillProof AI",
  description: "Agentic lab for verifiable learning and portfolio proof."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <GlowBackground />
        {children}
      </body>
    </html>
  );
}
