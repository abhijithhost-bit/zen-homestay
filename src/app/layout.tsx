import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { preconnect } from "react-dom";
import { Geist, Geist_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://zenhomestay.in'),
  title: "Homestay in Alleppey | Zen Homestay – Punnamada Lake",
  description: "Homestay in Alleppey on Punnamada Lake — direct lake views, free speedboat pickup & authentic Kerala breakfast. Book direct with host Abhijith.",
  keywords: [
    "homestay in alleppey",
    "waterfront homestay alleppey",
    "boat race finishing point stay",
    "private lake view rooms alleppey",
    "zen homestay alleppey",
    "speedboat homestay alleppey"
  ],
  authors: [{ name: "Abhijith" }],
  creator: "Zen Homestay",
  openGraph: {
    title: "Homestay in Alleppey | Zen Homestay on Punnamada Lake",
    description: "The top-rated homestay in Alleppey — on Punnamada Lake opposite the Nehru Trophy finishing point. Direct lake views, speedboat pickup & Kerala breakfast. Book direct, zero commission.",
    url: "https://zenhomestay.in",
    siteName: "Zen Homestay Alleppey",
    images: [
      {
        url: "https://zenhomestay.in/og-zen-homestay.jpg",
        width: 1200,
        height: 630,
        alt: "Zen Homestay – Homestay in Alleppey on Punnamada Lake",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Homestay in Alleppey | Zen Homestay on Punnamada Lake",
    description: "Top-rated homestay in Alleppey — direct Punnamada Lake views, speedboat pickup & authentic Kerala breakfast. Zero commission booking with host Abhijith.",
    images: ["/og-zen-homestay.jpg"],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  verification: {
    google: "WujqYXq12BW06BfB0dpJMO2R1KppwB3JzYDMKk4FXEA",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // React 19 resource preconnect hint (fonts are self-hosted via next/font)
  preconnect('https://maps.googleapis.com');

  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      style={{ colorScheme: 'light' }}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        <SpeedInsights />
        <Analytics />
        {process.env.NODE_ENV === 'production' && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id="c98fb9a1-4e7b-41fe-941d-19fd921c6b1e"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
