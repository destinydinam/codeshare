import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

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
  title: "CodeShare - Share Code Instantly",
  description:
    "Upload files or paste code directly. Share with anyone via a simple link. Files are automatically deleted after expiration.",
  keywords: [
    "code sharing",
    "file upload",
    "paste bin",
    "code snippet",
    "developer tools",
  ],
  authors: [{ name: "CodeShare" }],
  creator: "CodeShare",
  openGraph: {
    title: "CodeShare - Share Code Instantly",
    description:
      "Upload files or paste code directly. Share with anyone via a simple link.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeShare - Share Code Instantly",
    description:
      "Upload files or paste code directly. Share with anyone via a simple link.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <>
          {children}
          <Analytics />
        </>
      </body>
    </html>
  );
}
