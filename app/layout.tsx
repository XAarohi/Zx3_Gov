import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zx3 Gov - Scaling AI Governance from 20 Decisions to 20,000",
  description: "Multi-agent verification infrastructure that makes deployment review systematic, scalable, and creates a new profession. Addressing the catastrophic gap in AI governance.",
  keywords: [
    "AI governance",
    "AI safety",
    "decision assessment",
    "multi-agent systems",
    "ethical AI",
    "AI deployment review",
    "governance infrastructure",
    "AI ethics",
    "professional certification"
  ],
  authors: [{ name: "Zx3 Governance Infrastructure" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zx3gov.com",
    title: "Zx3 Gov - Scaling AI Governance from 20 Decisions to 20,000",
    description: "Multi-agent verification infrastructure creating systematic, scalable AI deployment review and a new profession",
    siteName: "Zx3 Gov",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zx3 Gov - AI Governance Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zx3 Gov - Scaling AI Governance from 20 Decisions to 20,000",
    description: "Multi-agent verification infrastructure creating systematic, scalable AI deployment review and a new profession",
    images: ["/twitter-image.png"],
    creator: "@zx3gov",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://zx3gov.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
