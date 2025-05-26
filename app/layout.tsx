import React from "react";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import "./globals.css";
import CookieNotice from "@/components/cookie-notice";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Calbaza Hausmeisterservice",
  description:
    "Ihr zuverlässiger Partner für professionelle Hausmeisterdienstleistungen in Ihrer Region",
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
