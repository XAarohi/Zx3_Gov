import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zx3 Decision Assessment",
  description: "Multi-agent decision assessment using the Zx3 tensor cube framework",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
