import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { CommandTerminal } from "@/components/ui/CommandTerminal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arshad | Futuristic Full-Stack Developer",
  description: "Senior AI Engineer and Full-Stack Developer portfolio showcasing next-generation AI agents and immersive 3D web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white cursor-none sm:cursor-auto">
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <CommandTerminal />
        {children}
      </body>
    </html>
  );
}
