import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SuperKnowledge — Long Lectures. Short Reels.",
  description: "Convert YouTube lectures into short, scrollable video reels. AI removes the filler. Scroll through knowledge.",
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico", apple: "/icon-192.png" },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "SuperKnowledge" },
};

export const viewport: Viewport = {
  themeColor: "#E94560",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0F0F0F] text-white min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
