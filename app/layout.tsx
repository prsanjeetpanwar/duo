import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// 1. Fixed the empty import and added the Toaster import
import { Toaster } from "@/components/ui/sonner"; // Use /sonner or /toaster based on your shadcn setup
import { ClerkProvider } from "@clerk/nextjs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono-",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lingo - Duolingo Clone",
  description: "Learn languages for free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          {/* 2. Toaster is now correctly imported and placed inside the body */}
          <Toaster />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
