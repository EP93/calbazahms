import React from "react";
import { Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import "./globals.css";
import CookieNotice from "@/components/cookie-notice";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Calbaza Hausmeisterservice",
  description:
    "Ihr zuverlässiger Partner für professionelle Hausmeisterdienstleistungen in Ihrer Region",
  metadataBase: new URL("https://calbaza-hms.de"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background antialiased",
          inter.className
        )}
      >
        <div className="relative flex min-h-screen flex-col">
          <Header />
          {/* Add padding top to account for fixed header */}
          <main className="flex-1 bg-white pt-24">{children}</main>
          <Footer />
          <CookieNotice />
        </div>
      </body>
    </html>
  );
}
