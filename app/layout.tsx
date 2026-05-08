import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import InstallPrompt from "@/components/InstallPrompt";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "WanderMatch — Trouve ton compagnon de voyage",
  description: "Swipe des expériences locales et rencontre des voyageurs compatibles",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "WanderMatch",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <head>
        <meta name="theme-color" content="#f97316" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className={`${geist.className} min-h-full bg-gray-50`}>
        {children}
        <InstallPrompt />
      </body>
    </html>
  );
}
