import React from "react";
import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

import { SpeedInsights } from "@vercel/speed-insights/next";
import NextScript from "next/script";

import { ClerkProvider } from "@clerk/nextjs";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TalePlotter",
  description: "Join our community of storytellers and contribute to branching narratives. Every paragraph can take a story in a new direction. What will you write?",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-background antialiased text-primary`}>
        <ClerkProvider>
          <Navigation />
          <div className="min-h-[75vh]">{children}</div>
          <Footer />
          <SpeedInsights />
          <Script src={`https://www.googletagmanager.com/gtag/js?id=G-RC2PX46C3X`} strategy="afterInteractive"></Script>
          <Script id="google-analytics" strategy="afterInteractive">
            {` window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-RC2PX46C3X')`}
          </Script>
        </ClerkProvider>
        <Script src="https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js" strategy="afterInteractive" data-name="BMC-Widget" data-cfasync="false" data-id="elishasmile" data-description="Support me on Buy me a coffee!" data-message="I like it, when you brew coffee! ☕" data-color="#a76a15" data-position="Right" data-x_margin="18" data-y_margin="18" />
      </body>
    </html>
  );
}
