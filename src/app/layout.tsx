import type { Metadata } from "next";
import { Suspense } from "react";
import { Space_Grotesk, Syne } from "next/font/google";
import { FloatingNav } from "@/components/FloatingNav";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://victoresse.com"),
  title: "Victoresse | Meilleurs Paris Sportifs en France",
  description: "Découvrez Victoresse, votre guide des meilleurs sites de paris sportifs en France. Bonus exclusifs, cotes compétitives et plateformes agréées ANJ.",
  alternates: {
    canonical: "https://victoresse.com",
  },
  openGraph: {
    title: "Victoresse | Meilleurs Paris Sportifs en France",
    description: "Découvrez Victoresse, votre guide des meilleurs sites de paris sportifs en France. Bonus exclusifs, cotes compétitives et plateformes agréées ANJ.",
    url: "https://victoresse.com",
    siteName: "Victoresse",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cyber-bg text-cyber-text overflow-x-hidden">
        <Suspense fallback={<div className="h-[72px] border-b border-white/10 bg-[#07030a]" />}>
          <FloatingNav />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
